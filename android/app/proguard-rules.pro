# Preserve WebView JavaScript bridge methods and Live Wallpaper entry points
-keepclassmembers class com.newtonblack.game.MainActivity$NewtonAndroidBridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.newtonblack.game.NewtonBlackWallpaperService { *; }
-keep class com.newtonblack.game.WallpaperSettingsActivity { *; }
