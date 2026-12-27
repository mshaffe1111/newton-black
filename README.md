# NEWTON BLACK

**A mobile-first 3D optical thin-film physics action-tactics game & native Android OpenGL ES 3.0 Live Wallpaper.**

Your entire screen is a stretched, living iridescent soap-film membrane suspended inside a sculpted hammered-copper chamber over a candlelit obsidian optics cathedral. In real thin-film optical physics, **color literally IS thickness in nanometers** — and below `20 nm`, light cancels out completely into pitch-black **Newton Black**, right before a catastrophic **Taylor-Culick rupture** tears the membrane apart.

## Play Now
- **Mobile & Desktop 3D PWA (Android / iOS / Desktop):** [https://mshaffe1111.github.io/newton-black/](https://mshaffe1111.github.io/newton-black/)
- **Native Android App + Live Wallpaper (`.apk`):** Download `newton-black-android.apk` from [GitHub Releases (`latest-android`)](https://github.com/mshaffe1111/newton-black/releases/tag/latest-android)

## One-Thumb Mastery (Color Is Physics)
- **Drag (Hydrophobic Stylus):** Plows a blazing thick **Gold/Magenta crest** ahead of your thumb while draining a razor-thin **Silver → Newton Black** trap wake behind you.
- **Lure & Pop (`2× → 4× → 8×` Shreds):** Lure chasing 3D predators into your crackling `1.8s` Metastable Newton Black pocket — when it snaps open, the white-hot beaded rim **shatters everything caught on the lip** and refills your Surfactant Pearls.
- **Slash to Stitch:** Before that expanding black hole touches the copper frame and pops your screen, **slash straight across the hole with one thumb** to weld a Copper-Filament lightning bridge shut!
- **Tap (Surfactant Pearl):** Detonates a rainbow Marangoni surface-tension shockwave that heals thin spots, bounces threats back, and shatters Prism mirrors.

## Campaign & Endgame
- **5 Distinct Optical Acts / 25 Hand-Crafted 3D Chambers + 5 Multi-Phase 3D Bosses:**
  1. *Act I — The Copper Atelier* → **Boss: The Capillary Broodmother**
  2. *Act II — The Prismatic Conservatory* → **Boss: Helios Refract**
  3. *Act III — The Cryo-Glass Vault* → **Boss: The Glassblower's Lung**
  4. *Act IV — The Harmonic Catenoid* → **Boss: The Rival Sovereign**
  5. *Act V — The Obsidian Horizon* → **Final Boss: NEWTON BLACK (Absolute Zero)**
- **24 Physics-Bending Alchemical Reagents** drafted between chambers (every reagent alters live fluid/combat physics).
- **4 Unlockable 3D Atelier Themes:** *Copper Atelier*, *Venetian Murano Glass*, *Kyoto Gold Kintsugi*, and *Obsidian Observatory*.
- **Sovereign Ascension Endless Mode** + **Daily Seeded Chamber** + **4-Beat Playable "First Touch" Awakening** + **Visual Field Guide**.

## Native Android Live Wallpaper
Install `newton-black-android.apk` from GitHub Releases, then:
1. Open **NEWTON BLACK → Atelier → SET WALLPAPER** *(or open Android **Wallpaper & Style → Live Wallpapers → NEWTON BLACK**)*.
2. Runs a true native **Kotlin + OpenGL ES 3.0 (`EGL14` / `GLES30`)** thin-film optical interference shader directly on your Android GPU with touch-reactive Marangoni shockwaves, home-screen swipe parallax, battery-smart `30 FPS` throttling (auto-pauses when locked), and full support for all 4 Atelier Themes.

## Engineering Architecture
- **Zero 2D HTML5 Canvas (`CanvasRenderingContext2D`) anywhere** — 100% WebGL2 / Three.js PBR with custom GLSL 3D vertex-displaced thin-film interference (`2 n d cosθ`) + live refracted cathedral floor caustics + selective half-res HDR UnrealBloom + adaptive `QualityGovernor` (`60 FPS` target / `30 FPS` floor).
- **20 Sculpted Binary PBR `.glb` 3D Models** (`scripts/build-glb-assets.py` → `public/models/`).
- **42 Mastered Studio Media Assets** — 9 full-phrase stereo soundtrack movements, 12 studio Alchemist/Sovereign vocal cues, 11 physical modal acoustic foley stems, transparent sculpted astrolabe crest, and seamless 1024×1024 PBR texture maps.
- **Automated Gate Audits:** `npm test` (Bullpen & 5-Act campaign physics suite), `npm run audit:wiring` (asset, reagent, boss, banned-API & secret leak audit), and `node scripts/gpu-audit.mjs` (11-shot multi-viewport hardware GPU verification).

## Local Development
```bash
npm install
npm run dev
npm test
npm run audit:wiring
npm run build
```
