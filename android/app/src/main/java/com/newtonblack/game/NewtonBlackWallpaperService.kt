package com.newtonblack.game

import android.content.SharedPreferences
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
        SharedPreferences.OnSharedPreferenceChangeListener {

        private var renderThread: ThinFilmRenderThread? = null
        private var surfaceWidth: Int = 1
        private var surfaceHeight: Int = 1
        private var lastDragRippleMs: Long = 0L
        private var lastPageOffset: Float = 0.5f
        private var lastOffsetRippleMs: Long = 0L
        private var visibleState: Boolean = false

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
        }

        override fun onDestroy() {
            WallpaperPrefs.prefs(applicationContext)
                .unregisterOnSharedPreferenceChangeListener(this)
            stopRenderer()
            super.onDestroy()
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
            thread.start()
            renderThread = thread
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
            stopRenderer()
            super.onSurfaceDestroyed(holder)
        }

        override fun onVisibilityChanged(visible: Boolean) {
            super.onVisibilityChanged(visible)
            visibleState = visible
            if (visible) {
                reloadPrefs()
            }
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
                    var timeNow = 0.0f
                    lock.withLock {
                        simTime += dtSec * speed
                        if (simTime > 100000f) {
                            // Safely wrap simulation time and clear stale ripples
                            simTime = 0f
                            rippleData.fill(0f)
                        }
                        smoothPageOffset += (targetPageOffset - smoothPageOffset) *
                            (dtSec * 6.5f).coerceIn(0.05f, 1.0f)
                        pageOff = smoothPageOffset
                        timeNow = simTime
                        System.arraycopy(rippleData, 0, rippleSnapshot, 0, rippleData.size)
                    }

                    if (needsViewport) {
                        GLES30.glViewport(0, 0, currentW, currentH)
                    }

                    drawFrame(currentW, currentH, timeNow, pageOff, rippleSnapshot)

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
                ripples: FloatArray
            ) {
                val theme = activeTheme
                val bezel = theme.bezelLinear
                val bezelEmissive = theme.bezelEmissiveLinear
                val fog = theme.cathedralFogLinear
                val keyLight = theme.keyLightLinear
                val rimLight = theme.rimLightLinear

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
            precision highp float;

            in vec2 vUv;
            out vec4 fragColor;

            uniform vec2 uResolution;
            uniform float uTime;
            uniform float uPageOffset;
            uniform float uSpectralShift;
            uniform float uSaturationBoost;
            uniform vec3 uBezelColor;
            uniform vec3 uBezelEmissive;
            uniform vec3 uCathedralFog;
            uniform vec3 uKeyLightColor;
            uniform vec3 uRimLightColor;
            uniform vec4 uRipples[8];

            float hash21(vec2 p) {
                p = fract(p * vec2(123.34, 456.21));
                p += dot(p, p + 45.32);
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

            float fbm(vec2 p) {
                float v = 0.0;
                float amp = 0.52;
                mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
                for (int i = 0; i < 4; i++) {
                    v += amp * vnoise(p);
                    p = rot * p * 2.04 + vec2(1.7, -2.3);
                    amp *= 0.5;
                }
                return v;
            }

            vec2 curlShimmer(vec2 p, float t) {
                float e = 0.045;
                vec2 drift = vec2(t * 0.16, -t * 0.13);
                float n1 = vnoise(p * 3.6 + drift);
                float n2 = vnoise(p * 3.6 + vec2(e, 0.0) + drift);
                float n3 = vnoise(p * 3.6 + vec2(0.0, e) + drift);
                return vec2(n3 - n1, -(n2 - n1)) / e;
            }

            // Physically-based Airy / Newton Thin-Film Optical Interference (Linear HDR RGB)
            // Exact optical calibration shared with Newton Black WebGL2 game shader
            vec3 newtonInterferenceColor(float dNm, float cosThetaView, float fresnelSchlick) {
                float nFilm = 1.333;
                float sin2Theta = max(0.0, 1.0 - cosThetaView * cosThetaView);
                float cosThetaT = sqrt(max(0.08, 1.0 - sin2Theta / (nFilm * nFilm)));

                float opd = 2.0 * nFilm * max(0.0, dNm) * cosThetaT + uSpectralShift;

                vec3 lambda = vec3(632.0, 535.0, 456.0);
                vec3 phase = (3.14159265 * opd) / lambda;
                vec3 s = sin(phase);
                vec3 airy = s * s;

                vec3 cObsidian    = vec3(0.0045, 0.0032, 0.0115);
                vec3 cBlack       = vec3(0.0012, 0.0006, 0.0032);
                vec3 cSilverLow   = vec3(0.24, 0.31, 0.44);
                vec3 cSilverHigh  = vec3(0.42, 0.48, 0.56);
                vec3 cAmberGold   = vec3(0.86, 0.38, 0.038);
                vec3 cMoltenGold  = vec3(0.98, 0.60, 0.115);
                vec3 cMagenta     = vec3(0.68, 0.036, 0.46);
                vec3 cRoyalViolet = vec3(0.27, 0.042, 0.88);
                vec3 cEmerald     = vec3(0.010, 0.36, 0.23);
                vec3 cSapphire    = vec3(0.005, 0.19, 0.24);

                vec3 band = cBlack;
                if (dNm < 20.0) {
                    band = mix(cBlack, cSilverLow * 0.25, smoothstep(12.0, 20.0, dNm));
                } else if (dNm < 160.0) {
                    float t = smoothstep(20.0, 160.0, dNm);
                    band = mix(cSilverLow, cSilverHigh, smoothstep(0.0, 0.72, t));
                    band = mix(band, cAmberGold * 0.85, smoothstep(0.76, 1.0, t));
                } else if (dNm < 320.0) {
                    float t = smoothstep(160.0, 320.0, dNm);
                    vec3 goldCurve = mix(cAmberGold, cMoltenGold, sin(t * 3.14159265) * 0.85);
                    band = mix(goldCurve, cMagenta, smoothstep(0.68, 1.0, t));
                } else if (dNm < 460.0) {
                    float t = smoothstep(320.0, 460.0, dNm);
                    vec3 magVio = mix(cMagenta, cRoyalViolet, smoothstep(0.22, 0.78, t));
                    band = mix(magVio, cEmerald, smoothstep(0.78, 1.0, t));
                } else {
                    float t = smoothstep(460.0, 660.0, dNm);
                    band = mix(cEmerald, cSapphire, t);
                }

                float airyLuma = dot(airy, vec3(0.299, 0.587, 0.114));
                float fringeMod = 0.38 + 0.62 * smoothstep(0.08, 0.92, airyLuma);
                vec3 tintedAiry = band * (0.62 + 0.52 * airy);

                float darkroomReflect = clamp(0.44 + fresnelSchlick * 1.12, 0.44, 1.12);
                vec3 jewel = mix(cObsidian, tintedAiry * fringeMod, darkroomReflect);

                float newtonCut = smoothstep(10.0, 24.0, dNm);
                jewel = mix(cBlack, jewel, newtonCut);

                float luma = dot(jewel, vec3(0.299, 0.587, 0.114));
                jewel = mix(vec3(luma), jewel, uSaturationBoost * 1.12);
                return max(vec3(0.0), jewel);
            }

            // Narkowicz ACES Filmic Tone Mapping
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

                // Subtle home-screen page swipe parallax shift
                float swipeBias = (uPageOffset - 0.5) * 2.0;
                vec2 p = pScreen + vec2(swipeBias * 0.12, 0.0);

                float r = length(p);
                float ringInner = 0.79;
                float ringOuter = 0.915;
                float ringMid = 0.5 * (ringInner + ringOuter);
                float ringHalf = 0.5 * (ringOuter - ringInner);

                // Evaluate all 8 multi-touch Marangoni rainbow shockwave ripples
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
                    float waveR = age * 0.58;
                    float decay = exp(-age * 0.92) * rip.w;

                    // Leading Marangoni capillary ring (avoid pow(negative, 2.0) UB in GLSL ES 3.00!)
                    float ringWidth = 0.065 + age * 0.035;
                    float dr = (d - waveR) / ringWidth;
                    float ringEnv = exp(-(dr * dr)) * decay;
                    float osc = sin((d - waveR) * 34.0 - age * 8.0);
                    float wave = ringEnv * (0.65 + 0.35 * osc);

                    // Transient Newton Black thinning pocket right behind tap epicenter
                    float centerPocket = exp(-d * d * 24.0) * exp(-age * 1.65) * rip.w;

                    rippleHeight += wave * 0.32;
                    rippleThinNm += wave * 185.0 - centerPocket * 240.0;
                    rippleMarangoni += ringEnv * 0.85;
                    rippleGrad += (delta / d) * (-((d - waveR) / (ringWidth * ringWidth)) * wave * 0.085);
                }

                // Organic domain-warped soap-film thickness field (10nm .. 590nm)
                vec2 flowP = p * 1.15 + vec2(uTime * 0.075 + swipeBias * 0.32, -uTime * 0.055);
                vec2 warp = vec2(
                    fbm(flowP + vec2(1.4, 2.1)),
                    fbm(flowP + vec2(-2.7, 0.9))
                ) - 0.5;

                float baseField = fbm(p * 1.45 + warp * 1.65 + vec2(0.0, uTime * 0.045));
                vec2 curl = curlShimmer(p * 1.75 + warp * 0.65, uTime);
                float swirl = curl.x * 0.72 + curl.y * 0.68;

                // Gravity drainage gradient + meniscus thickening near copper bezel + living ripples
                float radialDrain = smoothstep(0.05, 0.82, r) * 145.0;
                float thickNm = clamp(
                    62.0 + baseField * 460.0 + radialDrain * 0.45 + swirl * 28.0 + rippleThinNm,
                    6.0,
                    650.0
                );

                // Subtle wandering ephemeral Newton Black (<20nm) obsidian pocket inside the ring
                vec2 voidCenter = vec2(
                    0.26 * sin(uTime * 0.27 + swipeBias * 0.8),
                    0.22 * cos(uTime * 0.21)
                );
                float voidDist = length(p - voidCenter);
                float voidBreath = 0.5 + 0.5 * sin(uTime * 0.42);
                float voidRadius = 0.08 + 0.065 * voidBreath;
                float pocketDip = exp(-pow(voidDist / max(0.05, voidRadius), 2.2)) * 210.0 * voidBreath;
                thickNm = max(4.0, thickNm - pocketDip);

                // Virtual 3D liquid normal & studio viewing vector tilted slightly by swipe offset
                vec3 N = normalize(vec3(
                    curl.x * 0.085 + rippleGrad.x * 0.45 + warp.x * 0.14,
                    curl.y * 0.085 + rippleGrad.y * 0.45 + warp.y * 0.14,
                    1.0
                ));
                vec3 V = normalize(vec3(-p.x * 0.26 - swipeBias * 0.18, -p.y * 0.26, 1.0));
                float NdotV = clamp(dot(N, V), 0.10, 1.0);
                float fresnel = 0.04 + 0.96 * pow(1.0 - NdotV, 4.0);

                // Core Airy / Newton thin-film color inside the central meniscus aperture
                vec3 filmCol = newtonInterferenceColor(thickNm, NdotV, fresnel);

                // Sculptural capillary shading + 68nm interferometer contour lines
                float waveShade = clamp(0.86 + rippleHeight * 0.65 + (baseField - 0.5) * 0.28, 0.58, 1.24);
                filmCol *= waveShade;

                float contourPhase = abs(fract(thickNm / 68.0 + 0.5) - 0.5) * 2.0;
                float contourLine = 1.0 - smoothstep(0.0, 0.075, contourPhase);
                filmCol += filmCol * contourLine * 0.24 * smoothstep(24.0, 82.0, thickNm);

                // Subtle silver-violet Taylor-Culick shimmer along natural <22nm Newton Black boundaries
                float edgeOfVoid = smoothstep(8.0, 20.0, thickNm) * (1.0 - smoothstep(20.0, 42.0, thickNm));
                float tcPulse = 0.65 + 0.35 * sin(uTime * 5.0 + atan(p.y, p.x) * 10.0);
                filmCol += vec3(0.45, 0.36, 0.78) * edgeOfVoid * 0.35 * tcPulse;

                // Pearlescent Marangoni shockwave rainbow shimmer on touch
                vec3 pearlJewel = vec3(
                    0.50 + 0.50 * sin(uTime * 3.0 + p.x * 6.0),
                    0.24 + 0.45 * sin(uTime * 3.0 + p.y * 6.0 + 2.094),
                    0.56 + 0.44 * sin(uTime * 3.0 - p.x * 6.0 + 4.188)
                );
                filmCol += pearlJewel * clamp(rippleMarangoni, 0.0, 1.2) * 0.28;

                // Dual studio specular reflections
                vec3 L1 = normalize(vec3(0.55, 0.72, 0.95));
                vec3 L2 = normalize(vec3(-0.68, -0.42, 0.72));
                vec3 H1 = normalize(L1 + V);
                vec3 H2 = normalize(L2 + V);
                float spec1 = pow(max(dot(N, H1), 0.0), 96.0);
                float spec2 = pow(max(dot(N, H2), 0.0), 48.0);
                vec3 studioSpec = uKeyLightColor * spec1 * 0.55 + uRimLightColor * spec2 * 0.32;
                vec3 envReflect = mix(uRimLightColor * 0.14, uKeyLightColor * 0.20, 0.5 + 0.5 * N.x) * fresnel;

                float innerLipGlow = smoothstep(ringInner - 0.09, ringInner, r);
                vec3 filmFinal = filmCol + studioSpec + envReflect + uBezelColor * innerLipGlow * 0.16;

                // Discipline HDR peak so obsidian darkroom contrast stays jewel-rich
                float maxComp = max(filmFinal.r, max(filmFinal.g, filmFinal.b));
                if (maxComp > 1.18) {
                    filmFinal *= (1.18 / maxComp);
                }

                // Deep Obsidian Cathedral Darkroom background outside the copper bezel
                float basaltGrain = vnoise(pScreen * 18.0) * 0.55 + vnoise(pScreen * 42.0) * 0.45;
                float radialVig = exp(-dot(p, p) * 0.46);
                vec3 darkroom = uCathedralFog * (0.48 + 0.85 * radialVig) * (0.86 + 0.26 * basaltGrain);

                // Refracted thin-film caustics glowing softly onto the cathedral stone outside the bezel!
                float causticFalloff = exp(-max(0.0, r - ringOuter) * 2.15);
                float causticWeb = pow(smoothstep(0.32, 0.88, fbm(p * 2.4 - warp * 1.1 + vec2(0.0, uTime * 0.06))), 2.2);
                vec3 outerCaustic = newtonInterferenceColor(thickNm * 0.88 + 45.0, 0.72, 0.35);
                darkroom += outerCaustic * causticFalloff * (0.14 + 0.26 * causticWeb);
                darkroom += pearlJewel * clamp(rippleMarangoni, 0.0, 1.0) * 0.14;

                // Soft darkroom contact shadow cast around the copper bezel
                float bs = max(0.0, r - ringOuter) / 0.075;
                float bezelShadow = exp(-(bs * bs));
                darkroom *= (1.0 - 0.58 * bezelShadow);

                // Sculpted Hammered-Copper Circular Bezel Ring (matching Atelier Theme material)
                float bezelDist = abs(r - ringMid) / ringHalf;
                float bezelMask = 1.0 - smoothstep(0.92, 1.06, bezelDist);

                float ang = atan(p.y, p.x);
                float hammerDimple = fbm(vec2(ang * 14.0, r * 38.0)) - 0.5;
                float brushedMicro = vnoise(vec2(ang * 48.0, r * 120.0)) - 0.5;
                float torusProfile = sqrt(max(0.0, 1.0 - min(1.0, bezelDist * bezelDist)));
                float torusSlope = clamp((r - ringMid) / ringHalf, -1.0, 1.0);
                vec2 radialDir = p / max(0.0001, r);

                vec3 bezelN = normalize(vec3(
                    radialDir * (torusSlope * 0.85 + hammerDimple * 0.16),
                    max(0.18, torusProfile) + brushedMicro * 0.05
                ));
                float bDiff1 = max(dot(bezelN, L1), 0.0);
                float bDiff2 = max(dot(bezelN, L2), 0.0);
                float bSpec1 = pow(max(dot(bezelN, normalize(L1 + V)), 0.0), 64.0);
                float bSpec2 = pow(max(dot(bezelN, normalize(L2 + V)), 0.0), 28.0);

                // Fine engraved alchemical tick glints around the bezel
                float tick = pow(max(0.0, cos(ang * 24.0)), 18.0) * smoothstep(0.2, 0.75, torusProfile);
                vec3 bezelCol = uBezelEmissive * 0.55
                    + uBezelColor * (0.24 + 0.76 * bDiff1 + 0.34 * bDiff2)
                    + mix(uBezelColor, uKeyLightColor, 0.65) * bSpec1 * 0.92
                    + mix(uBezelColor, uRimLightColor, 0.55) * bSpec2 * 0.46
                    + uKeyLightColor * tick * 0.14;
                bezelCol *= (0.90 + 0.18 * hammerDimple);

                // Composite: darkroom exterior -> central thin-film meniscus -> hammered metallic bezel
                float insideAperture = 1.0 - smoothstep(ringInner - 0.008, ringInner + 0.012, r);
                vec3 sceneLinear = mix(darkroom, filmFinal, insideAperture);
                sceneLinear = mix(sceneLinear, bezelCol, bezelMask);

                // Gentle screen-edge vignette for clean home-screen icon legibility
                float edgeVig = 1.0 - smoothstep(0.85, 2.25, length(pScreen));
                sceneLinear *= mix(0.66, 1.0, edgeVig);

                // ACES Filmic Tone Map + Linear -> sRGB gamma encode
                vec3 mapped = acesFilmic(sceneLinear * 1.12);
                vec3 srgb = pow(max(mapped, vec3(0.0)), vec3(1.0 / 2.2));
                fragColor = vec4(srgb, 1.0);
            }
        """.trimIndent()
    }
}
