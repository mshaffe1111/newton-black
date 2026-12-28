import * as THREE from 'three';

// =============================================================================
// Masterpiece Optical Soap-Film Vertex Shader
// Samples high-res GPU FBO (uOpticalTex) for 3x real 3D sculpted capillary
// waves, hydrostatic thickness-ridge relief, curved inner-wall meniscus climb,
// exaggerated Act 4 hyperbolic catenoid saddle, and Final Boss 5 gravity funnel.
// =============================================================================

export const THIN_FILM_VERTEX_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D uOpticalTex;
uniform float uTime;
uniform float uArenaRadius;
uniform float uCatenoidCurvature;
uniform float uIsCatenoidFrame;
uniform vec4 uBossDome; // (bx, by, radius, height: >0 pressurized dome, <0 Boss 5 gravity funnel)
uniform vec4 uBubblePos; // (bx, by, radius, active01) 3D Bubble-Lift liquid pedestal
uniform vec4 uLassoGlow; // (cx, cy, radius, strength01) Closing Bubble-Lasso golden tension cup
uniform vec4 uThermalRing; // (radius, intensity, inhalingFlag, 0) Boss 3 Thermal Inhale/Exhale wave
uniform float uAudioBass;
uniform float uBeatPulse;

varying vec2 vUv;
varying vec2 vArenaPos;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vWaveHeight;

// 5-tap Gaussian cross-smoothed vertex height sample (silky organic 3D swells, ZERO sawtooth jaggies!)
vec2 sampleWaveAndThick(vec2 arenaPos) {
  vec2 uv = clamp(arenaPos * 0.5 + 0.5, 0.015, 0.985);
  float s = 0.014;
  vec4 c0 = texture2D(uOpticalTex, uv);
  vec4 cL = texture2D(uOpticalTex, uv - vec2(s, 0.0));
  vec4 cR = texture2D(uOpticalTex, uv + vec2(s, 0.0));
  vec4 cD = texture2D(uOpticalTex, uv - vec2(0.0, s));
  vec4 cU = texture2D(uOpticalTex, uv + vec2(0.0, s));
  vec4 sm = c0 * 0.40 + (cL + cR + cD + cU) * 0.15;
  float wave = (sm.g - (128.0 / 255.0)) * (255.0 / 127.0);
  return vec2(wave, sm.r);
}

float computeHeight(vec2 arenaPos, out float rawWave) {
  float r2 = dot(arenaPos, arenaPos);
  float r = sqrt(r2);
  vec2 wt = sampleWaveAndThick(arenaPos);
  rawWave = wt.x;
  float thickNorm = wt.y;

  // Smooth rim damping clamped cleanly to 0.0 at r >= 0.90 so perimeter joins bezel with zero sawtooth
  float edgeDamp = 1.0 - smoothstep(0.68, 0.90, r);

  // Silky sculpted 3D liquid wave swells (smooth ±0.24..0.30m crests/troughs, zero triangle jaggies!)
  float waveY = clamp(rawWave * 0.48, -0.28, 0.32) * edgeDamp;

  // Hydrostatic thickness-ridge relief: thick Gold crests swell UP, drained wakes dip DOWN
  float ridgeRelief = (thickNorm - 0.44) * 0.095 * edgeDamp;

  // Living studio capillary micro-swell so idle surface visibly undulates in 3D
  float breath = (
    sin(arenaPos.x * 3.4 + uTime * 1.15) * cos(arenaPos.y * 3.2 - uTime * 0.95) * 0.022 +
    sin((arenaPos.x - arenaPos.y) * 5.0 + uTime * 1.65) * 0.011
  ) * edgeDamp;

  // True 3D optical liquid vessel geometry: gentle bowl + smooth curved meniscus tucked into bezel lip
  float sag = -0.088 * (1.0 - clamp(r2, 0.0, 1.0));
  float rimCurl = smoothstep(0.82, 1.00, r) * 0.078;

  // Exaggerated 3D hyperbolic catenoid saddle (synced exact 0.22 * R with chamber_catenoid.glb!)
  float saddleBase = (arenaPos.x * arenaPos.x - arenaPos.y * arenaPos.y);
  float rimSaddle = mix(
    uCatenoidCurvature * 0.68 * (1.0 - smoothstep(0.56, 0.98, r)),
    0.22 * uArenaRadius + max(0.0, uCatenoidCurvature - 0.34) * 0.48 * (1.0 - r2 * 0.35),
    uIsCatenoidFrame
  );
  float catenoidY = saddleBase * rimSaddle;

  // Boss pressurized dome bulge (w > 0) OR Final Boss 5 gravitational black-hole funnel plunging DOWN (w < 0)!
  float domeY = 0.0;
  if (uBossDome.z > 0.01 && abs(uBossDome.w) > 0.001) {
    float dBoss = length(arenaPos - uBossDome.xy) / uBossDome.z;
    if (uBossDome.w > 0.0) {
      domeY = exp(-dBoss * dBoss * 2.4) * uBossDome.w * 1.35 * edgeDamp;
    } else {
      domeY = exp(-dBoss * dBoss * 1.85) * uBossDome.w * 1.65 * edgeDamp;
    }
  }

  // Sympathetic Audio FFT radial capillary standing wave breath
  float audioSwell = sin(r * 12.5 - uTime * 4.6) * (uAudioBass * 0.016 + uBeatPulse * 0.030) * edgeDamp;

  // 3D Bubble-Lift Liquid Pedestal: smooth catenoid meniscus crown pulled UPWARD beneath inflating bubble!
  float bubbleLiftY = 0.0;
  if (uBubblePos.w > 0.01) {
    float bRad = max(0.10, uBubblePos.z);
    float dB = length(arenaPos - uBubblePos.xy) / bRad;
    float pedestalCore = exp(-dB * dB * 1.85) * 0.22;
    float ddRim = (dB - 0.92) / 0.24;
    float meniscusCrown = exp(-(ddRim * ddRim)) * 0.14;
    bubbleLiftY = (pedestalCore + meniscusCrown) * uBubblePos.w * edgeDamp;
  }

  // Closing Bubble-Lasso surface-tension gathering rim (liquid begins cupping upward before lift-off!)
  float lassoLiftY = 0.0;
  if (uLassoGlow.w > 0.01) {
    float lRad = max(0.09, uLassoGlow.z);
    float dL = length(arenaPos - uLassoGlow.xy) / lRad;
    float ldRim = (dL - 0.95) / 0.22;
    float rimGather = exp(-(ldRim * ldRim)) * 0.055;
    float innerCup = exp(-dL * dL * 2.2) * 0.032;
    lassoLiftY = (rimGather + innerCup) * uLassoGlow.w * edgeDamp;
  }

  // Boss 3 Glassblower's Lung 3D circular Thermal Inhale/Exhale wave swell
  float thermalY = 0.0;
  if (uThermalRing.y > 0.01) {
    float tRad = max(0.05, uThermalRing.x);
    float td = (r - tRad) / 0.095;
    float tBand = exp(-(td * td));
    float dirSign = uThermalRing.z > 0.5 ? -0.075 : 0.125;
    thermalY = tBand * dirSign * uThermalRing.y * edgeDamp;
  }

  return waveY + ridgeRelief + breath + audioSwell + sag + rimCurl + catenoidY + domeY + bubbleLiftY + lassoLiftY + thermalY;
}

void main() {
  // Geometry lies in XZ plane spanning [-1.08, 1.08] * uArenaRadius
  vec2 arenaPos = vec2(position.x / uArenaRadius, -position.z / uArenaRadius);
  vArenaPos = arenaPos;
  vUv = arenaPos * 0.5 + 0.5;

  float rawWave = 0.0;
  float hC = computeHeight(arenaPos, rawWave);
  vWaveHeight = rawWave;

  // Analytic finite-difference macro surface normal
  float eps = 0.016;
  float dummy = 0.0;
  float hR = computeHeight(arenaPos + vec2(eps, 0.0), dummy);
  float hL = computeHeight(arenaPos - vec2(eps, 0.0), dummy);
  float hU = computeHeight(arenaPos + vec2(0.0, eps), dummy);
  float hD = computeHeight(arenaPos - vec2(0.0, eps), dummy);

  float dHdX = (hR - hL) / (2.0 * eps * uArenaRadius);
  float dHdZ = -(hU - hD) / (2.0 * eps * uArenaRadius);
  vec3 localNormal = normalize(vec3(-dHdX, 1.0, -dHdZ));

  vec3 displaced = vec3(position.x, hC, position.z);
  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = worldPos.xyz;
  vNormal = normalize(mat3(modelMatrix) * localNormal);

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

// =============================================================================
// Masterpiece Act-Matched Sky-Reflecting Liquid Crystal Fragment Shader
// - Reflects the ACTUAL living 3D world above each of the 5 Acts:
//     Act 1 (Solar Conservatory): Venetian azure-gold sunlit cathedral arches
//     Act 2 (Monsoon Observatory): Indigo twilight storm clouds & amber lanterns
//     Act 3 (Borealis Sanctuary): Undulating emerald-cyan-violet Aurora curtains
//     Act 4 (Vermilion Mirage): Blazing coral, rose-gold & apricot Monument sunset
//     Act 5 (Solar Eclipse): Astral obsidian & blinding white-gold Eclipse Corona
// - Serene silky translucent optical crystal at rest so 1.55x heroic 3D
//   creatures POP like jewelry, ERUPTING into explosive spectral prism waves
//   & molten-gold crests wherever you drag, slash, weld, or enter PRISM ZONE!
// =============================================================================

export const THIN_FILM_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D uOpticalTex;
uniform vec2 uTexelSize;
uniform float uTime;
uniform int uFrameShape;      // 0=circle, 1=hex, 2=crown, 3=split, 4=catenoid, 5=crucible
uniform int uActIndex;        // 1=Solar, 2=Monsoon, 3=Borealis, 4=Vermilion, 5=Eclipse
uniform vec3 uSkyTop;         // Act zenith sky tint (from WorldEnvironmentSystem)
uniform vec3 uSkyHorizon;     // Act horizon sky tint (from WorldEnvironmentSystem)
uniform vec4 uHoles[6];       // (hx, hy, radius, stateFlag: 0=off, 1=metastable, 2=ruptured)
uniform int uHoleCount;
uniform vec4 uBossDome;       // (bx, by, radius, height)
uniform float uSpectralShift;
uniform float uSaturationBoost;
uniform vec3 uKeyLightColor;
uniform vec3 uRimLightColor;
uniform float uRimDanger;
uniform float uHitstopFlash;
uniform float uResonance;     // 0..1 Prism Resonance gauge
uniform float uOverdrive;     // 0..1 Overdrive / Fever intensity
uniform float uZoneActive;    // 0..1 Tetris-Effect PRISM ZONE fever state
uniform float uWorldShift;    // 0..1 smooth 0.72s World-Shift prismatic transition bloom
uniform vec4 uReagentStyle;   // (frost, goldMetal, tesla, voidLens)
uniform vec4 uFocalSpot;      // (fx, fy, radius, active01) Act 1 Solar Scorch / Act 5 Eclipse focal spot
uniform vec4 uBubblePos;      // (bx, by, radius, active01) 3D Bubble-Lift circular meniscus crown
uniform vec4 uLassoGlow;      // (cx, cy, radius, strength01) Loop-tracing golden tension ring
uniform vec4 uThermalRing;    // (radius, intensity, inhalingFlag, 0) Boss 3 Thermal Inhale/Exhale ring
uniform float uSplitBridge;   // 0..1 Split-Film Twin-Vessel optical aqueduct meniscus highlight
uniform float uAudioBass;     // 0..1 live WebAudio FFT bass resonance
uniform float uBeatPulse;     // 0..1 live WebAudio FFT beat pulse
uniform float uVortexSpin;    // 0..1 Boss 5 Phase 3 relativistic event-horizon swirl
uniform vec4 uRivalPos;       // (rx, ry, radius, active01) Boss 4 Rival Sovereign calligraphy glow
uniform vec3 uTouchPos;       // (tx, ty, active01)

varying vec2 vUv;
varying vec2 vArenaPos;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vWaveHeight;

float sq(float x) {
  return x * x;
}

// Exact machined aperture SDF matching every sculpted .glb chamber
float frameSignedDist(vec2 p, int shape) {
  if (shape == 1) {
    vec2 a = abs(p);
    float d = max(a.y, a.x * 0.8660254 + a.y * 0.5) / 0.91365;
    return d - 1.006;
  }
  if (shape == 2) {
    float ang = atan(-p.y, p.x);
    float lim = 1.006 + 0.045 * cos(8.0 * ang);
    return length(p) - lim;
  }
  return length(p) - 1.006;
}

// =============================================================================
// Act-Matched Living Sky Dome Reflection Environment
// Physically reflects each Act's signature world directly on the liquid glass!
// =============================================================================
vec3 sampleWorldSkyReflection(
  vec3 R,
  int actIdx,
  vec3 skyTop,
  vec3 skyHorizon,
  vec3 keyCol,
  vec3 rimCol,
  float t
) {
  float ry = max(0.04, R.y);
  vec2 sky = R.xz / (ry + 0.42);
  float horizonMix = smoothstep(0.68, 0.04, R.y);

  // Smooth physical sky dome gradient matching the actual 3D Act skybox overhead
  vec3 env = mix(skyTop * 0.36, skyHorizon * 0.56, horizonMix);

  // Softly feathered primary overhead conservatory skylight arc with slow luxury breathing drift
  // (serene museum glass-lens shimmer even before touch — ZERO hard opaque sticker!)
  vec2 breathDrift = vec2(sin(t * 0.36) * 0.036, cos(t * 0.28) * 0.024);
  vec2 p1 = sky - vec2(-0.22, -0.44) - breathDrift;
  vec2 r1 = vec2(p1.x * 0.88 - p1.y * 0.47, p1.x * 0.47 + p1.y * 0.88);
  float softWindow1 = exp(-(r1.x * r1.x * 5.6 + r1.y * r1.y * 26.0));
  float softHalo1 = exp(-(r1.x * r1.x * 2.4 + r1.y * r1.y * 10.0)) * 0.26;
  float mullion1 = 0.58 + 0.42 * smoothstep(0.010, 0.056, abs(r1.x - 0.155)) *
                                 smoothstep(0.010, 0.056, abs(r1.x + 0.155));

  vec2 p2 = sky - vec2(0.34, 0.30) + breathDrift * 0.7;
  vec2 r2 = vec2(p2.x * 0.84 + p2.y * 0.54, -p2.x * 0.54 + p2.y * 0.84);
  float softWindow2 = exp(-(r2.x * r2.x * 8.0 + r2.y * r2.y * 34.0));

  if (actIdx == 2) {
    // ACT 2: MONSOON COPPER OBSERVATORY — indigo storm clouds + warm floating amber lanterns!
    float cloudBand = 0.5 + 0.5 * sin(sky.x * 3.2 + t * 0.25 + sin(sky.y * 2.4));
    env = mix(env, vec3(0.14, 0.22, 0.44), cloudBand * 0.22);
    env += mix(vec3(0.62, 0.78, 1.0), keyCol, 0.35) * (softWindow1 * 0.92 + softHalo1) * mullion1;
    // Two warm swaying vermilion-amber conservatory lantern reflections
    vec2 lant1 = sky - vec2(0.30 + sin(t * 0.7) * 0.04, 0.24);
    vec2 lant2 = sky - vec2(-0.42, 0.18 + cos(t * 0.6) * 0.03);
    env += vec3(1.15, 0.56, 0.18) * (exp(-dot(lant1, lant1) * 16.0) * 0.75 + exp(-dot(lant2, lant2) * 20.0) * 0.55);
  } else if (actIdx == 3) {
    // ACT 3: BOREALIS PRISM SANCTUARY — undulating emerald, turquoise & violet Aurora curtains!
    float wave1 = sin(sky.x * 3.8 + t * 0.65 + sin(sky.y * 2.5 - t * 0.4));
    float curtain1 = exp(-sq((sky.y + 0.32 + wave1 * 0.14) / 0.18));
    float curtain2 = exp(-sq((sky.y - 0.16 - cos(sky.x * 3.1 - t * 0.5) * 0.12) / 0.20));
    vec3 auroraA = mix(vec3(0.08, 0.92, 0.68), vec3(0.16, 0.74, 1.0), 0.5 + 0.5 * sin(sky.x * 2.2 + t * 0.5));
    vec3 auroraB = vec3(0.58, 0.30, 0.98);
    env += auroraA * curtain1 * 0.72 + auroraB * curtain2 * 0.48;
    env += vec3(0.76, 0.96, 1.0) * (softWindow1 * 0.95 + softHalo1) * mullion1;
    env += vec3(0.42, 0.88, 0.96) * softWindow2 * 0.65;
  } else if (actIdx == 4) {
    // ACT 4: VERMILION MIRAGE — blazing coral, rose-gold & apricot Monument Valley sunset sky!
    vec2 sunP = sky - vec2(0.08, -0.46);
    float sunGlow = exp(-dot(sunP, sunP) * 7.5);
    float sunCore = exp(-dot(sunP, sunP) * 42.0);
    env += vec3(1.12, 0.56, 0.32) * sunGlow * 0.62 + vec3(1.25, 0.96, 0.72) * sunCore * 0.82;
    env += mix(vec3(1.0, 0.80, 0.66), keyCol, 0.35) * (softWindow1 * 1.05 + softHalo1) * mullion1;
    env += vec3(0.95, 0.52, 0.62) * softWindow2 * 0.72;
  } else if (actIdx == 5) {
    // ACT 5: SOLAR ECLIPSE SINGULARITY — astral obsidian + blinding white-gold Eclipse Corona ring!
    env *= 0.28;
    vec2 ecP = sky - vec2(0.0, -0.34);
    float ecR = length(ecP);
    float coronaRing = exp(-sq((ecR - 0.34) / 0.055));
    float coronaHalo = exp(-sq((ecR - 0.34) / 0.22)) * 0.35;
    float rays = 0.76 + 0.24 * sin(atan(ecP.y, ecP.x) * 12.0 + t * 0.8);
    env += vec3(1.22, 1.08, 0.86) * (coronaRing * 1.15 + coronaHalo) * rays;
    env += vec3(0.84, 0.88, 1.0) * softWindow2 * 0.52;
  } else {
    // ACT 1 & START SCREEN: SOLAR CONSERVATORY — sunlit Mediterranean azure & Venetian warm gold arches!
    vec2 sunP = sky - vec2(-0.18, -0.46);
    float sunWarmth = exp(-dot(sunP, sunP) * 5.5);
    env += vec3(1.06, 0.86, 0.54) * sunWarmth * 0.55;
    env += mix(vec3(1.0, 0.95, 0.84), keyCol, 0.35) * (softWindow1 * 1.18 + softHalo1) * mullion1;
    env += mix(vec3(0.62, 0.88, 0.98), rimCol, 0.35) * softWindow2 * 0.76;
  }

  // Pinpoint studio key catch on steep 3D capillary wave crests & rolled tear rims
  vec2 p3 = sky - vec2(0.16, -0.50);
  float crestCatch = exp(-dot(p3, p3) * 20.0);
  env += mix(vec3(1.0, 0.96, 0.88), keyCol, 0.35) * crestCatch * 0.52;

  return env;
}

// =============================================================================
// Serene Optical Crystal -> Explosive Interactive Pearlescent Iridescence
// Calm film reads as silky, luminous, translucent optical crystal (so 1.55x
// heroic creatures POP like jewelry), then ERUPTS into vivid spectral prism
// waves & molten-gold crests wherever you drag, slash, weld, or enter PRISM ZONE!
// =============================================================================
vec3 macroSoapInterference(
  float dNm,
  float cosThetaView,
  float fresnel,
  float waveCurv,
  float activity,
  float fever
) {
  float nFilm = 1.333;
  float sin2Theta = max(0.0, 1.0 - cosThetaView * cosThetaView);
  float cosThetaT = sqrt(max(0.10, 1.0 - sin2Theta / (nFilm * nFilm)));

  // Slow luxury pearl-skylight iridescence breath + Audio FFT harmonic pulse + PRISM ZONE & World-Shift sweep
  float idleBreathShift = sin(uTime * 0.52 + length(vArenaPos) * 1.4) * 18.0;
  float audioOpdShift = (uAudioBass * 18.0 + uBeatPulse * 26.0) * (0.65 + 0.35 * cos(length(vArenaPos) * 7.5 - uTime * 3.8));
  float overdriveShift = sin(uTime * 5.2 - length(vArenaPos) * 5.4) * 44.0 * fever;
  float worldSweepShift = uWorldShift * 95.0;
  float opd = 2.0 * nFilm * max(0.0, dNm) * cosThetaT + uSpectralShift + idleBreathShift + audioOpdShift + overdriveShift + worldSweepShift;

  vec3 lambda = vec3(628.0, 532.0, 452.0);
  vec3 phase = (3.14159265 * opd) / lambda;
  vec3 s = sin(phase);
  vec3 airy = s * s;

  float opdDeriv = max(0.5, fwidth(opd));
  float hairlineAA = 1.0 - smoothstep(14.0, 48.0, opdDeriv);
  float primaryFringe = 0.5 + 0.5 * cos(opd * 0.021);
  float gossamerFilament = pow(0.5 + 0.5 * cos(opd * 0.072), 6.5) * hairlineAA;

  // Serene optical crystal substrate subtly harmonized to each Act's sky dome
  // (deepens cleanly during PRISM ZONE so molten-gold & sapphire ribbons NEVER bleach white!)
  vec3 actSubstrate = mix(vec3(0.008, 0.015, 0.026), uSkyTop * 0.085, 0.45);
  actSubstrate = mix(actSubstrate, vec3(0.005, 0.008, 0.022), uZoneActive * 0.68);
  vec3 cObsidian = mix(actSubstrate, vec3(0.0020, 0.0024, 0.0060), step(4.5, float(uActIndex)));
  vec3 cBlack    = vec3(0.0004, 0.0004, 0.0012);

  // Refined Gallery Pearlescent Palette (Linear HDR)
  vec3 cMercuryLow    = vec3(0.18, 0.22, 0.28);
  vec3 cPearlSilver   = vec3(0.50, 0.55, 0.62);
  vec3 cChampagneLow  = vec3(0.68, 0.48, 0.20);
  vec3 cChampagneSilk = vec3(0.94, 0.74, 0.36);
  vec3 cSmokedPlum    = vec3(0.42, 0.15, 0.46);
  vec3 cRoyalAmethyst = vec3(0.24, 0.16, 0.58);
  vec3 cOpalescentAq  = vec3(0.065, 0.34, 0.40);
  vec3 cSlateSapphire = vec3(0.028, 0.14, 0.28);

  // Reagent visual liquid mutations
  cOpalescentAq  = mix(cOpalescentAq, vec3(0.12, 0.42, 0.56), uReagentStyle.x * 0.7);
  cChampagneSilk = mix(cChampagneSilk, vec3(1.05, 0.84, 0.38), uReagentStyle.y * 0.7);
  cObsidian      = mix(cObsidian, vec3(0.0010, 0.0008, 0.0036), uReagentStyle.w * 0.75);

  vec3 band = cBlack;
  if (dNm < 20.0) {
    band = mix(cBlack, cMercuryLow * 0.20, smoothstep(13.0, 20.0, dNm));
  } else if (dNm < 150.0) {
    float t = smoothstep(20.0, 150.0, dNm);
    band = mix(cMercuryLow, cPearlSilver, smoothstep(0.0, 0.68, t));
    band = mix(band, cChampagneLow * 0.90, smoothstep(0.72, 1.0, t));
  } else if (dNm < 310.0) {
    float t = smoothstep(150.0, 310.0, dNm);
    vec3 champSilk = mix(cChampagneLow, cChampagneSilk, sin(t * 3.14159265) * 0.85);
    band = mix(champSilk, cSmokedPlum, smoothstep(0.68, 1.0, t));
  } else if (dNm < 455.0) {
    float t = smoothstep(310.0, 455.0, dNm);
    vec3 ameSilk = mix(cSmokedPlum, cRoyalAmethyst, smoothstep(0.18, 0.76, t));
    band = mix(ameSilk, cOpalescentAq, smoothstep(0.74, 1.0, t));
  } else {
    float t = smoothstep(455.0, 680.0, dNm);
    band = mix(cOpalescentAq, cSlateSapphire, t);
  }

  // Calm interior stays silky, luminous & uncluttered so 1.55x deep Ruby/Sapphire/Emerald
  // jewel creatures POP in 0.05s; interactive waves & PRISM ZONE ignite dramatic iridescence!
  float fringeDepth = mix(0.24, 0.88, clamp(activity * 0.88 + fresnel * 0.48, 0.0, 1.0));
  float fringeEnvelope = (1.0 - fringeDepth) + fringeDepth * pow(smoothstep(0.04, 0.96, primaryFringe), 1.25);

  vec3 pearlescentAiry = mix(vec3(dot(airy, vec3(0.30, 0.59, 0.11))), airy, 0.76);
  vec3 spectral = mix(band, band * (0.45 + 1.05 * pearlescentAiry), 0.24 + activity * 0.26) * fringeEnvelope;

  // Gossamer pearl-white & molten-gold optical filaments erupt along active waves & PRISM ZONE
  vec3 pearlFilamentCol = mix(
    vec3(0.76, 0.82, 0.90),
    mix(cChampagneSilk * 1.18, vec3(0.95, 0.64, 0.16), uZoneActive * 0.55),
    0.26 + fever * 0.58 + uReagentStyle.y * 0.36
  );
  spectral += pearlFilamentCol * gossamerFilament * (0.14 + activity * 0.40 + waveCurv * 0.24 + uZoneActive * 0.22) * smoothstep(24.0, 95.0, dNm);

  // During PRISM ZONE, infuse rich molten champagne-gold & deep sapphire-amethyst iridescence
  // (ZERO flat white/milky bleach — keeps submerged -1.85m astrolabe & jewel contrast razor-deep!)
  if (uZoneActive > 0.01) {
    float zoneWave = 0.5 + 0.5 * sin(length(vArenaPos) * 9.5 - uTime * 6.0 + opd * 0.014);
    vec3 richZoneTint = mix(
      vec3(0.92, 0.58, 0.12),
      mix(vec3(0.14, 0.26, 0.82), vec3(0.54, 0.14, 0.74), 0.5 + 0.5 * cos(length(vArenaPos) * 5.0 + uTime * 3.5)),
      smoothstep(0.25, 0.85, zoneWave)
    );
    spectral = mix(spectral, spectral * 0.78 + richZoneTint * 0.34, uZoneActive * 0.55);
  }

  // Calm liquid crystal clarity vs vivid grazing & active wave iridescence
  float filmReflect = clamp(0.28 + fresnel * 1.04 + activity * 0.44, 0.28, 1.08);
  vec3 jewel = mix(cObsidian, spectral, filmReflect);

  // Enforce TRUE pitch-black destructive interference below 20nm
  float newtonCut = smoothstep(11.0, 23.0, dNm);
  jewel = mix(cBlack, jewel, newtonCut);

  // Serene refined saturation at rest, explosive jewel vibrancy during interaction & Prism Zone!
  float dynSat = clamp(uSaturationBoost * (0.72 + activity * 0.36 + fever * 0.20), 0.70, 1.18);
  float luma = dot(jewel, vec3(0.299, 0.587, 0.114));
  jewel = mix(vec3(luma), jewel, dynSat);
  return max(vec3(0.0), jewel);
}

void main() {
  float sdf = frameSignedDist(vArenaPos, uFrameShape);
  if (sdf > 0.004) discard;

  vec2 uv = clamp(vUv, uTexelSize * 1.5, 1.0 - uTexelSize * 1.5);
  // Boss 5 Phase 3 relativistic event-horizon inward spiral distortion around the gravity funnel!
  float vortexShear = 0.0;
  if (uVortexSpin > 0.005) {
    vec2 vCenter = uBossDome.z > 0.01 ? uBossDome.xy : vec2(0.0);
    vec2 vRel = vArenaPos - vCenter;
    float vR = length(vRel);
    float swirlEnv = exp(-vR * 2.1) * uVortexSpin;
    float swirlAng = swirlEnv * (1.35 + 0.25 * sin(uTime * 3.0 - vR * 8.0));
    float cs = cos(swirlAng);
    float sn = sin(swirlAng);
    vec2 twistedArena = vCenter + vec2(vRel.x * cs - vRel.y * sn, vRel.x * sn + vRel.y * cs);
    uv = clamp(twistedArena * 0.5 + 0.5, uTexelSize * 1.5, 1.0 - uTexelSize * 1.5);
    vortexShear = swirlEnv;
  }
  vec2 stepX = vec2(uTexelSize.x * 1.25, 0.0);
  vec2 stepY = vec2(0.0, uTexelSize.y * 1.25);

  // 5-tap high-resolution GPU optical field sample
  vec4 fC = texture2D(uOpticalTex, uv);
  vec4 fL = texture2D(uOpticalTex, clamp(uv - stepX, 0.002, 0.998));
  vec4 fR = texture2D(uOpticalTex, clamp(uv + stepX, 0.002, 0.998));
  vec4 fD = texture2D(uOpticalTex, clamp(uv - stepY, 0.002, 0.998));
  vec4 fU = texture2D(uOpticalTex, clamp(uv + stepY, 0.002, 0.998));

  float thickNm = fC.r * 700.0;
  float waveH = (fC.g - (128.0 / 255.0)) * (255.0 / 127.0);
  float surfactant = fC.b;

  // Razor-sharp per-pixel analytic capillary + meniscus thickness micro-normals
  float dWaveX = ((fR.g - fL.g) * (255.0 / 127.0)) * 1.75;
  float dWaveY = ((fU.g - fD.g) * (255.0 / 127.0)) * 1.75;
  float dThickX = (fR.r - fL.r) * 1.35;
  float dThickY = (fU.r - fD.r) * 1.35;

  // World Z = -arenaPos.y * R
  vec3 microSlope = vec3(-(dWaveX + dThickX * 0.45), 0.0, (dWaveY + dThickY * 0.45));
  float waveCurv = clamp(length(microSlope) * 1.4, 0.0, 1.0);
  vec3 N = normalize(vNormal + microSlope * 0.56);

  // ===========================================================================
  // Active Newton Black Tears — Smooth Organic Dark-Mirror Liquid Rim +
  // Crystal-Clear Ruptured Air Windows Seeing Straight Down Into 3D Basin!
  // ===========================================================================
  float voidCut = 0.0;
  float rupturedOpen = 0.0;
  vec3 rimSpecGlow = vec3(0.0);
  vec3 rimBevelNormal = vec3(0.0);
  float rimBevelWeight = 0.0;
  float rimDarkShadow = 0.0;

  for (int i = 0; i < 6; i++) {
    if (i >= uHoleCount) break;
    vec4 h = uHoles[i];
    if (h.w < 0.5) continue;

    vec2 delta = vArenaPos - h.xy;
    float d = length(delta);
    float ang = atan(delta.y, delta.x);
    vec2 radDir = delta / max(0.0005, d);

    float organicCurve =
      0.0042 * sin(ang * 3.0 + float(i) * 1.9 + uTime * 1.35) +
      0.0020 * cos(ang * 5.0 - float(i) * 1.3 - uTime * 1.85);
    float r = max(0.016, h.z) + organicCurve * smoothstep(0.025, 0.13, h.z);

    if (h.w > 1.5) {
      float edgeAA = max(0.0022, fwidth(d) * 1.25);
      float inside = 1.0 - smoothstep(r - edgeAA, r + edgeAA, d);
      rupturedOpen = max(rupturedOpen, inside);
      voidCut = max(voidCut, inside);

      float rimDist = d - r;
      float bevel = exp(-sq((rimDist - 0.010) / 0.013)) * step(-0.003, rimDist);
      rimBevelNormal += vec3(radDir.x, 0.0, -radDir.y) * bevel * 1.15;
      rimBevelWeight = max(rimBevelWeight, bevel);
      rimDarkShadow = max(rimDarkShadow, exp(-sq((rimDist + 0.004) / 0.012)));

      // Geometric BRINK RISK sweet-spot detector (zero extra uniforms needed!):
      // as a ruptured tear grows huge or nears the chamber bezel, its rim pulses
      // molten liquid-gold with orbiting prismatic micro-sparks signaling BRINK WELD x3!
      float holeReach = length(h.xy) + h.z;
      float brinkRisk = clamp(
        smoothstep(0.56, 0.86, holeReach) * 0.85 + smoothstep(0.23, 0.40, h.z) * 0.95,
        0.0,
        1.0
      );
      float brinkPulse = 0.72 + 0.28 * sin(uTime * 11.5 - float(i) * 1.7);

      float razorLip = exp(-sq((rimDist - 0.0045) / 0.0052));
      float prismRim = exp(-sq((rimDist - 0.015) / 0.012));
      vec3 calmLipCol = vec3(0.92, 0.96, 1.06);
      vec3 moltenBrinkCol = vec3(1.34, 0.94, 0.28);
      vec3 lipCol = mix(calmLipCol, moltenBrinkCol * brinkPulse, brinkRisk);

      vec3 prismTint = mix(
        mix(vec3(0.48, 0.68, 0.94), vec3(0.66, 0.44, 0.90), 0.5 + 0.5 * sin(ang * 2.0 + uTime * 1.2)),
        mix(vec3(1.22, 0.76, 0.22), vec3(0.96, 0.42, 1.15), 0.5 + 0.5 * sin(ang * 4.0 - uTime * 5.0)),
        brinkRisk
      );

      float beadOrbit1 = pow(max(0.0, sin(ang * 9.0 + float(i) * 2.3 + uTime * (0.9 + brinkRisk * 2.2))), 20.0);
      float beadOrbit2 = pow(max(0.0, cos(ang * 14.0 - float(i) * 1.7 - uTime * (1.25 + brinkRisk * 2.8))), 26.0);
      float beadBand = exp(-sq((rimDist - 0.0055) / 0.0038));
      float microBeads = (beadOrbit1 * 0.85 + beadOrbit2 * 0.65) * beadBand;

      // Orbiting prismatic micro-sparks igniting around high-risk Brink tears
      if (brinkRisk > 0.08) {
        float brinkSparks = pow(max(0.0, sin(ang * 19.0 - uTime * 7.2 + float(i) * 2.1)), 22.0) *
                            exp(-sq((rimDist - 0.011) / 0.007));
        vec3 sparkPrism = mix(vec3(1.36, 1.08, 0.42), vec3(1.18, 0.76, 1.38), 0.5 + 0.5 * cos(ang * 5.0 + uTime * 4.0));
        rimSpecGlow += sparkPrism * brinkSparks * brinkRisk * 1.25;
      }

      // Act 3 Borealis Sanctuary OR Cryo Reagent: crystalline hexagonal ice-frost facets on tear rims!
      float cryoAmt = max(uReagentStyle.x, uActIndex == 3 ? 0.78 : 0.0);
      if (cryoAmt > 0.05) {
        float frostFacets = pow(max(0.0, cos(ang * 6.0 + float(i) * 1.1)), 10.0) *
                            exp(-sq((rimDist - 0.010) / 0.0075));
        float frostHalo = exp(-sq((rimDist - 0.018) / 0.014));
        rimSpecGlow += vec3(0.58, 0.94, 1.24) * (frostFacets * 0.95 + frostHalo * 0.32) * cryoAmt;
      }
      if (uReagentStyle.z > 0.05) {
        float arcFlicker = pow(max(0.0, sin(ang * 17.0 - uTime * 24.0 + float(i) * 3.0)), 18.0) *
                           exp(-sq((rimDist - 0.010) / 0.007));
        rimSpecGlow += vec3(0.55, 0.92, 1.25) * arcFlicker * uReagentStyle.z * 0.95;
      }

      rimSpecGlow += lipCol * razorLip * (0.96 + brinkRisk * 0.36);
      rimSpecGlow += prismTint * prismRim * (0.42 + brinkRisk * 0.42);
      rimSpecGlow += mix(vec3(1.22, 1.26, 1.38), vec3(1.38, 1.16, 0.62), brinkRisk) * microBeads * (1.05 + brinkRisk * 0.30);
    } else {
      float edgeAA = max(0.003, fwidth(d) * 1.4);
      float inside = 1.0 - smoothstep(r * 0.72, r + edgeAA, d);
      voidCut = max(voidCut, inside * 0.92);

      float rimDist = d - r;
      float tremble = 0.72 + 0.28 * sin(uTime * 22.0 + ang * 4.0);
      float hairline = exp(-sq(rimDist / 0.0065));
      rimSpecGlow += vec3(0.80, 0.90, 1.06) * hairline * tremble * 0.82;
    }
  }

  if (rimBevelWeight > 0.001) {
    N = normalize(N + rimBevelNormal);
  }

  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(dot(N, V), 0.05, 1.0);
  float fresnel = 0.045 + 0.955 * pow(1.0 - NdotV, 4.0);

  // Unified Fever & Interactive Activity Energy
  float fever = max(uOverdrive, uZoneActive);
  float activity = clamp(
    abs(waveH) * 1.55 + waveCurv * 0.95 + surfactant * 1.45 + rimBevelWeight * 1.15 + fever * 0.85,
    0.0,
    1.0
  );

  // Core serene crystal -> explosive interactive pearlescent iridescence
  vec3 filmCol = macroSoapInterference(thickNm, NdotV, fresnel, waveCurv, activity, fever);

  // 3D wave slope shading (illuminated front crests, deeper sculpted troughs)
  float waveShade = clamp(0.86 + waveH * 0.38, 0.56, 1.26);
  filmCol *= waveShade;

  float radial = length(vArenaPos);
  float domeDepth = 0.82 + 0.18 * smoothstep(0.15, 0.92, radial);
  filmCol *= domeDepth;

  // Cold pearl-silver warning shimmer between 20nm and 135nm (icy crystal-cyan in Act 3 Borealis!)
  float silverWarn = smoothstep(20.0, 34.0, thickNm) * (1.0 - smoothstep(88.0, 140.0, thickNm));
  float silverBreath = 0.5 + 0.5 * sin(uTime * 6.5 - thickNm * 0.14);
  vec3 warnTint = uActIndex == 3 ? vec3(0.22, 0.52, 0.76) : vec3(0.14, 0.18, 0.24);
  filmCol += warnTint * silverWarn * (0.22 + 0.24 * silverBreath);

  // Act 3 Borealis crystalline frost sheen on newly welded/frozen high-surfactant zones
  if (uActIndex == 3 && surfactant > 0.04) {
    float hexAng = atan(vArenaPos.y, vArenaPos.x);
    float iceLattice = 0.65 + 0.35 * cos(hexAng * 12.0 + radial * 18.0 - uTime * 3.0);
    filmCol += vec3(0.32, 0.86, 1.18) * surfactant * iceLattice * 0.36;
  }

  // Deep jewel chromatic dispersion front on Clutch/Brink Welds & Pearl shockwaves (zero white bleach!)
  float surfFront = clamp(length(vec2(fR.b - fL.b, fU.b - fD.b)) * 4.0, 0.0, 1.1);
  float surfPhase = uTime * 2.8 + radial * 8.2 + surfFront * 2.4;
  vec3 chromaticWave = vec3(
    0.46 + 0.42 * sin(surfPhase),
    0.22 + 0.36 * sin(surfPhase + 2.094),
    0.50 + 0.40 * sin(surfPhase + 4.188)
  );
  if (uActIndex == 2) {
    // Crisp silver-cyan monsoon raindrop ring flash on expanding waves
    vec3 rainGlint = vec3(0.36, 0.72, 1.02);
    float ringFlash = clamp(waveCurv * 0.75 + surfactant * 0.75 + surfFront * 0.55, 0.0, 1.0);
    filmCol += mix(chromaticWave, rainGlint, 0.62) * ringFlash * 0.32 * (0.45 + fresnel * 0.75);
  } else if (uActIndex == 4 && (uBossDome.z > 0.01 || uRivalPos.w > 0.01)) {
    // Boss 4 Rival Sovereign electric royal-amethyst/magenta ink calligraphy on liquid gold!
    float inkMask = clamp(surfactant * 0.52 + surfFront * 0.65, 0.0, 1.0);
    // Subtle dark-amethyst under-contrast makes the violet calligraphy pop unmistakably over sunlit gold
    filmCol *= (1.0 - inkMask * 0.24);
    vec3 rivalInk = mix(vec3(0.76, 0.12, 1.24), vec3(1.22, 0.24, 0.86), 0.5 + 0.5 * sin(surfPhase * 1.25));
    filmCol += mix(chromaticWave, rivalInk, 0.82) * clamp(surfactant * 0.42 + surfFront * 0.56, 0.0, 0.82) * (0.55 + fresnel * 0.85);
  } else {
    filmCol += chromaticWave * clamp(surfactant * 0.22 + surfFront * 0.34, 0.0, 0.52) * (0.42 + fresnel * 0.85);
  }

  // Boss 4 Spectral Rival Stylus calligraphy nib aura (high-contrast royal amethyst-magenta filigree!)
  if (uRivalPos.w > 0.01) {
    vec2 rDelta = vArenaPos - uRivalPos.xy;
    float rRad = max(0.06, uRivalPos.z);
    float rDist = length(rDelta) / rRad;
    float rAng = atan(rDelta.y, rDelta.x);
    float rGlow = exp(-rDist * rDist * 3.0);
    float rRing = exp(-sq((rDist - 0.92) / 0.16));
    float rInnerRing = exp(-sq((rDist - 0.52) / 0.14));
    float rSparks = pow(max(0.0, sin(rAng * 8.0 - uTime * 5.6)), 12.0) * rRing;
    vec3 violetInkCol = mix(vec3(0.78, 0.16, 1.26), vec3(1.24, 0.32, 0.92), 0.5 + 0.5 * sin(rAng * 2.0 + uTime * 3.5));
    filmCol *= (1.0 - rGlow * 0.22 * uRivalPos.w);
    filmCol += (violetInkCol * (rGlow * 0.55 + rRing * 0.82 + rInnerRing * 0.38) +
                vec3(1.28, 0.92, 1.38) * rSparks * 0.95) * uRivalPos.w * (1.0 - voidCut * 0.6);
  }

  // Boss 3 Glassblower's Lung Thermal Inhale/Exhale Shock Ring (fiery molten orange-gold -> icy cyan!)
  if (uThermalRing.y > 0.01) {
    float tRad = max(0.05, uThermalRing.x);
    float tInt = uThermalRing.y;
    float tAng = atan(vArenaPos.y, vArenaPos.x);
    float tBand = exp(-sq((radial - tRad) / 0.068));
    float tCore = exp(-sq((radial - tRad) / 0.024));
    if (uThermalRing.z > 0.5) {
      // Inhale: tense crystalline frost-cyan inward suction ring
      float ribs = 0.72 + 0.28 * sin(tAng * 12.0 + uTime * 6.5);
      vec3 frostPull = mix(vec3(0.28, 0.86, 1.18), vec3(0.86, 0.96, 1.26), tCore);
      filmCol += frostPull * (tBand * 0.52 * ribs + tCore * 0.58) * tInt * (1.0 - voidCut * 0.55);
    } else {
      // Exhale: fiery molten orange-gold inner fire quenching into crisp icy cyan outer rim!
      float quenchMix = smoothstep(0.26, 0.82, tRad);
      vec3 moltenGold = vec3(1.28, 0.58, 0.14);
      vec3 quenchCyan = vec3(0.32, 0.98, 1.22);
      vec3 ringCol = mix(moltenGold, quenchCyan, quenchMix * 0.78);
      float glassEdge = exp(-sq((radial - (tRad + 0.042)) / 0.026));
      float heatShimmer = 0.76 + 0.24 * sin(tAng * 14.0 - uTime * 8.0);
      filmCol += (ringCol * (tBand * 0.64 * heatShimmer + tCore * 0.78) +
                  quenchCyan * glassEdge * 0.56) * tInt * (1.0 - voidCut * 0.55);
    }
  }

  // Boss 5 Phase 3 Relativistic Event-Horizon Spiral Filaments around the white-gold funnel!
  if (vortexShear > 0.01) {
    vec2 vCenter = uBossDome.z > 0.01 ? uBossDome.xy : vec2(0.0);
    vec2 vRel = vArenaPos - vCenter;
    float vR = length(vRel);
    float vAng = atan(vRel.y, vRel.x);
    float spiralArms = pow(max(0.0, 0.5 + 0.5 * sin(vAng * 4.0 + vR * 16.0 - uTime * 5.2)), 4.0);
    vec3 eclipseGold = mix(vec3(1.18, 0.96, 0.58), vec3(0.86, 0.90, 1.18), 0.5 + 0.5 * sin(vAng * 2.0 - uTime * 2.5));
    filmCol += eclipseGold * spiralArms * vortexShear * 0.42 * (1.0 - voidCut * 0.5);
  }

  // ===========================================================================
  // Act 1 Moving Golden Sunbeam Focal Spot (UNMISTAKABLE 2x SOLAR SCORCH optical lens!)
  // ===========================================================================
  if (uFocalSpot.w > 0.01) {
    float focRad = max(0.14, uFocalSpot.z);
    vec2 fDelta = vArenaPos - uFocalSpot.xy;
    float dFoc = length(fDelta);
    float normD = dFoc / focRad;
    float fAng = atan(fDelta.y, fDelta.x);

    // Warm sunlit caustic core + rotating sunbeam prism spokes + crisp double lens rings!
    float focCore = exp(-normD * normD * 1.9);
    float rays = 0.65 + 0.35 * sin(fAng * 8.0 - uTime * 3.4) * cos(normD * 9.0 - uTime * 4.2);
    float outerLens = exp(-sq((normD - 0.96) / 0.075));
    float innerLens = exp(-sq((normD - 0.64) / 0.065));
    float lensSparks = pow(max(0.0, sin(fAng * 12.0 + uTime * 2.6)), 14.0) * outerLens;

    vec3 focGold = uActIndex == 5 ? vec3(0.96, 0.94, 1.24) : vec3(1.26, 0.92, 0.34);
    vec3 focWhite = vec3(1.32, 1.22, 0.96);
    vec3 focalGlow =
      focGold * (focCore * 0.38 * rays + outerLens * 0.92 + innerLens * 0.42) +
      focWhite * lensSparks * 0.95;
    filmCol += focalGlow * uFocalSpot.w * (1.0 - voidCut * 0.55);
  }

  // ===========================================================================
  // 3D Bubble-Lift Meniscus Pedestal Crown (glistening circular detachment ring!)
  // ===========================================================================
  if (uBubblePos.w > 0.01) {
    float bRad = max(0.10, uBubblePos.z);
    vec2 bDelta = vArenaPos - uBubblePos.xy;
    float dB = length(bDelta) / bRad;
    float bAng = atan(bDelta.y, bDelta.x);
    float crownRing = exp(-sq((dB - 0.96) / 0.11));
    float innerNeck = exp(-sq((dB - 0.62) / 0.28)) * 0.24;
    float tensionBeads = pow(max(0.0, sin(bAng * 10.0 + uTime * 3.2)), 14.0) * crownRing;
    vec3 prismCrown = mix(
      vec3(0.76, 0.92, 1.15),
      vec3(1.16, 0.88, 0.44),
      0.5 + 0.5 * sin(bAng * 3.0 - uTime * 2.8)
    );
    filmCol += (prismCrown * (crownRing * 0.78 + innerNeck) + vec3(1.24, 1.22, 1.32) * tensionBeads * 0.85) *
               uBubblePos.w * (1.0 - voidCut * 0.6);
  }

  // ===========================================================================
  // Loop-Tracing Golden Tension Halo (gathers beneath finger as Bubble-Lasso closes!)
  // ===========================================================================
  if (uLassoGlow.w > 0.01) {
    float lRad = max(0.09, uLassoGlow.z);
    vec2 lDelta = vArenaPos - uLassoGlow.xy;
    float dL = length(lDelta) / lRad;
    float lAng = atan(lDelta.y, lDelta.x);
    float outerTension = exp(-sq((dL - 0.96) / 0.12));
    float innerHalo = exp(-sq((dL - 0.72) / 0.20)) * 0.22;
    float gatherCore = exp(-dL * dL * 2.2) * 0.15;
    float shimmerBeads = pow(max(0.0, sin(lAng * 12.0 - uTime * 4.8)), 16.0) * outerTension;
    float harmonicPulse = 0.78 + 0.22 * sin(uTime * 8.5 + lAng * 3.0);
    vec3 goldTension = mix(
      vec3(1.16, 0.84, 0.30),
      vec3(0.78, 0.94, 1.12),
      0.24 + 0.24 * sin(lAng * 2.0 + uTime * 3.4)
    );
    filmCol += (goldTension * (outerTension * 0.74 * harmonicPulse + innerHalo + gatherCore) +
                vec3(1.28, 1.14, 0.76) * shimmerBeads * 0.82) *
               uLassoGlow.w * (1.0 - voidCut * 0.65);
  }

  // ===========================================================================
  // Split-Film Twin-Vessel Optical Aqueduct Meniscus Seam (auto-active on uFrameShape == 3!)
  // ===========================================================================
  float splitBridgeAmt = clamp(max(uSplitBridge, uFrameShape == 3 ? 1.0 : 0.0), 0.0, 1.0);
  if (splitBridgeAmt > 0.01) {
    float ax = abs(vArenaPos.x);
    float meniscusRail = exp(-sq((ax - 0.056) / 0.015)) * (1.0 - smoothstep(0.78, 0.98, abs(vArenaPos.y)));
    float centerShadow = exp(-sq(ax / 0.036)) * (1.0 - smoothstep(0.84, 0.99, abs(vArenaPos.y)));
    float bridgeShimmer = 0.72 + 0.28 * sin(vArenaPos.y * 12.0 - uTime * 2.6);
    filmCol *= (1.0 - centerShadow * 0.26 * splitBridgeAmt);
    filmCol += mix(vec3(1.06, 0.84, 0.42), uKeyLightColor, 0.42) *
               meniscusRail * bridgeShimmer * 0.46 * splitBridgeAmt * (1.0 - voidCut * 0.7);
  }

  // ===========================================================================
  // Act-Matched Living Sky Dome Reflections (Dual Fresnel Curved Liquid Lens)
  // ===========================================================================
  vec3 domeCurveN = vec3(vArenaPos.x * 0.44, 0.0, -vArenaPos.y * 0.44) * smoothstep(0.04, 1.0, radial);
  vec3 Nglass = normalize(N + domeCurveN + microSlope * 1.08);
  float NglassDotV = clamp(dot(Nglass, V), 0.06, 1.0);
  float glassFresnel = 0.065 + 0.935 * pow(1.0 - NglassDotV, 2.75);

  vec3 R = reflect(-V, Nglass);
  vec3 skyEnv = sampleWorldSkyReflection(
    R,
    uActIndex,
    uSkyTop,
    uSkyHorizon,
    uKeyLightColor,
    uRimLightColor,
    uTime
  );
  vec3 reflTint = mix(vec3(1.0), normalize(filmCol + vec3(0.60)), 0.14 * smoothstep(22.0, 140.0, thickNm));
  float reflectWeight = glassFresnel * 1.42 + waveCurv * 0.24;
  vec3 glassReflect = skyEnv * reflTint * reflectWeight;

  // Razor-sharp wet-glass studio speculars
  vec3 L1 = normalize(vec3(2.8, 6.2, 3.4));
  vec3 L2 = normalize(vec3(-3.8, 4.4, -2.8));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float specTight1 = pow(max(dot(Nglass, H1), 0.0), 210.0);
  float specMid1   = pow(max(dot(Nglass, H1), 0.0), 46.0) * 0.10;
  float specTight2 = pow(max(dot(Nglass, H2), 0.0), 135.0);
  vec3 goldMetalTint = mix(uKeyLightColor, vec3(1.0, 0.84, 0.40), clamp(uReagentStyle.y * 0.75 + fever * 0.55, 0.0, 1.0));
  vec3 studioSpec =
    goldMetalTint * (specTight1 * (0.98 + uReagentStyle.y * 0.45 + fever * 0.35) + specMid1) +
    uRimLightColor * (specTight2 * 0.48);

  // Subtle golden optical glint under active stylus touch
  if (uTouchPos.z > 0.01) {
    float dTouch = length(vArenaPos - uTouchPos.xy);
    float glint = exp(-dTouch * dTouch * 86.0) * uTouchPos.z;
    float ring = exp(-sq((dTouch - 0.085) / 0.015)) * uTouchPos.z;
    filmCol += vec3(1.0, 0.84, 0.46) * (glint * 0.24 + ring * 0.30);
  }

  float naturalVoid = 1.0 - smoothstep(9.0, 20.0, thickNm);
  voidCut = max(voidCut, naturalVoid * 0.96);

  // Glossy wet inner-bezel meniscus highlight + PRISM ZONE / Resonance fire
  float edgeMeniscus = smoothstep(-0.074, -0.002, sdf);
  float razorBezelLip = exp(-sq((sdf + 0.014) / 0.011));
  vec2 radNorm2 = vArenaPos / max(0.001, radial);
  vec3 meniscusN = normalize(vec3(-radNorm2.x * 0.65, 0.76, radNorm2.y * 0.65));
  float meniscusSpec = pow(max(dot(meniscusN, H1), 0.0), 36.0) * 0.72 +
                       pow(max(dot(meniscusN, H2), 0.0), 26.0) * 0.45;
  float dangerPulse = 0.65 + 0.35 * sin(uTime * 13.0);
  float resAng = atan(vArenaPos.y, vArenaPos.x);
  float resWave = 0.65 + 0.35 * sin(resAng * 6.0 - uTime * (4.5 + fever * 7.0));
  vec3 zoneFire = mix(
    vec3(1.04, 0.80, 0.30),
    vec3(0.76, 0.56, 1.05),
    0.5 + 0.5 * sin(resAng * 3.0 + uTime * 4.5)
  );
  vec3 baseRimTint = mix(mix(uSkyHorizon, vec3(0.45, 0.56, 0.72), 0.5), zoneFire, clamp(uResonance * 0.55 + fever * 0.90, 0.0, 1.0));
  vec3 rimTint = mix(baseRimTint, vec3(1.18, 0.14, 0.12), uRimDanger);
  vec3 wetLipSpec = mix(vec3(0.92, 0.95, 1.0), uKeyLightColor, 0.35) * razorBezelLip * (0.36 + meniscusSpec * 0.85);
  // Monumental Specular Crown Resonance strictly hugging the outer meniscus during Boss climaxes, Audio Beats & Prism Zone
  // (keeps central 85% crystal-clear so deep jewel enemies remain 100% readable!)
  float bossClimax = clamp(step(0.01, abs(uBossDome.w)) * 0.45 + fever * 0.90 + uResonance * 0.35 + uBeatPulse * 0.42, 0.0, 1.0);
  float crownStanding = pow(max(0.0, 0.5 + 0.5 * cos(resAng * 12.0 - uTime * (3.2 + fever * 5.5))), 3.0);
  vec3 crownResonance = mix(uKeyLightColor, zoneFire, 0.55 + fever * 0.35) *
                        razorBezelLip * (0.18 + crownStanding * 0.65) * bossClimax;
  vec3 zoneRim = zoneFire * edgeMeniscus * resWave * (uResonance * 0.26 + fever * 0.85);
  vec3 rimHighlight = rimTint * edgeMeniscus * (0.16 + uRimDanger * 0.85 * dangerPulse) +
                      wetLipSpec * (1.0 - uRimDanger * 0.5) +
                      (zoneRim + crownResonance) * (1.0 - uRimDanger * 0.65);

  // Rich molten champagne-gold & royal amethyst crest gleam STRICTLY on steep 3D waves during PRISM ZONE
  // (zero flat additive white floor across calm interior!)
  float crestGleam = pow(clamp(abs(waveH) * 1.35 + waveCurv * 0.55, 0.0, 1.0), 1.75);
  vec3 richZoneCrest = mix(vec3(0.98, 0.68, 0.18), vec3(0.56, 0.24, 0.92), 0.5 + 0.5 * sin(resAng * 3.0 - uTime * 4.2));
  vec3 zoneCrest = richZoneCrest * crestGleam * 0.36 * fever * (1.0 - voidCut);

  // Smooth 0.72s World-Shift luminous prismatic sheen curtain sweeping radially across the glass!
  vec3 shiftBloom = vec3(0.0);
  if (uWorldShift > 0.005) {
    float shiftProgress = 1.0 - uWorldShift;
    float shiftWave = exp(-sq((radial - shiftProgress * 1.18) / 0.19));
    float shiftEnv = sin(uWorldShift * 3.14159265);
    vec3 worldTint = mix(vec3(0.98, 0.82, 0.44), uSkyHorizon * 1.05, 0.48);
    shiftBloom = worldTint * (shiftWave * 0.62 + 0.08) * shiftEnv * (1.0 - voidCut * 0.7);
  }

  vec3 normalRgb =
    filmCol +
    (glassReflect + studioSpec) * (1.0 - voidCut * 0.94) +
    rimHighlight +
    zoneCrest +
    shiftBloom;

  // Discipline peak HDR so UnrealBloom kisses skylight glints, Prism Zone fire & tear beads cleanly without whiteout
  float maxComp = max(normalRgb.r, max(normalRgb.g, normalRgb.b));
  float hdrCap = 1.14 + fever * 0.08;
  if (maxComp > hdrCap) {
    normalRgb *= (hdrCap / maxComp);
  }

  vec3 pitchObsidian = vec3(0.0004, 0.0004, 0.0014);
  vec3 finalRgb = mix(normalRgb, pitchObsidian, voidCut * 0.99);

  rimSpecGlow = min(rimSpecGlow, vec3(1.38, 1.42, 1.50));
  finalRgb += rimSpecGlow;
  finalRgb += vec3(0.36, 0.42, 0.64) * uHitstopFlash * 0.22;

  // Serene optical glass translucency (0.48..0.72 calm interior -> 0.82 on bright Fresnel edges)
  // preserves submerged -1.85m astrolabe depth even during intense PRISM ZONE cascades!
  float specLuma = clamp(length(glassReflect + studioSpec) * 0.42 + activity * 0.16, 0.0, 0.36);
  float alpha = mix(
    0.48,
    0.78,
    clamp(glassFresnel * 0.70 + smoothstep(120.0, 480.0, thickNm) * 0.12 + specLuma, 0.0, 1.0)
  );
  float metastableOnly = max(0.0, voidCut - rupturedOpen);
  alpha = mix(alpha, 0.82, metastableOnly);
  // Ruptured open-air tears punch a CRYSTAL-CLEAR WINDOW (0.10) straight into the deep illuminated 3D well!
  alpha = mix(alpha, 0.10 + rimDarkShadow * 0.48, rupturedOpen);
  alpha = max(alpha, clamp(length(rimSpecGlow) * 0.88 + rimBevelWeight * 0.55, 0.0, 0.96));

  float sdfAA = max(0.0025, fwidth(sdf) * 1.25);
  alpha *= smoothstep(sdfAA, -sdfAA * 2.2, sdf);

  gl_FragColor = vec4(finalRgb, alpha);
}
`;

export function createThinFilmMaterial(opticalTexture: THREE.Texture): THREE.ShaderMaterial {
  const emptyHoles = Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 0, 0));
  return new THREE.ShaderMaterial({
    vertexShader: THIN_FILM_VERTEX_SHADER,
    fragmentShader: THIN_FILM_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uOpticalTex: { value: opticalTexture },
      uFluidTex: { value: opticalTexture },
      uTexelSize: { value: new THREE.Vector2(1 / 256, 1 / 256) },
      uTime: { value: 0 },
      uArenaRadius: { value: 2.6 },
      uCatenoidCurvature: { value: 0 },
      uIsCatenoidFrame: { value: 0 },
      uBossDome: { value: new THREE.Vector4(0, 0, 0, 0) },
      uFrameShape: { value: 0 },
      uActIndex: { value: 1 },
      uSkyTop: { value: new THREE.Color('#1c6b9c') },
      uSkyHorizon: { value: new THREE.Color('#f4d29b') },
      uHoles: { value: emptyHoles },
      uHoleCount: { value: 0 },
      uSpectralShift: { value: 0 },
      uSaturationBoost: { value: 1.04 },
      uKeyLightColor: { value: new THREE.Color('#fff2de') },
      uRimLightColor: { value: new THREE.Color('#86b0f5') },
      uRimDanger: { value: 0 },
      uHitstopFlash: { value: 0 },
      uResonance: { value: 0 },
      uOverdrive: { value: 0 },
      uZoneActive: { value: 0 },
      uWorldShift: { value: 0 },
      uReagentStyle: { value: new THREE.Vector4(0, 0, 0, 0) },
      uFocalSpot: { value: new THREE.Vector4(0, 0, 0.24, 0) },
      uBubblePos: { value: new THREE.Vector4(0, 0, 0.22, 0) },
      uLassoGlow: { value: new THREE.Vector4(0, 0, 0.22, 0) },
      uThermalRing: { value: new THREE.Vector4(0, 0, 0, 0) },
      uSplitBridge: { value: 0 },
      uAudioBass: { value: 0 },
      uBeatPulse: { value: 0 },
      uVortexSpin: { value: 0 },
      uRivalPos: { value: new THREE.Vector4(0, 0, 0.14, 0) },
      uTouchPos: { value: new THREE.Vector3(0, 0, 0) },
    },
  });
}
