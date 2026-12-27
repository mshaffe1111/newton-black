import * as THREE from 'three';

export const THIN_FILM_VERTEX_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D uFluidTex;
uniform float uTime;
uniform float uArenaRadius;
uniform float uCatenoidCurvature;
uniform float uIsCatenoidFrame;
uniform vec4 uBossDome; // (bx, by, radius, height)

varying vec2 vUv;
varying vec2 vArenaPos;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vWaveHeight;

float sampleFluidWave(vec2 arenaPos) {
  vec2 uv = clamp(arenaPos * 0.5 + 0.5, 0.01, 0.99);
  vec4 f = texture2D(uFluidTex, uv);
  return (f.g - 0.5) * 2.0;
}

float computeHeight(vec2 arenaPos, out float rawWave) {
  float r2 = dot(arenaPos, arenaPos);
  float r = sqrt(r2);
  rawWave = sampleFluidWave(arenaPos);

  // Taper capillary waves to zero at the copper bezel meniscus boundary
  float edgeDamp = 1.0 - smoothstep(0.82, 1.02, r);
  float waveY = rawWave * 0.28 * edgeDamp;

  // Subtle living ambient capillary micro-breath
  float breath = (
    sin(arenaPos.x * 5.2 + uTime * 1.45) * cos(arenaPos.y * 4.8 - uTime * 1.15) * 0.014 +
    sin((arenaPos.x - arenaPos.y) * 7.5 + uTime * 2.1) * 0.008
  ) * edgeDamp;

  // Concentric surface tension sag + upturned meniscus curl against the copper rim
  float sag = -0.055 * (1.0 - clamp(r2, 0.0, 1.0));
  float rimCurl = smoothstep(0.84, 1.01, r) * 0.045;

  // True 3D hyperbolic catenoid saddle: matches chamber_catenoid.glb (0.115 * R * cos(2*theta))
  float saddleBase = (arenaPos.x * arenaPos.x - arenaPos.y * arenaPos.y);
  float rimSaddle = mix(
    uCatenoidCurvature * 0.42 * (1.0 - smoothstep(0.60, 0.98, r)),
    0.115 * uArenaRadius + max(0.0, uCatenoidCurvature - 0.34) * 0.35 * (1.0 - r2 * 0.4),
    uIsCatenoidFrame
  );
  float catenoidY = saddleBase * rimSaddle;

  // Boss pressurized dome bulge (e.g. Glassblower's Lung)
  float domeY = 0.0;
  if (uBossDome.z > 0.01 && uBossDome.w > 0.001) {
    float dBoss = length(arenaPos - uBossDome.xy) / uBossDome.z;
    domeY = exp(-dBoss * dBoss * 2.4) * uBossDome.w * edgeDamp;
  }

  return waveY + breath + sag + rimCurl + catenoidY + domeY;
}

void main() {
  // Geometry lies in XZ plane spanning [-1.08, 1.08] * uArenaRadius
  vec2 arenaPos = vec2(position.x / uArenaRadius, -position.z / uArenaRadius);
  vArenaPos = arenaPos;
  vUv = arenaPos * 0.5 + 0.5;

  float rawWave = 0.0;
  float hC = computeHeight(arenaPos, rawWave);
  vWaveHeight = rawWave;

  // Analytic finite-difference 3D surface normal
  float eps = 0.024;
  float dummy = 0.0;
  float hR = computeHeight(arenaPos + vec2(eps, 0.0), dummy);
  float hL = computeHeight(arenaPos - vec2(eps, 0.0), dummy);
  float hU = computeHeight(arenaPos + vec2(0.0, eps), dummy);
  float hD = computeHeight(arenaPos - vec2(0.0, eps), dummy);

  float dHdX = (hR - hL) / (2.0 * eps * uArenaRadius);
  // worldZ = -arenaPos.y * uArenaRadius -> dH/dZ = -dH/d(arenaPos.y * R)
  float dHdZ = -(hU - hD) / (2.0 * eps * uArenaRadius);
  vec3 localNormal = normalize(vec3(-dHdX, 1.0, -dHdZ));

  vec3 displaced = vec3(position.x, hC, position.z);
  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = worldPos.xyz;
  vNormal = normalize(mat3(modelMatrix) * localNormal);

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const THIN_FILM_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D uFluidTex;
uniform float uTime;
uniform int uFrameShape; // 0=circle, 1=hex, 2=crown, 3=split, 4=catenoid, 5=crucible
uniform vec4 uHoles[6];  // (hx, hy, radius, stateFlag: 0=off, 1=metastable, 2=ruptured)
uniform int uHoleCount;
uniform float uSpectralShift;
uniform float uSaturationBoost;
uniform vec3 uKeyLightColor;
uniform vec3 uRimLightColor;
uniform float uRimDanger;
uniform float uHitstopFlash;
uniform vec3 uTouchPos;  // (tx, ty, active01)

varying vec2 vUv;
varying vec2 vArenaPos;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vWaveHeight;

// Lightweight GPU curl-inspired shimmer noise (no texture lookups, mobile-fast)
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

vec2 curlShimmer(vec2 p, float t) {
  float e = 0.05;
  float n1 = vnoise(p * 4.5 + vec2(t * 0.28, -t * 0.22));
  float n2 = vnoise(p * 4.5 + vec2(e, 0.0) + vec2(t * 0.28, -t * 0.22));
  float n3 = vnoise(p * 4.5 + vec2(0.0, e) + vec2(t * 0.28, -t * 0.22));
  return vec2(n3 - n1, -(n2 - n1)) / e;
}

// Exact frame aperture mask matching every sculpted .glb copper bezel
float frameSignedDist(vec2 p, int shape) {
  if (shape == 1) {
    // Regular hexagon matching chamber_hex.glb (circumradius 1.055, apothem 0.91365)
    vec2 a = abs(p);
    float d = max(a.y, a.x * 0.8660254 + a.y * 0.5) / 0.91365;
    return d - 1.006;
  }
  if (shape == 2) {
    // 8-lobed royal crown matching chamber_crown.glb
    float ang = atan(-p.y, p.x);
    float lim = 1.006 + 0.045 * cos(8.0 * ang);
    return length(p) - lim;
  }
  return length(p) - 1.006;
}

// Physically-based Airy / Newton thin-film interference RGB for nanometer thickness dNm
vec3 newtonInterferenceColor(float dNm, float cosThetaView) {
  // Snell's law in soap water (n = 1.333)
  float nFilm = 1.333;
  float sin2Theta = max(0.0, 1.0 - cosThetaView * cosThetaView);
  float cosThetaT = sqrt(max(0.05, 1.0 - sin2Theta / (nFilm * nFilm)));

  // Optical Path Difference: 2 * n * d * cos(theta_t)
  float opd = 2.0 * nFilm * max(0.0, dNm) * cosThetaT + uSpectralShift;

  // Airy reflection intensity with half-wave phase shift at front air-soap interface:
  // R(lambda) = sin^2(pi * opd / lambda)
  vec3 lambda = vec3(632.0, 535.0, 456.0);
  vec3 phase = (3.14159265 * opd) / lambda;
  vec3 s = sin(phase);
  vec3 airy = s * s;

  // Calibrated gameplay band palette so 4 optical regimes read in <100ms:
  //   < 20nm   : Pitch-black Newton Black void
  //   20..175  : Luminous trembling silver-cyan
  //   175..445 : Molten Gold -> Electric Magenta high-tension crests
  //   > 445    : Deep luminous Emerald / Teal safe damping ground
  vec3 cBlack   = vec3(0.015, 0.012, 0.025);
  vec3 cSilver  = vec3(0.84, 0.91, 1.00);
  vec3 cGold    = vec3(1.00, 0.78, 0.24);
  vec3 cMagenta = vec3(0.96, 0.26, 0.78);
  vec3 cEmerald = vec3(0.10, 0.84, 0.62);
  vec3 cDeepTeal= vec3(0.06, 0.48, 0.56);

  vec3 band = cBlack;
  if (dNm < 22.0) {
    band = mix(cBlack, cSilver * 0.45, smoothstep(8.0, 22.0, dNm));
  } else if (dNm < 180.0) {
    float t = smoothstep(22.0, 180.0, dNm);
    band = mix(cSilver, cGold, smoothstep(0.68, 1.0, t));
  } else if (dNm < 340.0) {
    float t = smoothstep(180.0, 340.0, dNm);
    band = mix(cGold, cMagenta, t);
  } else if (dNm < 465.0) {
    float t = smoothstep(340.0, 465.0, dNm);
    band = mix(cMagenta, cEmerald, t);
  } else {
    float t = smoothstep(465.0, 660.0, dNm);
    band = mix(cEmerald, cDeepTeal, t);
  }

  // Fuse real physical Airy interference fringes with the crisp band chromaticity
  vec3 fused = mix(band, band * 0.52 + airy * 0.85, 0.42);
  // Enforce true destructive interference blackness below 20nm
  fused *= smoothstep(6.0, 28.0, dNm);

  // Subtle saturation boost per Atelier theme
  float luma = dot(fused, vec3(0.299, 0.587, 0.114));
  fused = mix(vec3(luma), fused, uSaturationBoost);
  return max(vec3(0.0), fused);
}

void main() {
  float sdf = frameSignedDist(vArenaPos, uFrameShape);
  if (sdf > 0.0) discard;

  vec2 uv = clamp(vUv, 0.005, 0.995);
  vec4 fluid = texture2D(uFluidTex, uv);
  float thickNm = fluid.r * 700.0;
  float surfactant = fluid.b;

  // Fine-scale GPU curl shimmer on thickness & normal
  vec2 curl = curlShimmer(vArenaPos * 1.6, uTime);
  float shimmerNm = (curl.x + curl.y) * 9.5;
  float effNm = max(0.0, thickNm + shimmerNm * smoothstep(25.0, 110.0, thickNm));

  // Perturb normal slightly for silky liquid-mirror reflections
  vec3 N = normalize(vNormal + vec3(curl.x * 0.045, 0.0, curl.y * 0.045));
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(dot(N, V), 0.05, 1.0);

  // Core Newton thin-film color
  vec3 filmCol = newtonInterferenceColor(effNm, NdotV);

  // Crisp quantized interferometer topographic contour lines every 72nm for instant depth reading
  float contourPhase = abs(fract(effNm / 72.0 + 0.5) - 0.5) * 2.0;
  float contourLine = 1.0 - smoothstep(0.0, 0.095, contourPhase);
  float contourMask = smoothstep(28.0, 85.0, effNm);
  filmCol += filmCol * contourLine * 0.24 * contourMask;
  // Crisp thin silver warning ripple between 22nm and 95nm
  float silverWarn = smoothstep(20.0, 38.0, effNm) * (1.0 - smoothstep(85.0, 145.0, effNm));
  float silverPulse = 0.5 + 0.5 * sin(uTime * 9.5 - effNm * 0.18);
  filmCol += vec3(0.75, 0.88, 1.0) * silverWarn * (0.14 + 0.14 * silverPulse);

  // Marangoni surfactant pearlescent iridescent sheen
  vec3 pearlSheen = vec3(
    0.55 + 0.45 * sin(uTime * 3.0 + vArenaPos.x * 6.0),
    0.55 + 0.45 * sin(uTime * 3.0 + vArenaPos.y * 6.0 + 2.094),
    0.55 + 0.45 * sin(uTime * 3.0 - vArenaPos.x * 6.0 + 4.188)
  );
  filmCol += pearlSheen * surfactant * 0.42;

  // Dual HDR studio specular + Fresnel grazing reflections
  vec3 L1 = normalize(vec3(2.8, 5.4, 3.2));
  vec3 L2 = normalize(vec3(-3.4, 3.2, -2.8));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float spec1 = pow(max(dot(N, H1), 0.0), 64.0);
  float spec2 = pow(max(dot(N, H2), 0.0), 36.0);
  float fresnel = pow(1.0 - NdotV, 3.2);

  vec3 studioSpec = uKeyLightColor * spec1 * 0.95 + uRimLightColor * spec2 * 0.55;
  vec3 envReflect = mix(uRimLightColor * 0.35, uKeyLightColor * 0.55, 0.5 + 0.5 * N.x) * fresnel;

  // Base soap opacity: semi-translucent glossy glass so cathedral caustics peek softly beneath
  float alpha = mix(0.68, 0.93, clamp(fresnel * 0.75 + smoothstep(60.0, 420.0, effNm) * 0.45, 0.0, 1.0));

  // Subtle stylus proximity caustic glint
  if (uTouchPos.z > 0.01) {
    float dTouch = length(vArenaPos - uTouchPos.xy);
    float glint = exp(-dTouch * dTouch * 55.0) * uTouchPos.z;
    filmCol += vec3(1.0, 0.92, 0.72) * glint * 0.32;
  }

  // Active Newton Black holes & blazing white-hot beaded Taylor-Culick retracting rims
  float voidCut = 0.0;
  vec3 rimEmission = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    if (i >= uHoleCount) break;
    vec4 h = uHoles[i];
    if (h.w < 0.5) continue;

    vec2 delta = vArenaPos - h.xy;
    float d = length(delta);
    float ang = atan(delta.y, delta.x);
    float r = max(0.015, h.z);

    if (h.w > 1.5) {
      // RUPTURED NEWTON BLACK HOLE: razor-sharp void interior + blazing beaded rim
      float inside = 1.0 - smoothstep(r - 0.014, r + 0.004, d);
      voidCut = max(voidCut, inside);

      // Taylor-Culick capillary beading instability around the retracting rim!
      float beads = 0.78 + 0.22 * sin(ang * 22.0 + uTime * 16.0) * cos(ang * 13.0 - uTime * 11.0);
      float rimBand = exp(-pow((d - (r + 0.016)) / 0.024, 2.0));
      float outerCorona = exp(-pow((d - (r + 0.042)) / 0.048, 2.0));
      rimEmission += vec3(2.35, 2.25, 2.60) * rimBand * beads;
      rimEmission += vec3(0.65, 0.92, 1.45) * outerCorona * 0.55;
    } else {
      // METASTABLE FLASH (<20nm about to pop): crackling electric cyan-white warning
      float inside = 1.0 - smoothstep(r * 0.72, r * 1.05, d);
      filmCol = mix(filmCol, vec3(0.02, 0.01, 0.04), inside * 0.85);
      float crackle = 0.55 + 0.45 * sin(ang * 16.0 - uTime * 28.0) * sin(uTime * 34.0);
      float ring = exp(-pow((d - r) / 0.022, 2.0));
      rimEmission += vec3(1.1, 1.75, 2.2) * ring * crackle;
    }
  }

  // Also darken natural <18nm Newton Black fluid wake pockets smoothly
  float naturalVoid = 1.0 - smoothstep(6.0, 20.0, thickNm);
  voidCut = max(voidCut, naturalVoid * 0.82);

  // Subtle meniscus copper highlight & rim-danger warning glow near outer copper bezel
  float edgeBand = smoothstep(-0.095, -0.002, sdf);
  vec3 edgeTint = mix(uKeyLightColor * 0.42, vec3(2.1, 0.25, 0.18), uRimDanger);
  float dangerPulse = 0.65 + 0.35 * sin(uTime * 14.0);
  vec3 rimAlert = edgeTint * edgeBand * (0.28 + uRimDanger * 0.95 * dangerPulse);

  vec3 finalRgb = filmCol + studioSpec * (1.0 - voidCut * 0.9) + envReflect * (1.0 - voidCut * 0.85) + rimAlert;
  // Cut to deep pitch-black optical void inside ruptured holes so basalt caustics show beneath
  finalRgb = mix(finalRgb, vec3(0.01, 0.008, 0.02), voidCut * 0.96);
  finalRgb += rimEmission;

  // Hitstop chromatic flash on huge chain-shreds
  finalRgb += vec3(0.85, 0.78, 1.0) * uHitstopFlash * 0.35;

  // Translucent window inside Newton Black tears so cathedral floor below is visibly exposed
  alpha = mix(alpha, 0.16, voidCut);
  alpha = max(alpha, clamp(length(rimEmission) * 0.65, 0.0, 1.0));
  // Soft anti-aliased edge flush against copper inner lip
  alpha *= smoothstep(0.002, -0.012, sdf);

  gl_FragColor = vec4(finalRgb, alpha);
}
`;

export function createThinFilmMaterial(fluidTexture: THREE.DataTexture): THREE.ShaderMaterial {
  const emptyHoles = Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 0, 0));
  return new THREE.ShaderMaterial({
    vertexShader: THIN_FILM_VERTEX_SHADER,
    fragmentShader: THIN_FILM_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uFluidTex: { value: fluidTexture },
      uTime: { value: 0 },
      uArenaRadius: { value: 2.6 },
      uCatenoidCurvature: { value: 0 },
      uIsCatenoidFrame: { value: 0 },
      uBossDome: { value: new THREE.Vector4(0, 0, 0, 0) },
      uFrameShape: { value: 0 },
      uHoles: { value: emptyHoles },
      uHoleCount: { value: 0 },
      uSpectralShift: { value: 0 },
      uSaturationBoost: { value: 1.08 },
      uKeyLightColor: { value: new THREE.Color('#ffdfb8') },
      uRimLightColor: { value: new THREE.Color('#9b6bff') },
      uRimDanger: { value: 0 },
      uHitstopFlash: { value: 0 },
      uTouchPos: { value: new THREE.Vector3(0, 0, 0) },
    },
  });
}
