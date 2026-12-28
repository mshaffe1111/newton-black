package com.newtonblack.game

import android.content.Context
import android.content.SharedPreferences
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.opengl.EGL14
import android.opengl.EGLConfig
import android.opengl.EGLContext
import android.opengl.EGLDisplay
import android.opengl.EGLExt
import android.opengl.EGLSurface
import android.opengl.GLES30
import android.os.SystemClock
import android.service.wallpaper.WallpaperService
import android.util.Log
import android.view.MotionEvent
import android.view.SurfaceHolder
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.concurrent.TimeUnit
import java.util.concurrent.locks.Condition
import java.util.concurrent.locks.ReentrantLock
import kotlin.concurrent.withLock
import kotlin.math.abs
import kotlin.math.max

class NewtonBlackWallpaperService : WallpaperService() {

    override fun onCreateEngine(): Engine {
        return ThinFilmEngine()
    }

    private inner class ThinFilmEngine : Engine(),
        SharedPreferences.OnSharedPreferenceChangeListener,
        SensorEventListener {

        private var renderThread: ThinFilmRenderThread? = null
        private var surfaceWidth: Int = 1
        private var surfaceHeight: Int = 1
        private var lastDragRippleMs: Long = 0L
        private var lastPageOffset: Float = 0.5f
        private var lastOffsetRippleMs: Long = 0L
        @Volatile
        private var visibleState: Boolean = false

        // Battery-smart hardware gravity/accelerometer sensor (active ONLY while visible)
        private var sensorManager: SensorManager? = null
        private var tiltSensor: Sensor? = null
        private var sensorRegistered: Boolean = false
        private var filteredTiltX: Float = 0f
        private var filteredTiltY: Float = 0f

        @Volatile
        private var activeTheme: AtelierThemeSpec = WallpaperPrefs.getTheme(applicationContext)

        @Volatile
        private var speedMultiplier: Float = WallpaperPrefs.getSpeedMultiplier(applicationContext)

        @Volatile
        private var touchRipplesEnabled: Boolean =
            WallpaperPrefs.isTouchRipplesEnabled(applicationContext)

        @Volatile
        private var fpsCap: Int = WallpaperPrefs.getFpsCap(applicationContext)

        override fun onCreate(surfaceHolder: SurfaceHolder) {
            super.onCreate(surfaceHolder)
            setTouchEventsEnabled(true)
            setOffsetNotificationsEnabled(true)
            reloadPrefs()
            WallpaperPrefs.prefs(applicationContext).registerOnSharedPreferenceChangeListener(this)
            val sm = applicationContext.getSystemService(Context.SENSOR_SERVICE) as? SensorManager
            sensorManager = sm
            tiltSensor = sm?.getDefaultSensor(Sensor.TYPE_GRAVITY)
                ?: sm?.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)
        }

        override fun onDestroy() {
            updateSensorRegistration(false)
            WallpaperPrefs.prefs(applicationContext)
                .unregisterOnSharedPreferenceChangeListener(this)
            stopRenderer()
            super.onDestroy()
        }

        private fun updateSensorRegistration(shouldListen: Boolean) {
            val sm = sensorManager ?: return
            val sensor = tiltSensor ?: return
            if (shouldListen && !sensorRegistered) {
                try {
                    sensorRegistered = sm.registerListener(
                        this,
                        sensor,
                        SensorManager.SENSOR_DELAY_GAME
                    )
                } catch (e: RuntimeException) {
                    Log.w(TAG, "Unable to register tilt sensor", e)
                    sensorRegistered = false
                }
            } else if (!shouldListen && sensorRegistered) {
                try {
                    sm.unregisterListener(this)
                } catch (_: RuntimeException) {
                    // Ignore teardown errors on vendor sensor HALs
                }
                sensorRegistered = false
            }
        }

        override fun onSensorChanged(event: SensorEvent?) {
            if (event == null || !visibleState) return
            val type = event.sensor?.type ?: return
            if (type != Sensor.TYPE_GRAVITY && type != Sensor.TYPE_ACCELEROMETER) return
            val values = event.values ?: return
            if (values.size < 2) return

            // Map handheld portrait tilt into normalized [-1, 1] optical parallax vector
            val rawX = (-values[0] / 7.2f).coerceIn(-1f, 1f)
            val rawY = ((values[1] - 4.8f) / 6.2f).coerceIn(-1f, 1f)
            // First-stage low-pass filter suppresses raw MEMS micro-jitter
            filteredTiltX += (rawX - filteredTiltX) * 0.16f
            filteredTiltY += (rawY - filteredTiltY) * 0.16f
            renderThread?.setGyroTilt(filteredTiltX, filteredTiltY)
        }

        override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) {
            // No-op: smooth visual parallax does not require magnetic calibration
        }

        override fun onSharedPreferenceChanged(
            sharedPreferences: SharedPreferences?,
            key: String?
        ) {
            reloadPrefs()
            renderThread?.notifyStateChanged()
        }

        private fun reloadPrefs() {
            activeTheme = WallpaperPrefs.getTheme(applicationContext)
            speedMultiplier = WallpaperPrefs.getSpeedMultiplier(applicationContext)
            touchRipplesEnabled = WallpaperPrefs.isTouchRipplesEnabled(applicationContext)
            fpsCap = WallpaperPrefs.getFpsCap(applicationContext)
        }

        override fun onSurfaceCreated(holder: SurfaceHolder) {
            super.onSurfaceCreated(holder)
            stopRenderer()
            val frame = holder.surfaceFrame
            surfaceWidth = max(1, frame.width())
            surfaceHeight = max(1, frame.height())
            val thread = ThinFilmRenderThread(holder, surfaceWidth, surfaceHeight)
            thread.setVisible(visibleState)
            thread.setGyroTilt(filteredTiltX, filteredTiltY)
            thread.start()
            renderThread = thread
            updateSensorRegistration(visibleState)
        }

        override fun onSurfaceChanged(
            holder: SurfaceHolder,
            format: Int,
            width: Int,
            height: Int
        ) {
            super.onSurfaceChanged(holder, format, width, height)
            surfaceWidth = max(1, width)
            surfaceHeight = max(1, height)
            renderThread?.resize(surfaceWidth, surfaceHeight)
        }

        override fun onSurfaceDestroyed(holder: SurfaceHolder) {
            updateSensorRegistration(false)
            stopRenderer()
            super.onSurfaceDestroyed(holder)
        }

        override fun onVisibilityChanged(visible: Boolean) {
            super.onVisibilityChanged(visible)
            visibleState = visible
            if (visible) {
                reloadPrefs()
            }
            updateSensorRegistration(visible)
            renderThread?.setVisible(visible)
        }

        override fun onOffsetsChanged(
            xOffset: Float,
            yOffset: Float,
            xOffsetStep: Float,
            yOffsetStep: Float,
            xPixelOffset: Int,
            yPixelOffset: Int
        ) {
            super.onOffsetsChanged(
                xOffset,
                yOffset,
                xOffsetStep,
                yOffsetStep,
                xPixelOffset,
                yPixelOffset
            )
            val thread = renderThread ?: return
            thread.setPageOffset(xOffset)

            val delta = abs(xOffset - lastPageOffset)
            val now = SystemClock.elapsedRealtime()
            if (touchRipplesEnabled && delta > 0.14f && now - lastOffsetRippleMs > 320L) {
                lastOffsetRippleMs = now
                val dir = if (xOffset > lastPageOffset) 0.42f else -0.42f
                thread.addRipple(dir, 0.06f, 0.72f)
            }
            lastPageOffset = xOffset
        }

        override fun onTouchEvent(event: MotionEvent) {
            super.onTouchEvent(event)
            if (!touchRipplesEnabled) return
            val thread = renderThread ?: return
            val w = max(1, surfaceWidth)
            val h = max(1, surfaceHeight)
            val minDim = minOf(w, h).toFloat().coerceAtLeast(1f)

            when (event.actionMasked) {
                MotionEvent.ACTION_DOWN, MotionEvent.ACTION_POINTER_DOWN -> {
                    val idx = event.actionIndex
                    val px = (event.getX(idx) - 0.5f * w) / (0.5f * minDim)
                    val py = ((h - event.getY(idx)) - 0.5f * h) / (0.5f * minDim)
                    thread.addRipple(px, py, 1.0f)
                    lastDragRippleMs = SystemClock.elapsedRealtime()
                }

                MotionEvent.ACTION_MOVE -> {
                    val now = SystemClock.elapsedRealtime()
                    if (now - lastDragRippleMs >= 85L) {
                        lastDragRippleMs = now
                        val px = (event.x - 0.5f * w) / (0.5f * minDim)
                        val py = ((h - event.y) - 0.5f * h) / (0.5f * minDim)
                        thread.addRipple(px, py, 0.68f)
                    }
                }
            }
        }

        private fun stopRenderer() {
            val thread = renderThread
            renderThread = null
            thread?.requestExitAndWait()
        }

        private inner class ThinFilmRenderThread(
            private val holder: SurfaceHolder,
            initialWidth: Int,
            initialHeight: Int
        ) : Thread("NewtonBlackGLThread") {

            private val lock = ReentrantLock()
            private val wakeCondition: Condition = lock.newCondition()

            @Volatile
            private var running = true
            private var visible = false
            private var width = initialWidth
            private var height = initialHeight
            private var viewportDirty = true

            private var targetPageOffset = 0.5f
            private var smoothPageOffset = 0.5f
            private var targetTiltX = 0.0f
            private var targetTiltY = 0.0f
            private var smoothTiltX = 0.0f
            private var smoothTiltY = 0.0f

            // Ring buffer of 8 interactive Marangoni ripples: (px, py, birthSimTime, intensity)
            private val rippleData = FloatArray(MAX_RIPPLES * 4)
            private var rippleCursor = 0
            private var simTime = 0.0f

            // EGL / GLES30 handles
            private var eglDisplay: EGLDisplay = EGL14.EGL_NO_DISPLAY
            private var eglContext: EGLContext = EGL14.EGL_NO_CONTEXT
            private var eglSurface: EGLSurface = EGL14.EGL_NO_SURFACE
            private var programId = 0
            private var vaoId = 0
            private var vboId = 0

            // Uniform locations
            private var locResolution = -1
            private var locTime = -1
            private var locPageOffset = -1
            private var locSpectralShift = -1
            private var locSaturationBoost = -1
            private var locBezelColor = -1
            private var locBezelEmissive = -1
            private var locCathedralFog = -1
            private var locKeyLightColor = -1
            private var locRimLightColor = -1
            private var locThemeMode = -1
            private var locGyroTilt = -1
            private var locRipples = -1

            fun setVisible(isVisible: Boolean) {
                lock.withLock {
                    visible = isVisible
                    wakeCondition.signalAll()
                }
            }

            fun resize(newW: Int, newH: Int) {
                lock.withLock {
                    width = max(1, newW)
                    height = max(1, newH)
                    viewportDirty = true
                    wakeCondition.signalAll()
                }
            }

            fun setPageOffset(offset: Float) {
                lock.withLock {
                    targetPageOffset = offset.coerceIn(0f, 1f)
                }
            }

            fun setGyroTilt(tx: Float, ty: Float) {
                lock.withLock {
                    targetTiltX = tx.coerceIn(-1f, 1f)
                    targetTiltY = ty.coerceIn(-1f, 1f)
                }
            }

            fun addRipple(px: Float, py: Float, intensity: Float) {
                lock.withLock {
                    val base = rippleCursor * 4
                    rippleData[base] = px
                    rippleData[base + 1] = py
                    rippleData[base + 2] = simTime
                    rippleData[base + 3] = intensity.coerceIn(0.15f, 1.0f)
                    rippleCursor = (rippleCursor + 1) % MAX_RIPPLES
                    wakeCondition.signalAll()
                }
            }

            fun notifyStateChanged() {
                lock.withLock {
                    wakeCondition.signalAll()
                }
            }

            fun requestExitAndWait() {
                lock.withLock {
                    running = false
                    wakeCondition.signalAll()
                }
                try {
                    join(1500L)
                } catch (_: InterruptedException) {
                    currentThread().interrupt()
                }
            }

            override fun run() {
                if (!initEgl()) {
                    releaseEgl()
                    return
                }
                if (!initGlResources()) {
                    releaseGlResources()
                    releaseEgl()
                    return
                }

                // Seed one serene opening Marangoni breath at center
                lock.withLock {
                    rippleData[0] = 0.0f
                    rippleData[1] = 0.0f
                    rippleData[2] = -0.35f
                    rippleData[3] = 0.65f
                }

                var lastTickMs = SystemClock.elapsedRealtime()
                val rippleSnapshot = FloatArray(MAX_RIPPLES * 4)

                while (running) {
                    var currentW = 1
                    var currentH = 1
                    var needsViewport = false

                    lock.withLock {
                        while (running && !visible) {
                            try {
                                wakeCondition.await()
                            } catch (_: InterruptedException) {
                                running = false
                                break
                            }
                        }
                        if (!running) {
                            currentW = 0
                        } else {
                            currentW = width
                            currentH = height
                            needsViewport = viewportDirty
                            viewportDirty = false
                        }
                    }
                    if (!running || currentW <= 0) break

                    val frameStartMs = SystemClock.elapsedRealtime()
                    val dtSec = ((frameStartMs - lastTickMs).coerceIn(1L, 100L)) / 1000.0f
                    lastTickMs = frameStartMs

                    val speed = speedMultiplier
                    var pageOff = 0.5f
                    var tiltX = 0.0f
                    var tiltY = 0.0f
                    var timeNow = 0.0f
                    lock.withLock {
                        simTime += dtSec * speed
                        if (simTime > 3600f) {
                            // Wrap simulation time well within fp16 mediump headroom & clear stale ripples
                            simTime = 0f
                            rippleData.fill(0f)
                        }
                        val pageAlpha = (dtSec * 6.5f).coerceIn(0.05f, 1.0f)
                        smoothPageOffset += (targetPageOffset - smoothPageOffset) * pageAlpha
                        val tiltAlpha = (dtSec * 7.5f).coerceIn(0.05f, 1.0f)
                        smoothTiltX += (targetTiltX - smoothTiltX) * tiltAlpha
                        smoothTiltY += (targetTiltY - smoothTiltY) * tiltAlpha
                        pageOff = smoothPageOffset
                        tiltX = smoothTiltX
                        tiltY = smoothTiltY
                        timeNow = simTime
                        System.arraycopy(rippleData, 0, rippleSnapshot, 0, rippleData.size)
                    }

                    if (needsViewport) {
                        GLES30.glViewport(0, 0, currentW, currentH)
                    }

                    drawFrame(currentW, currentH, timeNow, pageOff, tiltX, tiltY, rippleSnapshot)

                    if (!EGL14.eglSwapBuffers(eglDisplay, eglSurface)) {
                        val err = EGL14.eglGetError()
                        if (err == EGL14.EGL_CONTEXT_LOST || err == EGL14.EGL_BAD_SURFACE) {
                            Log.w(TAG, "EGL swap error 0x${err.toString(16)}; stopping frame loop")
                            break
                        }
                    }

                    // Battery-smart hard frame pacing (default 30 FPS => ~33ms)
                    val targetMs = (1000L / fpsCap.coerceIn(24, 60)).coerceAtLeast(16L)
                    val elapsedMs = SystemClock.elapsedRealtime() - frameStartMs
                    val sleepMs = targetMs - elapsedMs
                    if (sleepMs > 1L) {
                        lock.withLock {
                            if (running && visible) {
                                try {
                                    wakeCondition.await(sleepMs, TimeUnit.MILLISECONDS)
                                } catch (_: InterruptedException) {
                                    running = false
                                }
                            }
                        }
                    }
                }

                releaseGlResources()
                releaseEgl()
            }

            private fun drawFrame(
                w: Int,
                h: Int,
                time: Float,
                pageOffset: Float,
                tiltX: Float,
                tiltY: Float,
                ripples: FloatArray
            ) {
                val theme = activeTheme
                val bezel = theme.bezelLinear
                val bezelEmissive = theme.bezelEmissiveLinear
                val fog = theme.cathedralFogLinear
                val keyLight = theme.keyLightLinear
                val rimLight = theme.rimLightLinear

                val themeMode = when (theme.id) {
                    WallpaperPrefs.THEME_MURANO -> 1
                    WallpaperPrefs.THEME_KINTSUGI -> 2
                    WallpaperPrefs.THEME_OBSIDIAN -> 3
                    else -> 0
                }

                GLES30.glUseProgram(programId)
                GLES30.glUniform2f(locResolution, w.toFloat(), h.toFloat())
                GLES30.glUniform1f(locTime, time)
                GLES30.glUniform1f(locPageOffset, pageOffset)
                GLES30.glUniform1f(locSpectralShift, theme.spectralShift)
                GLES30.glUniform1f(locSaturationBoost, theme.saturationBoost)
                GLES30.glUniform3f(locBezelColor, bezel[0], bezel[1], bezel[2])
                GLES30.glUniform3f(
                    locBezelEmissive,
                    bezelEmissive[0],
                    bezelEmissive[1],
                    bezelEmissive[2]
                )
                GLES30.glUniform3f(locCathedralFog, fog[0], fog[1], fog[2])
                GLES30.glUniform3f(locKeyLightColor, keyLight[0], keyLight[1], keyLight[2])
                GLES30.glUniform3f(locRimLightColor, rimLight[0], rimLight[1], rimLight[2])
                GLES30.glUniform1i(locThemeMode, themeMode)
                GLES30.glUniform2f(locGyroTilt, tiltX, tiltY)
                GLES30.glUniform4fv(locRipples, MAX_RIPPLES, ripples, 0)

                GLES30.glBindVertexArray(vaoId)
                GLES30.glDrawArrays(GLES30.GL_TRIANGLE_STRIP, 0, 4)
                GLES30.glBindVertexArray(0)
            }

            private fun initEgl(): Boolean {
                eglDisplay = EGL14.eglGetDisplay(EGL14.EGL_DEFAULT_DISPLAY)
                if (eglDisplay == EGL14.EGL_NO_DISPLAY) return false

                val version = IntArray(2)
                if (!EGL14.eglInitialize(eglDisplay, version, 0, version, 1)) return false

                val config = chooseEglConfig(EGLExt.EGL_OPENGL_ES3_BIT_KHR)
                    ?: chooseEglConfig(EGL14.EGL_OPENGL_ES2_BIT)
                    ?: return false

                val ctxAttribs = intArrayOf(
                    EGL14.EGL_CONTEXT_CLIENT_VERSION, 3,
                    EGL14.EGL_NONE
                )
                eglContext = EGL14.eglCreateContext(
                    eglDisplay,
                    config,
                    EGL14.EGL_NO_CONTEXT,
                    ctxAttribs,
                    0
                )
                if (eglContext == EGL14.EGL_NO_CONTEXT) return false

                if (holder.surface == null || !holder.surface.isValid) return false
                val surfaceAttribs = intArrayOf(EGL14.EGL_NONE)
                eglSurface = try {
                    EGL14.eglCreateWindowSurface(eglDisplay, config, holder, surfaceAttribs, 0)
                } catch (e: IllegalArgumentException) {
                    Log.e(TAG, "Failed to create EGL window surface", e)
                    EGL14.EGL_NO_SURFACE
                }
                if (eglSurface == EGL14.EGL_NO_SURFACE) return false

                if (!EGL14.eglMakeCurrent(eglDisplay, eglSurface, eglSurface, eglContext)) {
                    return false
                }
                EGL14.eglSwapInterval(eglDisplay, 1)
                return true
            }

            private fun chooseEglConfig(renderableType: Int): EGLConfig? {
                val attribs = intArrayOf(
                    EGL14.EGL_RED_SIZE, 8,
                    EGL14.EGL_GREEN_SIZE, 8,
                    EGL14.EGL_BLUE_SIZE, 8,
                    EGL14.EGL_ALPHA_SIZE, 8,
                    EGL14.EGL_RENDERABLE_TYPE, renderableType,
                    EGL14.EGL_SURFACE_TYPE, EGL14.EGL_WINDOW_BIT,
                    EGL14.EGL_NONE
                )
                val configs = arrayOfNulls<EGLConfig>(1)
                val numConfigs = IntArray(1)
                val ok = EGL14.eglChooseConfig(
                    eglDisplay,
                    attribs,
                    0,
                    configs,
                    0,
                    1,
                    numConfigs,
                    0
                )
                return if (ok && numConfigs[0] > 0) configs[0] else null
            }

            private fun initGlResources(): Boolean {
                val vs = compileShader(GLES30.GL_VERTEX_SHADER, VERTEX_SHADER_ES3)
                if (vs == 0) return false
                val fs = compileShader(GLES30.GL_FRAGMENT_SHADER, FRAGMENT_SHADER_ES3)
                if (fs == 0) {
                    GLES30.glDeleteShader(vs)
                    return false
                }

                programId = GLES30.glCreateProgram()
                GLES30.glAttachShader(programId, vs)
                GLES30.glAttachShader(programId, fs)
                GLES30.glLinkProgram(programId)

                val linkStatus = IntArray(1)
                GLES30.glGetProgramiv(programId, GLES30.GL_LINK_STATUS, linkStatus, 0)
                GLES30.glDeleteShader(vs)
                GLES30.glDeleteShader(fs)
                if (linkStatus[0] == 0) {
                    Log.e(TAG, "Shader link error: ${GLES30.glGetProgramInfoLog(programId)}")
                    GLES30.glDeleteProgram(programId)
                    programId = 0
                    return false
                }

                locResolution = GLES30.glGetUniformLocation(programId, "uResolution")
                locTime = GLES30.glGetUniformLocation(programId, "uTime")
                locPageOffset = GLES30.glGetUniformLocation(programId, "uPageOffset")
                locSpectralShift = GLES30.glGetUniformLocation(programId, "uSpectralShift")
                locSaturationBoost = GLES30.glGetUniformLocation(programId, "uSaturationBoost")
                locBezelColor = GLES30.glGetUniformLocation(programId, "uBezelColor")
                locBezelEmissive = GLES30.glGetUniformLocation(programId, "uBezelEmissive")
                locCathedralFog = GLES30.glGetUniformLocation(programId, "uCathedralFog")
                locKeyLightColor = GLES30.glGetUniformLocation(programId, "uKeyLightColor")
                locRimLightColor = GLES30.glGetUniformLocation(programId, "uRimLightColor")
                locThemeMode = GLES30.glGetUniformLocation(programId, "uThemeMode")
                locGyroTilt = GLES30.glGetUniformLocation(programId, "uGyroTilt")
                locRipples = GLES30.glGetUniformLocation(programId, "uRipples")

                val quadVertices = floatArrayOf(
                    -1f, -1f,
                    1f, -1f,
                    -1f, 1f,
                    1f, 1f
                )
                val vboBuf = ByteBuffer.allocateDirect(quadVertices.size * 4)
                    .order(ByteOrder.nativeOrder())
                    .asFloatBuffer()
                    .put(quadVertices)
                vboBuf.position(0)

                val vaos = IntArray(1)
                val vbos = IntArray(1)
                GLES30.glGenVertexArrays(1, vaos, 0)
                GLES30.glGenBuffers(1, vbos, 0)
                vaoId = vaos[0]
                vboId = vbos[0]

                GLES30.glBindVertexArray(vaoId)
                GLES30.glBindBuffer(GLES30.GL_ARRAY_BUFFER, vboId)
                GLES30.glBufferData(
                    GLES30.GL_ARRAY_BUFFER,
                    quadVertices.size * 4,
                    vboBuf,
                    GLES30.GL_STATIC_DRAW
                )
                GLES30.glEnableVertexAttribArray(0)
                GLES30.glVertexAttribPointer(0, 2, GLES30.GL_FLOAT, false, 8, 0)
                GLES30.glBindBuffer(GLES30.GL_ARRAY_BUFFER, 0)
                GLES30.glBindVertexArray(0)

                GLES30.glDisable(GLES30.GL_DEPTH_TEST)
                GLES30.glDisable(GLES30.GL_BLEND)
                return true
            }

            private fun compileShader(type: Int, src: String): Int {
                val id = GLES30.glCreateShader(type)
                GLES30.glShaderSource(id, src)
                GLES30.glCompileShader(id)
                val status = IntArray(1)
                GLES30.glGetShaderiv(id, GLES30.GL_COMPILE_STATUS, status, 0)
                if (status[0] == 0) {
                    Log.e(TAG, "Shader compile error: ${GLES30.glGetShaderInfoLog(id)}")
                    GLES30.glDeleteShader(id)
                    return 0
                }
                return id
            }

            private fun releaseGlResources() {
                if (vboId != 0) {
                    GLES30.glDeleteBuffers(1, intArrayOf(vboId), 0)
                    vboId = 0
                }
                if (vaoId != 0) {
                    GLES30.glDeleteVertexArrays(1, intArrayOf(vaoId), 0)
                    vaoId = 0
                }
                if (programId != 0) {
                    GLES30.glDeleteProgram(programId)
                    programId = 0
                }
            }

            private fun releaseEgl() {
                if (eglDisplay != EGL14.EGL_NO_DISPLAY) {
                    EGL14.eglMakeCurrent(
                        eglDisplay,
                        EGL14.EGL_NO_SURFACE,
                        EGL14.EGL_NO_SURFACE,
                        EGL14.EGL_NO_CONTEXT
                    )
                    if (eglSurface != EGL14.EGL_NO_SURFACE) {
                        EGL14.eglDestroySurface(eglDisplay, eglSurface)
                        eglSurface = EGL14.EGL_NO_SURFACE
                    }
                    if (eglContext != EGL14.EGL_NO_CONTEXT) {
                        EGL14.eglDestroyContext(eglDisplay, eglContext)
                        eglContext = EGL14.EGL_NO_CONTEXT
                    }
                    EGL14.eglTerminate(eglDisplay)
                    eglDisplay = EGL14.EGL_NO_DISPLAY
                }
            }
        }
    }

    companion object {
        private const val TAG = "NewtonBlackWallpaper"
        private const val MAX_RIPPLES = 8

        private val VERTEX_SHADER_ES3 = """
            #version 300 es
            layout(location = 0) in vec2 aPos;
            out vec2 vUv;
            void main() {
                vUv = aPos * 0.5 + 0.5;
                gl_Position = vec4(aPos, 0.0, 1.0);
            }
        """.trimIndent()

        private val FRAGMENT_SHADER_ES3 = """
            #version 300 es
            precision mediump float;

            in vec2 vUv;
            out vec4 fragColor;

            uniform highp vec2 uResolution;
            uniform highp float uTime;
            uniform float uPageOffset;
            uniform float uSpectralShift;
            uniform float uSaturationBoost;
            uniform vec3 uBezelColor;
            uniform vec3 uBezelEmissive;
            uniform vec3 uCathedralFog;
            uniform vec3 uKeyLightColor;
            uniform vec3 uRimLightColor;
            uniform int uThemeMode; // 0=Venetian Solar, 1=Borealis Aurora, 2=Monsoon Lanterns, 3=Solar Eclipse
            uniform vec2 uGyroTilt;
            uniform highp vec4 uRipples[8];

            float hash21(vec2 p) {
                p = fract(p * vec2(127.1, 311.7));
                p += dot(p, p + 34.53);
                return fract(p.x * p.y);
            }

            float vnoise(vec2 p) {
                vec2 i = floor(p);
                vec2 f = fract(p);
                f = f * f * (3.0 - 2.0 * f);
                float a = hash21(i);
                float b = hash21(i + vec2(1.0, 0.0));
                float c = hash21(i + vec2(0.0, 1.0));
                float d = hash21(i + vec2(1.0, 1.0));
                return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
            }

            // Battery-smart 3-octave FBM for silky 30 FPS mobile performance
            float fbm(vec2 p) {
                float v = 0.0;
                float amp = 0.54;
                mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
                for (int i = 0; i < 3; i++) {
                    v += amp * vnoise(p);
                    p = rot * p * 2.02 + vec2(1.7, -2.3);
                    amp *= 0.5;
                }
                return v;
            }

            vec2 curlShimmer(vec2 p, highp float t) {
                float e = 0.05;
                vec2 drift = vec2(t * 0.14, -t * 0.11);
                float n1 = vnoise(p * 3.1 + drift);
                float n2 = vnoise(p * 3.1 + vec2(e, 0.0) + drift);
                float n3 = vnoise(p * 3.1 + vec2(0.0, e) + drift);
                return vec2(n3 - n1, -(n2 - n1)) / e;
            }

            // =================================================================
            // 4 Museum-Grade Living Sky Worlds (Backdrop + Liquid Sky Reflection)
            //   0: Sunlit Venetian Gold Conservatory (azure-teal to warm dawn)
            //   1: Emerald-Cyan Borealis Aurora Sanctuary
            //   2: Indigo Monsoon Lantern Observatory
            //   3: Astral Solar Eclipse Singularity
            // =================================================================
            vec3 sampleWorldAtmosphere(vec2 uvCoord, highp float t, int mode, float swipeBias) {
                vec2 s = uvCoord + vec2(swipeBias * 0.08, 0.0) + uGyroTilt * vec2(0.14, 0.11);
                float yGrad = clamp(s.y * 0.5 + 0.5, 0.0, 1.0);

                if (mode == 1) {
                    // BOREALIS AURORA SANCTUARY
                    vec3 sky = mix(vec3(0.025, 0.105, 0.175), vec3(0.014, 0.042, 0.115), yGrad);
                    float w1 = sin(s.x * 2.8 + t * 0.45 + sin(s.y * 2.0 - t * 0.28));
                    float w2 = cos(s.x * 2.1 - t * 0.36 + sin(s.x * 1.4));
                    float d1 = (s.y - 0.32 - w1 * 0.16) / 0.24;
                    float d2 = (s.y + 0.18 - w2 * 0.14) / 0.28;
                    float c1 = exp(-(d1 * d1));
                    float c2 = exp(-(d2 * d2));
                    vec3 aurA = mix(vec3(0.04, 0.58, 0.48), vec3(0.08, 0.44, 0.72), 0.5 + 0.5 * sin(s.x * 2.0 + t * 0.35));
                    vec3 aurB = vec3(0.28, 0.14, 0.62);
                    sky += aurA * c1 * 0.55 + aurB * c2 * 0.36;
                    return sky;
                }

                if (mode == 2) {
                    // INDIGO MONSOON LANTERN OBSERVATORY
                    vec3 sky = mix(vec3(0.065, 0.055, 0.135), vec3(0.018, 0.032, 0.095), yGrad);
                    float cloud = fbm(s * 1.6 + vec2(t * 0.06, -t * 0.03));
                    sky += vec3(0.05, 0.07, 0.15) * cloud * 0.65;
                    // Swaying warm vermilion-amber conservatory lanterns
                    vec2 l1 = s - vec2(0.46 + sin(t * 0.55) * 0.04, 0.62);
                    vec2 l2 = s - vec2(-0.52 + cos(t * 0.48) * 0.04, -0.58);
                    vec2 l3 = s - vec2(-0.38, 0.78 + sin(t * 0.62) * 0.03);
                    sky += vec3(0.88, 0.36, 0.09) * (
                        exp(-dot(l1, l1) * 5.2) * 0.52 +
                        exp(-dot(l2, l2) * 6.0) * 0.42 +
                        exp(-dot(l3, l3) * 8.0) * 0.34
                    );
                    // Subtle angled silver monsoon rain glints
                    float rainU = s.x * 16.0 + s.y * 4.0;
                    float rainStreak = pow(max(0.0, sin(rainU + vnoise(vec2(floor(rainU), t * 1.8)) * 6.28)), 22.0);
                    sky += vec3(0.28, 0.38, 0.58) * rainStreak * 0.10;
                    return sky;
                }

                if (mode == 3) {
                    // SOLAR ECLIPSE SINGULARITY
                    vec3 sky = mix(vec3(0.008, 0.010, 0.024), vec3(0.002, 0.003, 0.010), yGrad);
                    // Blazing white-gold & diamond Solar Eclipse Corona rising behind upper frame
                    vec2 ec = s - vec2(0.0, 0.68);
                    float ecR = length(ec);
                    float er1 = (ecR - 0.36) / 0.055;
                    float er2 = (ecR - 0.36) / 0.26;
                    float coronaRing = exp(-(er1 * er1));
                    float coronaGlow = exp(-(er2 * er2)) * 0.32;
                    float ecRays = 0.78 + 0.22 * sin(atan(ec.y, ec.x) * 14.0 + t * 0.45);
                    vec3 eclipseCol = mix(vec3(0.92, 0.78, 0.52), vec3(0.95, 0.97, 1.0), 0.55);
                    sky += eclipseCol * (coronaRing * 0.85 + coronaGlow) * ecRays;
                    // Subtle amethyst-silver starlight nebula band
                    float neb = fbm(s * 2.1 + vec2(t * 0.03, 0.0));
                    sky += vec3(0.08, 0.06, 0.16) * smoothstep(0.42, 0.85, neb) * 0.55;
                    return sky;
                }

                // MODE 0: SUNLIT VENETIAN GOLD CONSERVATORY (Radiant Mediterranean dawn!)
                vec3 sky = mix(vec3(0.42, 0.30, 0.18), vec3(0.045, 0.165, 0.265), smoothstep(0.0, 0.92, yGrad));
                // Warm Mediterranean sun glow + subtle diagonal cathedral sunbeam shafts
                vec2 sunPos = s - vec2(-0.34, 0.74);
                sky += vec3(0.76, 0.54, 0.24) * exp(-dot(sunPos, sunPos) * 1.45) * 0.48;
                float rayPhase = (s.x * 0.82 - s.y * 0.42) * 3.8 + t * 0.14;
                float sunShaft = pow(max(0.0, 0.5 + 0.5 * sin(rayPhase)), 3.0) * smoothstep(-0.85, 0.85, s.y);
                sky += vec3(0.68, 0.54, 0.30) * sunShaft * 0.16;
                // Soft sunlit golden bokeh clouds
                float mist = fbm(s * 1.35 + vec2(t * 0.035, -t * 0.02));
                sky += vec3(0.32, 0.24, 0.14) * smoothstep(0.45, 0.85, mist) * 0.24;
                return sky;
            }

            // Soft Gaussian-feathered conservatory skylight reflection on the wet liquid dome
            vec3 sampleLiquidSkylight(vec3 R, highp float t, int mode, float swipeBias) {
                vec2 skyUv = R.xy / (max(0.18, R.z) + 0.32);
                vec3 worldEnv = sampleWorldAtmosphere(skyUv * 0.85, t, mode, swipeBias);

                // Softly feathered dual Fresnel conservatory skylight softboxes (ZERO hard stickers!)
                vec2 p1 = skyUv - vec2(-0.26, 0.36);
                vec2 r1 = vec2(p1.x * 0.88 - p1.y * 0.47, p1.x * 0.47 + p1.y * 0.88);
                float win1 = exp(-(r1.x * r1.x * 5.2 + r1.y * r1.y * 24.0));
                float halo1 = exp(-(r1.x * r1.x * 2.2 + r1.y * r1.y * 9.0)) * 0.26;
                float mullion1 = 0.58 + 0.42 * smoothstep(0.012, 0.060, abs(r1.x - 0.16)) *
                                               smoothstep(0.012, 0.060, abs(r1.x + 0.16));

                vec2 p2 = skyUv - vec2(0.36, -0.32);
                vec2 r2 = vec2(p2.x * 0.84 + p2.y * 0.54, -p2.x * 0.54 + p2.y * 0.84);
                float win2 = exp(-(r2.x * r2.x * 7.8 + r2.y * r2.y * 32.0));

                vec3 warmWin = mix(vec3(0.95, 0.94, 0.90), uKeyLightColor, 0.38);
                vec3 coolWin = mix(vec3(0.64, 0.82, 0.98), uRimLightColor, 0.35);

                return worldEnv * 0.65 + warmWin * (win1 * 1.05 + halo1) * mullion1 + coolWin * win2 * 0.62;
            }

            // Museum-grade Pearlescent Thin-Film Optical Interference (Linear HDR, ACES-calibrated)
            // Zero loud neon RGB — silky champagne-gold, smoked amethyst, opalescent aqua & pearl-silver!
            vec3 pearlescentFilmColor(float dNm, float cosThetaView, float fresnel, float activity) {
                float nFilm = 1.333;
                float sin2Theta = max(0.0, 1.0 - cosThetaView * cosThetaView);
                float cosThetaT = sqrt(max(0.10, 1.0 - sin2Theta / (nFilm * nFilm)));
                float opd = 2.0 * nFilm * max(0.0, dNm) * cosThetaT + uSpectralShift;

                vec3 lambda = vec3(628.0, 532.0, 452.0);
                vec3 s = sin((3.14159265 * opd) / lambda);
                vec3 airy = s * s;

                float primaryFringe = 0.5 + 0.5 * cos(opd * 0.021);
                float gossamerFilament = pow(max(0.0, 0.5 + 0.5 * cos(opd * 0.070)), 6.5);

                vec3 cObsidian      = vec3(0.005, 0.008, 0.016);
                vec3 cBlack         = vec3(0.0005, 0.0005, 0.0014);
                vec3 cMercuryLow    = vec3(0.18, 0.22, 0.28);
                vec3 cPearlSilver   = vec3(0.48, 0.53, 0.60);
                vec3 cChampagneLow  = vec3(0.64, 0.46, 0.20);
                vec3 cChampagneSilk = vec3(0.90, 0.72, 0.38);
                vec3 cSmokedPlum    = vec3(0.38, 0.14, 0.42);
                vec3 cRoyalAmethyst = vec3(0.22, 0.15, 0.54);
                vec3 cOpalescentAq  = vec3(0.06, 0.32, 0.38);
                vec3 cSlateSapphire = vec3(0.025, 0.12, 0.26);

                vec3 band = cBlack;
                if (dNm < 20.0) {
                    band = mix(cBlack, cMercuryLow * 0.22, smoothstep(12.0, 20.0, dNm));
                } else if (dNm < 150.0) {
                    float t = smoothstep(20.0, 150.0, dNm);
                    band = mix(cMercuryLow, cPearlSilver, smoothstep(0.0, 0.68, t));
                    band = mix(band, cChampagneLow * 0.90, smoothstep(0.72, 1.0, t));
                } else if (dNm < 310.0) {
                    float t = smoothstep(150.0, 310.0, dNm);
                    vec3 champ = mix(cChampagneLow, cChampagneSilk, sin(t * 3.14159265) * 0.85);
                    band = mix(champ, cSmokedPlum, smoothstep(0.68, 1.0, t));
                } else if (dNm < 455.0) {
                    float t = smoothstep(310.0, 455.0, dNm);
                    vec3 ame = mix(cSmokedPlum, cRoyalAmethyst, smoothstep(0.18, 0.76, t));
                    band = mix(ame, cOpalescentAq, smoothstep(0.74, 1.0, t));
                } else {
                    float t = smoothstep(455.0, 660.0, dNm);
                    band = mix(cOpalescentAq, cSlateSapphire, t);
                }

                float fringeDepth = mix(0.36, 0.84, clamp(activity * 0.75 + fresnel * 0.55, 0.0, 1.0));
                float fringeEnv = (1.0 - fringeDepth) + fringeDepth * smoothstep(0.05, 0.95, primaryFringe);
                vec3 pearlAiry = mix(vec3(dot(airy, vec3(0.30, 0.59, 0.11))), airy, 0.74);
                vec3 spectral = mix(band, band * (0.46 + 0.96 * pearlAiry), 0.28 + activity * 0.20) * fringeEnv;

                // Gossamer pearl-white optical silk filaments along constructive crests
                spectral += mix(vec3(0.76, 0.82, 0.90), cChampagneSilk, 0.30) * gossamerFilament * (0.18 + activity * 0.32) * smoothstep(24.0, 90.0, dNm);

                float filmReflect = clamp(0.36 + fresnel * 1.05 + activity * 0.30, 0.36, 1.06);
                vec3 jewel = mix(cObsidian, spectral, filmReflect);

                float newtonCut = smoothstep(10.0, 23.0, dNm);
                jewel = mix(cBlack, jewel, newtonCut);

                float luma = dot(jewel, vec3(0.299, 0.587, 0.114));
                jewel = mix(vec3(luma), jewel, clamp(uSaturationBoost * (0.82 + activity * 0.22), 0.78, 1.12));
                return max(vec3(0.0), jewel);
            }

            vec3 acesFilmic(vec3 x) {
                const float a = 2.51;
                const float b = 0.03;
                const float c = 2.43;
                const float d = 0.59;
                const float e = 0.14;
                return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
            }

            void main() {
                float minDim = min(uResolution.x, uResolution.y);
                vec2 pScreen = (gl_FragCoord.xy - 0.5 * uResolution) / (0.5 * minDim);

                // Smooth home-screen page swipe + live gravity-sensor 3D parallax shift
                float swipeBias = (uPageOffset - 0.5) * 2.0;
                vec2 p = pScreen + vec2(swipeBias * 0.11, 0.0) + uGyroTilt * vec2(0.075, 0.060);
                float r = length(p);

                float ringInner = 0.80;
                float ringOuter = 0.915;
                float ringMid = 0.5 * (ringInner + ringOuter);
                float ringHalf = 0.5 * (ringOuter - ringInner);

                // Evaluate all 8 multi-touch Marangoni capillary wave ripples
                float rippleHeight = 0.0;
                float rippleThinNm = 0.0;
                float rippleMarangoni = 0.0;
                vec2 rippleGrad = vec2(0.0);

                for (int i = 0; i < 8; i++) {
                    vec4 rip = uRipples[i];
                    if (rip.w <= 0.001) continue;
                    float age = uTime - rip.z;
                    if (age < 0.0 || age > 3.6) continue;

                    vec2 delta = pScreen - rip.xy;
                    float d = length(delta) + 0.0001;
                    float waveR = age * 0.56;
                    float decay = exp(-age * 0.88) * rip.w;

                    float ringWidth = 0.068 + age * 0.034;
                    float dr = (d - waveR) / ringWidth;
                    float ringEnv = exp(-(dr * dr)) * decay;
                    float osc = sin((d - waveR) * 32.0 - age * 7.5);
                    float wave = ringEnv * (0.65 + 0.35 * osc);

                    // Transient smooth dark-mirror Newton Black dimple right at touch epicenter
                    float centerPocket = exp(-d * d * 24.0) * exp(-age * 1.60) * rip.w;

                    rippleHeight += wave * 0.36;
                    rippleThinNm += wave * 180.0 - centerPocket * 225.0;
                    rippleMarangoni += ringEnv * 0.85;
                    rippleGrad += (delta / d) * (-((d - waveR) / (ringWidth * ringWidth)) * wave * 0.095);
                }

                // Serene domain-warped laminar soap-film flow + gentle downhill gravity drainage
                vec2 flowP = p * 1.05 + vec2(uTime * 0.065 + swipeBias * 0.28, -uTime * 0.048) + uGyroTilt * vec2(0.28, -0.22);
                vec2 warp = vec2(
                    fbm(flowP + vec2(1.4, 2.1)),
                    fbm(flowP + vec2(-2.7, 0.9))
                ) - 0.5;

                float baseField = fbm(p * 1.25 + warp * 1.45 + vec2(0.0, uTime * 0.040));
                vec2 curl = curlShimmer(p * 1.55 + warp * 0.55, uTime);
                float swirl = curl.x * 0.72 + curl.y * 0.68;

                float radialMeniscus = smoothstep(0.18, 0.84, r) * 165.0;
                float gravitySlopeNm = dot(p, uGyroTilt) * 46.0;
                float thickNm = clamp(
                    115.0 + baseField * 410.0 + radialMeniscus * 0.52 + swirl * 24.0 + gravitySlopeNm + rippleThinNm,
                    6.0,
                    650.0
                );

                // Subtle wandering ephemeral Newton Black (<20nm) dark-mirror pocket
                vec2 voidCenter = vec2(
                    0.24 * sin(uTime * 0.24 + swipeBias * 0.7),
                    0.20 * cos(uTime * 0.19)
                );
                float voidDist = length(p - voidCenter);
                float voidBreath = 0.5 + 0.5 * sin(uTime * 0.38);
                float voidRadius = 0.075 + 0.055 * voidBreath;
                float vd = voidDist / max(0.05, voidRadius);
                float pocketDip = exp(-(vd * vd)) * 205.0 * voidBreath;
                thickNm = max(4.0, thickNm - pocketDip);

                // Taut 3D curved liquid-lens dome normal + live capillary ripple slope
                vec2 domeTilt = p * (0.44 * smoothstep(0.04, ringInner, r));
                vec3 N = normalize(vec3(
                    domeTilt.x + curl.x * 0.08 + rippleGrad.x * 0.62 + warp.x * 0.12,
                    domeTilt.y + curl.y * 0.08 + rippleGrad.y * 0.62 + warp.y * 0.12,
                    1.0
                ));
                vec3 V = normalize(vec3(
                    -p.x * 0.24 - swipeBias * 0.16 - uGyroTilt.x * 0.34,
                    -p.y * 0.24 - uGyroTilt.y * 0.28,
                    1.0
                ));
                float NdotV = clamp(dot(N, V), 0.08, 1.0);
                float fresnel = 0.055 + 0.945 * pow(max(0.0, 1.0 - NdotV), 2.9);

                float activity = clamp(abs(rippleHeight) * 2.2 + rippleMarangoni * 1.1 + length(rippleGrad) * 0.65, 0.0, 1.0);

                // Core museum-grade pearlescent optical interference
                vec3 filmCol = pearlescentFilmColor(thickNm, NdotV, fresnel, activity);
                float waveShade = clamp(0.86 + rippleHeight * 0.68 + (baseField - 0.5) * 0.24, 0.58, 1.24);
                filmCol *= waveShade;

                // Subtle smooth pearl-silver meniscus shimmer along natural <20nm pockets
                float edgeOfVoid = smoothstep(8.0, 19.0, thickNm) * (1.0 - smoothstep(19.0, 38.0, thickNm));
                filmCol += vec3(0.55, 0.64, 0.84) * edgeOfVoid * 0.34;

                // Explosive pearlescent Marangoni shimmer on touch ripples
                vec3 pearlGlow = vec3(
                    0.64 + 0.30 * sin(uTime * 2.8 + p.x * 5.5),
                    0.56 + 0.30 * sin(uTime * 2.8 + p.y * 5.5 + 2.094),
                    0.70 + 0.26 * sin(uTime * 2.8 - p.x * 5.5 + 4.188)
                );
                filmCol += pearlGlow * clamp(rippleMarangoni, 0.0, 1.2) * 0.26;

                // Act-matched living sky & soft Gaussian conservatory skylight reflection
                vec3 R = reflect(-V, N);
                vec3 skyRefl = sampleLiquidSkylight(R, uTime, uThemeMode, swipeBias);
                vec3 reflTint = mix(vec3(1.0), normalize(filmCol + vec3(0.58)), 0.14);
                vec3 glassReflect = skyRefl * reflTint * (fresnel * 1.32 + activity * 0.16);

                // Pinpoint wet-glass speculars
                vec3 L1 = normalize(vec3(0.48, 0.68, 0.95));
                vec3 L2 = normalize(vec3(-0.62, -0.38, 0.75));
                float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 190.0);
                float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 110.0);
                vec3 studioSpec = uKeyLightColor * spec1 * 0.88 + uRimLightColor * spec2 * 0.42;

                // Glossy wet inner-bezel meniscus highlight where liquid clings to ring
                float lipDist = (r - (ringInner - 0.012)) / 0.018;
                float wetLip = exp(-(lipDist * lipDist));
                vec3 filmFinal = filmCol + glassReflect + studioSpec +
                    mix(vec3(0.92, 0.95, 1.0), uKeyLightColor, 0.35) * wetLip * 0.34;

                // Discipline HDR peak
                float maxComp = max(filmFinal.r, max(filmFinal.g, filmFinal.b));
                if (maxComp > 1.22) {
                    filmFinal *= (1.22 / maxComp);
                }

                // =============================================================
                // Full-Screen Living World Atmosphere Outside the Optical Ring
                // (ZERO dead black void — radiant Venetian dawn / Aurora /
                //  Monsoon lanterns / Eclipse Corona with gentle edge vignette!)
                // =============================================================
                vec2 skyScreen = (gl_FragCoord.xy / uResolution) * 2.0 - 1.0;
                vec3 worldBg = sampleWorldAtmosphere(skyScreen, uTime, uThemeMode, swipeBias);

                // Whisper-soft pearlescent refraction halo hugging right outside the bezel
                float haloMask = exp(-max(0.0, r - ringOuter) * 3.8);
                vec3 rimCaustic = pearlescentFilmColor(thickNm * 0.85 + 40.0, 0.72, 0.38, activity);
                worldBg += rimCaustic * haloMask * 0.16;
                worldBg += pearlGlow * clamp(rippleMarangoni, 0.0, 1.0) * haloMask * 0.12;

                // Soft grounded contact shadow around the outer machined optical ring
                float bs = max(0.0, r - ringOuter) / 0.070;
                float bezelShadow = exp(-(bs * bs));
                worldBg *= (1.0 - 0.52 * bezelShadow);

                // Sculpted Machined Optical Aperture Bezel Ring (satin gold / silver / bronze / obsidian)
                float bezelDist = abs(r - ringMid) / ringHalf;
                float bezelMask = 1.0 - smoothstep(0.92, 1.06, bezelDist);

                float ang = atan(p.y, p.x);
                float brushedMicro = vnoise(vec2(ang * 56.0, r * 140.0)) - 0.5;
                float torusProfile = sqrt(max(0.0, 1.0 - min(1.0, bezelDist * bezelDist)));
                float torusSlope = clamp((r - ringMid) / ringHalf, -1.0, 1.0);
                vec2 radialDir = p / max(0.0001, r);

                vec3 bezelN = normalize(vec3(
                    radialDir * (torusSlope * 0.88),
                    max(0.20, torusProfile) + brushedMicro * 0.04
                ));
                float bDiff1 = max(dot(bezelN, L1), 0.0);
                float bDiff2 = max(dot(bezelN, L2), 0.0);
                float bSpec1 = pow(max(dot(bezelN, normalize(L1 + V)), 0.0), 86.0);
                float bSpec2 = pow(max(dot(bezelN, normalize(L2 + V)), 0.0), 38.0);

                // Precision Leica vernier micrometer graduation ticks on the machined bezel
                float tick = pow(max(0.0, cos(ang * 36.0)), 22.0) * smoothstep(0.25, 0.78, torusProfile);
                vec3 bezelCol = uBezelEmissive * 0.32
                    + uBezelColor * (0.28 + 0.74 * bDiff1 + 0.34 * bDiff2)
                    + mix(uBezelColor, uKeyLightColor, 0.68) * bSpec1 * 0.96
                    + mix(uBezelColor, uRimLightColor, 0.50) * bSpec2 * 0.44
                    + uKeyLightColor * tick * 0.16;

                // Composite: radiant sky world -> translucent liquid crystal dome -> machined bezel
                float insideAperture = 1.0 - smoothstep(ringInner - 0.008, ringInner + 0.010, r);
                // Let 14% of the living world sky peek subtly through the calm crystal center for depth!
                vec3 glassComposite = mix(worldBg * 0.45, filmFinal, 0.84 + fresnel * 0.14);
                vec3 sceneLinear = mix(worldBg, glassComposite, insideAperture);
                sceneLinear = mix(sceneLinear, bezelCol, bezelMask);

                // Soft perimeter vignette for effortless Android home-screen icon legibility
                float edgeVig = 1.0 - smoothstep(0.95, 2.35, length(pScreen));
                sceneLinear *= mix(0.72, 1.0, edgeVig);

                // ACES Filmic Tone Map + Linear -> sRGB gamma encode
                vec3 mapped = acesFilmic(sceneLinear * 1.08);
                vec3 srgb = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
                fragColor = vec4(srgb, 1.0);
            }
        """.trimIndent()
    }
}
