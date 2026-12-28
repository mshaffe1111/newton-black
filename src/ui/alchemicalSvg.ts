import type { BossId, FrameShape, ReagentId, ThemeId } from '../contracts/types';

/**
 * Precision Optical Instrument Vector Sigils & Animated Gesture Micro-Glyphs.
 * 100% type-checked against canonical IDs in src/contracts/types.ts.
 * Zero stock Unicode emojis or sparkle glyphs anywhere in the UI.
 */

export const THEME_SHORT_LABELS: Record<ThemeId, string> = {
  theme_copper_atelier: 'Copper',
  theme_murano_glass: 'Murano',
  theme_kyoto_kintsugi: 'Kintsugi',
  theme_obsidian_observatory: 'Obsidian',
};

export const ICON_PRISM_ESSENCE = `
<svg class="essence-prism-icon" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true">
  <polygon points="8,1.5 13.8,8 8,14.5 2.2,8" />
  <polyline points="2.2,8 8,6.2 13.8,8" opacity="0.55" />
  <line x1="8" y1="1.5" x2="8" y2="14.5" opacity="0.45" />
</svg>
`;

export const ICON_CHECK = `
<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polyline points="3.2,8.4 6.6,11.6 12.8,4.6" />
</svg>
`;

export const ICON_ARROW_RIGHT = `
<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <line x1="3" y1="8" x2="13" y2="8" />
  <polyline points="9,4 13,8 9,12" />
</svg>
`;

export const APERTURE_PLAY_RING_SVG = `
<svg class="seal-ring-svg" viewBox="0 0 112 112" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="nbSealGold" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#fffdf4" />
      <stop offset="32%" stop-color="#f6dda1" />
      <stop offset="68%" stop-color="#c9a568" />
      <stop offset="100%" stop-color="#eef4ff" />
    </linearGradient>
    <linearGradient id="nbSealPrism" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7be8ff" />
      <stop offset="35%" stop-color="#f7e2b0" />
      <stop offset="70%" stop-color="#ff9ad8" />
      <stop offset="100%" stop-color="#7be8ff" />
    </linearGradient>
  </defs>
  <g class="seal-vernier-ring">
    <circle cx="56" cy="56" r="53.5" stroke="url(#nbSealGold)" stroke-width="1.2" opacity="0.82" />
    <circle cx="56" cy="56" r="49.5" stroke="rgba(255,255,255,0.28)" stroke-width="1" stroke-dasharray="1.8 11.15" />
    <line x1="56" y1="1.5" x2="56" y2="6.5" stroke="#fff7e2" stroke-width="1.5" stroke-linecap="round" />
    <line x1="56" y1="105.5" x2="56" y2="110.5" stroke="#fff7e2" stroke-width="1.5" stroke-linecap="round" />
    <line x1="1.5" y1="56" x2="6.5" y2="56" stroke="#fff7e2" stroke-width="1.5" stroke-linecap="round" />
    <line x1="105.5" y1="56" x2="110.5" y2="56" stroke="#fff7e2" stroke-width="1.5" stroke-linecap="round" />
  </g>
  <circle class="seal-prism-ring" cx="56" cy="56" r="45.5" stroke="url(#nbSealPrism)" stroke-width="1.85" opacity="0.92" />
  <circle cx="56" cy="56" r="41" stroke="rgba(255,255,255,0.2)" stroke-width="0.9" />
</svg>
`;

export const ICON_PLAY_CHEVRON = `
<svg class="seal-play-chevron" viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
  <polygon points="6.2,3.4 16.6,10 6.2,16.6" fill="currentColor" />
</svg>
`;

export const STAR_BURST_SVG = `
<svg class="ceremony-star-svg" viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="nbStarGold" x1="18%" y1="8%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="#fffdf4" />
      <stop offset="38%" stop-color="#f7df9e" />
      <stop offset="78%" stop-color="#d8a852" />
      <stop offset="100%" stop-color="#fcebc0" />
    </linearGradient>
  </defs>
  <path class="star-fill" d="M20 3.2 L24.6 14.2 L36.4 15.1 L27.3 22.8 L30.1 34.5 L20 28.2 L9.9 34.5 L12.7 22.8 L3.6 15.1 L15.4 14.2 Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" />
  <path class="star-facet" d="M20 8.5 L22.2 15.5 L29.2 16.2 L23.8 20.8 L25.5 27.6 L20 23.8 L14.5 27.6 L16.2 20.8 L10.8 16.2 L17.8 15.5 Z" fill="rgba(255,255,255,0.42)" />
</svg>
`;

/* =========================================================
   BESPOKE LEICA OPTICAL CALIBRATION RETICLE DIVIDER
   ========================================================= */

export const CREST_SVG_NEWTON_BLACK = `
<svg class="title-reticle-svg" viewBox="0 0 220 20" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="nbReticleLineL" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="65%" stop-color="#d8e4f5" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#7be8ff" stop-opacity="0.85" />
    </linearGradient>
    <linearGradient id="nbReticleLineR" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#f5e2c4" stop-opacity="0.85" />
      <stop offset="35%" stop-color="#d8e4f5" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="nbReticlePrism" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7be8ff" />
      <stop offset="50%" stop-color="#e9e0ff" />
      <stop offset="100%" stop-color="#f5e2c4" />
    </linearGradient>
  </defs>
  <line x1="6" y1="10" x2="94" y2="10" stroke="url(#nbReticleLineL)" stroke-width="1" />
  <line x1="126" y1="10" x2="214" y2="10" stroke="url(#nbReticleLineR)" stroke-width="1" />
  <line x1="64" y1="7" x2="64" y2="13" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
  <line x1="156" y1="7" x2="156" y2="13" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
  <polygon points="110,2.5 117.5,10 110,17.5 102.5,10" stroke="url(#nbReticlePrism)" stroke-width="1.2" fill="rgba(6, 9, 16, 0.7)" />
  <circle cx="110" cy="10" r="1.8" fill="#ffffff" />
</svg>
`;

/* =========================================================
   ANIMATED 3-VERB & ONBOARDING MICRO-GLYPHS (36x36)
   ========================================================= */

export const MICRO_SVG_DRAG = `
<svg class="verb-glyph verb-glyph-drag" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <circle class="vg-pocket" cx="11" cy="24" r="6.2" fill="rgba(5, 7, 14, 0.9)" stroke="#b59dff" stroke-width="1.3" stroke-dasharray="2.5 2" />
  <path class="vg-arc" d="M11 24 C14 14 20 11 28 12" stroke="url(#nbMicroPrism)" stroke-width="2.2" stroke-linecap="round" />
  <polyline points="24.5,8.8 28.5,12.1 24.4,15.2" stroke="#f4f7fc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  <circle class="vg-cursor" cx="28" cy="12" r="3" fill="#ffffff" />
  <defs>
    <linearGradient id="nbMicroPrism" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#b59dff" />
      <stop offset="55%" stop-color="#7be8ff" />
      <stop offset="100%" stop-color="#ffffff" />
    </linearGradient>
  </defs>
</svg>
`;

export const MICRO_SVG_POP = `
<svg class="verb-glyph verb-glyph-pop" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <circle cx="18" cy="18" r="6.5" fill="rgba(5, 7, 14, 0.92)" stroke="#ffffff" stroke-width="1.6" />
  <circle class="vg-shock" cx="18" cy="18" r="11.5" stroke="#c8a8ff" stroke-width="1.5" stroke-dasharray="3.2 2.4" />
  <line class="vg-ray" x1="18" y1="3" x2="18" y2="7.5" stroke="#7be8ff" stroke-width="1.7" stroke-linecap="round" />
  <line class="vg-ray" x1="18" y1="28.5" x2="18" y2="33" stroke="#7be8ff" stroke-width="1.7" stroke-linecap="round" />
  <line class="vg-ray" x1="3" y1="18" x2="7.5" y2="18" stroke="#ff94d8" stroke-width="1.7" stroke-linecap="round" />
  <line class="vg-ray" x1="28.5" y1="18" x2="33" y2="18" stroke="#ff94d8" stroke-width="1.7" stroke-linecap="round" />
</svg>
`;

export const MICRO_SVG_SLASH = `
<svg class="verb-glyph verb-glyph-slash" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <circle class="vg-hole" cx="18" cy="18" r="9.5" fill="rgba(5, 7, 14, 0.92)" stroke="rgba(220, 232, 255, 0.72)" stroke-width="1.5" stroke-dasharray="3.2 2.4" />
  <path class="vg-blade" d="M6.5 29.5 L15.5 20.5 L17.5 16.5 L21 19 L29.5 6.5" stroke="url(#nbMicroSlash)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  <circle class="vg-spark" cx="13.5" cy="12" r="1.4" fill="#7be8ff" />
  <circle class="vg-spark" cx="23.5" cy="24.5" r="1.4" fill="#f5e2c4" />
  <defs>
    <linearGradient id="nbMicroSlash" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7be8ff" />
      <stop offset="50%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#f5e2c4" />
    </linearGradient>
  </defs>
</svg>
`;

export const MICRO_SVG_TAP = `
<svg class="verb-glyph verb-glyph-tap" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <circle class="vg-wave-outer" cx="18" cy="18" r="13.5" stroke="#7be8ff" stroke-width="1.3" opacity="0.55" />
  <circle class="vg-wave-mid" cx="18" cy="18" r="9.2" stroke="#ff94d8" stroke-width="1.6" opacity="0.88" />
  <circle class="vg-core" cx="18" cy="18" r="4.6" fill="url(#nbMicroPearl)" stroke="#ffffff" stroke-width="1.2" />
  <defs>
    <radialGradient id="nbMicroPearl" cx="35%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="52%" stop-color="#9eeeff" />
      <stop offset="100%" stop-color="#8b6eff" />
    </radialGradient>
  </defs>
</svg>
`;

export const MICRO_SVG_LOOP = `
<svg class="verb-glyph verb-glyph-loop" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="nbMicroLoop" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#b59dff" />
      <stop offset="50%" stop-color="#7be8ff" />
      <stop offset="100%" stop-color="#f5e2c4" />
    </linearGradient>
    <radialGradient id="nbMicroBubble" cx="34%" cy="30%" r="66%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92" />
      <stop offset="45%" stop-color="#7be8ff" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#b59dff" stop-opacity="0.14" />
    </radialGradient>
  </defs>
  <path class="vg-loop-path" d="M18.5 7.5 C25 7.5 29.5 12 29.5 18 C29.5 24 24.8 28.5 18.5 28.5 C12.2 28.5 7.5 24 7.5 18 C7.5 12.6 11.4 8.4 16.6 7.7" stroke="url(#nbMicroLoop)" stroke-width="2" stroke-linecap="round" stroke-dasharray="64" />
  <g class="vg-bubble-float">
    <circle cx="18.5" cy="17.5" r="6.4" fill="url(#nbMicroBubble)" stroke="#ffffff" stroke-width="1.25" />
    <ellipse cx="16.3" cy="15.2" rx="2.1" ry="1.15" transform="rotate(-28 16.3 15.2)" fill="#ffffff" opacity="0.9" />
  </g>
</svg>
`;

const FRAME_SHAPE_PATHS: Record<FrameShape, string> = {
  circle: `
    <circle cx="20" cy="20" r="14.5" stroke-width="1.8"/>
    <circle cx="20" cy="20" r="10.2" stroke-width="1" stroke-dasharray="2.5 2.5" opacity="0.62"/>
    <line x1="20" y1="2.5" x2="20" y2="7.5" stroke-width="1.4"/>
    <line x1="20" y1="32.5" x2="20" y2="37.5" stroke-width="1.4"/>
    <line x1="2.5" y1="20" x2="7.5" y2="20" stroke-width="1.4"/>
    <line x1="32.5" y1="20" x2="37.5" y2="20" stroke-width="1.4"/>
    <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,
  hex: `
    <polygon points="20,4 33.8,12 33.8,28 20,36 6.2,28 6.2,12" stroke-width="1.8"/>
    <polygon points="20,9.5 29,14.7 29,25.3 20,30.5 11,25.3 11,14.7" stroke-width="1" opacity="0.6"/>
    <circle cx="20" cy="4" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="33.8" cy="28" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="6.2" cy="28" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="20" cy="20" r="2.1" fill="currentColor" stroke="none"/>
  `,
  crown: `
    <path d="M20 4 C23 8 27 6 30 10 C34 13 32 17 36 20 C32 23 34 27 30 30 C27 34 23 32 20 36 C17 32 13 34 10 30 C6 27 8 23 4 20 C8 17 6 13 10 10 C13 6 17 8 20 4 Z" stroke-width="1.8"/>
    <circle cx="20" cy="20" r="8.2" stroke-width="1.1" stroke-dasharray="2 2" opacity="0.65"/>
    <polygon points="20,14 22.2,18.2 26.5,20 22.2,21.8 20,26 17.8,21.8 13.5,20 17.8,18.2" fill="currentColor" stroke="none" opacity="0.88"/>
  `,
  split: `
    <circle cx="20" cy="20" r="14.5" stroke-width="1.8"/>
    <line x1="20" y1="4.5" x2="20" y2="35.5" stroke-width="1.8"/>
    <circle cx="13" cy="20" r="3" stroke-width="1.3" opacity="0.78"/>
    <circle cx="27" cy="20" r="3" stroke-width="1.3" opacity="0.78"/>
    <line x1="17" y1="12" x2="23" y2="12" stroke-width="1.3"/>
    <line x1="17" y1="28" x2="23" y2="28" stroke-width="1.3"/>
  `,
  catenoid: `
    <ellipse cx="20" cy="8.5" rx="12.5" ry="4" stroke-width="1.7"/>
    <ellipse cx="20" cy="31.5" rx="12.5" ry="4" stroke-width="1.7"/>
    <path d="M7.8 9.2 C14.2 15.5 14.2 24.5 7.8 30.8" stroke-width="1.7"/>
    <path d="M32.2 9.2 C25.8 15.5 25.8 24.5 32.2 30.8" stroke-width="1.7"/>
    <ellipse cx="20" cy="20" rx="7.2" ry="2.4" stroke-width="1.1" stroke-dasharray="2.2 2" opacity="0.7"/>
  `,
  crucible: `
    <polygon points="20,3.5 31.8,8.2 36.5,20 31.8,31.8 20,36.5 8.2,31.8 3.5,20 8.2,8.2" stroke-width="1.8"/>
    <polygon points="20,9.5 30.5,20 20,30.5 9.5,20" stroke-width="1.2" opacity="0.72"/>
    <circle cx="20" cy="20" r="3.4" stroke-width="1.4"/>
    <line x1="20" y1="3.5" x2="20" y2="9.5" stroke-width="1.2"/>
    <line x1="20" y1="30.5" x2="20" y2="36.5" stroke-width="1.2"/>
  `,
};

export function renderFrameShapeSvg(shape: FrameShape, isBoss = false): string {
  const accent = isBoss ? '#ff6f94' : '#dbe3f2';
  return `<svg class="chamber-sigil-svg" viewBox="0 0 40 40" fill="none" stroke="${accent}" color="${accent}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${FRAME_SHAPE_PATHS[shape]}</svg>`;
}

const REAGENT_PATHS: Record<ReagentId, string> = {
  reagent_cryo_glycerin: `
    <line x1="20" y1="5" x2="20" y2="35" stroke-width="1.8"/>
    <line x1="7" y1="12.5" x2="33" y2="27.5" stroke-width="1.8"/>
    <line x1="33" y1="12.5" x2="7" y2="27.5" stroke-width="1.8"/>
    <polygon points="20,13 26,16.5 26,23.5 20,27 14,23.5 14,16.5" stroke-width="1.3" opacity="0.82"/>
    <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,
  reagent_tesla_filament: `
    <circle cx="20" cy="20" r="14" stroke-width="1.1" stroke-dasharray="2.5 2.5" opacity="0.55"/>
    <polyline points="23,5 12,21 21,21 17,35 28,19 19,19 23,5" stroke-width="1.9"/>
    <circle cx="20" cy="20" r="2" fill="currentColor" stroke="none"/>
  `,
  reagent_bipolar_surfactant: `
    <circle cx="15" cy="20" r="8.5" stroke-width="1.8"/>
    <circle cx="25" cy="20" r="8.5" stroke-width="1.8"/>
    <circle cx="15" cy="20" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="25" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,
  reagent_mercury_crests: `
    <path d="M5 24 Q12 10 20 20 T35 16" stroke-width="2.1"/>
    <path d="M7 30 Q14 19 22 27 T35 24" stroke-width="1.3" opacity="0.72"/>
    <circle cx="20" cy="11" r="3" stroke-width="1.5"/>
    <line x1="20" y1="5" x2="20" y2="8" stroke-width="1.4"/>
  `,
  reagent_solar_caustic: `
    <circle cx="20" cy="20" r="6.5" stroke-width="2"/>
    <path d="M20 5 V10 M20 30 V35 M5 20 H10 M30 20 H35 M9.5 9.5 L13 13 M27 27 L30.5 30.5 M30.5 9.5 L27 13 M13 27 L9.5 30.5" stroke-width="1.7"/>
    <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,
  reagent_prism_split: `
    <polygon points="20,6 34,31 6,31" stroke-width="1.9"/>
    <line x1="4" y1="21" x2="14" y2="19" stroke-width="1.6"/>
    <line x1="26" y1="18" x2="36" y2="12" stroke-width="1.5"/>
    <line x1="27" y1="21" x2="36" y2="21" stroke-width="1.5"/>
    <line x1="26" y1="24" x2="36" y2="29" stroke-width="1.5"/>
  `,
  reagent_magnetic_pins: `
    <path d="M11 8 V21 A9 9 0 0 0 29 21 V8" stroke-width="2.2"/>
    <line x1="8" y1="12" x2="14" y2="12" stroke-width="1.6"/>
    <line x1="26" y1="12" x2="32" y2="12" stroke-width="1.6"/>
    <circle cx="20" cy="18" r="2.4" fill="currentColor" stroke="none"/>
    <path d="M16 14 Q20 10 24 14" stroke-width="1.2" opacity="0.75"/>
  `,
  reagent_harmonic_echo: `
    <path d="M5 20 C9 8 13 8 17 20 C21 32 25 32 29 20 C31 14 33 14 35 20" stroke-width="2"/>
    <path d="M5 20 C9 13 13 13 17 20 C21 27 25 27 29 20 C31 16.5 33 16.5 35 20" stroke-width="1.1" opacity="0.58"/>
    <line x1="4" y1="20" x2="36" y2="20" stroke-width="0.9" stroke-dasharray="2 2" opacity="0.55"/>
  `,
  reagent_silver_armor: `
    <path d="M20 5 L32 10 V20 C32 27.5 26.5 32.5 20 35.5 C13.5 32.5 8 27.5 8 20 V10 Z" stroke-width="1.9"/>
    <path d="M20 10 L27.5 13.2 V20 C27.5 24.8 24 28.4 20 30.5 C16 28.4 12.5 24.8 12.5 20 V13.2 Z" stroke-width="1.1" opacity="0.68"/>
    <line x1="20" y1="10" x2="20" y2="30.5" stroke-width="1.2"/>
  `,
  reagent_void_siphon: `
    <circle cx="20" cy="20" r="13.5" stroke-width="1.4" stroke-dasharray="4 2.5"/>
    <path d="M20 7 A13 13 0 0 1 32 22 M33 20 A13 13 0 0 1 18 32 M20 33 A13 13 0 0 1 8 18" stroke-width="1.7"/>
    <circle cx="20" cy="20" r="5.2" fill="currentColor" stroke="none" opacity="0.92"/>
  `,
  reagent_copper_resonance: `
    <line x1="8" y1="32" x2="32" y2="8" stroke-width="2.2"/>
    <path d="M11 17 A12 12 0 0 1 23 11" stroke-width="1.4"/>
    <path d="M17 29 A12 12 0 0 0 29 23" stroke-width="1.4"/>
    <polygon points="32,8 25,9.5 30.5,15" fill="currentColor" stroke="none"/>
  `,
  reagent_capillary_surge: `
    <polygon points="10,6 30,6 22,20 30,34 10,34 18,20" stroke-width="1.8"/>
    <line x1="14" y1="10" x2="26" y2="10" stroke-width="1.2" opacity="0.72"/>
    <circle cx="20" cy="26.5" r="2.4" fill="currentColor" stroke="none"/>
  `,
  reagent_volatile_dew: `
    <path d="M20 6 C20 6 29 17 29 23.5 A9 9 0 1 1 11 23.5 C11 17 20 6 20 6 Z" stroke-width="1.9"/>
    <polygon points="20,16 21.8,21 26.5,22.5 21.8,24 20,29 18.2,24 13.5,22.5 18.2,21" fill="currentColor" stroke="none" opacity="0.9"/>
  `,
  reagent_obsidian_edge: `
    <polygon points="20,4 33,20 20,36 7,20" stroke-width="1.9"/>
    <line x1="20" y1="4" x2="20" y2="36" stroke-width="1.5"/>
    <polygon points="20,11 27,20 20,29" fill="currentColor" stroke="none" opacity="0.55"/>
  `,
  reagent_amber_viscosity: `
    <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" stroke-width="1.9"/>
    <polygon points="20,12 26.5,15.8 26.5,24.2 20,28 13.5,24.2 13.5,15.8" stroke-width="1.3" opacity="0.78"/>
    <circle cx="20" cy="20" r="2.8" fill="currentColor" stroke="none"/>
  `,
  reagent_needle_stitch: `
    <path d="M7 20 H33 M20 7 V33" stroke-width="2.1"/>
    <circle cx="20" cy="20" r="10.5" stroke-width="1.3" stroke-dasharray="3 2.5"/>
    <circle cx="20" cy="20" r="3" fill="currentColor" stroke="none"/>
  `,
  reagent_refraction_lens: `
    <path d="M8 20 Q20 6 32 20 Q20 34 8 20 Z" stroke-width="1.9"/>
    <circle cx="20" cy="20" r="5" stroke-width="1.6"/>
    <circle cx="20" cy="20" r="1.8" fill="currentColor" stroke="none"/>
  `,
  reagent_pearl_cascade: `
    <circle cx="20" cy="12" r="4.5" stroke-width="1.8"/>
    <circle cx="12.5" cy="26" r="4.5" stroke-width="1.8"/>
    <circle cx="27.5" cy="26" r="4.5" stroke-width="1.8"/>
    <line x1="17.5" y1="16" x2="14.5" y2="21.5" stroke-width="1.2" opacity="0.75"/>
    <line x1="22.5" y1="16" x2="25.5" y2="21.5" stroke-width="1.2" opacity="0.75"/>
    <line x1="17" y1="26" x2="23" y2="26" stroke-width="1.2" opacity="0.75"/>
  `,
  reagent_meniscus_shield: `
    <circle cx="20" cy="20" r="14.2" stroke-width="2"/>
    <path d="M11 24 A10 10 0 0 1 29 24" stroke-width="1.9"/>
    <polyline points="16,17 20,12 24,17" stroke-width="1.8"/>
    <line x1="20" y1="12" x2="20" y2="24" stroke-width="1.6"/>
  `,
  reagent_quantum_rim: `
    <circle cx="20" cy="20" r="12.5" stroke-width="1.6" stroke-dasharray="2 3"/>
    <circle cx="20" cy="7.5" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="32.5" cy="20" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="20" cy="32.5" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="7.5" cy="20" r="2.2" fill="currentColor" stroke="none"/>
    <circle cx="20" cy="20" r="5.5" stroke-width="1.8"/>
  `,
  reagent_thermal_balance: `
    <circle cx="20" cy="20" r="13.5" stroke-width="1.8"/>
    <path d="M20 6.5 A6.75 6.75 0 0 1 20 20 A6.75 6.75 0 0 0 20 33.5" stroke-width="1.7"/>
    <circle cx="20" cy="13.2" r="2.1" fill="currentColor" stroke="none"/>
    <circle cx="20" cy="26.8" r="2.1" stroke-width="1.4"/>
  `,
  reagent_gilded_wake: `
    <path d="M7 29 C13 24 17 15 20 7 C23 15 27 24 33 29" stroke-width="1.9"/>
    <path d="M12 31 C16 26 18.5 20 20 14 C21.5 20 24 26 28 31" stroke-width="1.2" opacity="0.72"/>
    <circle cx="20" cy="24" r="2.8" fill="currentColor" stroke="none"/>
  `,
  reagent_catenoid_flux: `
    <polygon points="20,4 33,12 33,28 20,36 7,28 7,12" stroke-width="1.6"/>
    <line x1="12" y1="12" x2="28" y2="28" stroke-width="2"/>
    <line x1="28" y1="12" x2="12" y2="28" stroke-width="2"/>
    <circle cx="20" cy="20" r="3.2" fill="currentColor" stroke="none"/>
  `,
  reagent_zero_point: `
    <circle cx="20" cy="20" r="14" stroke-width="1.5"/>
    <polygon points="20,5 23.2,16.8 35,20 23.2,23.2 20,35 16.8,23.2 5,20 16.8,16.8" stroke-width="1.7"/>
    <circle cx="20" cy="20" r="2.8" fill="currentColor" stroke="none"/>
  `,
};

export function renderReagentSvg(id: ReagentId, size = 34, className = 'reagent-sigil-svg'): string {
  return `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${REAGENT_PATHS[id]}</svg>`;
}

const BOSS_PATHS: Record<BossId, string> = {
  boss_broodmother: `
    <circle cx="20" cy="20" r="6" stroke-width="1.9"/>
    <path d="M14 17 L6 10 M14 20 L5 20 M14 23 L6 30 M26 17 L34 10 M26 20 L35 20 M26 23 L34 30" stroke-width="1.6"/>
    <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,
  boss_helios: `
    <polygon points="20,4 25,15 36,20 25,25 20,36 15,25 4,20 15,15" stroke-width="1.7"/>
    <circle cx="20" cy="20" r="6.5" stroke-width="1.6"/>
    <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none"/>
  `,
  boss_lung: `
    <ellipse cx="20" cy="20" rx="13" ry="10.5" stroke-width="1.9"/>
    <ellipse cx="20" cy="20" rx="7.5" ry="5.5" stroke-width="1.4" stroke-dasharray="3 2"/>
    <path d="M12 10 L20 5 L28 10 M12 30 L20 35 L28 30" stroke-width="1.5"/>
  `,
  boss_sovereign: `
    <polygon points="20,4 32,20 20,36 8,20" stroke-width="1.8"/>
    <line x1="20" y1="4" x2="20" y2="36" stroke-width="1.4"/>
    <line x1="8" y1="20" x2="32" y2="20" stroke-width="1.4"/>
    <circle cx="20" cy="20" r="4" stroke-width="1.6"/>
  `,
  boss_absolute_zero: `
    <circle cx="20" cy="20" r="14" stroke-width="2" stroke-dasharray="4 2.5"/>
    <circle cx="20" cy="20" r="8.5" fill="currentColor" stroke="none" opacity="0.9"/>
    <circle cx="20" cy="20" r="4.5" fill="#06080f" stroke="none"/>
  `,
};

export function renderBossSvg(id: BossId, size = 24): string {
  return `<svg class="boss-sigil-svg" width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BOSS_PATHS[id]}</svg>`;
}

export const GESTURE_SVG_DRAG = `
<svg class="gesture-diagram-svg" viewBox="0 0 180 68" aria-hidden="true">
  <defs>
    <linearGradient id="nbWaveArc" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#9e7bff" stop-opacity="0.45"/>
      <stop offset="50%" stop-color="#7be8ff" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="1"/>
    </linearGradient>
    <radialGradient id="nbWakePocket" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#04060c" stop-opacity="0.98"/>
      <stop offset="72%" stop-color="#191636" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#b59dff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="nbThumbGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92"/>
      <stop offset="55%" stop-color="#7be8ff" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#7be8ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="42" cy="43" rx="22" ry="13" fill="url(#nbWakePocket)"/>
  <ellipse cx="42" cy="43" rx="14" ry="8" fill="#05070e" stroke="#b59dff" stroke-width="1.3" stroke-dasharray="3 2.5"/>
  <path d="M28 48 C62 12 104 12 146 31" fill="none" stroke="url(#nbWaveArc)" stroke-width="6.5" stroke-linecap="round" opacity="0.24"/>
  <path d="M28 48 C62 12 104 12 146 31" fill="none" stroke="url(#nbWaveArc)" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M138 14 C153 20 156 36 144 49" fill="none" stroke="#e2ecff" stroke-width="2.1" stroke-linecap="round"/>
  <path d="M148 18 C160 24 162 36 153 46" fill="none" stroke="#ff94d8" stroke-width="1.4" stroke-linecap="round" opacity="0.78"/>
  <polygon points="154,34 139,24 142,38" fill="#ffffff"/>
  <circle cx="136" cy="29" r="11" fill="url(#nbThumbGlow)"/>
  <circle cx="136" cy="29" r="5.8" fill="none" stroke="#ffffff" stroke-width="1.6"/>
</svg>
`;

export const GESTURE_SVG_STITCH = `
<svg class="gesture-diagram-svg" viewBox="0 0 180 68" aria-hidden="true">
  <defs>
    <radialGradient id="nbVoidHole" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#03050a"/>
      <stop offset="76%" stop-color="#0d1120"/>
      <stop offset="100%" stop-color="#9e80ff" stop-opacity="0.35"/>
    </radialGradient>
    <linearGradient id="nbPlatinumSlash" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7be8ff"/>
      <stop offset="50%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f5e2c4"/>
    </linearGradient>
  </defs>
  <circle cx="90" cy="34" r="24" fill="url(#nbVoidHole)"/>
  <circle cx="90" cy="34" r="19" fill="#05070e" stroke="#e8effc" stroke-width="1.8" stroke-dasharray="4.5 3"/>
  <circle cx="90" cy="34" r="22.5" fill="none" stroke="#b59dff" stroke-width="1.1" opacity="0.65"/>
  <path d="M32 54 L76 39 L84 30 L96 38 L104 29 L148 14" fill="none" stroke="#7be8ff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.22"/>
  <path d="M32 54 L76 39 L84 30 L96 38 L104 29 L148 14" fill="none" stroke="url(#nbPlatinumSlash)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="77" cy="24" r="2" fill="#7be8ff"/>
  <circle cx="105" cy="44" r="2" fill="#f5e2c4"/>
  <circle cx="92" cy="18" r="1.5" fill="#ffffff"/>
  <polygon points="154,12 140,12 146,23" fill="#ffffff"/>
</svg>
`;

export const GESTURE_SVG_PEARL = `
<svg class="gesture-diagram-svg" viewBox="0 0 180 68" aria-hidden="true">
  <defs>
    <radialGradient id="nbPearlCore" cx="35%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="32%" stop-color="#ffc0f5"/>
      <stop offset="68%" stop-color="#7be8ff"/>
      <stop offset="100%" stop-color="#5d42c4"/>
    </radialGradient>
    <linearGradient id="nbRainbowRing" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff94d8"/>
      <stop offset="50%" stop-color="#7be8ff"/>
      <stop offset="100%" stop-color="#f5e2c4"/>
    </linearGradient>
  </defs>
  <circle cx="90" cy="34" r="29" fill="none" stroke="url(#nbRainbowRing)" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.68"/>
  <circle cx="90" cy="34" r="21" fill="none" stroke="url(#nbRainbowRing)" stroke-width="2.2" opacity="0.92"/>
  <circle cx="90" cy="34" r="14" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.7"/>
  <line x1="90" y1="10" x2="90" y2="3" stroke="#f5e2c4" stroke-width="1.6" stroke-linecap="round"/>
  <line x1="90" y1="58" x2="90" y2="65" stroke="#f5e2c4" stroke-width="1.6" stroke-linecap="round"/>
  <line x1="56" y1="34" x2="48" y2="34" stroke="#7be8ff" stroke-width="1.6" stroke-linecap="round"/>
  <line x1="124" y1="34" x2="132" y2="34" stroke="#ff94d8" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="90" cy="34" r="9" fill="url(#nbPearlCore)" stroke="#ffffff" stroke-width="1.2"/>
  <ellipse cx="87" cy="30.5" rx="3" ry="1.8" transform="rotate(-25 87 30.5)" fill="#ffffff" opacity="0.92"/>
</svg>
`;

export const GESTURE_SVG_LOOP = `
<svg class="gesture-diagram-svg" viewBox="0 0 180 68" aria-hidden="true">
  <defs>
    <linearGradient id="nbLoopStroke" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#b59dff"/>
      <stop offset="50%" stop-color="#7be8ff"/>
      <stop offset="100%" stop-color="#f5e2c4"/>
    </linearGradient>
    <radialGradient id="nbBubbleDome" cx="35%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.88"/>
      <stop offset="40%" stop-color="#7be8ff" stop-opacity="0.3"/>
      <stop offset="78%" stop-color="#ff94d8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#b59dff" stop-opacity="0.1"/>
    </radialGradient>
  </defs>
  <ellipse cx="90" cy="49" rx="38" ry="11" fill="none" stroke="url(#nbLoopStroke)" stroke-width="2.1" stroke-dasharray="6 3.5" opacity="0.85"/>
  <path d="M52 49 C52 38 72 34 90 34 C112 34 128 40 128 49" fill="none" stroke="url(#nbLoopStroke)" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="90" cy="28" r="18.5" fill="url(#nbBubbleDome)" stroke="url(#nbLoopStroke)" stroke-width="1.8"/>
  <circle cx="84" cy="30" r="3.4" fill="#ff94d8" opacity="0.88"/>
  <circle cx="96" cy="27" r="2.8" fill="#f5e2c4" opacity="0.9"/>
  <ellipse cx="83" cy="19.5" rx="6" ry="2.6" transform="rotate(-24 83 19.5)" fill="#ffffff" opacity="0.88"/>
  <path d="M121 44 L131 48 L124 55" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
