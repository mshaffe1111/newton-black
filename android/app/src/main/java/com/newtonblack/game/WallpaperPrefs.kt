package com.newtonblack.game

import android.content.Context
import android.content.SharedPreferences
import android.graphics.Color
import kotlin.math.pow

data class AtelierThemeSpec(
    val id: String,
    val name: String,
    val tagline: String,
    val bezelHex: String,
    val bezelEmissiveHex: String,
    val cathedralFogHex: String,
    val keyLightHex: String,
    val rimLightHex: String,
    val spectralShift: Float,
    val saturationBoost: Float,
) {
    val bezelLinear: FloatArray get() = hexToLinearRgb(bezelHex)
    val bezelEmissiveLinear: FloatArray get() = hexToLinearRgb(bezelEmissiveHex)
    val cathedralFogLinear: FloatArray get() = hexToLinearRgb(cathedralFogHex)
    val keyLightLinear: FloatArray get() = hexToLinearRgb(keyLightHex)
    val rimLightLinear: FloatArray get() = hexToLinearRgb(rimLightHex)

    companion object {
        private fun srgbToLinear(c: Float): Float {
            return if (c <= 0.04045f) c / 12.92f else ((c + 0.055f) / 1.055f).pow(2.4f)
        }

        fun hexToLinearRgb(hex: String): FloatArray {
            val colorInt = Color.parseColor(hex)
            val r = Color.red(colorInt) / 255f
            val g = Color.green(colorInt) / 255f
            val b = Color.blue(colorInt) / 255f
            return floatArrayOf(srgbToLinear(r), srgbToLinear(g), srgbToLinear(b))
        }
    }
}

object WallpaperPrefs {
    const val PREFS_NAME = "newton_black_wallpaper"
    const val KEY_THEME = "active_theme"
    const val KEY_SPEED = "wave_speed"
    const val KEY_TOUCH_RIPPLES = "touch_ripples"
    const val KEY_FPS_CAP = "fps_cap"

    const val THEME_COPPER = "theme_copper_atelier"
    const val THEME_MURANO = "theme_murano_glass"
    const val THEME_KINTSUGI = "theme_kyoto_kintsugi"
    const val THEME_OBSIDIAN = "theme_obsidian_observatory"

    const val SPEED_CALM = "calm"
    const val SPEED_BALANCED = "balanced"
    const val SPEED_VIVID = "vivid"

    val ALL_THEMES: List<AtelierThemeSpec> = listOf(
        AtelierThemeSpec(
            id = THEME_COPPER,
            name = "Copper Atelier",
            tagline = "Burnished Venetian copper over candlelit cathedral basalt.",
            bezelHex = "#c97b45",
            bezelEmissiveHex = "#3d1908",
            cathedralFogHex = "#07050c",
            keyLightHex = "#ffdfb8",
            rimLightHex = "#9b6bff",
            spectralShift = 0.0f,
            saturationBoost = 1.08f,
        ),
        AtelierThemeSpec(
            id = THEME_MURANO,
            name = "Venetian Murano Glass",
            tagline = "Cobalt blown-glass rim with sunlit Adriatic refractions.",
            bezelHex = "#5698d4",
            bezelEmissiveHex = "#102b4f",
            cathedralFogHex = "#040a14",
            keyLightHex = "#d9f2ff",
            rimLightHex = "#ff82c4",
            spectralShift = 42.0f,
            saturationBoost = 1.16f,
        ),
        AtelierThemeSpec(
            id = THEME_KINTSUGI,
            name = "Kyoto Gold Kintsugi",
            tagline = "Urushi lacquer obsidian mended with molten 24-karat gold seams.",
            bezelHex = "#e8b954",
            bezelEmissiveHex = "#4d3105",
            cathedralFogHex = "#090706",
            keyLightHex = "#fff0c2",
            rimLightHex = "#ff6d4a",
            spectralShift = -34.0f,
            saturationBoost = 1.12f,
        ),
        AtelierThemeSpec(
            id = THEME_OBSIDIAN,
            name = "Obsidian Observatory",
            tagline = "Starlit blackened platinum frame suspended over deep cosmic velvet.",
            bezelHex = "#8e96b8",
            bezelEmissiveHex = "#221447",
            cathedralFogHex = "#030208",
            keyLightHex = "#e0d6ff",
            rimLightHex = "#48e5ff",
            spectralShift = 85.0f,
            saturationBoost = 1.20f,
        ),
    )

    private val THEME_MAP: Map<String, AtelierThemeSpec> = ALL_THEMES.associateBy { it.id }

    fun prefs(context: Context): SharedPreferences {
        return context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
    }

    fun getTheme(context: Context): AtelierThemeSpec {
        val id = prefs(context).getString(KEY_THEME, THEME_COPPER) ?: THEME_COPPER
        return THEME_MAP[id] ?: ALL_THEMES.first()
    }

    fun setTheme(context: Context, themeId: String) {
        val safeId = if (THEME_MAP.containsKey(themeId)) themeId else THEME_COPPER
        prefs(context).edit().putString(KEY_THEME, safeId).apply()
    }

    fun getSpeedMode(context: Context): String {
        return prefs(context).getString(KEY_SPEED, SPEED_BALANCED) ?: SPEED_BALANCED
    }

    fun getSpeedMultiplier(context: Context): Float {
        return when (getSpeedMode(context)) {
            SPEED_CALM -> 0.68f
            SPEED_VIVID -> 1.48f
            else -> 1.0f
        }
    }

    fun setSpeedMode(context: Context, mode: String) {
        val safe = when (mode) {
            SPEED_CALM, SPEED_VIVID -> mode
            else -> SPEED_BALANCED
        }
        prefs(context).edit().putString(KEY_SPEED, safe).apply()
    }

    fun isTouchRipplesEnabled(context: Context): Boolean {
        return prefs(context).getBoolean(KEY_TOUCH_RIPPLES, true)
    }

    fun setTouchRipplesEnabled(context: Context, enabled: Boolean) {
        prefs(context).edit().putBoolean(KEY_TOUCH_RIPPLES, enabled).apply()
    }

    fun getFpsCap(context: Context): Int {
        val cap = prefs(context).getInt(KEY_FPS_CAP, 30)
        return if (cap >= 45) 45 else 30
    }

    fun setFpsCap(context: Context, fps: Int) {
        val safe = if (fps >= 45) 45 else 30
        prefs(context).edit().putInt(KEY_FPS_CAP, safe).apply()
    }
}
