package com.newtonblack.game

import android.content.Intent
import android.content.res.ColorStateList
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.util.TypedValue
import android.view.Gravity
import android.view.View
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.appcompat.widget.SwitchCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class WallpaperSettingsActivity : AppCompatActivity() {

    private val themeCards = mutableMapOf<String, View>()
    private val themeChecks = mutableMapOf<String, TextView>()
    private val speedButtons = mutableMapOf<String, TextView>()
    private val fpsButtons = mutableMapOf<Int, TextView>()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val bgObsidian = Color.parseColor("#07050C")
        val goldAccent = Color.parseColor("#F4A836")
        val copperAccent = Color.parseColor("#C97B45")
        val textPrimary = Color.parseColor("#F7F2E8")
        val textMuted = Color.parseColor("#A79DB5")

        val scroll = ScrollView(this).apply {
            setBackgroundColor(bgObsidian)
            isFillViewport = true
        }

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(24), dp(20), dp(28))
        }

        ViewCompat.setOnApplyWindowInsetsListener(scroll) { view, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            insets
        }

        // Header
        val kicker = TextView(this).apply {
            text = "LIVE WALLPAPER ATELIER"
            setTextColor(copperAccent)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 12f)
            typeface = Typeface.create(Typeface.SERIF, Typeface.BOLD)
            letterSpacing = 0.22f
        }
        val title = TextView(this).apply {
            text = "NEWTON BLACK"
            setTextColor(textPrimary)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 28f)
            typeface = Typeface.create(Typeface.SERIF, Typeface.BOLD)
            letterSpacing = 0.12f
            setPadding(0, dp(4), 0, dp(4))
        }
        val subtitle = TextView(this).apply {
            text = "Changes sync instantly with your OpenGL ES 3.0 thin-film wallpaper."
            setTextColor(textMuted)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 13.5f)
            setPadding(0, 0, 0, dp(22))
        }
        root.addView(kicker)
        root.addView(title)
        root.addView(subtitle)

        // Section 1: Atelier Themes
        root.addView(sectionLabel("ATELIER MATERIAL THEME"))
        for (theme in WallpaperPrefs.ALL_THEMES) {
            val card = buildThemeCard(theme)
            themeCards[theme.id] = card
            root.addView(card)
        }

        // Section 2: Wave Motion Speed
        root.addView(sectionLabel("CAPILLARY MOTION SPEED", topMarginDp = 18))
        val speedRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            layoutParams = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            ).apply { bottomMargin = dp(8) }
        }
        val speeds = listOf(
            WallpaperPrefs.SPEED_CALM to "CALM",
            WallpaperPrefs.SPEED_BALANCED to "BALANCED",
            WallpaperPrefs.SPEED_VIVID to "VIVID",
        )
        speeds.forEachIndexed { index, (mode, label) ->
            val pill = buildSegmentPill(label) {
                WallpaperPrefs.setSpeedMode(this, mode)
                refreshSelections()
            }
            val lp = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f).apply {
                if (index > 0) marginStart = dp(8)
            }
            pill.layoutParams = lp
            speedButtons[mode] = pill
            speedRow.addView(pill)
        }
        root.addView(speedRow)

        // Section 3: Touch Ripples Toggle
        root.addView(sectionLabel("INTERACTION & BATTERY", topMarginDp = 16))
        val toggleRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(16), dp(14), dp(16), dp(14))
            background = cardDrawable(selected = false)
            layoutParams = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            ).apply { bottomMargin = dp(12) }
        }
        val toggleTextCol = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
        }
        toggleTextCol.addView(TextView(this).apply {
            text = "Touch & Swipe Shockwaves"
            setTextColor(textPrimary)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 15f)
            typeface = Typeface.DEFAULT_BOLD
        })
        toggleTextCol.addView(TextView(this).apply {
            text = "Tap or drag home screen for Marangoni rainbow ripples."
            setTextColor(textMuted)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 12.5f)
            setPadding(0, dp(2), dp(8), 0)
        })
        val touchSwitch = SwitchCompat(this).apply {
            isChecked = WallpaperPrefs.isTouchRipplesEnabled(this@WallpaperSettingsActivity)
            thumbTintList = ColorStateList.valueOf(goldAccent)
            trackTintList = ColorStateList.valueOf(Color.parseColor("#3B2B4B"))
            setOnCheckedChangeListener { _, isChecked ->
                WallpaperPrefs.setTouchRipplesEnabled(this@WallpaperSettingsActivity, isChecked)
            }
        }
        toggleRow.addView(toggleTextCol)
        toggleRow.addView(touchSwitch)
        root.addView(toggleRow)

        // Section 4: Battery FPS Cap
        val fpsRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            layoutParams = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            ).apply { bottomMargin = dp(24) }
        }
        val fpsOptions = listOf(
            30 to "30 FPS • BATTERY SMART",
            45 to "45 FPS • SILKY"
        )
        fpsOptions.forEachIndexed { index, (fps, label) ->
            val pill = buildSegmentPill(label) {
                WallpaperPrefs.setFpsCap(this, fps)
                refreshSelections()
            }
            val lp = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f).apply {
                if (index > 0) marginStart = dp(8)
            }
            pill.layoutParams = lp
            fpsButtons[fps] = pill
            fpsRow.addView(pill)
        }
        root.addView(fpsRow)

        // Action Footer
        val actionsRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            layoutParams = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            )
        }
        val openGameBtn = buildActionButton("OPEN GAME", primary = false) {
            startActivity(Intent(this, MainActivity::class.java).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
            })
        }.apply {
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
        }
        val doneBtn = buildActionButton("DONE", primary = true) {
            finish()
        }.apply {
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f).apply {
                marginStart = dp(10)
            }
        }
        actionsRow.addView(openGameBtn)
        actionsRow.addView(doneBtn)
        root.addView(actionsRow)

        scroll.addView(root)
        setContentView(scroll)
        refreshSelections()
    }

    private fun buildThemeCard(theme: AtelierThemeSpec): View {
        val row = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(14), dp(13), dp(14), dp(13))
            layoutParams = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            ).apply { bottomMargin = dp(10) }
            setOnClickListener {
                WallpaperPrefs.setTheme(this@WallpaperSettingsActivity, theme.id)
                refreshSelections()
            }
        }

        val swatch = View(this).apply {
            layoutParams = LinearLayout.LayoutParams(dp(34), dp(34)).apply {
                marginEnd = dp(14)
            }
            background = GradientDrawable(
                GradientDrawable.Orientation.TL_BR,
                intArrayOf(
                    Color.parseColor(theme.bezelHex),
                    Color.parseColor(theme.rimLightHex)
                )
            ).apply {
                shape = GradientDrawable.OVAL
                setStroke(dp(2), Color.parseColor(theme.keyLightHex))
            }
        }

        val textCol = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
        }
        textCol.addView(TextView(this).apply {
            text = theme.name
            setTextColor(Color.parseColor("#F7F2E8"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 15.5f)
            typeface = Typeface.create(Typeface.SERIF, Typeface.BOLD)
        })
        textCol.addView(TextView(this).apply {
            text = theme.tagline
            setTextColor(Color.parseColor("#A79DB5"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 12.5f)
            setPadding(0, dp(2), dp(8), 0)
        })

        val checkMark = TextView(this).apply {
            text = "✦"
            setTextColor(Color.parseColor("#F4A836"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 18f)
            gravity = Gravity.CENTER
            layoutParams = LinearLayout.LayoutParams(dp(26), dp(26))
        }
        themeChecks[theme.id] = checkMark

        row.addView(swatch)
        row.addView(textCol)
        row.addView(checkMark)
        return row
    }

    private fun buildSegmentPill(label: String, onClick: () -> Unit): TextView {
        return TextView(this).apply {
            text = label
            gravity = Gravity.CENTER
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 12.5f)
            typeface = Typeface.DEFAULT_BOLD
            letterSpacing = 0.08f
            setPadding(dp(10), dp(12), dp(10), dp(12))
            setOnClickListener { onClick() }
        }
    }

    private fun buildActionButton(label: String, primary: Boolean, onClick: () -> Unit): TextView {
        return TextView(this).apply {
            text = label
            gravity = Gravity.CENTER
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 14f)
            typeface = Typeface.DEFAULT_BOLD
            letterSpacing = 0.14f
            setPadding(dp(14), dp(14), dp(14), dp(14))
            setTextColor(if (primary) Color.parseColor("#0D0906") else Color.parseColor("#F7F2E8"))
            background = GradientDrawable().apply {
                cornerRadius = dp(10).toFloat()
                if (primary) {
                    setColor(Color.parseColor("#E89B5A"))
                    setStroke(dp(1), Color.parseColor("#FFE184"))
                } else {
                    setColor(Color.parseColor("#161121"))
                    setStroke(dp(1), Color.parseColor("#473A5C"))
                }
            }
            setOnClickListener { onClick() }
        }
    }

    private fun sectionLabel(label: String, topMarginDp: Int = 0): TextView {
        return TextView(this).apply {
            text = label
            setTextColor(Color.parseColor("#C97B45"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 11.5f)
            typeface = Typeface.DEFAULT_BOLD
            letterSpacing = 0.18f
            layoutParams = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            ).apply {
                topMargin = dp(topMarginDp)
                bottomMargin = dp(10)
            }
        }
    }

    private fun cardDrawable(selected: Boolean): GradientDrawable {
        return GradientDrawable().apply {
            cornerRadius = dp(12).toFloat()
            setColor(Color.parseColor(if (selected) "#1A1326" else "#110D19"))
            setStroke(
                dp(if (selected) 2 else 1),
                Color.parseColor(if (selected) "#F4A836" else "#2B223B")
            )
        }
    }

    private fun refreshSelections() {
        val activeThemeId = WallpaperPrefs.getTheme(this).id
        for ((id, card) in themeCards) {
            val selected = id == activeThemeId
            card.background = cardDrawable(selected)
            themeChecks[id]?.visibility = if (selected) View.VISIBLE else View.INVISIBLE
        }

        val activeSpeed = WallpaperPrefs.getSpeedMode(this)
        for ((mode, pill) in speedButtons) {
            val selected = mode == activeSpeed
            pill.background = cardDrawable(selected)
            pill.setTextColor(
                Color.parseColor(if (selected) "#FFE184" else "#A79DB5")
            )
        }

        val activeFps = WallpaperPrefs.getFpsCap(this)
        for ((fps, pill) in fpsButtons) {
            val selected = fps == activeFps
            pill.background = cardDrawable(selected)
            pill.setTextColor(
                Color.parseColor(if (selected) "#FFE184" else "#A79DB5")
            )
        }
    }

    private fun dp(value: Int): Int {
        return TypedValue.applyDimension(
            TypedValue.COMPLEX_UNIT_DIP,
            value.toFloat(),
            resources.displayMetrics
        ).toInt()
    }
}
