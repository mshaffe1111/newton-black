import * as THREE from 'three';
import type { ChamberDef } from '../contracts/types';

export interface GpuOpticalFluidOptions {
  /** FBO resolution on mobile / small viewports (default: 256) */
  mobileSize?: number;
  /** FBO resolution on desktop viewports (default: 512) */
  desktopSize?: number;
  /** Force UnsignedByteType instead of HalfFloatType (for diagnostics) */
  forceUnsignedByte?: boolean;
}

const MAX_STYLUS_SPLATS = 4;
const MAX_PEARL_SPLATS = 6;
const MAX_HOLE_SPLATS = 6;
const MAX_STITCH_SPLATS = 6;
const MAX_WAKE_SPLATS = 12;

// =============================================================================
// Shared Fullscreen Quad Vertex Shader
// =============================================================================

const FULLSCREEN_VERT = /* glsl */ `
precision highp float;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

// =============================================================================
// Pass 0: Initial Macro Soap-Film Laminar Optical State Seeding
// Channels (encoded in [0, 1] for 100% HalfFloat + UnsignedByte parity):
//   Optical FBO: R = thicknessNorm (0..1 -> 0..700nm)
//                G = waveHeight * 0.5 + 0.5 (-1..1 -> 0..1)
//                B = surfactant (0..1)
//                A = intactMask (1 = liquid film, 0 = ruptured void)
//   Velocity FBO: R = vx * 0.5 + 0.5
//                 G = vy * 0.5 + 0.5
//                 B = waveVel * 0.5 + 0.5
//                 A = vorticity * 0.5 + 0.5
// =============================================================================

const INIT_OPTICAL_FRAG = /* glsl */ `
precision highp float;
uniform float uSeed;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.53);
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

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float ang = atan(p.y, p.x);

  // Serene, museum-grade single-sweep laminar silk streamlines:
  // calm crystal interior so 1.55x heroic 3D creatures POP like jewelry,
  // ready to erupt into razor-sharp spectral waves the instant the player touches!
  vec2 q = vec2(
    fbm(p * 0.95 + vec2(uSeed * 0.37, 1.4)),
    fbm(p * 0.95 + vec2(5.2, uSeed * 0.29))
  );
  vec2 silk = p + (q - 0.5) * 0.58;

  // Broad, tranquil optical interference bands (220nm..540nm) with silky curvature
  float flowStream =
    sin(silk.x * 1.65 + silk.y * 1.35 + uSeed) * 86.0 +
    cos((silk.x - silk.y) * 1.85 - uSeed * 0.55) * 54.0 +
    sin(ang * 2.0 + r * 2.2 + q.x * 2.0) * 22.0;

  // Lush refractive liquid meniscus hugging the sculpted Act vessel rim
  float rimMeniscus = smoothstep(0.70, 1.02, r) * 210.0;
  float nm = clamp(325.0 + flowStream + rimMeniscus, 155.0, 645.0);

  gl_FragColor = vec4(nm / 700.0, 128.0 / 255.0, 0.0, 1.0);
}
`;

const INIT_VEL_FRAG = /* glsl */ `
precision highp float;
uniform float uSeed;
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  // Gentle laminar rotational swirl inside the aperture
  float damp = 1.0 - smoothstep(0.65, 1.02, r);
  vec2 tang = vec2(-p.y, p.x) * (0.045 * damp);
  const float ZERO_ENC = 128.0 / 255.0;
  gl_FragColor = vec4(tang * (127.0 / 255.0) + ZERO_ENC, ZERO_ENC, ZERO_ENC);
}
`;

// =============================================================================
// Pass 1: Velocity Advection + Curl-Noise Micro-Vorticity + Capillary Wave
// Velocity + Marangoni Pressure Gradient + Interactive Impulses
// =============================================================================

const STEP_VEL_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uVelTex;
uniform sampler2D uOptTex;
uniform vec2 uTexelSize;
uniform float uDt;
uniform float uTime;
uniform vec2 uGravitySlope;
uniform float uAudioBass;
uniform float uBeatPulse;
uniform vec3 uVortex; // (cx, cy, spin01) Boss 5 Phase 3 relativistic inward spiral
uniform vec3 uThermalRing; // (radius, intensity, dir: -1=inhale, +1=exhale) Boss 3 Thermal Pulse

// Stylus impulses: Pos = (x, y, strength, active), Vel = (dx, dy, speed, 0)
uniform vec4 uStylusPos[${MAX_STYLUS_SPLATS}];
uniform vec4 uStylusVel[${MAX_STYLUS_SPLATS}];
uniform int uStylusCount;

// Pearl Marangoni rings: (x, y, radius, strength)
uniform vec4 uPearls[${MAX_PEARL_SPLATS}];
uniform int uPearlCount;

// Newton Black holes: (x, y, radius, stateFlag: 1=meta, 2=ruptured)
uniform vec4 uHoles[${MAX_HOLE_SPLATS}];
uniform int uHoleCount;

// Stitch weld lines: Start=(x1,y1,isTesla,active), End=(x2,y2,0,0)
uniform vec4 uStitchA[${MAX_STITCH_SPLATS}];
uniform vec4 uStitchB[${MAX_STITCH_SPLATS}];
uniform int uStitchCount;

// Creature / hazard wakes: Pos=(x,y,radius,drain), Vel=(vx,vy,0,0)
uniform vec4 uWakePos[${MAX_WAKE_SPLATS}];
uniform vec4 uWakeVel[${MAX_WAKE_SPLATS}];
uniform int uWakeCount;

varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.53);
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

// Divergence-free 2D curl-noise micro-vorticity for silky oil-on-water striations
vec2 curlMicroFlow(vec2 p, float t) {
  float e = 0.035;
  vec2 shift = vec2(t * 0.14, -t * 0.11);
  float n0 = vnoise(p * 3.1 + shift) + 0.45 * vnoise(p * 6.4 - shift * 1.3);
  float nx = vnoise((p + vec2(e, 0.0)) * 3.1 + shift) + 0.45 * vnoise((p + vec2(e, 0.0)) * 6.4 - shift * 1.3);
  float ny = vnoise((p + vec2(0.0, e)) * 3.1 + shift) + 0.45 * vnoise((p + vec2(0.0, e)) * 6.4 - shift * 1.3);
  return vec2(ny - n0, -(nx - n0)) / e;
}

const float ZERO_ENC = 128.0 / 255.0;
const float ENC_SCALE = 127.0 / 255.0;
const float DEC_SCALE = 255.0 / 127.0;

vec2 decodeVel(vec4 s) {
  return (s.rg - ZERO_ENC) * DEC_SCALE;
}

float decodeWaveH(vec4 s) {
  return (s.g - ZERO_ENC) * DEC_SCALE;
}

float sq(float x) {
  return x * x;
}

float distToSegment(vec2 p, vec2 a, vec2 b, out vec2 nearest) {
  vec2 ab = b - a;
  float len2 = max(1e-6, dot(ab, ab));
  float t = clamp(dot(p - a, ab) / len2, 0.0, 1.0);
  nearest = a + ab * t;
  return length(p - nearest);
}

void main() {
  vec2 arenaPos = vUv * 2.0 - 1.0;
  float rad = length(arenaPos);
  vec2 dx = vec2(uTexelSize.x, 0.0);
  vec2 dy = vec2(0.0, uTexelSize.y);

  // Sample current velocity + semi-Lagrangian self-advection
  vec4 vC = texture2D(uVelTex, vUv);
  vec2 vel0 = decodeVel(vC);
  vec2 prevUv = clamp(vUv - vel0 * (uDt * 0.36), uTexelSize * 1.5, 1.0 - uTexelSize * 1.5);
  vec4 vAdv = texture2D(uVelTex, prevUv);
  vec2 vel = decodeVel(vAdv);
  float waveVel = (vC.b - ZERO_ENC) * DEC_SCALE;

  // Compute local vorticity & subtle vorticity confinement to preserve gossamer fluid tendrils
  vec2 vL = decodeVel(texture2D(uVelTex, clamp(vUv - dx, 0.0, 1.0)));
  vec2 vR = decodeVel(texture2D(uVelTex, clamp(vUv + dx, 0.0, 1.0)));
  vec2 vD = decodeVel(texture2D(uVelTex, clamp(vUv - dy, 0.0, 1.0)));
  vec2 vU = decodeVel(texture2D(uVelTex, clamp(vUv + dy, 0.0, 1.0)));
  float curl = (vR.y - vL.y) - (vU.x - vD.x);

  // Hypnotic living laminar curl-drift current + gentle Marangoni rotational convection
  // so the cold-load soap dome breathes, stretches & shimmers alive like a nebula in glass!
  float interiorMask = 1.0 - smoothstep(0.76, 1.01, rad);
  vec2 microCurl = curlMicroFlow(arenaPos, uTime * 1.35) * 0.072 * interiorMask;
  vec2 orbitalDrift = vec2(-arenaPos.y, arenaPos.x) * (0.042 * (0.65 + 0.35 * sin(uTime * 0.45 + rad * 3.2)) * interiorMask);
  vel += (microCurl + orbitalDrift) * uDt;

  // Gentle ambient capillary surface shimmer + sympathetic Audio FFT Chladni standing wave
  float livingBreath = (
    sin(arenaPos.x * 4.4 + uTime * 1.75) * cos(arenaPos.y * 4.0 - uTime * 1.45) +
    0.55 * sin((arenaPos.x - arenaPos.y) * 6.2 + uTime * 2.25)
  ) * 0.022 * interiorMask;
  float audioStanding = sin(rad * 14.0 - uTime * 5.2) * (uAudioBass * 0.032 + uBeatPulse * 0.055) * interiorMask;
  waveVel += (livingBreath + audioStanding) * uDt * 12.0;

  // Gravity slope drainage velocity
  vel += uGravitySlope * (0.28 * uDt * interiorMask);

  // Optical state neighbors for Marangoni surfactant gradient & capillary wave Laplacian
  vec4 oC = texture2D(uOptTex, vUv);
  vec4 oL = texture2D(uOptTex, clamp(vUv - dx, 0.0, 1.0));
  vec4 oR = texture2D(uOptTex, clamp(vUv + dx, 0.0, 1.0));
  vec4 oD = texture2D(uOptTex, clamp(vUv - dy, 0.0, 1.0));
  vec4 oU = texture2D(uOptTex, clamp(vUv + dy, 0.0, 1.0));

  // Marangoni surface-tension force: fluid jets outward away from high-surfactant spots
  vec2 surfGrad = vec2(oR.b - oL.b, oU.b - oD.b);
  vel -= surfGrad * (2.6 * uDt);

  // Capillary surface wave equation: d(waveVel)/dt = c^2 * Laplacian(h)
  // Using wider 2-texel stencil blend keeps crisp ring dispersion at both 256 and 512 res
  float hC = decodeWaveH(oC);
  float hL = decodeWaveH(oL);
  float hR = decodeWaveH(oR);
  float hD = decodeWaveH(oD);
  float hU = decodeWaveH(oU);
  float hLap = (hL + hR + hD + hU) * 0.25 - hC;

  // Subtle thickness-coupled wave speed (thicker emerald is heavier, silver vibrates faster)
  float waveDt = min(uDt, 0.022);
  float waveSpeed = mix(34.0, 20.0, oC.r);
  waveVel += hLap * waveSpeed * (waveDt * 1.12);

  // Boss 5 Phase 3 relativistic inward spiral vortex force
  if (uVortex.z > 0.005) {
    vec2 vDelta = arenaPos - uVortex.xy;
    float vDist = length(vDelta) + 0.03;
    vec2 vTang = vec2(-vDelta.y, vDelta.x) / vDist;
    vec2 vIn = -vDelta / vDist;
    float vFall = exp(-vDist * vDist * 2.4) * interiorMask * uVortex.z;
    vel += (vTang * 0.65 + vIn * 0.24) * (vFall * uDt * 2.2);
  }

  // Boss 3 Glassblower's Lung Thermal Inhale/Exhale Fluid Wave
  if (uThermalRing.y > 0.005) {
    float tRad = max(0.05, uThermalRing.x);
    float tInt = uThermalRing.y;
    vec2 rUnit = arenaPos / max(0.02, rad);
    float band = exp(-sq((rad - tRad) / 0.085)) * interiorMask;
    if (uThermalRing.z < 0.0) {
      // Inhale: smooth centripetal capillary suction pulling film inward
      float pullEnv = (0.35 + 0.65 * band) * smoothstep(0.04, 0.24, rad) * interiorMask;
      vel -= rUnit * (pullEnv * tInt * uDt * 1.95);
      waveVel -= band * tInt * 0.62;
    } else {
      // Exhale: dramatic outward molten-to-cyan capillary shock wave crest
      vel += rUnit * (band * tInt * uDt * 2.85);
      waveVel += band * tInt * 1.18;
    }
  }

  // 1. Stylus Elastic Dimple + Directional Jet Impulses (continuous capsule segment, zero dot stepping!)
  //    sp.w == 1.0: Player Stylus | sp.w > 1.5: Boss 4 Rival Sovereign Counter-Calligraphy
  for (int i = 0; i < ${MAX_STYLUS_SPLATS}; i++) {
    if (i >= uStylusCount) break;
    vec4 sp = uStylusPos[i];
    vec4 sv = uStylusVel[i];
    vec2 segA = sp.xy - sv.xy;
    vec2 segB = sp.xy;
    vec2 nearPt = segB;
    float d = distToSegment(arenaPos, segA, segB, nearPt);
    bool isRival = sp.w > 1.5;
    float rStylus = isRival ? 0.145 : 0.165;
    if (d < rStylus) {
      float f = pow(1.0 - d / rStylus, 2.0);
      float strength = sp.z;
      vec2 dir = sv.xy;
      float speed = sv.z;
      vec2 delta = arenaPos - nearPt;
      // Push liquid smoothly along continuous stroke ribbon
      vel += (dir / max(0.012, speed)) * min(speed, 0.12) * (f * 26.0 * strength);
      // Elastic surface depression under stylus + prominent 3D leading bow crest
      float align = dot(delta / (d + 0.015), dir / max(0.001, speed));
      float dimple = isRival
        ? (0.58 * f - 0.36 * exp(-d * d * 210.0)) * strength
        : (-0.64 * exp(-d * d * 175.0) + 0.56 * align * f) * strength;
      waveVel += dimple * (0.78 + min(1.5, speed * 9.5));
    }
  }

  // 2. Marangoni Pearl Shockwave Radial Jet & Capillary Ring
  for (int i = 0; i < ${MAX_PEARL_SPLATS}; i++) {
    if (i >= uPearlCount) break;
    vec4 pl = uPearls[i];
    vec2 delta = arenaPos - pl.xy;
    float d = length(delta);
    float pr = max(0.05, pl.z);
    if (d < pr * 1.45) {
      vec2 rDir = delta / (d + 0.006);
      // Crisp radial chromatic shockwave ring + sweeping Marangoni capillary wall
      float ring = exp(-sq((d - pr * 0.66) / max(0.028, pr * 0.16)));
      float core = exp(-sq(d / max(0.04, pr * 0.34)));
      vel += rDir * (ring * 1.32 + core * 0.42) * pl.w;
      waveVel += (ring * 1.42 - core * 0.58) * pl.w;
    }
  }

  // 3. Smooth Circular Liquid Tear Retraction (Taylor-Culick Outward Rim Jet)
  for (int i = 0; i < ${MAX_HOLE_SPLATS}; i++) {
    if (i >= uHoleCount) break;
    vec4 h = uHoles[i];
    if (h.w < 0.5) continue;
    vec2 delta = arenaPos - h.xy;
    float d = length(delta);
    float hr = max(0.018, h.z);
    vec2 rDir = delta / (d + 0.005);
    if (h.w > 1.5) {
      // Outward retracting Taylor-Culick rim velocity & towering 3D capillary lip wave
      float rimWave = exp(-sq((d - (hr + 0.024)) / 0.026));
      vel += rDir * (rimWave * 0.48 * (uDt * 60.0));
      waveVel += rimWave * 0.46 * (uDt * 60.0);
      if (d < hr) {
        vel *= 0.35;
        waveVel *= 0.35;
      }
    } else {
      // Metastable surface-tension dimple tremor
      float tremor = exp(-sq((d - hr) / 0.026));
      waveVel += tremor * sin(uTime * 28.0) * 0.14;
    }
  }

  // 4. Heated Filament Stitch Snap (sa.w == 1) OR Silk Weaver Tension Crease Ridge (sa.w > 1.5)
  for (int i = 0; i < ${MAX_STITCH_SPLATS}; i++) {
    if (i >= uStitchCount) break;
    vec4 sa = uStitchA[i];
    vec4 sb = uStitchB[i];
    vec2 nearPt = vec2(0.0);
    float dSeg = distToSegment(arenaPos, sa.xy, sb.xy, nearPt);
    bool isSilk = sa.w > 1.5;
    float reach = isSilk ? 0.105 : 0.14;
    if (dSeg < reach) {
      float f = pow(1.0 - dSeg / reach, 2.0);
      vec2 diffLine = nearPt - arenaPos;
      float dLen = length(diffLine);
      vec2 toLine = dLen > 1e-4 ? diffLine / dLen : vec2(0.0);
      if (isSilk) {
        // Pinch liquid tightly inward toward the taut Silk Weaver tension divider
        float sStr = max(0.25, sa.z);
        vel += toLine * (f * 0.42 * sStr);
        waveVel += (f * 0.44 - exp(-sq(dSeg / 0.022)) * 0.18) * sStr;
      } else {
        vel += toLine * (f * 0.55);
        waveVel += f * (sa.z > 0.5 ? 0.95 : 0.65);
      }
    }
  }

  // 5. Creature / Hazard Surface Wakes
  for (int i = 0; i < ${MAX_WAKE_SPLATS}; i++) {
    if (i >= uWakeCount) break;
    vec4 wp = uWakePos[i];
    vec4 wv = uWakeVel[i];
    vec2 delta = arenaPos - wp.xy;
    float d = length(delta);
    float wr = max(0.04, wp.z);
    if (d < wr * 1.8) {
      float f = pow(1.0 - d / (wr * 1.8), 2.0);
      vel += wv.xy * (f * 0.38);
      float ring = exp(-sq((d - wr * 0.72) / (wr * 0.35)));
      waveVel += (ring * 0.34 - exp(-d * d / (wr * wr * 0.45)) * 0.36);
    }
  }

  // Viscous damping & smooth no-slip meniscus damping at aperture bezel
  float velDamp = pow(0.966, uDt * 60.0);
  float wVelDamp = pow(0.958, uDt * 60.0);
  vel *= velDamp * (1.0 - smoothstep(0.92, 1.03, rad) * 0.55);
  waveVel *= wVelDamp * (1.0 - smoothstep(0.88, 1.01, rad));

  vel = clamp(vel, vec2(-1.0), vec2(1.0));
  waveVel = clamp(waveVel, -1.0, 1.0);
  float curlEnc = clamp(curl * 2.5 * ENC_SCALE + ZERO_ENC, 0.0, 1.0);

  gl_FragColor = vec4(
    clamp(vel * ENC_SCALE + ZERO_ENC, 0.0, 1.0),
    clamp(waveVel * ENC_SCALE + ZERO_ENC, 0.0, 1.0),
    curlEnc
  );
}
`;

// =============================================================================
// Pass 2: Sharpness-Preserving Optical Film Advection + Thickness PDE +
// Capillary Height + Surfactant Transport + Smooth Liquid Tear Retraction
// =============================================================================

const STEP_OPTICAL_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uOptTex;
uniform sampler2D uVelTex;
uniform sampler2D uCpuHintTex;
uniform float uCpuHintBlend;
uniform vec2 uTexelSize;
uniform float uDt;
uniform float uTime;
uniform float uEvapRate;
uniform vec3 uThermalRing; // (radius, intensity, dir: -1=inhale, +1=exhale) Boss 3 Thermal Pulse

uniform vec4 uStylusPos[${MAX_STYLUS_SPLATS}];
uniform vec4 uStylusVel[${MAX_STYLUS_SPLATS}];
uniform int uStylusCount;

uniform vec4 uPearls[${MAX_PEARL_SPLATS}];
uniform int uPearlCount;

uniform vec4 uHoles[${MAX_HOLE_SPLATS}];
uniform int uHoleCount;

uniform vec4 uStitchA[${MAX_STITCH_SPLATS}];
uniform vec4 uStitchB[${MAX_STITCH_SPLATS}];
uniform int uStitchCount;

uniform vec4 uWakePos[${MAX_WAKE_SPLATS}];
uniform vec4 uWakeVel[${MAX_WAKE_SPLATS}];
uniform int uWakeCount;

varying vec2 vUv;

const float ZERO_ENC = 128.0 / 255.0;
const float ENC_SCALE = 127.0 / 255.0;
const float DEC_SCALE = 255.0 / 127.0;

vec2 decodeVel(vec4 s) {
  return (s.rg - ZERO_ENC) * DEC_SCALE;
}

float sq(float x) {
  return x * x;
}

float distToSegment(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float len2 = max(1e-6, dot(ab, ab));
  float t = clamp(dot(p - a, ab) / len2, 0.0, 1.0);
  return length(p - (a + ab * t));
}

void main() {
  vec2 arenaPos = vUv * 2.0 - 1.0;
  float rad = length(arenaPos);
  vec2 dx = vec2(uTexelSize.x, 0.0);
  vec2 dy = vec2(0.0, uTexelSize.y);

  vec4 vNow = texture2D(uVelTex, vUv);
  vec2 vel = decodeVel(vNow);
  float waveVel = (vNow.b - ZERO_ENC) * DEC_SCALE;

  // Back-and-forth error-compensated (MacCormack-style) sharpness-preserving advection
  // Keeps optical interference bands razor-sharp like real macro soap photography!
  vec2 stepUv = vel * (uDt * 0.42);
  vec2 uvBack = clamp(vUv - stepUv, uTexelSize * 1.5, 1.0 - uTexelSize * 1.5);
  vec4 phiHat = texture2D(uOptTex, uvBack);

  vec2 uvFwd = clamp(uvBack + stepUv, uTexelSize * 1.5, 1.0 - uTexelSize * 1.5);
  vec4 phiBack = texture2D(uOptTex, uvFwd);
  vec4 phiOrig = texture2D(uOptTex, vUv);

  // Clamp error correction tightly to local 4-neighbor bounds so ZERO ringing occurs
  vec4 n0 = texture2D(uOptTex, clamp(uvBack - dx * 0.5, 0.0, 1.0));
  vec4 n1 = texture2D(uOptTex, clamp(uvBack + dx * 0.5, 0.0, 1.0));
  vec4 n2 = texture2D(uOptTex, clamp(uvBack - dy * 0.5, 0.0, 1.0));
  vec4 n3 = texture2D(uOptTex, clamp(uvBack + dy * 0.5, 0.0, 1.0));
  vec4 minN = min(min(n0, n1), min(n2, n3));
  vec4 maxN = max(max(n0, n1), max(n2, n3));

  vec4 advected = phiHat + 0.5 * (phiOrig - phiBack);
  advected = clamp(advected, minN, maxN);

  float thick = advected.r;
  float waveH = (phiOrig.g - ZERO_ENC) * DEC_SCALE;
  float surf = advected.b;
  float intact = phiOrig.a;

  // Ultra-low lateral thickness diffusion (preserves razor-crisp hairline fringes!)
  vec4 oL = texture2D(uOptTex, clamp(vUv - dx, 0.0, 1.0));
  vec4 oR = texture2D(uOptTex, clamp(vUv + dx, 0.0, 1.0));
  vec4 oD = texture2D(uOptTex, clamp(vUv - dy, 0.0, 1.0));
  vec4 oU = texture2D(uOptTex, clamp(vUv + dy, 0.0, 1.0));

  float tLap = (oL.r + oR.r + oD.r + oU.r) * 0.25 - thick;
  thick += tLap * (0.045 * uDt * 60.0);

  // Surfactant diffusion & gentle decay
  float sLap = (oL.b + oR.b + oD.b + oU.b) * 0.25 - surf;
  surf = (surf + sLap * (0.18 * uDt * 60.0)) * pow(0.955, uDt * 60.0);

  // Capillary surface wave height integration (CFL-guarded for 30fps spikes, lush 3D wave swells)
  float waveDt = min(uDt, 0.022);
  waveH = clamp(waveH + waveVel * (waveDt * 22.0), -1.0, 1.0);
  waveH *= pow(0.990, uDt * 60.0);

  // Mild evaporation / rim meniscus liquid reservoir replenishment
  float rimFeed = smoothstep(0.80, 1.01, rad);
  thick = mix(thick, max(thick, 0.78), rimFeed * 0.055 * (uDt * 60.0));
  thick += uEvapRate * uDt * (1.0 - rimFeed);

  // Optional subtle high-frequency-preserving coupling to gameplay CPU fluid thickness
  // (keeps GPU ribbons razor-sharp while honoring every gameplay drain/heal zone!)
  if (uCpuHintBlend > 0.001) {
    vec4 cpu = texture2D(uCpuHintTex, vUv);
    // Only pull low-frequency discrepancy gently so crisp GPU micro-curls survive intact
    float diff = cpu.r - thick;
    float weight = uCpuHintBlend * (abs(diff) > 0.14 ? 1.85 : 0.75);
    thick += diff * clamp(weight, 0.0, 0.35);
    surf = max(surf, cpu.b * 0.85);
  }

  // Smoothly heal intactMask back toward 1.0 where no active hole holds it open
  intact = min(1.0, intact + uDt * 2.8);

  // Boss 3 Thermal Inhale/Exhale chromatic wave band in optical thickness & surfactant
  if (uThermalRing.y > 0.005) {
    float tRad = max(0.05, uThermalRing.x);
    float tInt = uThermalRing.y;
    float tBand = exp(-sq((rad - tRad) / 0.075));
    if (uThermalRing.z < 0.0) {
      // Inhale: frosty silver-cyan contracting capillary tension band
      thick = mix(thick, 0.68, tBand * 0.35 * tInt);
      surf = min(1.0, surf + tBand * 0.38 * tInt);
      waveH -= tBand * 0.10 * tInt;
    } else {
      // Exhale: fiery molten champagne-gold -> icy-cyan thermal shock ridge
      float targetNmNorm = mix(0.36, 0.69, smoothstep(0.24, 0.82, tRad));
      thick = mix(thick, targetNmNorm, tBand * 0.58 * tInt);
      surf = min(1.0, surf + tBand * 0.72 * tInt);
      waveH += tBand * 0.18 * tInt;
    }
  }

  // 1. Stylus Continuous Capsule Ribbon:
  //    - Player DRAG (sp.w == 1): carves sleek silver-to-dark trap wake + golden bow crest
  //    - Player SLASH (high speed > 0.085): glides as crisp capillary slipstream
  //    - Boss 4 Rival Stylus (sp.w > 1.5): sketches electric royal-violet/magenta counter-calligraphy!
  for (int i = 0; i < ${MAX_STYLUS_SPLATS}; i++) {
    if (i >= uStylusCount) break;
    vec4 sp = uStylusPos[i];
    vec4 sv = uStylusVel[i];
    vec2 segA = sp.xy - sv.xy;
    vec2 segB = sp.xy;
    float d = distToSegment(arenaPos, segA, segB);
    bool isRival = sp.w > 1.5;
    float rStylus = isRival ? 0.125 : 0.145;
    if (d < rStylus) {
      float f = pow(1.0 - d / rStylus, 2.0);
      float strength = sp.z;
      float speed = sv.z;
      if (isRival) {
        // Boss 4 Rival Sovereign calligraphy: royal-violet (~395nm = 0.565) ink ridge + bold surfactant ribbon
        float coreLine = exp(-sq(d / 0.038));
        thick = mix(thick, 0.565, coreLine * 0.84 * strength);
        surf = min(1.0, surf + (coreLine * 1.0 + f * 0.45) * strength);
        waveH += (coreLine * 0.26 - f * 0.09) * strength;
      } else {
        vec2 dir = sv.xy / max(0.001, speed);
        vec2 delta = arenaPos - segB;
        float align = dot(delta / (length(delta) + 0.02), dir);

        // Taper wake drainage smoothly to zero on fast slashes so SLASH never looks like a hole carve!
        float carveMask = 1.0 - smoothstep(0.070, 0.115, speed);
        float dragBoost = min(1.65, 0.65 + speed * 11.0);

        if (align > 0.08) {
          // Plow luminous champagne-gold bow ridge ahead of stylus
          thick += f * align * 0.11 * strength * dragBoost * (0.35 + 0.65 * carveMask);
        } else {
          // Carve smooth mercury-silver trailing wake on deliberate drags (capped >= 0.042 so only real holes punch pitch-black!)
          float wakeDrain = f * (0.45 + abs(align) * 0.72) * 0.16 * strength * dragBoost * carveMask;
          thick = max(0.042, thick - wakeDrain);
        }
        // Fast slash leaves a shimmering capillary slipstream ripple + subtle surfactant glint
        float slashMask = smoothstep(0.075, 0.125, speed);
        surf = min(1.0, surf + f * slashMask * 0.24);
        // Elastic contact meniscus dimple
        waveH -= exp(-d * d * 240.0) * 0.15 * strength;
      }
    }
  }

  // 2. Marangoni Pearl Surfactant Ring & Film Healing
  for (int i = 0; i < ${MAX_PEARL_SPLATS}; i++) {
    if (i >= uPearlCount) break;
    vec4 pl = uPearls[i];
    vec2 delta = arenaPos - pl.xy;
    float d = length(delta);
    float pr = max(0.05, pl.z);
    if (d < pr * 1.25) {
      float norm = d / pr;
      float ring = exp(-sq((norm - 0.66) / 0.15));
      float core = exp(-norm * norm * 4.5);
      thick += (ring * 0.25 + core * 0.16) * pl.w;
      surf = min(1.0, surf + (ring * 0.85 + core * 0.92) * pl.w);
      intact = min(1.0, intact + (ring + core) * 0.6);
    }
  }

  // 3. Smooth Circular Liquid Tear Retraction & Taylor-Culick Meniscus Ridge
  for (int i = 0; i < ${MAX_HOLE_SPLATS}; i++) {
    if (i >= uHoleCount) break;
    vec4 h = uHoles[i];
    if (h.w < 0.5) continue;
    vec2 delta = arenaPos - h.xy;
    float d = length(delta);
    float hr = max(0.016, h.z);
    if (h.w > 1.5) {
      // Smooth anti-aliased circular tear cutout (ZERO blocky or stepped edges!)
      float openMask = smoothstep(hr - 0.012, hr + 0.010, d);
      intact = min(intact, openMask);
      thick *= openMask;
      waveH *= openMask;
      // Smooth piled-up Taylor-Culick meniscus ridge gently outside the tear rim
      float rimRidge = exp(-sq((d - (hr + 0.026)) / 0.028)) * openMask;
      thick = mix(thick, max(thick, 0.26 + rimRidge * 0.30), rimRidge * 0.72);
      waveH += rimRidge * 0.18 * (uDt * 60.0);
    } else {
      // Metastable ultra-thin dark-mirror pre-pop pocket (<20nm)
      float coreThin = 1.0 - smoothstep(hr * 0.55, hr * 1.08, d);
      thick = mix(thick, min(thick, 0.022), coreThin * 0.85);
      float preRim = exp(-sq((d - hr) / 0.018));
      waveH += preRim * 0.08 * sin(uTime * 22.0);
    }
  }

  // 4. Heated Copper/Tesla Stitch Weld (sa.w == 1) OR Silk Weaver Tension Crease Ridge (sa.w > 1.5)
  for (int i = 0; i < ${MAX_STITCH_SPLATS}; i++) {
    if (i >= uStitchCount) break;
    vec4 sa = uStitchA[i];
    vec4 sb = uStitchB[i];
    float dSeg = distToSegment(arenaPos, sa.xy, sb.xy);
    bool isSilk = sa.w > 1.5;
    if (isSilk) {
      if (dSeg < 0.085) {
        // Narrow taut molten-gold tension ridge (~255nm = 0.365) pinched right into the liquid!
        float ridge = exp(-sq(dSeg / 0.022));
        float sStr = max(0.25, sa.z);
        thick = mix(thick, 0.365, ridge * 0.62 * sStr);
        surf = min(1.0, surf + ridge * 0.42 * sStr);
        waveH += ridge * 0.26 * sStr;
      }
    } else if (dSeg < 0.12) {
      float f = exp(-sq(dSeg / 0.042));
      thick = max(thick, mix(thick, 0.48, f * 0.88));
      surf = min(1.0, surf + f * (sa.z > 0.5 ? 0.85 : 0.48));
      intact = min(1.0, intact + f);
      waveH += f * 0.24;
    }
  }

  // 5. Creature / Hazard Surface Wakes & Drain Dimples
  for (int i = 0; i < ${MAX_WAKE_SPLATS}; i++) {
    if (i >= uWakeCount) break;
    vec4 wp = uWakePos[i];
    vec2 delta = arenaPos - wp.xy;
    float d = length(delta);
    float wr = max(0.035, wp.z);
    if (d < wr * 1.4) {
      float f = exp(-d * d / (wr * wr * 0.45));
      if (wp.w > 0.001) {
        thick = max(0.015, thick - f * wp.w * uDt);
      } else if (wp.w < -0.001) {
        thick = min(0.95, thick + f * (-wp.w) * uDt);
      }
      waveH -= f * 0.06;
    }
  }

  // Soft outer rim boundary condition (rich sapphire-emerald bezel meniscus)
  if (rad > 0.995) {
    thick = max(thick, 0.78);
    waveH *= 0.25;
    intact = 1.0;
  }

  thick = clamp(thick, 0.0, 1.0);
  waveH = clamp(waveH, -1.0, 1.0);
  surf = clamp(surf, 0.0, 1.0);
  intact = clamp(intact, 0.0, 1.0);

  gl_FragColor = vec4(thick, clamp(waveH * ENC_SCALE + ZERO_ENC, 0.0, 1.0), surf, intact);
}
`;

// =============================================================================
// GpuOpticalFluid — Real WebGL2 Ping-Pong FBO Thin-Film & Capillary Engine
// =============================================================================

export class GpuOpticalFluid {
  private readonly mobileSize: number;
  private readonly desktopSize: number;
  private readonly forceUnsignedByte: boolean;

  private renderer: THREE.WebGLRenderer | null = null;
  private boundCanvas: HTMLCanvasElement | null = null;
  private resolution = 256;
  private usingHalfFloat = false;
  private initialized = false;
  private contextLost = false;
  private simTime = 0;

  // Fallback 1x1 texture so getOpticalTexture() is always safe before init()
  private fallbackTexture: THREE.DataTexture;

  // Ping-Pong FBO pairs
  private optA: THREE.WebGLRenderTarget | null = null;
  private optB: THREE.WebGLRenderTarget | null = null;
  private velA: THREE.WebGLRenderTarget | null = null;
  private velB: THREE.WebGLRenderTarget | null = null;

  // Fullscreen pass pipeline
  private quadScene = new THREE.Scene();
  private quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private quadGeom = new THREE.PlaneGeometry(2, 2);
  private quadMesh: THREE.Mesh;

  private initOptMat: THREE.ShaderMaterial;
  private initVelMat: THREE.ShaderMaterial;
  private stepVelMat: THREE.ShaderMaterial;
  private stepOptMat: THREE.ShaderMaterial;

  // Per-frame impulse queues (pre-allocated zero-GC arrays)
  private stylusPos: THREE.Vector4[] = [];
  private stylusVel: THREE.Vector4[] = [];
  private stylusCount = 0;

  private pearls: THREE.Vector4[] = [];
  private pearlCount = 0;

  private holes: THREE.Vector4[] = [];
  private holeCount = 0;

  private stitchA: THREE.Vector4[] = [];
  private stitchB: THREE.Vector4[] = [];
  private stitchCount = 0;

  private wakePos: THREE.Vector4[] = [];
  private wakeVel: THREE.Vector4[] = [];
  private wakeCount = 0;

  private texelSize = new THREE.Vector2(1 / 256, 1 / 256);
  private cpuHintTex: THREE.Texture | null = null;
  private cpuHintBlend = 0;
  private lastActKey: string | null = null;
  private worldShiftTimer = 0;
  private readonly worldShiftDuration = 0.72;
  private audioBass = 0;
  private beatPulse = 0;
  private vortexCx = 0;
  private vortexCy = 0;
  private vortexSpin = 0;
  private thermalRadius = 0;
  private thermalIntensity = 0;
  private thermalDir = 1;

  constructor(options: GpuOpticalFluidOptions = {}) {
    this.mobileSize = options.mobileSize ?? 256;
    this.desktopSize = options.desktopSize ?? 512;
    this.forceUnsignedByte = options.forceUnsignedByte ?? false;

    const px = new Uint8Array([128, 128, 0, 255]);
    this.fallbackTexture = new THREE.DataTexture(px, 1, 1, THREE.RGBAFormat, THREE.UnsignedByteType);
    this.fallbackTexture.needsUpdate = true;

    for (let i = 0; i < MAX_STYLUS_SPLATS; i++) {
      this.stylusPos.push(new THREE.Vector4());
      this.stylusVel.push(new THREE.Vector4());
    }
    for (let i = 0; i < MAX_PEARL_SPLATS; i++) {
      this.pearls.push(new THREE.Vector4());
    }
    for (let i = 0; i < MAX_HOLE_SPLATS; i++) {
      this.holes.push(new THREE.Vector4());
    }
    for (let i = 0; i < MAX_STITCH_SPLATS; i++) {
      this.stitchA.push(new THREE.Vector4());
      this.stitchB.push(new THREE.Vector4());
    }
    for (let i = 0; i < MAX_WAKE_SPLATS; i++) {
      this.wakePos.push(new THREE.Vector4());
      this.wakeVel.push(new THREE.Vector4());
    }

    this.initOptMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: INIT_OPTICAL_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSeed: { value: 0.73 },
      },
    });

    this.initVelMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: INIT_VEL_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSeed: { value: 0.73 },
      },
    });

    this.stepVelMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: STEP_VEL_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uVelTex: { value: this.fallbackTexture },
        uOptTex: { value: this.fallbackTexture },
        uTexelSize: { value: this.texelSize.clone() },
        uDt: { value: 0.016 },
        uTime: { value: 0 },
        uGravitySlope: { value: new THREE.Vector2(0, 0) },
        uAudioBass: { value: 0 },
        uBeatPulse: { value: 0 },
        uVortex: { value: new THREE.Vector3(0, 0, 0) },
        uThermalRing: { value: new THREE.Vector3(0, 0, 1) },
        uStylusPos: { value: this.stylusPos },
        uStylusVel: { value: this.stylusVel },
        uStylusCount: { value: 0 },
        uPearls: { value: this.pearls },
        uPearlCount: { value: 0 },
        uHoles: { value: this.holes },
        uHoleCount: { value: 0 },
        uStitchA: { value: this.stitchA },
        uStitchB: { value: this.stitchB },
        uStitchCount: { value: 0 },
        uWakePos: { value: this.wakePos },
        uWakeVel: { value: this.wakeVel },
        uWakeCount: { value: 0 },
      },
    });

    this.stepOptMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: STEP_OPTICAL_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uOptTex: { value: this.fallbackTexture },
        uVelTex: { value: this.fallbackTexture },
        uCpuHintTex: { value: this.fallbackTexture },
        uCpuHintBlend: { value: 0 },
        uTexelSize: { value: this.texelSize.clone() },
        uDt: { value: 0.016 },
        uTime: { value: 0 },
        uEvapRate: { value: 0 },
        uThermalRing: { value: new THREE.Vector3(0, 0, 1) },
        uStylusPos: { value: this.stylusPos },
        uStylusVel: { value: this.stylusVel },
        uStylusCount: { value: 0 },
        uPearls: { value: this.pearls },
        uPearlCount: { value: 0 },
        uHoles: { value: this.holes },
        uHoleCount: { value: 0 },
        uStitchA: { value: this.stitchA },
        uStitchB: { value: this.stitchB },
        uStitchCount: { value: 0 },
        uWakePos: { value: this.wakePos },
        uWakeVel: { value: this.wakeVel },
        uWakeCount: { value: 0 },
      },
    });

    this.quadMesh = new THREE.Mesh(this.quadGeom, this.initOptMat);
    this.quadMesh.frustumCulled = false;
    this.quadScene.add(this.quadMesh);
  }

  private detectDefaultResolution(): number {
    if (typeof window === 'undefined') return this.desktopSize;
    const isSmall = Math.min(window.innerWidth, window.innerHeight) <= 768;
    const isTouchMobile =
      typeof navigator !== 'undefined' &&
      /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    return isSmall || isTouchMobile ? this.mobileSize : this.desktopSize;
  }

  private probeHalfFloatSupport(renderer: THREE.WebGLRenderer): boolean {
    if (this.forceUnsignedByte) return false;
    const gl = renderer.getContext();
    if (!gl) return false;

    const isWebGL2 = renderer.capabilities.isWebGL2;
    const hasColorBuffer = isWebGL2
      ? Boolean(
          gl.getExtension('EXT_color_buffer_float') ||
            gl.getExtension('EXT_color_buffer_half_float')
        )
      : Boolean(
          gl.getExtension('OES_texture_half_float') &&
            gl.getExtension('OES_texture_half_float_linear') &&
            gl.getExtension('EXT_color_buffer_half_float')
        );

    if (!hasColorBuffer) return false;

    // Live hardware completeness probe so iOS Safari / quirky mobile GPUs never render black
    let probeTarget: THREE.WebGLRenderTarget | null = null;
    try {
      probeTarget = new THREE.WebGLRenderTarget(4, 4, {
        type: THREE.HalfFloatType,
        format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
        stencilBuffer: false,
      });
      const prevTarget = renderer.getRenderTarget();
      renderer.setRenderTarget(probeTarget);
      const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
      renderer.setRenderTarget(prevTarget);
      probeTarget.dispose();
      return status === gl.FRAMEBUFFER_COMPLETE;
    } catch {
      if (probeTarget) probeTarget.dispose();
      return false;
    }
  }

  private createTarget(size: number, type: THREE.TextureDataType): THREE.WebGLRenderTarget {
    const rt = new THREE.WebGLRenderTarget(size, size, {
      type,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    });
    rt.texture.generateMipmaps = false;
    rt.texture.flipY = false;
    return rt;
  }

  private readonly onContextLost = (e: Event): void => {
    e.preventDefault();
    this.contextLost = true;
  };

  private readonly onContextRestored = (): void => {
    this.contextLost = false;
    if (!this.renderer) return;
    this.reallocateTargets(this.renderer);
    this.reset();
  };

  private attachContextListeners(renderer: THREE.WebGLRenderer): void {
    this.detachContextListeners();
    const canvas = renderer.domElement;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', this.onContextLost, false);
      canvas.addEventListener('webglcontextrestored', this.onContextRestored, false);
      this.boundCanvas = canvas;
    }
  }

  private detachContextListeners(): void {
    if (this.boundCanvas) {
      this.boundCanvas.removeEventListener('webglcontextlost', this.onContextLost, false);
      this.boundCanvas.removeEventListener('webglcontextrestored', this.onContextRestored, false);
      this.boundCanvas = null;
    }
  }

  private reallocateTargets(renderer: THREE.WebGLRenderer): void {
    this.disposeTargets();
    this.usingHalfFloat = this.probeHalfFloatSupport(renderer);
    const texType: THREE.TextureDataType = this.usingHalfFloat
      ? THREE.HalfFloatType
      : THREE.UnsignedByteType;

    this.optA = this.createTarget(this.resolution, texType);
    this.optB = this.createTarget(this.resolution, texType);
    this.velA = this.createTarget(this.resolution, texType);
    this.velB = this.createTarget(this.resolution, texType);

    this.texelSize.set(1 / this.resolution, 1 / this.resolution);
    this.stepVelMat.uniforms.uTexelSize.value.copy(this.texelSize);
    this.stepOptMat.uniforms.uTexelSize.value.copy(this.texelSize);
  }

  init(renderer: THREE.WebGLRenderer, resolution?: number): void {
    this.renderer = renderer;
    this.contextLost = false;
    this.resolution = resolution ?? this.detectDefaultResolution();
    this.attachContextListeners(renderer);
    this.reallocateTargets(renderer);
    this.initialized = true;
    this.reset();
  }

  reset(chamber?: ChamberDef): void {
    if (
      !this.initialized ||
      this.contextLost ||
      !this.renderer ||
      !this.optA ||
      !this.optB ||
      !this.velA ||
      !this.velB
    ) {
      return;
    }
    const gl = this.renderer.getContext();
    if (gl && gl.isContextLost()) {
      this.contextLost = true;
      return;
    }
    this.simTime = 0;
    this.clearQueues();
    if (chamber) {
      this.lastActKey = chamber.actId;
    }

    const seed = chamber ? chamber.index * 0.73 + 0.41 : 0.73;
    this.initOptMat.uniforms.uSeed.value = seed;
    this.initVelMat.uniforms.uSeed.value = seed;

    const r = this.renderer;
    const prevTarget = r.getRenderTarget();
    const prevAutoClear = r.autoClear;
    const prevToneMapping = r.toneMapping;
    const prevXr = r.xr.enabled;
    try {
      r.autoClear = false;
      r.toneMapping = THREE.NoToneMapping;
      r.xr.enabled = false;

      this.quadMesh.material = this.initOptMat;
      r.setRenderTarget(this.optA);
      r.render(this.quadScene, this.quadCamera);
      r.setRenderTarget(this.optB);
      r.render(this.quadScene, this.quadCamera);

      this.quadMesh.material = this.initVelMat;
      r.setRenderTarget(this.velA);
      r.render(this.quadScene, this.quadCamera);
      r.setRenderTarget(this.velB);
      r.render(this.quadScene, this.quadCamera);
    } finally {
      r.setRenderTarget(prevTarget);
      r.autoClear = prevAutoClear;
      r.toneMapping = prevToneMapping;
      r.xr.enabled = prevXr;
    }
  }

  injectStylus(x: number, y: number, dx: number, dy: number, strength = 1.0): void {
    if (this.stylusCount >= MAX_STYLUS_SPLATS) return;
    const speed = Math.hypot(dx, dy);
    const idx = this.stylusCount++;
    this.stylusPos[idx].set(x, y, Math.max(0.15, strength), 1);
    this.stylusVel[idx].set(dx, dy, speed, 0);
  }

  injectPearl(x: number, y: number, radius = 0.34, strength = 1.0): void {
    if (this.pearlCount >= MAX_PEARL_SPLATS) return;
    const idx = this.pearlCount++;
    this.pearls[idx].set(x, y, Math.max(0.05, radius), Math.max(0.05, strength));
  }

  injectHole(
    x: number,
    y: number,
    radius: number,
    state: 'metastable' | 'ruptured' | number = 'ruptured'
  ): void {
    if (this.holeCount >= MAX_HOLE_SPLATS) return;
    const flag =
      typeof state === 'number' ? state : state === 'ruptured' ? 2 : 1;
    const idx = this.holeCount++;
    this.holes[idx].set(x, y, Math.max(0.015, radius), flag);
  }

  injectStitch(x1: number, y1: number, x2: number, y2: number, isTesla = false): void {
    if (this.stitchCount >= MAX_STITCH_SPLATS) return;
    const idx = this.stitchCount++;
    this.stitchA[idx].set(x1, y1, isTesla ? 1 : 0, 1);
    this.stitchB[idx].set(x2, y2, 0, 0);
  }

  /**
   * Live Touchable Title Screen Toy impulse: ripples iridescent capillary waves
   * and silky surfactant vortices on drag or tap WITHOUT carving black tears.
   */
  injectTitleRipple(
    x: number,
    y: number,
    dx: number,
    dy: number,
    isTap = false
  ): void {
    if (isTap) {
      this.injectPearl(x, y, 0.42, 0.92);
      return;
    }
    const speed = Math.hypot(dx, dy);
    if (speed < 0.0005) {
      this.injectWake(x, y, 0, 0, 0.09, -0.02);
      return;
    }
    // Use high-velocity slipstream encoding (strength positive, wake drain tapered cleanly to 0)
    // plus a gentle Marangoni prism swirl so dragging the title dome feels like liquid silk!
    const dirScale = Math.max(0.125, speed) / speed;
    this.injectStylus(x, y, dx * dirScale, dy * dirScale, 0.95);
    this.injectWake(x, y, dx * 3.8, dy * 3.8, 0.11, -0.03);
  }

  /**
   * Blinding liquid-gold radial shockwave crest for CLUTCH / BRINK WELD super-saves
   * (sealing a high-danger expanding black hole at the last millisecond).
   */
  injectClutchWeld(x: number, y: number, radius = 0.56): void {
    this.injectPearl(x, y, Math.max(0.38, radius * 1.50), 1.85);
    this.injectPearl(x, y, Math.max(0.22, radius * 0.85), 1.50);
  }

  /**
   * Triggers a smooth 0.72s luminous prismatic sheen wash & gentle radial capillary
   * bloom across the liquid when transitioning Worlds (Atlas preview or Endless Wave shift).
   */
  triggerWorldShiftBloom(): void {
    this.worldShiftTimer = this.worldShiftDuration;
    this.injectPearl(0, 0, 0.58, 0.95);
  }

  /**
   * Returns 0..1 smooth decay curve during a World-Shift liquid bloom (bind to uWorldShift).
   */
  getWorldShiftBloom(): number {
    if (this.worldShiftTimer <= 0) return 0;
    return Math.max(0, Math.min(1, this.worldShiftTimer / this.worldShiftDuration));
  }

  /**
   * Boss 4 Spectral Rival Stylus Calligraphy: sketches an unmistakable electric
   * royal-violet/magenta counter-surfactant ribbon across the 3D Catenoid!
   */
  injectRivalStylus(
    x: number,
    y: number,
    vx: number,
    vy: number,
    strength = 1.0
  ): void {
    if (this.stylusCount >= MAX_STYLUS_SPLATS) return;
    const speed = Math.hypot(vx, vy);
    const idx = this.stylusCount++;
    // w = 2.0 tags Rival Sovereign counter-calligraphy in STEP_VEL_FRAG & STEP_OPTICAL_FRAG
    this.stylusPos[idx].set(x, y, Math.max(0.25, strength), 2);
    this.stylusVel[idx].set(vx, vy, speed, 0);
  }

  /**
   * Silk Weaver Tension Ridge: pinches a sharp straight golden tension crease
   * into the liquid between (x1, y1) and (x2, y2) that rebounds when sliced.
   */
  injectSilkCrease(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    strength = 1.0
  ): void {
    if (this.stitchCount >= MAX_STITCH_SPLATS) return;
    const idx = this.stitchCount++;
    // w = 2.0 tags Silk Weaver tension ridge (z carries strength)
    this.stitchA[idx].set(x1, y1, Math.max(0.25, strength), 2);
    this.stitchB[idx].set(x2, y2, 0, 0);
  }

  /**
   * Boss 5 Phase 3 Relativistic Event-Horizon Swirl: spirals GPU fluid velocity
   * inward around (cx, cy) when spin01 > 0.
   */
  setVortexSpin(spin01: number, cx = 0, cy = 0): void {
    this.vortexSpin = Math.max(0, Math.min(1, spin01));
    this.vortexCx = cx;
    this.vortexCy = cy;
  }

  /**
   * Boss 3 Glassblower's Lung Thermal Inhale/Exhale Wave:
   * pulls capillary fluid inward during inhale, then blasts a fiery orange-gold ->
   * icy-cyan thermal shock ring across the membrane on exhale.
   */
  injectThermalPulse(radius: number, inhaling: boolean, intensity = 1.0): void {
    this.thermalRadius = Math.max(0.05, Math.min(1.15, radius));
    this.thermalIntensity = Math.max(0, Math.min(1.5, intensity));
    this.thermalDir = inhaling ? -1 : 1;
  }

  /**
   * Boss 1 Broodmother Egg Sac Dimple: localized elastic capillary depression
   * & warm amber meniscus pinch beneath each pulsing rupture egg sac.
   */
  injectBroodEggDimple(x: number, y: number, progress = 0.5): void {
    const p = Math.max(0, Math.min(1, progress));
    const r = 0.085 + p * 0.045;
    this.injectWake(x, y, 0, 0, r, 0.042 + p * 0.045);
  }

  /**
   * Boss 1 Brood Crush Burst: crisp golden-amber shockwave when an egg sac is
   * shattered early before hatching.
   */
  injectBroodCrush(x: number, y: number): void {
    this.injectPearl(x, y, 0.30, 1.05);
  }

  /**
   * Feeds live WebAudio FFT bass & beatPulse (0..1) into sympathetic capillary standing waves.
   */
  setAudioResonance(bass: number, beatPulse: number): void {
    this.audioBass = Math.max(0, Math.min(1, bass));
    this.beatPulse = Math.max(0, Math.min(1, beatPulse));
  }

  /**
   * Bubble-Lift Liquid Pedestal: injects an upward concentric capillary meniscus ring,
   * gentle inward surface-tension pinch, and iridescent surfactant crown right beneath
   * a freshly inflated 3D SoapBubbleCage lifting off the membrane.
   */
  injectBubbleLift(x: number, y: number, radius = 0.24, strength = 1.0): void {
    const r = Math.max(0.10, radius);
    const s = Math.max(0.25, strength);
    // Concentric lifted meniscus ring + iridescent surfactant crown
    this.injectPearl(x, y, r * 1.25, s * 0.92);
    // Subtle center uplift dimple-rebound wake
    this.injectWake(x, y, 0, 0, r * 0.58, -0.065 * s);
  }

  /**
   * Loop-Tracing Surface Tension Gather: injects a gentle inward surface-tension pinch
   * & golden capillary shimmer beneath a Bubble-Lasso curving toward closure.
   */
  injectLassoTension(cx: number, cy: number, radius = 0.22, strength = 0.65): void {
    const r = Math.max(0.09, radius);
    const s = Math.max(0.15, Math.min(1.2, strength));
    this.injectWake(cx, cy, 0, 0, r * 0.82, -0.032 * s);
  }

  /**
   * Bubble-to-Bubble Domino Chain Pop: explosive chromatic Marangoni shockwave ring
   * triggered on CHAIN CAGE cascade detonations.
   */
  injectChainPop(x: number, y: number, radius = 0.36, strength = 1.15): void {
    const r = Math.max(0.14, radius);
    const s = Math.max(0.35, Math.min(1.6, strength));
    this.injectPearl(x, y, r, s);
  }

  /**
   * Act 2 Monsoon Raindrop Ring: crisp dual-crest silver-cyan capillary ripple
   * & bright surfactant ring flash where raindrops strike the observatory vessel.
   */
  injectRaindrop(x: number, y: number, strength = 0.88): void {
    const s = Math.max(0.35, strength);
    this.injectPearl(x, y, 0.26, s * 1.15);
    this.injectWake(x, y, 0, 0, 0.075, -0.02);
  }

  injectWake(
    x: number,
    y: number,
    vx: number,
    vy: number,
    radius = 0.08,
    drain = 0
  ): void {
    if (this.wakeCount >= MAX_WAKE_SPLATS) return;
    const idx = this.wakeCount++;
    this.wakePos[idx].set(x, y, Math.max(0.03, radius), drain);
    this.wakeVel[idx].set(vx, vy, 0, 0);
  }

  /**
   * Optional gentle coupling from the CPU gameplay fluid texture so GPU micro-filaments
   * stay aligned with gameplay drainage/healing zones without losing 512px GPU sharpness.
   */
  setCpuFluidHint(texture: THREE.Texture | null, blend = 0.08): void {
    this.cpuHintTex = texture;
    this.cpuHintBlend = texture ? Math.max(0, Math.min(0.45, blend)) : 0;
  }

  step(dt: number, chamber: ChamberDef): void {
    if (
      !this.initialized ||
      this.contextLost ||
      !this.renderer ||
      !this.optA ||
      !this.optB ||
      !this.velA ||
      !this.velB
    ) {
      this.clearQueues();
      return;
    }
    const gl = this.renderer.getContext();
    if (gl && gl.isContextLost()) {
      this.contextLost = true;
      this.clearQueues();
      return;
    }

    const safeDt = Math.min(0.033, Math.max(0.001, dt));
    this.simTime += safeDt;

    // Auto-detect Act transitions to trigger a seamless 0.72s World-Shift liquid bloom
    if (this.lastActKey !== null && this.lastActKey !== chamber.actId) {
      this.triggerWorldShiftBloom();
    }
    this.lastActKey = chamber.actId;
    if (this.worldShiftTimer > 0) {
      this.worldShiftTimer = Math.max(0, this.worldShiftTimer - safeDt);
    }

    // Inject chamber hazards directly into GPU optical simulation (zero-GC indexed loop)
    const features = chamber.features;
    for (let i = 0; i < features.length; i++) {
      const f = features[i];
      if (f.kind === 'molten_vent') {
        this.injectWake(f.x, f.y, 0, 0, f.radius * 0.72, 0.055);
      } else if (f.kind === 'frost_vent') {
        this.injectWake(f.x, f.y, 0, 0, f.radius * 0.68, -0.048);
      } else if (f.kind === 'rotating_arm') {
        const ang = this.simTime * (f.speed ?? 0.6) + (f.phase ?? 0);
        const ax = Math.cos(ang) * f.radius * 0.75;
        const ay = Math.sin(ang) * f.radius * 0.75;
        this.injectWake(ax, ay, -Math.sin(ang) * 0.35, Math.cos(ang) * 0.35, 0.09, 0.02);
      }
    }

    // Bind Pass 1 (Velocity + Vorticity + Capillary Wave Velocity) uniforms
    const vu = this.stepVelMat.uniforms;
    vu.uVelTex.value = this.velA.texture;
    vu.uOptTex.value = this.optA.texture;
    vu.uDt.value = safeDt;
    vu.uTime.value = this.simTime;
    vu.uGravitySlope.value.set(chamber.gravitySlope.x, chamber.gravitySlope.y);
    vu.uAudioBass.value = this.audioBass;
    vu.uBeatPulse.value = this.beatPulse;
    vu.uVortex.value.set(this.vortexCx, this.vortexCy, this.vortexSpin);
    vu.uThermalRing.value.set(this.thermalRadius, this.thermalIntensity, this.thermalDir);
    vu.uStylusCount.value = this.stylusCount;
    vu.uPearlCount.value = this.pearlCount;
    vu.uHoleCount.value = this.holeCount;
    vu.uStitchCount.value = this.stitchCount;
    vu.uWakeCount.value = this.wakeCount;

    // Bind Pass 2 (Sharp Optical Film Advection + Thickness + Tear Retraction) uniforms
    const ou = this.stepOptMat.uniforms;
    ou.uOptTex.value = this.optA.texture;
    ou.uVelTex.value = this.velB.texture;
    ou.uCpuHintTex.value = this.cpuHintTex ?? this.fallbackTexture;
    ou.uCpuHintBlend.value = this.cpuHintTex ? this.cpuHintBlend : 0;
    ou.uDt.value = safeDt;
    ou.uTime.value = this.simTime;
    ou.uEvapRate.value = chamber.index >= 21 ? -0.0032 : 0.0006;
    ou.uThermalRing.value.set(this.thermalRadius, this.thermalIntensity, this.thermalDir);
    ou.uStylusCount.value = this.stylusCount;
    ou.uPearlCount.value = this.pearlCount;
    ou.uHoleCount.value = this.holeCount;
    ou.uStitchCount.value = this.stitchCount;
    ou.uWakeCount.value = this.wakeCount;

    // Zero-GC inline WebGL state save/restore (zero per-frame closure allocation!)
    const r = this.renderer;
    const prevTarget = r.getRenderTarget();
    const prevAutoClear = r.autoClear;
    const prevToneMapping = r.toneMapping;
    const prevXr = r.xr.enabled;
    try {
      r.autoClear = false;
      r.toneMapping = THREE.NoToneMapping;
      r.xr.enabled = false;

      // Pass 1: velA -> velB
      this.quadMesh.material = this.stepVelMat;
      r.setRenderTarget(this.velB);
      r.render(this.quadScene, this.quadCamera);

      // Pass 2: optA -> optB (reading fresh velB)
      this.quadMesh.material = this.stepOptMat;
      r.setRenderTarget(this.optB);
      r.render(this.quadScene, this.quadCamera);
    } finally {
      r.setRenderTarget(prevTarget);
      r.autoClear = prevAutoClear;
      r.toneMapping = prevToneMapping;
      r.xr.enabled = prevXr;
    }

    // Ping-Pong swap
    const tmpVel = this.velA;
    this.velA = this.velB;
    this.velB = tmpVel;

    const tmpOpt = this.optA;
    this.optA = this.optB;
    this.optB = tmpOpt;

    this.clearQueues();
  }

  getOpticalTexture(): THREE.Texture {
    return this.optA ? this.optA.texture : this.fallbackTexture;
  }

  getTexelSize(): THREE.Vector2 {
    return this.texelSize;
  }

  getResolution(): number {
    return this.resolution;
  }

  isHalfFloat(): boolean {
    return this.usingHalfFloat;
  }

  private clearQueues(): void {
    this.stylusCount = 0;
    this.pearlCount = 0;
    this.holeCount = 0;
    this.stitchCount = 0;
    this.wakeCount = 0;
    this.thermalIntensity = 0;
  }

  private disposeTargets(): void {
    this.optA?.dispose();
    this.optB?.dispose();
    this.velA?.dispose();
    this.velB?.dispose();
    this.optA = null;
    this.optB = null;
    this.velA = null;
    this.velB = null;
  }

  dispose(): void {
    this.detachContextListeners();
    this.disposeTargets();
    this.fallbackTexture.dispose();
    this.quadGeom.dispose();
    this.initOptMat.dispose();
    this.initVelMat.dispose();
    this.stepVelMat.dispose();
    this.stepOptMat.dispose();
    this.cpuHintTex = null;
    this.renderer = null;
    this.initialized = false;
    this.contextLost = false;
  }
}
