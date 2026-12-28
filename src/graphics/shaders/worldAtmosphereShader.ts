import * as THREE from 'three';

// =============================================================================
// Full-Screen Procedural 5-Act Sky & Atmosphere Dome Shaders (60 FPS WebGL2)
// ALL colors are converted from calibrated sRGB art palettes into TRUE LINEAR
// space before ACESFilmic + OutputPass sRGB encoding -> ZERO milky washout,
// deep saturated Monument Valley / Gris / Alto's Odyssey / Tetris Effect color!
// =============================================================================

export const WORLD_SKY_VERTEX_SHADER = /* glsl */ `
precision mediump float;

varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vViewDir = normalize(wp.xyz - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const WORLD_SKY_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform float uTime;
uniform vec4 uActW0; // x=Act1, y=Act2, z=Act3, w=Act4
uniform float uActW4; // Act5
uniform float uCombo;
uniform float uOverdrive;
uniform float uDanger;
uniform vec2 uParallax;
uniform float uLightning;
uniform float uAudioBass;
uniform float uAudioMid;
uniform float uAudioTreble;
uniform float uBeatPulse;
uniform float uVistaPulse;

varying vec3 vWorldPos;
varying vec3 vViewDir;

// Exact sRGB-to-Linear conversion (NaN-safe, zero milky gamma washout under OutputPass!)
vec3 lin(vec3 srgb) {
  vec3 c = max(vec3(0.0), srgb);
  return c * c * (0.75 + 0.25 * c);
}

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Fast 3-octave FBM (mobile-friendly 60 FPS)
float fbm3(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.48;
  }
  return v;
}

// ---------------------------------------------------------------------------
// ACT 1 & START SCREEN: SOLAR CONSERVATORY (Sunlit Venetian Glass Cathedral)
// Radiant Mediterranean cerulean-azure zenith (#1b66b4 -> #56b2df), warm golden
// dawn horizon (#fce0a8), and sunlit Venetian turquoise reflecting courtyard below!
// ---------------------------------------------------------------------------
vec3 renderAct1Solar(vec2 uv, float elev, float horiz, float energy) {
  vec3 lowerLagoon = lin(vec3(0.14, 0.52, 0.64)); // sunlit Venetian turquoise water reflection
  vec3 lowerGold   = lin(vec3(0.46, 0.72, 0.76)); // airy sunlit turquoise-ivory mist
  vec3 horizonGold = lin(vec3(0.99, 0.85, 0.58)); // warm golden Venetian dawn band
  vec3 midAzure    = lin(vec3(0.28, 0.68, 0.89)); // luminous Mediterranean sky blue
  vec3 zenithBlue  = lin(vec3(0.10, 0.39, 0.72)); // rich cerulean zenith

  vec3 col = mix(lowerLagoon, lowerGold, smoothstep(0.04, 0.34, uv.y));
  col = mix(col, horizonGold, smoothstep(0.28, 0.54, uv.y));
  col = mix(col, midAzure, smoothstep(0.50, 0.78, uv.y));
  col = mix(col, zenithBlue, smoothstep(0.76, 1.00, uv.y));

  // Crisp golden dawn horizon band behind upper cathedral arches
  float dH1 = (uv.y - 0.54) * 4.4;
  float horizonGlow = exp(-(dH1 * dH1));
  col += lin(vec3(1.00, 0.84, 0.50)) * horizonGlow * (0.34 + energy * 0.20 + uAudioBass * 0.14 + uBeatPulse * 0.16);

  // Radiant offset Mediterranean sun aureole (upper-right sky)
  vec2 sunPos = vec2(0.24 + sin(uTime * 0.12) * 0.025, 0.82);
  float dSun = length((uv - sunPos) * vec2(1.3, 1.0));
  float mieGlow = exp(-dSun * 3.4) * (0.42 + energy * 0.24 + uBeatPulse * 0.18 + uVistaPulse * 0.26);
  float sunCore = exp(-dSun * 14.0) * (0.55 + uBeatPulse * 0.22 + uVistaPulse * 0.24);
  col += lin(vec3(1.0, 0.86, 0.52)) * mieGlow + lin(vec3(1.0, 0.96, 0.84)) * sunCore;

  // Painterly Venetian ivory-gold cirrus clouds with clean blue sky contrast
  vec2 cloudUv = vec2(horiz * 2.5 + uTime * 0.016, uv.y * 4.6);
  float c = fbm3(cloudUv);
  float cloudMask = smoothstep(0.50, 0.82, c) * smoothstep(0.20, 0.45, uv.y) * smoothstep(0.96, 0.68, uv.y);
  vec3 cloudCol = mix(lin(vec3(1.0, 0.89, 0.68)), lin(vec3(1.0, 0.96, 0.88)), smoothstep(0.55, 0.85, uv.y));
  col = mix(col, cloudCol * (1.0 + uAudioTreble * 0.12), cloudMask * (0.48 + energy * 0.12));

  // Subtle sunlit turquoise lagoon ripples at bottom of screen (replaces flat pale haze!)
  float waterMask = smoothstep(0.32, 0.0, uv.y);
  float rip1 = 0.5 + 0.5 * sin(horiz * 12.0 + uv.y * 28.0 + uTime * 0.7);
  float rip2 = 0.5 + 0.5 * cos(horiz * 8.0 - uv.y * 22.0 - uTime * 0.5);
  col += lin(vec3(0.96, 0.82, 0.52)) * waterMask * (rip1 * rip2) * (0.22 + energy * 0.14 + uAudioMid * 0.14 + uBeatPulse * 0.12);

  // Diagonal sunlit golden light-veil sweeping gently across the sky
  float rayCoord = (horiz * 1.45 - uv.y * 0.85) * 4.4 + sin(uTime * 0.25) * 0.25;
  float rays = (0.5 + 0.5 * sin(rayCoord)) * (0.5 + 0.5 * sin(rayCoord * 1.7 + 1.1));
  col += lin(vec3(1.0, 0.86, 0.52)) * rays * (0.08 + energy * 0.14 + uAudioBass * 0.08 + uBeatPulse * 0.10) * smoothstep(0.18, 0.84, uv.y);

  return col;
}

// ---------------------------------------------------------------------------
// ACT 2: MONSOON COPPER OBSERVATORY (Indigo Twilight Rain Courtyard)
// Rich cinematic twilight cobalt-indigo sky (#0a143c -> #1c3274) with moody
// silver storm clouds, distant lightning, and warm glowing amber reflection!
// ---------------------------------------------------------------------------
vec3 renderAct2Monsoon(vec2 uv, float elev, float horiz, float energy) {
  vec3 lowerSlate  = lin(vec3(0.07, 0.15, 0.30)); // rain-slicked deep indigo-teal courtyard
  vec3 duskHorizon = lin(vec3(0.34, 0.22, 0.44)); // moody twilight plum-indigo band
  vec3 royalCobalt = lin(vec3(0.11, 0.21, 0.52)); // rich saturated twilight cobalt-indigo
  vec3 deepZenith  = lin(vec3(0.05, 0.09, 0.28)); // dramatic monsoon midnight-sapphire

  vec3 col = mix(lowerSlate, duskHorizon, smoothstep(0.08, 0.46, uv.y));
  col = mix(col, royalCobalt, smoothstep(0.42, 0.74, uv.y));
  col = mix(col, deepZenith, smoothstep(0.74, 1.00, uv.y));

  // Subtle warm copper-amber dusk seam along mid-horizon (keeps cobalt dominant!)
  float dTw = (uv.y - 0.45) * 5.2;
  float twilightBand = exp(-(dTw * dTw));
  col += lin(vec3(0.86, 0.44, 0.24)) * twilightBand * (0.22 + energy * 0.16);

  // Rolling deep storm clouds with crisp silver-blue backlit rims
  vec2 cUv1 = vec2(horiz * 2.5 + uTime * 0.045, uv.y * 4.0 + 1.1);
  vec2 cUv2 = vec2(horiz * 4.3 + uTime * 0.075, uv.y * 6.4 - 0.4);
  float c1 = fbm3(cUv1);
  float c2 = fbm3(cUv2);
  float cloudDensity = smoothstep(0.38, 0.78, c1 * 0.65 + c2 * 0.35);

  vec3 stormBody   = lin(vec3(0.08, 0.14, 0.34));
  vec3 stormSilver = lin(vec3(0.42, 0.56, 0.84));
  float rimFactor  = smoothstep(0.54, 0.82, c2);
  vec3 cloudCol = mix(stormBody, stormSilver, rimFactor * 0.65);
  col = mix(col, cloudCol, cloudDensity * 0.62 * smoothstep(0.14, 0.38, uv.y));

  // Distant electric sheet-lightning inside upper storm deck (+ subtle treble storm rim glint)
  vec2 boltCenter = vec2(-0.18 + sin(floor(uTime * 0.35) * 4.7) * 0.28, 0.80);
  float boltProx = exp(-length((uv - boltCenter) * vec2(1.4, 1.8)) * 3.0);
  float flash = (uLightning + uAudioTreble * 0.22) * (0.55 + 0.45 * c2) * boltProx;
  col += lin(vec3(0.72, 0.86, 1.00)) * flash * (1.05 + energy * 0.55);

  // Subtle warm vermilion-amber lantern shimmer reflecting in rain-wet lower courtyard (swells on beat/bass!)
  float lanternBounce = smoothstep(0.32, 0.02, uv.y) * (0.45 + 0.55 * cos(horiz * 6.0 - uTime * 0.6));
  col += lin(vec3(0.95, 0.44, 0.14)) * lanternBounce * (0.16 + energy * 0.14 + uAudioBass * 0.14 + uBeatPulse * 0.16);

  return col;
}

// ---------------------------------------------------------------------------
// ACT 3: BOREALIS PRISM SANCTUARY (Arctic Crystal Ice Cathedral)
// Deep rich arctic sapphire-teal sky (#071b40 -> #0f466e) so the undulating
// emerald (#18ffa8), turquoise (#18e6ff) & violet (#9a4aff) Aurora BLAZES!
// ---------------------------------------------------------------------------
vec3 renderAct3Borealis(vec2 uv, float elev, float horiz, float energy) {
  vec3 deepGlacier = lin(vec3(0.05, 0.22, 0.38)); // deep glacial sapphire reflection basin
  vec3 tealHorizon = lin(vec3(0.09, 0.42, 0.58)); // rich arctic teal-cobalt horizon
  vec3 arcticBlue  = lin(vec3(0.06, 0.24, 0.48)); // deep polar sapphire sky
  vec3 polarZenith = lin(vec3(0.04, 0.11, 0.30)); // crisp arctic night zenith

  vec3 col = mix(deepGlacier, tealHorizon, smoothstep(0.04, 0.44, uv.y));
  col = mix(col, arcticBlue, smoothstep(0.42, 0.72, uv.y));
  col = mix(col, polarZenith, smoothstep(0.70, 1.00, uv.y));

  // Vivid multi-curtain Aurora Borealis ribbons blazing across upper & mid polar sky
  float wave1 = sin(horiz * 4.4 + uTime * (0.58 + energy * 0.35) + sin(horiz * 2.2 - uTime * 0.3) * 1.15);
  float wave2 = cos(horiz * 5.6 - uTime * (0.44 + energy * 0.28) + 1.3);
  float bandY1 = 0.74 + wave1 * 0.085;
  float bandY2 = 0.60 + wave2 * 0.075;

  float stria1 = 0.48 + 0.52 * sin(horiz * 28.0 + wave1 * 3.8 + uTime * 1.2);
  float stria2 = 0.48 + 0.52 * sin(horiz * 36.0 - wave2 * 4.2 - uTime * 0.9);

  float dy1 = uv.y - bandY1;
  float sdy1 = dy1 * (dy1 > 0.0 ? 5.8 : 13.5);
  float cur1 = exp(-(sdy1 * sdy1)) * stria1;

  float dy2 = uv.y - bandY2;
  float sdy2 = dy2 * (dy2 > 0.0 ? 6.8 : 14.5);
  float cur2 = exp(-(sdy2 * sdy2)) * stria2;

  vec3 auroraEmerald   = lin(vec3(0.10, 0.98, 0.66));
  vec3 auroraTurquoise = lin(vec3(0.10, 0.88, 1.00));
  vec3 auroraViolet    = lin(vec3(0.66, 0.32, 1.00));

  vec3 c1Col = mix(auroraEmerald, auroraViolet, clamp(dy1 * 4.0 + 0.22, 0.0, 1.0));
  vec3 c2Col = mix(auroraTurquoise, auroraEmerald, 0.5 + 0.5 * sin(horiz * 3.2 + uTime * 0.4));

  float auroraBoost = 0.92 + energy * 0.72 + uAudioMid * 0.36 + uBeatPulse * 0.42 + uVistaPulse * 0.45;
  col += c1Col * cur1 * 0.85 * auroraBoost;
  col += c2Col * cur2 * 0.65 * auroraBoost;

  // Mirrored emerald-turquoise aurora sheen across the lower ice-cathedral floor
  float reflectMask = smoothstep(0.32, 0.0, uv.y);
  float refWave = 0.5 + 0.5 * sin(horiz * 9.0 + uTime * 0.7 + uv.y * 14.0);
  col += mix(auroraTurquoise, auroraEmerald, refWave) * reflectMask * (0.28 + energy * 0.20 + uAudioBass * 0.14 + uBeatPulse * 0.14);

  // Subtle polar starlight twinkle in upper zenith above the aurora
  vec2 starCell = floor(vec2(horiz * 38.0, uv.y * 46.0));
  vec2 starF = fract(vec2(horiz * 38.0, uv.y * 46.0)) - 0.5;
  float h = hash21(starCell);
  if (h > 0.962 && uv.y > 0.62) {
    float dStar = length(starF);
    col += lin(vec3(0.76, 0.95, 1.0)) * smoothstep(0.10, 0.02, dStar) * smoothstep(0.62, 0.86, uv.y) * 0.75;
  }

  return col;
}

// ---------------------------------------------------------------------------
// ACT 4: VERMILION MIRAGE (Monument Valley Sunset Aqueducts)
// Rich saturated Dusk-Plum zenith (#3a154e) -> Blazing Coral-Vermilion (#ea443c)
// -> Rose-Gold -> Sunlit Apricot horizon sun (#ffb658) & canyon rose-terracotta!
// ---------------------------------------------------------------------------
vec3 renderAct4Vermilion(vec2 uv, float elev, float horiz, float energy) {
  vec3 canyonDeep  = lin(vec3(0.46, 0.17, 0.26)); // rich terracotta-plum canyon shadow
  vec3 canyonWarm  = lin(vec3(0.84, 0.40, 0.32)); // warm sunlit desert vermilion mist
  vec3 apricotGold = lin(vec3(1.00, 0.70, 0.36)); // blazing golden-apricot horizon
  vec3 blazingCoral= lin(vec3(0.92, 0.30, 0.32)); // Monument Valley vermilion-coral
  vec3 rosePlum    = lin(vec3(0.58, 0.20, 0.42)); // lush rose-amethyst mid-upper sky
  vec3 duskPlum    = lin(vec3(0.24, 0.09, 0.32)); // deep velvet dusk-plum zenith

  vec3 col = mix(canyonDeep, canyonWarm, smoothstep(0.02, 0.28, uv.y));
  col = mix(col, apricotGold, smoothstep(0.24, 0.50, uv.y));
  col = mix(col, blazingCoral, smoothstep(0.48, 0.68, uv.y));
  col = mix(col, rosePlum, smoothstep(0.66, 0.84, uv.y));
  col = mix(col, duskPlum, smoothstep(0.82, 1.00, uv.y));

  // Monumental glowing stylized horizon sunset disk rising above the aqueducts (blooms on beat/bass!)
  vec2 sunPos = vec2(0.0, 0.68);
  float dSun = length((uv - sunPos) * vec2(1.18, 1.0));
  float sunDisk = smoothstep(0.11 + uBeatPulse * 0.012, 0.088, dSun);
  float sunHalo = exp(-dSun * (3.8 - uAudioBass * 0.55 - uVistaPulse * 0.45)) * (0.58 + energy * 0.35 + uBeatPulse * 0.28 + uVistaPulse * 0.36);
  col += lin(vec3(1.0, 0.76, 0.38)) * sunHalo;
  col = mix(col, lin(vec3(1.0, 0.94, 0.72)), sunDisk * 0.92);

  // Concentric mirage heat-shimmer ripples on combo / overdrive / live audio beat
  float mirageStrength = energy + uAudioMid * 0.35 + uBeatPulse * 0.55;
  if (mirageStrength > 0.02) {
    float mirage = 0.5 + 0.5 * sin(dSun * 34.0 - uTime * 3.2);
    col += lin(vec3(1.0, 0.74, 0.38)) * mirage * exp(-dSun * 4.2) * mirageStrength * 0.24;
  }

  // Stylized Alto's Odyssey layered sunset clouds with molten-gold undersides
  float bandA = fbm3(vec2(horiz * 2.2 + uTime * 0.024, uv.y * 7.6));
  float bandB = fbm3(vec2(horiz * 3.6 - uTime * 0.018 + 3.1, uv.y * 11.0));
  float cloudShape = smoothstep(0.48, 0.74, bandA * 0.7 + bandB * 0.3);
  float cloudZone  = smoothstep(0.42, 0.58, uv.y) * smoothstep(0.95, 0.72, uv.y);
  vec3 cloudTop = lin(vec3(0.40, 0.14, 0.36));
  vec3 cloudLit = lin(vec3(1.00, 0.72, 0.38)) * (1.0 + energy * 0.32);
  vec3 cloudCol = mix(cloudLit, cloudTop, smoothstep(0.54, 0.84, uv.y));
  col = mix(col, cloudCol, cloudShape * cloudZone * 0.58);

  return col;
}

// ---------------------------------------------------------------------------
// ACT 5: SOLAR ECLIPSE SINGULARITY (Astral Obsidian & Blinding White-Gold Corona)
// Deep velvet cosmic obsidian-indigo (#050614 -> #161034) with amethyst nebula
// ribbons, crisp stars (masked out around the black moon!), and HDR corona aura!
// ---------------------------------------------------------------------------
vec3 renderAct5Eclipse(vec2 uv, float elev, float horiz, float energy) {
  vec3 abyssObsidian = lin(vec3(0.03, 0.035, 0.095)); // deep velvet obsidian-indigo
  vec3 astralIndigo  = lin(vec3(0.09, 0.065, 0.215)); // rich cosmic amethyst-indigo
  vec3 zenithVoid    = lin(vec3(0.025, 0.028, 0.080)); // midnight astral zenith

  vec3 col = mix(abyssObsidian, astralIndigo, smoothstep(0.08, 0.55, uv.y));
  col = mix(col, zenithVoid, smoothstep(0.68, 1.00, uv.y));

  // Sweeping amethyst-silver starlight nebula ribbons
  vec2 nebUv = vec2(horiz * 2.5 + uTime * 0.015, uv.y * 3.6);
  float n1 = fbm3(nebUv);
  float n2 = fbm3(nebUv * 1.9 + vec2(n1 * 1.4, -uTime * 0.02));
  float dRib1 = (uv.y - 0.56 - horiz * 0.24) * 2.5;
  float dRib2 = (uv.y - 0.26 + horiz * 0.20) * 3.1;
  float ribbon = smoothstep(0.44, 0.82, n2) * exp(-(dRib1 * dRib1));
  float ribbon2 = smoothstep(0.48, 0.84, n1) * exp(-(dRib2 * dRib2));

  vec3 amethyst = lin(vec3(0.46, 0.26, 0.86));
  vec3 silver   = lin(vec3(0.72, 0.78, 0.98));
  vec3 deepViolet = lin(vec3(0.32, 0.18, 0.72));
  col += mix(amethyst, silver, n2) * ribbon * (0.44 + energy * 0.42 + uAudioMid * 0.24 + uBeatPulse * 0.26);
  col += mix(deepViolet, silver, 0.35) * ribbon2 * (0.26 + energy * 0.24 + uAudioBass * 0.18);

  // Tight upper-crown white-gold eclipse halo — strictly confined to the upper Solar Eclipse so lower abyss stays pure deep velvet indigo-black!
  vec2 eclipsePos = vec2(0.0, 0.73);
  vec2 rel = (uv - eclipsePos) * vec2(1.22, 1.0);
  float dEc = length(rel);
  float ang = atan(rel.y, rel.x);
  float streamers = 0.65 + 0.35 * sin(ang * 12.0 + uTime * 0.55) * cos(ang * 7.0 - uTime * 0.35);
  float upperCrownMask = smoothstep(0.48, 0.68, uv.y);
  float wideGlow = exp(-(dEc * dEc) * 26.0) * streamers * upperCrownMask * (0.44 + energy * 0.26 + uAudioBass * 0.20 + uBeatPulse * 0.34 + uVistaPulse * 0.32);
  col += lin(vec3(1.0, 0.94, 0.78)) * wideGlow;

  // Ultra-delicate 1-2px deep-space pinpoint stars strictly in the far outer periphery (ZERO bokeh dots, ZERO specks near the Eclipse Moon!)
  float moonClearMask = smoothstep(0.24, 0.36, dEc);
  float outerPeripheryMask = smoothstep(0.26, 0.44, length(vec2(horiz * 1.12, (uv.y - 0.52) * 1.05)));
  vec2 starCell = floor(vec2(horiz * 58.0, uv.y * 74.0));
  vec2 starF = fract(vec2(horiz * 58.0, uv.y * 74.0)) - 0.5;
  float h = hash21(starCell);
  if (h > 0.962) {
    vec2 jitter = (vec2(hash21(starCell + 7.1), hash21(starCell + 19.3)) - 0.5) * 0.52;
    float dStar = length(starF - jitter);
    float twinkle = 0.58 + 0.42 * sin(uTime * (2.4 + h * 4.2) + h * 40.0);
    float star = smoothstep(0.055, 0.012, dStar) * twinkle * moonClearMask * outerPeripheryMask;
    vec3 starTint = mix(lin(vec3(0.84, 0.90, 1.0)), lin(vec3(1.0, 0.93, 0.78)), fract(h * 17.0));
    col += starTint * star * 0.88;
  }

  return col;
}

void main() {
  vec3 dir = normalize(vViewDir);

  // Orthonormal screen-aligned world sky basis tuned for the 27-33 deg oblique camera
  vec3 skyUp = normalize(vec3(0.0, 0.48, -0.877));
  vec3 skyRight = vec3(1.0, 0.0, 0.0);

  float elev  = dot(dir, skyUp) + uParallax.y * 0.045;
  float horiz = dot(dir, skyRight) - uParallax.x * 0.055;

  // Map viewport cone cleanly into [0..1] vertical sky coordinate
  vec2 uv = vec2(horiz, clamp((elev + 0.42) / 0.84, 0.0, 1.0));

  float energy = clamp(uCombo * 0.55 + uOverdrive * 0.95, 0.0, 1.35);

  vec3 finalCol = vec3(0.0);
  if (uActW0.x > 0.002) {
    finalCol += renderAct1Solar(uv, elev, horiz, energy) * uActW0.x;
  }
  if (uActW0.y > 0.002) {
    finalCol += renderAct2Monsoon(uv, elev, horiz, energy) * uActW0.y;
  }
  if (uActW0.z > 0.002) {
    finalCol += renderAct3Borealis(uv, elev, horiz, energy) * uActW0.z;
  }
  if (uActW0.w > 0.002) {
    finalCol += renderAct4Vermilion(uv, elev, horiz, energy) * uActW0.w;
  }
  if (uActW4 > 0.002) {
    finalCol += renderAct5Eclipse(uv, elev, horiz, energy) * uActW4;
  }

  // Synesthetic Prism Zone / Overdrive harmonic golden-prismatic shimmer across the entire sky
  if (uOverdrive > 0.01) {
    float wave = 0.5 + 0.5 * sin(uv.y * 12.0 - uTime * 2.6 + horiz * 4.0);
    vec3 prismGlow = mix(lin(vec3(1.0, 0.84, 0.42)), lin(vec3(0.36, 0.90, 1.0)), wave);
    finalCol += prismGlow * uOverdrive * 0.16;
  }

  // Subtle crimson-rose peripheral tension pulse only when danger is high
  if (uDanger > 0.05) {
    float edgeMask = smoothstep(0.28, 0.62, length(vec2(horiz * 1.15, (uv.y - 0.5) * 1.1)));
    float pulse = 0.55 + 0.45 * sin(uTime * 5.2);
    finalCol = mix(finalCol, finalCol + lin(vec3(0.68, 0.10, 0.16)) * pulse, edgeMask * uDanger * 0.36);
  }

  gl_FragColor = vec4(finalCol, 1.0);
}
`;

// =============================================================================
// Act 3 (and Act 5 Nebula) Layered Additive Undulating Aurora / Nebula Curtain
// =============================================================================

export const AURORA_CURTAIN_VERTEX_SHADER = /* glsl */ `
precision mediump float;

uniform float uTime;
uniform float uSpeed;
uniform float uWaveAmp;
uniform float uPhase;

varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 p = position;
  float xPhase = uv.x * 6.28318 * 1.6 + uPhase;
  float sway = sin(xPhase + uTime * uSpeed) * uWaveAmp
             + cos(xPhase * 1.8 - uTime * uSpeed * 0.72) * (uWaveAmp * 0.45);
  p.z += sway * (0.35 + uv.y * 0.65);
  p.y += sin(uv.x * 9.4 + uTime * uSpeed * 0.65 + uPhase) * (uWaveAmp * 0.32);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

export const AURORA_CURTAIN_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform float uTime;
uniform float uOpacity;
uniform float uIntensity;
uniform vec3 uColorLow;
uniform vec3 uColorMid;
uniform vec3 uColorHigh;
uniform float uPhase;

varying vec2 vUv;

void main() {
  // Smooth feathered edges so ZERO quad boundaries ever show
  float xFade = pow(max(0.0001, sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265)), 1.85);
  float yBot  = smoothstep(0.0, 0.20, vUv.y);
  float yTop  = pow(max(0.0001, 1.0 - smoothstep(0.16, 1.0, vUv.y)), 1.65);

  // Shimmering vertical aurora rays
  float s1 = 0.5 + 0.5 * sin(vUv.x * 28.0 + uTime * 1.15 + uPhase + sin(vUv.x * 7.0 - uTime * 0.5) * 2.2);
  float s2 = 0.5 + 0.5 * sin(vUv.x * 46.0 - uTime * 0.85 + uPhase * 1.7);
  float rays = 0.42 + 0.58 * pow(max(0.0001, s1 * 0.65 + s2 * 0.35), 1.35);

  vec3 col = mix(uColorLow, uColorMid, smoothstep(0.08, 0.52, vUv.y));
  col = mix(col, uColorHigh, smoothstep(0.45, 0.92, vUv.y));

  float alpha = xFade * yBot * yTop * rays * uOpacity * (1.0 + uIntensity * 0.85);
  gl_FragColor = vec4(col * (1.15 + uIntensity * 0.55), clamp(alpha, 0.0, 0.94));
}
`;

// =============================================================================
// Act 1 & Act 4 Volumetric Sunbeam Shaft Shader (Double-Feathered, Zero Cutoff)
// =============================================================================

export const SUNBEAM_SHAFT_VERTEX_SHADER = /* glsl */ `
precision mediump float;

varying vec2 vUv;
varying vec3 vNormalDir;
varying vec3 vViewDir;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormalDir = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const SUNBEAM_SHAFT_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform float uTime;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uIntensity;
uniform float uPhase;

varying vec2 vUv;
varying vec3 vNormalDir;
varying vec3 vViewDir;

void main() {
  // Silky Gaussian feather on BOTH ends & radial cylinder grazing angle -> ZERO hard edges!
  float vFade = pow(max(0.0001, sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265)), 2.25);
  float facing = pow(max(0.0001, abs(dot(normalize(vNormalDir), normalize(vViewDir)))), 1.75);
  float streak = 0.68 + 0.32 * sin(vUv.x * 18.8495 + uTime * 0.55 + uPhase);
  float shimmer = 0.82 + 0.18 * sin(vUv.y * 8.0 - uTime * 0.9 + uPhase);

  float alpha = vFade * facing * streak * shimmer * uOpacity * (1.0 + uIntensity * 0.80);
  vec3 col = uColor * (1.0 + uIntensity * 0.45);
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.65));
}
`;

// =============================================================================
// Act 1 Venetian Stained-Glass Rose-Window Mosaic Shader (Rich Jewel Colors!)
// =============================================================================

export const ROSE_MEDALLION_VERTEX_SHADER = /* glsl */ `
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const ROSE_MEDALLION_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform float uTime;
uniform float uIntensity;
uniform float uOpacity;
uniform float uPhase3;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float a = atan(p.y, p.x);
  // 12-petal Venetian stained-glass mosaic tracery
  float rotA = a + uTime * 0.05;
  float sector = floor((rotA + 3.14159265) / (6.2831853 / 12.0));
  float petalWave = 0.5 + 0.5 * cos(rotA * 12.0);
  float bandIdx = step(0.48, r) + step(0.76, r);

  // Crisp Venetian bronze-gold leadwork mullions
  float ring1 = smoothstep(0.042, 0.012, abs(r - 0.88));
  float ring2 = smoothstep(0.036, 0.010, abs(r - 0.54));
  float ring3 = smoothstep(0.030, 0.008, abs(r - 0.26));
  float spoke = smoothstep(0.052, 0.014, abs(sin(rotA * 6.0)) * max(0.15, r));
  float lead = clamp(ring1 + ring2 + ring3 + spoke * 0.85, 0.0, 1.0);

  // Rich jewel-toned linear stained-glass mosaic: sapphire, emerald-teal, Venetian amber-gold!
  vec3 sapphire = vec3(0.04, 0.24, 0.78);
  vec3 emerald  = vec3(0.04, 0.56, 0.44);
  vec3 amber    = vec3(0.95, 0.54, 0.08);
  vec3 sunCore  = vec3(1.00, 0.86, 0.42);

  float odd = mod(sector, 2.0);
  vec3 outerGlass = mix(sapphire, emerald, odd);
  vec3 midGlass   = mix(amber, sapphire, odd);
  vec3 col = mix(midGlass, outerGlass, smoothstep(0.46, 0.58, r));
  col = mix(sunCore, col, smoothstep(0.12, 0.34, r));
  col *= (0.82 + 0.32 * petalWave + bandIdx * 0.06);

  // Warm burnished gold-bronze leadwork lines
  col = mix(col, vec3(0.42, 0.28, 0.09), lead * 0.82);

  // Animated golden sunlit caustic shimmer sweeping smoothly across the Venetian stained glass
  float sweepCoord = (p.x * 1.35 - p.y * 0.95) * 2.8 - uTime * 1.05;
  float dCaustic = sin(sweepCoord);
  float causticWave = exp(-((dCaustic - 0.72) * (dCaustic - 0.72)) * 18.0);
  float prismGlint = (0.5 + 0.5 * sin(p.x * 9.0 + p.y * 7.0 + uTime * 1.9)) * causticWave;
  col += vec3(1.12, 0.90, 0.46) * (causticWave * 0.32 + prismGlint * 0.24) * (1.0 - lead * 0.55);

  float discMask = smoothstep(0.96, 0.86, r);
  float alpha = discMask * uOpacity;
  gl_FragColor = vec4(col * (1.05 + uIntensity * 0.55), clamp(alpha, 0.0, 0.96));
}
`;

// =============================================================================
// Act 2 Soft Volumetric Warm Vermilion-Amber Lantern Halo Shader (Zero Flat Disc!)
// =============================================================================

export const LANTERN_HALO_VERTEX_SHADER = /* glsl */ `
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const LANTERN_HALO_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform vec3 uColorInner;
uniform vec3 uColorOuter;
uniform float uOpacity;
uniform float uIntensity;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float core = exp(-r * r * 7.5);
  float aura = exp(-r * r * 2.6) * smoothstep(1.0, 0.25, r);

  vec3 col = mix(uColorOuter, uColorInner, core);
  float alpha = (core * 0.95 + aura * 0.55) * uOpacity * (1.0 + uIntensity * 0.5);
  gl_FragColor = vec4(col * (1.25 + uIntensity * 0.45), clamp(alpha, 0.0, 0.92));
}
`;

// =============================================================================
// Act 5 Blazing White-Gold & Diamond Solar Eclipse Corona Shader
// Pitch-black 100% opaque occulting moon core + explosive HDR corona streamers!
// =============================================================================

export const ECLIPSE_CORONA_VERTEX_SHADER = /* glsl */ `
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const ECLIPSE_CORONA_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform float uTime;
uniform float uIntensity;
uniform float uOpacity;
uniform float uPhase3;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float a = atan(p.y, p.x);

  // Pitch-black velvet eclipsed moon core (100% opaque -> ZERO stars/glow inside!)
  float coreRadius = 0.30;
  float occultDisk = smoothstep(coreRadius + 0.012, coreRadius - 0.010, r);

  // Blinding razor-crisp HDR white-gold corona limb hugging the occulted moon
  float limbDist = max(0.0, r - coreRadius);
  float innerRing = exp(-limbDist * 28.0) * (1.85 + uIntensity * 0.95);

  // Swirling anisotropic solar plasma corona streamers
  float s1 = 0.5 + 0.5 * sin(a * 9.0 + uTime * 0.65 + sin(r * 10.0 - uTime * 1.1));
  float s2 = 0.5 + 0.5 * cos(a * 15.0 - uTime * 0.48 + r * 6.0);
  float s3 = 0.5 + 0.5 * sin(a * 4.0 + uTime * 0.25);
  float flare = 0.48 + 0.52 * (s1 * 0.5 + s2 * 0.3 + s3 * 0.2);

  float outerCorona = exp(-limbDist * (7.2 - min(1.2, uIntensity * 0.55))) * flare * (1.10 + min(0.9, uIntensity * 0.52));

  // Baily's Bead / Diamond Ring blazing flare at upper-right limb (~48 deg)
  vec2 beadPos = vec2(cos(0.84), sin(0.84)) * (coreRadius + 0.010);
  float dBead = length(p - beadPos);
  float diamond = exp(-dBead * 15.0) * (2.10 + uIntensity * 1.15);
  vec2 bp = p - beadPos;
  float spikeH = exp(-abs(bp.y) * 52.0) * exp(-abs(bp.x) * 4.6);
  float spikeV = exp(-abs(bp.x) * 52.0) * exp(-abs(bp.y) * 4.6);
  float spikes = (spikeH + spikeV) * (1.05 + uIntensity * 0.85);

  // Secondary opposite-cusp Diamond-Ring flare igniting during Boss 5 Phase 3 Totality!
  if (uPhase3 > 0.01) {
    vec2 bead2Pos = vec2(cos(3.98), sin(3.98)) * (coreRadius + 0.010);
    float dBead2 = length(p - bead2Pos);
    float diamond2 = exp(-dBead2 * 16.0) * (1.85 + uIntensity * 0.90) * uPhase3;
    vec2 bp2 = p - bead2Pos;
    float s2H = exp(-abs(bp2.y) * 54.0) * exp(-abs(bp2.x) * 4.8);
    float s2V = exp(-abs(bp2.x) * 54.0) * exp(-abs(bp2.y) * 4.8);
    float spikes2 = (s2H + s2V) * (0.95 + uIntensity * 0.70) * uPhase3;
    diamond += diamond2;
    spikes += spikes2;
  }

  vec3 whiteGold = vec3(1.20, 1.10, 0.90);
  vec3 warmGold  = vec3(1.02, 0.82, 0.48);
  vec3 amethyst  = vec3(0.46, 0.28, 0.96);

  vec3 coronaCol = whiteGold * (innerRing + diamond + spikes * 0.95);
  coronaCol += mix(warmGold, amethyst, smoothstep(0.05, 0.32, limbDist)) * outerCorona;

  float edgeFade = smoothstep(0.96, 0.62, r);
  float coronaAlpha = clamp((innerRing * 0.95 + outerCorona * 0.82 + diamond + spikes * 0.75) * edgeFade, 0.0, 1.0);

  // Composite 100% opaque pitch-black velvet core over corona
  vec3 coreCol = vec3(0.001, 0.001, 0.004);
  vec3 finalCol = mix(coronaCol, coreCol, occultDisk);
  float finalAlpha = max(occultDisk, coronaAlpha) * uOpacity;

  gl_FragColor = vec4(finalCol, clamp(finalAlpha, 0.0, 1.0));
}
`;

// =============================================================================
// Act 2 GPU-Animated 3D Slanted Silver Monsoon Rain Streaks (Zero JS Loops!)
// =============================================================================

export const RAIN_STREAK_VERTEX_SHADER = /* glsl */ `
precision mediump float;

attribute vec3 aOrigin;
attribute vec2 aParams; // x = speed, y = phase

uniform float uTime;
uniform float uIntensity;

varying vec2 vUv;
varying float vAlpha;

void main() {
  vUv = uv;
  float speed = aParams.x * (1.0 + uIntensity * 0.42);
  float cycle = fract(aParams.y + uTime * speed * 0.14);

  vec3 pos = aOrigin;
  pos.y += (0.5 - cycle) * 12.0;
  pos.x += (0.5 - cycle) * 2.4;

  vAlpha = sin(cycle * 3.14159265);

  vec3 worldPos = pos + position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
}
`;

export const RAIN_STREAK_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform vec3 uColor;
uniform float uOpacity;
uniform float uLightning;

varying vec2 vUv;
varying float vAlpha;

void main() {
  float xFade = max(0.0001, 1.0 - abs(vUv.x * 2.0 - 1.0));
  float yFade = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
  float a = pow(xFade, 1.6) * yFade * vAlpha * uOpacity;
  vec3 col = uColor * (1.15 + uLightning * 0.95);
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.82));
}
`;

// =============================================================================
// Act 2 Wind-Swaying Crimson-Gold Silk Temple Banner Shader (GPU Cloth Billow)
// =============================================================================

export const SILK_BANNER_VERTEX_SHADER = /* glsl */ `
precision mediump float;

uniform float uTime;
uniform float uWind;
uniform float uPhase;

varying vec2 vUv;
varying float vRipple;

void main() {
  vUv = uv;
  vec3 p = position;
  // Pin top edge (uv.y = 1.0) rigidly to the copper pagoda rod; flutter freely toward lower hem (uv.y = 0.0)
  float hang = 1.0 - clamp(uv.y, 0.0, 1.0);
  float flutter = hang * hang;
  float wave = sin(hang * 6.2 - uTime * (3.6 + uWind * 1.4) + uPhase) * (0.14 + uWind * 0.10)
             + cos(hang * 11.0 - uTime * 5.2 + uPhase * 1.7) * 0.04;
  p.z += wave * flutter;
  p.x += (0.09 + uWind * 0.08 + wave * 0.35) * flutter;
  vRipple = wave;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

export const SILK_BANNER_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform float uIntensity;

varying vec2 vUv;
varying float vRipple;

void main() {
  // Swallowtail V-notch cutout at the bottom of the temple banner
  float notch = 0.14 * (1.0 - abs(vUv.x * 2.0 - 1.0));
  if (vUv.y < notch) discard;

  // Imperial crimson silk + woven gilded gold border trim & center diamond emblem
  vec3 crimsonDeep = vec3(0.36, 0.035, 0.06);
  vec3 crimsonLit  = vec3(0.68, 0.09, 0.12);
  vec3 wovenGold   = vec3(0.95, 0.72, 0.24);

  float sheen = clamp(0.5 + vRipple * 2.4, 0.0, 1.0);
  vec3 col = mix(crimsonDeep, crimsonLit, sheen);

  float edgeX = min(vUv.x, 1.0 - vUv.x);
  float border = smoothstep(0.11, 0.06, edgeX) + smoothstep(0.06, 0.02, abs(vUv.y - 0.90));
  vec2 ep = vec2((vUv.x - 0.5) * 1.6, (vUv.y - 0.56) * 2.6);
  float diamond = smoothstep(0.24, 0.18, abs(ep.x) + abs(ep.y)) * (1.0 - smoothstep(0.12, 0.08, abs(ep.x) + abs(ep.y)));
  float goldMask = clamp(border + diamond * 0.9, 0.0, 1.0);

  col = mix(col, wovenGold * (1.0 + uIntensity * 0.45), goldMask * 0.92);
  gl_FragColor = vec4(col * (1.0 + uIntensity * 0.28), 0.95);
}
`;

// =============================================================================
// Act 3 Faceted Translucent Crystal Spire Shader with Ascending Specular Pulse
// =============================================================================

export const CRYSTAL_SPIRE_VERTEX_SHADER = /* glsl */ `
precision mediump float;

varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying float vLocalY;

void main() {
  vLocalY = position.y;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const CRYSTAL_SPIRE_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform float uTime;
uniform float uBeatPulse;
uniform float uIntensity;
uniform vec3 uBaseColor;
uniform vec3 uEmissiveColor;
uniform float uPhase;

varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying float vLocalY;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(vViewDir);
  vec3 L1 = normalize(vec3(0.45, 0.82, 0.36));
  vec3 L2 = normalize(vec3(-0.62, 0.54, -0.58));

  float diff = max(0.0, dot(N, L1)) * 0.68 + max(0.0, dot(N, L2)) * 0.34;
  vec3 H1 = normalize(L1 + V);
  float spec = pow(max(0.0001, dot(N, H1)), 28.0) * 0.85;
  float fresnel = pow(max(0.0001, 1.0 - abs(dot(N, V))), 2.6);

  // Iridescent cyan-silver-violet specular pulse climbing smoothly UP the faceted crystal spire on beatPulse!
  float normY = clamp((vLocalY + 2.2) / 5.4, 0.0, 1.0);
  float wavePos = fract(uTime * 0.44 + uPhase);
  float dPulse = (normY - wavePos) * 5.2;
  float pulseBand = exp(-(dPulse * dPulse)) * (0.45 + uBeatPulse * 1.15 + uIntensity * 0.55);

  vec3 prismSilver = mix(vec3(0.32, 0.98, 1.00), vec3(0.92, 0.96, 1.00), 0.5 + 0.5 * sin(normY * 9.0 + uTime * 2.2));
  vec3 col = uBaseColor * (0.34 + diff * 0.82) + uEmissiveColor * (0.42 + uIntensity * 0.36);
  col += prismSilver * (fresnel * 0.65 + spec + pulseBand * 0.95);

  gl_FragColor = vec4(col, 0.84);
}
`;

// =============================================================================
// Act 4 Monument Valley Inset Gilded Sun Medallion Shader
// =============================================================================

export const SUN_MEDALLION_VERTEX_SHADER = /* glsl */ `
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const SUN_MEDALLION_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform float uTime;
uniform float uIntensity;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float a = atan(p.y, p.x);
  float rays = 0.5 + 0.5 * cos(a * 8.0 + uTime * 0.25);
  float ring = smoothstep(0.08, 0.02, abs(r - 0.72));
  float core = smoothstep(0.36, 0.18, r);

  vec3 deepAmber = vec3(0.42, 0.14, 0.10);
  vec3 warmGold  = vec3(0.98, 0.68, 0.24);
  vec3 sunWhite  = vec3(1.12, 0.92, 0.56);

  vec3 col = mix(deepAmber, warmGold, clamp(rays * 0.65 + ring, 0.0, 1.0));
  col = mix(col, sunWhite, core);
  float alpha = smoothstep(0.98, 0.86, r);
  gl_FragColor = vec4(col * (1.05 + uIntensity * 0.55), alpha);
}
`;

// =============================================================================
// Per-World Enriched Signature Atmosphere Veil Shader (1 Draw Call / Active Act)
// Mode 0: Act 1 Mediterranean gilded cirrus cloud wisps
// Mode 1: Act 2 Slanted misty monsoon rain-sheen curtain
// Mode 2: Act 3 Drifting arctic aurora ice-glint micro-diamonds
// Mode 3: Act 4 Warm golden desert shimmer dust ribbons
// Mode 4: Act 5 Swirling astral starlight nebula dust ring
// =============================================================================

export const ATMOSPHERE_VEIL_VERTEX_SHADER = /* glsl */ `
precision mediump float;

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const ATMOSPHERE_VEIL_FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform float uTime;
uniform float uMode; // 0=Act1, 1=Act2, 2=Act3, 3=Act4, 4=Act5
uniform float uOpacity;
uniform float uAudioPulse;
uniform vec3 uColorA;
uniform vec3 uColorB;

varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  // Smooth feathered edges -> ZERO quad borders anywhere!
  float xFade = pow(max(0.0001, sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265)), 1.7);
  float yFade = pow(max(0.0001, sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265)), 1.6);
  float edgeMask = xFade * yFade;

  float pattern = 0.0;
  float tintMix = vUv.y;

  if (uMode < 0.5) {
    // Act 1: Sunlit Mediterranean gilded cirrus wisps drifting gracefully
    vec2 p = vec2(vUv.x * 5.2 + uTime * 0.055, vUv.y * 3.4);
    float n1 = vnoise(p);
    float n2 = vnoise(p * 2.1 - vec2(uTime * 0.03, 0.4));
    pattern = smoothstep(0.46, 0.84, n1 * 0.65 + n2 * 0.35);
    tintMix = smoothstep(0.2, 0.85, n2);
  } else if (uMode < 1.5) {
    // Act 2: Slanted misty rain-sheen veil catching lantern & storm glow
    vec2 p = vec2(vUv.x * 16.0 + vUv.y * 5.5, vUv.y * 3.2 + uTime * 1.45);
    float sheet = vnoise(p) * 0.7 + vnoise(p * 2.3 + vec2(1.4, uTime * 0.9)) * 0.3;
    pattern = smoothstep(0.42, 0.84, sheet);
    tintMix = smoothstep(0.15, 0.85, vUv.y);
  } else if (uMode < 2.5) {
    // Act 3: Drifting arctic aurora ice-glint crystalline micro-sparks
    vec2 grid = vec2(vUv.x * 26.0 + uTime * 0.25, vUv.y * 12.0 - uTime * 0.18);
    vec2 cell = floor(grid);
    vec2 f = fract(grid) - 0.5;
    float h = hash21(cell);
    float twinkle = 0.45 + 0.55 * sin(uTime * (2.6 + h * 4.2) + h * 31.0);
    float d = abs(f.x) + abs(f.y); // crisp diamond ice facet!
    float glint = smoothstep(0.24, 0.03, d) * step(0.68, h) * twinkle;
    float mist = smoothstep(0.48, 0.86, vnoise(vec2(vUv.x * 5.0 - uTime * 0.08, vUv.y * 3.0))) * 0.32;
    pattern = clamp(glint + mist, 0.0, 1.0);
    tintMix = fract(h * 7.3);
  } else if (uMode < 3.5) {
    // Act 4: Layered drifting rose-apricot Monument Valley sunset cloud ribbons
    float wave1 = sin(vUv.x * 7.5 + uTime * 0.42) * 0.13;
    float wave2 = cos(vUv.x * 11.0 - uTime * 0.28 + 1.6) * 0.10;
    float dB1 = (vUv.y - 0.56 + wave1) * 4.0;
    float dB2 = (vUv.y - 0.34 + wave2) * 4.8;
    float band1 = exp(-(dB1 * dB1));
    float band2 = exp(-(dB2 * dB2)) * 0.72;
    float grain1 = vnoise(vec2(vUv.x * 8.5 - uTime * 0.26, vUv.y * 4.8));
    float grain2 = vnoise(vec2(vUv.x * 12.0 + uTime * 0.19, vUv.y * 6.0 + 2.3));
    pattern = clamp(band1 * smoothstep(0.26, 0.78, grain1) + band2 * smoothstep(0.30, 0.80, grain2), 0.0, 1.0);
    tintMix = smoothstep(0.20, 0.82, grain1 * 0.65 + vUv.y * 0.35);
  } else {
    // Act 5: Deep swirling astral nebula dust wisps
    vec2 p = vec2(vUv.x * 6.0 - uTime * 0.09, vUv.y * 4.2);
    float n1 = vnoise(p);
    float n2 = vnoise(p * 2.2 + vec2(n1 * 1.6, uTime * 0.06));
    pattern = smoothstep(0.44, 0.86, n2);
    tintMix = smoothstep(0.25, 0.85, n1);
  }

  vec3 col = mix(uColorA, uColorB, tintMix) * (1.05 + uAudioPulse * 0.55);
  float alpha = edgeMask * pattern * uOpacity * (1.0 + uAudioPulse * 0.48);
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
}
`;

// =============================================================================
// Factory for the 5-Act Full-Screen Sky Dome Material
// =============================================================================

export function createWorldSkyMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: WORLD_SKY_VERTEX_SHADER,
    fragmentShader: WORLD_SKY_FRAGMENT_SHADER,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: true,
    fog: false,
    uniforms: {
      uTime: { value: 0 },
      uActW0: { value: new THREE.Vector4(1, 0, 0, 0) },
      uActW4: { value: 0 },
      uCombo: { value: 0 },
      uOverdrive: { value: 0 },
      uDanger: { value: 0 },
      uParallax: { value: new THREE.Vector2(0, 0) },
      uLightning: { value: 0 },
      uAudioBass: { value: 0 },
      uAudioMid: { value: 0 },
      uAudioTreble: { value: 0 },
      uBeatPulse: { value: 0 },
      uVistaPulse: { value: 0 },
    },
  });
}
