import * as THREE from 'three';

// =============================================================================
// Optical Workbench & Refracted Rainbow Caustics Vertex Shader
// =============================================================================

export const CAUSTICS_VERTEX_SHADER = /* glsl */ `
precision highp float;

varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

// =============================================================================
// Optical Workbench & Refracted Rainbow Caustics Fragment Shader
// - Samples high-res GPU FBO (uOpticalTex) + uTexelSize for razor-crisp
//   chromatically-dispersed rainbow caustics focused onto the lit 3D
//   obsidian-slate & satin-titanium optical workbench below.
// - Smooth seamless radial blending with ZERO hard quad edges and ZERO muddy brown!
// =============================================================================

export const CAUSTICS_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D uOpticalTex;
uniform vec2 uTexelSize;
uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform float uHasAlbedo;
uniform float uHasNormal;
uniform float uTime;
uniform float uArenaRadius;
uniform int uFrameShape; // 0=circle, 1=hex, 2=crown, 3=split, 4=catenoid, 5=crucible
uniform int uActIndex;   // 1=Solar, 2=Monsoon, 3=Borealis, 4=Vermilion, 5=Eclipse
uniform vec3 uSkyTop;
uniform vec3 uSkyHorizon;
uniform vec3 uFloorTint;
uniform vec3 uKeyLightColor;
uniform vec3 uRimLightColor;
uniform float uSpectralShift;
uniform float uOverdrive;
uniform float uZoneActive;
uniform float uAudioBass;
uniform float uBeatPulse;
uniform float uVortexSpin; // 0..1 Boss 5 Phase 3 deep-basin relativistic caustic vortex swirl
uniform float uSplitBridge; // 0..1 Twin-Vessel dual condenser lenses (also auto-active on uFrameShape == 3)
uniform vec4 uLassoGlow; // (cx, cy, radius, strength01) projected golden tension caustic beneath closing lasso
uniform vec4 uThermalRing; // (radius, intensity, inhalingFlag, 0) Boss 3 deep-basin thermal illumination
uniform vec4 uFocalSpot; // (fx, fy, radius, active01) projected onto deep -1.85m condenser basin!

varying vec2 vUv;
varying vec3 vWorldPos;

float sq(float x) {
  return x * x;
}

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// Refined pearlescent 3-channel Airy spectrum for refracted caustics
vec3 causticSpectrum(float rNm, float gNm, float bNm) {
  vec3 opd = 2.666 * vec3(rNm, gNm, bNm) + uSpectralShift;
  vec3 s = sin((3.14159265 * opd) / vec3(628.0, 532.0, 452.0));
  vec3 airy = s * s;
  // Pearlescent gallery jewel balance (luminous champagne / aqua / amethyst, zero acid neon!)
  float l = dot(airy, vec3(0.299, 0.587, 0.114));
  vec3 pearl = mix(vec3(l), airy, 0.88);
  return clamp(pearl * vec3(1.04, 0.96, 1.08), 0.0, 1.15);
}

// High-resolution Jacobian curvature focusing + chromatic dispersion from uOpticalTex
vec3 sampleRefractedCaustics(vec2 arenaPos) {
  vec2 fuv = arenaPos * 0.5 + 0.5;
  if (fuv.x <= 0.005 || fuv.x >= 0.995 || fuv.y <= 0.005 || fuv.y >= 0.995) {
    return vec3(0.0);
  }

  // Multi-scale stencil using uTexelSize so caustic filaments stay razor-crisp on 256 & 512 FBOs
  vec2 e1 = uTexelSize * 1.5;
  vec2 e2 = uTexelSize * 3.5;

  vec4 c0 = texture2D(uOpticalTex, fuv);
  float hL1 = texture2D(uOpticalTex, clamp(fuv - vec2(e1.x, 0.0), 0.004, 0.996)).g;
  float hR1 = texture2D(uOpticalTex, clamp(fuv + vec2(e1.x, 0.0), 0.004, 0.996)).g;
  float hD1 = texture2D(uOpticalTex, clamp(fuv - vec2(0.0, e1.y), 0.004, 0.996)).g;
  float hU1 = texture2D(uOpticalTex, clamp(fuv + vec2(0.0, e1.y), 0.004, 0.996)).g;

  float hL2 = texture2D(uOpticalTex, clamp(fuv - vec2(e2.x, 0.0), 0.004, 0.996)).g;
  float hR2 = texture2D(uOpticalTex, clamp(fuv + vec2(e2.x, 0.0), 0.004, 0.996)).g;
  float hD2 = texture2D(uOpticalTex, clamp(fuv - vec2(0.0, e2.y), 0.004, 0.996)).g;
  float hU2 = texture2D(uOpticalTex, clamp(fuv + vec2(0.0, e2.y), 0.004, 0.996)).g;

  // Fine & medium wave slope + curvature focusing (convex crests converge rays into bright needles!)
  vec2 gradFine = vec2(hR1 - hL1, hU1 - hD1) * (255.0 / 127.0) * 0.5;
  vec2 gradBroad = vec2(hR2 - hL2, hU2 - hD2) * (255.0 / 127.0) * 0.5;
  vec2 grad = gradFine * 0.65 + gradBroad * 0.35;

  float lapFine = (hL1 + hR1 + hD1 + hU1) - 4.0 * c0.g;
  float lapBroad = (hL2 + hR2 + hD2 + hU2) - 4.0 * c0.g;
  // Positive convergence spikes form razor-crisp optical caustic lines
  float converge = max(0.0, -(lapFine * 22.0 + lapBroad * 12.0));
  float ridgeFocus = clamp(pow(converge, 1.35) * 0.95 + length(grad) * 6.5, 0.0, 2.2);

  // Chromatic dispersion: R, G, B rays refract at slightly different offsets along wave normal
  vec2 dispOff = grad * 0.095 + vec2(0.004, -0.003);
  vec4 sR = texture2D(uOpticalTex, clamp(fuv + dispOff * 1.15, 0.004, 0.996));
  vec4 sG = c0;
  vec4 sB = texture2D(uOpticalTex, clamp(fuv - dispOff * 1.15, 0.004, 0.996));

  vec3 prism = causticSpectrum(sR.r * 700.0, sG.r * 700.0, sB.r * 700.0);

  // Fine refractive caustic micro-web advected by live GPU capillary gradients
  vec2 refractP = arenaPos * 5.2 + grad * 9.5;
  float w1 = vnoise(refractP + vec2(uTime * 0.22, -uTime * 0.16));
  float w2 = vnoise(refractP * 1.85 - grad * 7.0 + vec2(-uTime * 0.26, uTime * 0.19));
  float sharpFilament = pow(clamp(1.0 - abs(w1 - w2) * 4.2, 0.0, 1.0), 4.0);

  // Razor-bright meniscus caustic ring around ruptured Newton Black tear edges
  float aL = texture2D(uOpticalTex, clamp(fuv - vec2(e2.x, 0.0), 0.004, 0.996)).a;
  float aR = texture2D(uOpticalTex, clamp(fuv + vec2(e2.x, 0.0), 0.004, 0.996)).a;
  float aD = texture2D(uOpticalTex, clamp(fuv - vec2(0.0, e2.y), 0.004, 0.996)).a;
  float aU = texture2D(uOpticalTex, clamp(fuv + vec2(0.0, e2.y), 0.004, 0.996)).a;
  float tearEdge = clamp(length(vec2(aR - aL, aU - aD)) * 2.8, 0.0, 1.0);
  float tearInside = 1.0 - c0.a;

  // Direct conservatory skylight shaft passing cleanly through open Newton Black tears
  vec3 tearRimCaustic = mix(uKeyLightColor, prism * 1.25, 0.55) * tearEdge * 1.15;
  vec3 directShaft = mix(uRimLightColor, uKeyLightColor, 0.65) * tearInside * 0.22;

  // Full-membrane chromatic dispersion shockwave projected onto the deep -1.85m condenser basin
  // (disciplined cap so PRISM ZONE keeps rich golden-sapphire depth instead of bleaching white!)
  vec3 dispShock = vec3(sR.b, sG.b, sB.b) * prism;
  float shockFront = clamp(length(vec2(sR.b - sB.b, sG.b - c0.b)) * 3.5, 0.0, 1.0);
  vec3 surfCaustic = min(vec3(0.55), prism * c0.b * 0.38 + dispShock * (0.35 + shockFront * 0.62));

  float filmTrans = smoothstep(0.02, 0.12, c0.r) * c0.a;
  return prism * (0.12 + ridgeFocus * 0.52 + sharpFilament * 0.44) * filmTrans +
         tearRimCaustic +
         directShaft +
         surfCaustic;
}

float frameApertureDist(vec2 p, int shape) {
  if (shape == 1) {
    // Matches chamber_hex.glb apothem (0.91365) so zero caustic leaks past flat hex sides!
    vec2 a = abs(p);
    return max(a.y, a.x * 0.8660254 + a.y * 0.5) / 0.895;
  }
  if (shape == 2) {
    float ang = atan(-p.y, p.x);
    float lim = 0.99 + 0.042 * cos(8.0 * ang);
    return length(p) / lim;
  }
  return length(p);
}

void main() {
  // Project world XZ strictly inside the suspended optical aperture basin (y = -1.85m).
  // Discard outside r > 0.985 immediately so zero dark floor pixels ever peek beneath the vessel's lower bevel!
  vec2 arenaPos = vec2(vWorldPos.x, -vWorldPos.z) / (uArenaRadius * 1.01);
  float r = frameApertureDist(arenaPos, uFrameShape);
  if (r > 0.985) discard;
  float distM = length(vWorldPos.xz);

  // ===========================================================================
  // Honed Cool Obsidian-Slate Optical Conservatory Workbench Base
  // ===========================================================================
  vec2 tileUv = vWorldPos.xz * 0.24;
  float fineGrain =
    vnoise(tileUv * 16.0) * 0.50 +
    vnoise(tileUv * 38.0) * 0.30 +
    vnoise(tileUv * 84.0) * 0.20;

  // Act-Matched Illuminated Deep Optical Condenser Basin at y = -1.85m!
  // Looking DOWN through the translucent soap film reveals each Act's distinct sunken sanctuary!
  float splitAmt = clamp(max(uSplitBridge, uFrameShape == 3 ? 1.0 : 0.0), 0.0, 1.0);
  vec3 actWellTint = mix(uSkyTop * 0.14, uSkyHorizon * 0.12, 0.45);
  if (uActIndex == 5) {
    actWellTint = vec3(0.008, 0.009, 0.018);
  }
  vec3 coolSlate = mix(vec3(0.018, 0.024, 0.038), uFloorTint * vec3(0.58, 0.68, 0.86), 0.36);
  float wellMask = 1.0 - smoothstep(0.68, 1.02, r);
  float centerLens = exp(-r * r * 3.0);

  // Twin-Basin Dual Condenser Lenses on Split-Film Chambers (Left -0.46, Right +0.46)
  vec2 leftRel = arenaPos - vec2(-0.46, 0.0);
  vec2 rightRel = arenaPos - vec2(0.46, 0.0);
  float dLeft = length(leftRel);
  float dRight = length(rightRel);
  float dualLensGlow = (exp(-dLeft * dLeft * 8.8) + exp(-dRight * dRight * 8.8)) * 0.92;
  float bridgeDividerShadow = exp(-sq(arenaPos.x / 0.095)) * (1.0 - smoothstep(0.84, 0.99, abs(arenaPos.y)));
  float lensCore = mix(centerLens, dualLensGlow * (1.0 - bridgeDividerShadow * 0.72), splitAmt);

  vec3 condenserWell = mix(
    coolSlate,
    actWellTint + uKeyLightColor * (0.042 + lensCore * 0.078),
    wellMask
  );
  // Subtle warm-gold vs cool-sapphire dual optical lens tint on twin basins!
  if (splitAmt > 0.01) {
    vec3 twinLensTint =
      mix(uKeyLightColor, vec3(0.98, 0.76, 0.34), 0.45) * exp(-dLeft * dLeft * 11.0) * 0.085 +
      mix(uRimLightColor, vec3(0.42, 0.78, 1.04), 0.45) * exp(-dRight * dRight * 11.0) * 0.085;
    condenserWell += twinLensTint * wellMask * splitAmt;
    condenserWell *= (1.0 - bridgeDividerShadow * 0.42 * splitAmt);
  }
  vec3 slateBase = condenserWell * (0.78 + fineGrain * 0.34);

  if (uHasAlbedo > 0.5) {
    vec3 texCol = texture2D(uAlbedoMap, fract(tileUv)).rgb;
    float texLuma = dot(texCol, vec3(0.299, 0.587, 0.114));
    vec3 honedStone = mix(vec3(texLuma), texCol, 0.30) * vec3(0.76, 0.86, 1.04);
    slateBase = mix(slateBase, honedStone * 0.12 + condenserWell * 0.62, 0.42);
  }

  // Submerged precision brass/titanium condenser reticle rings inside the deep 3D basin!
  // Viewed in real 3D parallax 1.85m beneath the translucent soap film!
  float ang = atan(vWorldPos.z, vWorldPos.x);
  float singleFade = 1.0 - splitAmt * 0.82;
  float subRingA = smoothstep(0.024, 0.003, abs(distM - uArenaRadius * 0.38)) * wellMask * singleFade;
  float subRingB = smoothstep(0.022, 0.003, abs(distM - uArenaRadius * 0.68)) * wellMask * singleFade;
  float subTicks = smoothstep(0.010, 0.0, abs(sin(ang * 18.0))) *
                   smoothstep(uArenaRadius * 0.62, uArenaRadius * 0.66, distM) *
                   smoothstep(uArenaRadius * 0.74, uArenaRadius * 0.70, distM) * wellMask * singleFade;
  float subCross = smoothstep(0.008, 0.0, abs(sin(ang * 2.0))) *
                   smoothstep(uArenaRadius * 0.88, uArenaRadius * 0.36, distM) *
                   smoothstep(uArenaRadius * 0.14, uArenaRadius * 0.22, distM) * wellMask * singleFade;

  // Dual counter-rotating mini astrolabe condenser rings on Split-Film chambers!
  float twinRings = 0.0;
  float twinTicks = 0.0;
  if (splitAmt > 0.01) {
    float angL = atan(leftRel.y, leftRel.x) + uTime * 0.22;
    float angR = atan(rightRel.y, rightRel.x) - uTime * 0.22;
    float lOuter = smoothstep(0.016, 0.002, abs(dLeft - 0.36));
    float lInner = smoothstep(0.014, 0.002, abs(dLeft - 0.21));
    float rOuter = smoothstep(0.016, 0.002, abs(dRight - 0.36));
    float rInner = smoothstep(0.014, 0.002, abs(dRight - 0.21));
    float lTick = smoothstep(0.014, 0.0, abs(sin(angL * 12.0))) *
                  smoothstep(0.31, 0.34, dLeft) * smoothstep(0.41, 0.38, dLeft);
    float rTick = smoothstep(0.014, 0.0, abs(sin(angR * 12.0))) *
                  smoothstep(0.31, 0.34, dRight) * smoothstep(0.41, 0.38, dRight);
    float bridgeRail = smoothstep(0.014, 0.002, abs(abs(arenaPos.x) - 0.072)) *
                       (1.0 - smoothstep(0.76, 0.94, abs(arenaPos.y)));
    twinRings = (lOuter + lInner * 0.85 + rOuter + rInner * 0.85 + bridgeRail * 0.72) * wellMask * splitAmt;
    twinTicks = (lTick + rTick) * wellMask * splitAmt;
  }

  float rTrack1 = smoothstep(0.022, 0.002, abs(distM - uArenaRadius * 1.18));
  float rTrack2 = smoothstep(0.018, 0.002, abs(distM - uArenaRadius * 1.54));
  float rTrack3 = smoothstep(0.015, 0.002, abs(distM - uArenaRadius * 1.98));

  float tickZone = smoothstep(uArenaRadius * 1.20, uArenaRadius * 1.24, distM) *
                   smoothstep(uArenaRadius * 1.36, uArenaRadius * 1.32, distM);
  float majorTicks = smoothstep(0.012, 0.0, abs(sin(ang * 12.0))) * tickZone;
  float minorTicks = smoothstep(0.008, 0.0, abs(sin(ang * 36.0))) *
                     smoothstep(uArenaRadius * 1.20, uArenaRadius * 1.23, distM) *
                     smoothstep(uArenaRadius * 1.29, uArenaRadius * 1.26, distM);

  float cardinals = smoothstep(0.007, 0.0, abs(sin(ang * 2.0))) *
                    smoothstep(uArenaRadius * 2.04, uArenaRadius * 1.18, distM) *
                    smoothstep(uArenaRadius * 1.14, uArenaRadius * 1.20, distM);

  vec3 satinTitanium = vec3(0.22, 0.26, 0.34);
  vec3 warmChampagne = vec3(0.46, 0.36, 0.22);
  vec3 inlayCol =
    warmChampagne * (subRingA * 0.55 + subRingB * 0.48 + subTicks * 0.42 + twinRings * 0.58 + twinTicks * 0.46 + rTrack2 * 0.34 + majorTicks * 0.30) +
    satinTitanium * (subCross * 0.32 + rTrack1 * 0.38 + rTrack3 * 0.24 + minorTicks * 0.22 + cardinals * 0.20);

  // Studio directional + honed-slate specular lighting
  vec3 N = vec3(0.0, 1.0, 0.0);
  if (uHasNormal > 0.5) {
    vec3 nm = texture2D(uNormalMap, fract(tileUv)).xyz * 2.0 - 1.0;
    N = normalize(vec3(nm.x * 0.38, 1.0, nm.y * 0.38));
  }
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L1 = normalize(vec3(3.2, 6.8, 3.6));
  vec3 L2 = normalize(vec3(-4.2, 4.6, -3.2));
  vec3 H1 = normalize(L1 + V);

  float ndl = clamp(dot(N, L1) * 0.72 + dot(N, L2) * 0.28, 0.30, 1.0);
  float slateSpec = pow(max(dot(N, H1), 0.0), 42.0) * 0.065;
  float inlaySpec = pow(max(dot(N, H1), 0.0), 76.0) * (subRingA + subRingB + twinRings + rTrack1 + rTrack2 + majorTicks) * 0.32;

  vec3 tableCol = (slateBase + inlayCol) * ndl + uKeyLightColor * (slateSpec + inlaySpec);

  // Soft studio contact shadow cast downward by the suspended machined chamber aperture wall
  float bs = (r - 0.94) / 0.14;
  float bezelShadow = 1.0 - 0.65 * exp(-(bs * bs));
  tableCol *= bezelShadow;

  // ===========================================================================
  // Refracted Pearlescent Rainbow Caustics — Shape-Masked Strictly Inside Deep Basin!
  // Shimmers vividly 1.85m below the translucent liquid film with true 3D parallax!
  // ===========================================================================
  vec3 caustics = vec3(0.0);
  if (r < 0.94) {
    float apertureMask = 1.0 - smoothstep(0.56, 0.91, r);
    if (apertureMask > 0.001) {
      vec2 samplePos = arenaPos;
      if (uVortexSpin > 0.005) {
        float vR = length(arenaPos);
        float swirlAng = uVortexSpin * 1.45 * exp(-vR * 1.9) + uTime * 0.35 * uVortexSpin;
        float cs = cos(swirlAng);
        float sn = sin(swirlAng);
        samplePos = vec2(arenaPos.x * cs - arenaPos.y * sn, arenaPos.x * sn + arenaPos.y * cs);
      }
      caustics += sampleRefractedCaustics(samplePos) * apertureMask;
      if (uVortexSpin > 0.005) {
        float vR = length(arenaPos);
        float arms = pow(max(0.0, 0.5 + 0.5 * sin(ang * 4.0 + vR * 15.0 - uTime * 5.0)), 4.0);
        caustics += vec3(1.08, 0.92, 0.62) * arms * exp(-vR * 1.5) * uVortexSpin * apertureMask * 0.38;
      }
    }
    // Projected golden optical caustic disc directly beneath Act 1's Solar Focal Spot!
    if (uFocalSpot.w > 0.01) {
      float fDist = length(arenaPos - uFocalSpot.xy) / max(0.14, uFocalSpot.z);
      float fGlow = exp(-fDist * fDist * 2.2) * uFocalSpot.w * apertureMask;
      caustics += vec3(1.15, 0.84, 0.30) * fGlow * 0.45;
    }
    // Projected golden tension-ring caustic beneath a closing Bubble-Lasso!
    if (uLassoGlow.w > 0.01) {
      float lDist = length(arenaPos - uLassoGlow.xy) / max(0.09, uLassoGlow.z);
      float lRing = exp(-sq((lDist - 0.94) / 0.16)) * uLassoGlow.w * apertureMask;
      caustics += vec3(1.12, 0.84, 0.34) * lRing * 0.42;
    }
    // Projected Boss 3 Glassblower's Lung molten-gold -> icy-cyan thermal ring on deep condenser basin!
    if (uThermalRing.y > 0.01) {
      float tRad = max(0.05, uThermalRing.x);
      float tBand = exp(-sq((r - tRad) / 0.095)) * uThermalRing.y * apertureMask;
      vec3 tCol = uThermalRing.z > 0.5
        ? vec3(0.32, 0.86, 1.18)
        : mix(vec3(1.22, 0.58, 0.16), vec3(0.32, 0.96, 1.18), smoothstep(0.24, 0.80, tRad) * 0.78);
      caustics += tCol * tBand * 0.52;
    }
    // Twin-Basin dual optical condenser caustic halos flanking the central aqueduct bridge!
    if (splitAmt > 0.01) {
      float lLensRing = exp(-sq((dLeft - 0.34) / 0.09));
      float rLensRing = exp(-sq((dRight - 0.34) / 0.09));
      float pulseL = 0.72 + 0.28 * sin(uTime * 2.4 + dLeft * 9.0);
      float pulseR = 0.72 + 0.28 * sin(uTime * 2.4 - dRight * 9.0 + 1.57);
      vec3 twinCaustic =
        mix(uKeyLightColor, vec3(1.06, 0.82, 0.38), 0.5) * lLensRing * pulseL * 0.26 +
        mix(uRimLightColor, vec3(0.46, 0.84, 1.12), 0.5) * rLensRing * pulseR * 0.26;
      caustics = caustics * (1.0 - bridgeDividerShadow * 0.48 * splitAmt) + twinCaustic * apertureMask * splitAmt;
    }
  }

  float fever = max(uOverdrive, uZoneActive);
  // Deepened -1.85m condenser basin perimeter rim glow + sympathetic Audio FFT astrolabe heartbeat
  float basinRimRing = smoothstep(0.66, 0.88, r) * (1.0 - smoothstep(0.90, 0.98, r));
  float rimHarmonic = 0.68 + 0.32 * sin(ang * 8.0 - uTime * (2.6 + fever * 4.5));
  vec3 basinRimCol = mix(uKeyLightColor * 0.55 + uRimLightColor * 0.45, vec3(1.18, 0.90, 0.38), clamp(fever * 0.72 + uBeatPulse * 0.35, 0.0, 1.0));
  vec3 climaxRimGlow = basinRimCol * basinRimRing * rimHarmonic * (0.12 + fever * 0.44 + uBeatPulse * 0.24);

  // Subtle musical beat shimmer pulsing along submerged astrolabe condenser rings
  vec3 audioAstrolabeGlow = mix(uKeyLightColor, vec3(0.76, 0.90, 1.12), 0.45) *
                            (subRingA + subRingB + twinRings * 0.85) * (uAudioBass * 0.16 + uBeatPulse * 0.26);

  float tableFalloff = smoothstep(13.5, 2.6, distM);
  vec3 conservatoryAmbient = mix(vec3(0.010, 0.014, 0.024), uSkyTop * 0.08, 0.45);
  vec3 zoneGoldBoost = mix(vec3(1.0), vec3(1.16, 0.96, 0.56), uZoneActive * 0.55);
  float causticGain = 0.92 + fever * 0.42 + uAudioBass * 0.16 + uBeatPulse * 0.18;
  vec3 col = mix(conservatoryAmbient, tableCol + climaxRimGlow + audioAstrolabeGlow + min(vec3(0.95), caustics * zoneGoldBoost * causticGain), tableFalloff);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function createCausticsMaterial(opticalTexture: THREE.Texture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: CAUSTICS_VERTEX_SHADER,
    fragmentShader: CAUSTICS_FRAGMENT_SHADER,
    uniforms: {
      uOpticalTex: { value: opticalTexture },
      // Safe no-op alias kept during parallel integration
      uFluidTex: { value: opticalTexture },
      uTexelSize: { value: new THREE.Vector2(1 / 256, 1 / 256) },
      uAlbedoMap: { value: null },
      uNormalMap: { value: null },
      uHasAlbedo: { value: 0 },
      uHasNormal: { value: 0 },
      uTime: { value: 0 },
      uArenaRadius: { value: 2.6 },
      uFrameShape: { value: 0 },
      uActIndex: { value: 1 },
      uSkyTop: { value: new THREE.Color('#1c6b9c') },
      uSkyHorizon: { value: new THREE.Color('#f4d29b') },
      uFloorTint: { value: new THREE.Color('#131926') },
      uKeyLightColor: { value: new THREE.Color('#fff1dc') },
      uRimLightColor: { value: new THREE.Color('#7ca8ff') },
      uSpectralShift: { value: 0 },
      uOverdrive: { value: 0 },
      uZoneActive: { value: 0 },
      uAudioBass: { value: 0 },
      uBeatPulse: { value: 0 },
      uVortexSpin: { value: 0 },
      uSplitBridge: { value: 0 },
      uLassoGlow: { value: new THREE.Vector4(0, 0, 0.22, 0) },
      uThermalRing: { value: new THREE.Vector4(0, 0, 0, 0) },
      uFocalSpot: { value: new THREE.Vector4(0, 0, 0.24, 0) },
    },
  });
}
