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
  float waveY = rawWave * 0.30 * edgeDamp;

  // Subtle living ambient capillary micro-breath
  float breath = (
    sin(arenaPos.x * 5.2 + uTime * 1.45) * cos(arenaPos.y * 4.8 - uTime * 1.15) * 0.015 +
    sin((arenaPos.x - arenaPos.y) * 7.5 + uTime * 2.1) * 0.008
  ) * edgeDamp;

  // Concentric surface tension sag + upturned meniscus curl against the copper rim
  float sag = -0.065 * (1.0 - clamp(r2, 0.0, 1.0));
  float rimCurl = smoothstep(0.84, 1.01, r) * 0.048;

  // True 3D hyperbolic catenoid saddle: matches chamber_catenoid.glb (0.145 * R * cos(2*theta))
  float saddleBase = (arenaPos.x * arenaPos.x - arenaPos.y * arenaPos.y);
  float rimSaddle = mix(
    uCatenoidCurvature * 0.52 * (1.0 - smoothstep(0.58, 0.98, r)),
    0.145 * uArenaRadius + max(0.0, uCatenoidCurvature - 0.34) * 0.38 * (1.0 - r2 * 0.35),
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
  float eps = 0.022;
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

// Lightweight GPU curl-inspired shimmer noise (mobile-fast, zero extra texture reads)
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
  float e = 0.045;
  float n1 = vnoise(p * 3.8 + vec2(t * 0.24, -t * 0.19));
  float n2 = vnoise(p * 3.8 + vec2(e, 0.0) + vec2(t * 0.24, -t * 0.19));
  float n3 = vnoise(p * 3.8 + vec2(0.0, e) + vec2(t * 0.24, -t * 0.19));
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

// Physically-based Darkroom Optical Thin-Film Interference (Linear HDR RGB)
// Calibrated to crest_newton_black.png: deep obsidian velvet substrate + rich jewel ribbons!
vec3 newtonInterferenceColor(float dNm, float cosThetaView, float fresnelSchlick) {
  // Snell's law in aqueous soap film (n = 1.333)
  float nFilm = 1.333;
  float sin2Theta = max(0.0, 1.0 - cosThetaView * cosThetaView);
  float cosThetaT = sqrt(max(0.08, 1.0 - sin2Theta / (nFilm * nFilm)));

  // True Optical Path Difference: 2 * n * d * cos(theta_t)
  float opd = 2.0 * nFilm * max(0.0, dNm) * cosThetaT + uSpectralShift;

  // Airy reflection intensity with half-wave phase shift at front air-soap interface
  vec3 lambda = vec3(632.0, 535.0, 456.0);
  vec3 phase = (3.14159265 * opd) / lambda;
  vec3 s = sin(phase);
  vec3 airy = s * s;

  // Deep obsidian darkroom velvet base (#040308 linear)
  vec3 cObsidian = vec3(0.0045, 0.0032, 0.0115);

  // Calibrated LINEAR jewel palette (encodes cleanly through ACES + sRGB to exact Codex bands!):
  //   < 20nm    : NEWTON BLACK (#020106) pitch black abyssal void
  //   20..160nm : SILVER liquid-mercury blue-silver warning sheen (max sRGB luma ~0.72)
  //   160..320nm: GOLD molten amber-gold (#f4a836 / #ffd269)
  //   320..460nm: MAGENTA deep electric royal magenta-violet (#d938b8 / #8f3aff)
  //   > 460nm   : EMERALD deep jewel sapphire-emerald (#0c8c72 / #14b892) — NEVER pastel mint!
  vec3 cBlack       = vec3(0.0012, 0.0006, 0.0032);
  vec3 cSilverLow   = vec3(0.24, 0.31, 0.44);
  vec3 cSilverHigh  = vec3(0.42, 0.48, 0.56);
  vec3 cAmberGold   = vec3(0.86, 0.38, 0.038);
  vec3 cMoltenGold  = vec3(0.98, 0.60, 0.115);
  vec3 cMagenta     = vec3(0.68, 0.036, 0.46);
  vec3 cRoyalViolet = vec3(0.27, 0.042, 0.88);
  vec3 cEmerald     = vec3(0.010, 0.36, 0.23);
  vec3 cSapphire    = vec3(0.005, 0.19, 0.24);

  vec3 band = cBlack;
  if (dNm < 20.0) {
    band = mix(cBlack, cSilverLow * 0.25, smoothstep(12.0, 20.0, dNm));
  } else if (dNm < 160.0) {
    float t = smoothstep(20.0, 160.0, dNm);
    band = mix(cSilverLow, cSilverHigh, smoothstep(0.0, 0.72, t));
    band = mix(band, cAmberGold * 0.85, smoothstep(0.76, 1.0, t));
  } else if (dNm < 320.0) {
    float t = smoothstep(160.0, 320.0, dNm);
    vec3 goldCurve = mix(cAmberGold, cMoltenGold, sin(t * 3.14159265) * 0.85);
    band = mix(goldCurve, cMagenta, smoothstep(0.68, 1.0, t));
  } else if (dNm < 460.0) {
    float t = smoothstep(320.0, 460.0, dNm);
    vec3 magVio = mix(cMagenta, cRoyalViolet, smoothstep(0.22, 0.78, t));
    band = mix(magVio, cEmerald, smoothstep(0.78, 1.0, t));
  } else {
    float t = smoothstep(460.0, 660.0, dNm);
    band = mix(cEmerald, cSapphire, t);
  }

  // Modulate jewel band by real Airy destructive/constructive waves so deep darkroom
  // obsidian valleys weave between vibrant iridescent interference ribbons!
  float airyLuma = dot(airy, vec3(0.299, 0.587, 0.114));
  float fringeMod = 0.38 + 0.62 * smoothstep(0.08, 0.92, airyLuma);
  vec3 tintedAiry = band * (0.62 + 0.52 * airy);

  // Darkroom Fresnel coupling: rich dark obsidian interior with glowing grazing & crest reflections
  float darkroomReflect = clamp(0.42 + fresnelSchlick * 1.15, 0.42, 1.12);
  vec3 jewel = mix(cObsidian, tintedAiry * fringeMod, darkroomReflect);

  // Enforce TRUE pitch-black destructive interference below 20nm
  float newtonCut = smoothstep(10.0, 24.0, dNm);
  jewel = mix(cBlack, jewel, newtonCut);

  // Crisp saturation control (preserving deep darkroom contrast)
  float luma = dot(jewel, vec3(0.299, 0.587, 0.114));
  jewel = mix(vec3(luma), jewel, uSaturationBoost * 1.12);
  return max(vec3(0.0), jewel);
}

void main() {
  float sdf = frameSignedDist(vArenaPos, uFrameShape);
  if (sdf > 0.0) discard;

  vec2 uv = clamp(vUv, 0.005, 0.995);
  vec4 fluid = texture2D(uFluidTex, uv);
  float thickNm = fluid.r * 700.0;
  float surfactant = fluid.b;

  // Fine-scale GPU curl shimmer on thickness & normal for swirling oil-on-obsidian ribbons
  vec2 curl = curlShimmer(vArenaPos * 1.85, uTime);
  float swirlField = (curl.x * 0.72 + curl.y * 0.68);
  float shimmerNm = swirlField * 22.0;
  float effNm = max(0.0, thickNm + shimmerNm * smoothstep(22.0, 95.0, thickNm));

  // Perturb normal slightly for silky liquid-mirror darkroom reflections
  vec3 N = normalize(vNormal + vec3(curl.x * 0.055, 0.0, curl.y * 0.055));
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(dot(N, V), 0.06, 1.0);

  // Realistic Schlick Fresnel reflection (F0 = 0.04 for soap water, grazing boost)
  float fresnel = 0.04 + 0.96 * pow(1.0 - NdotV, 4.0);

  // Core darkroom Newton thin-film color
  vec3 filmCol = newtonInterferenceColor(effNm, NdotV, fresnel);

  // Sculptural capillary wave shading: darkens troughs into glossy velvet, lifts crests
  float waveShade = clamp(0.84 + vWaveHeight * 0.42, 0.55, 1.22);
  filmCol *= waveShade;

  // Subtle dark obsidian meniscus depth pocket near center & edges for darkroom richness
  float radial = length(vArenaPos);
  float darkPocket = 0.76 + 0.24 * smoothstep(0.18, 0.88, radial);
  filmCol *= mix(1.0, darkPocket, smoothstep(140.0, 320.0, effNm) * 0.55);

  // Crisp quantized interferometer topographic contour lines every 68nm for instant depth reading
  float contourPhase = abs(fract(effNm / 68.0 + 0.5) - 0.5) * 2.0;
  float contourLine = 1.0 - smoothstep(0.0, 0.075, contourPhase);
  float contourMask = smoothstep(24.0, 80.0, effNm);
  filmCol += filmCol * contourLine * 0.28 * contourMask;

  // Crisp silver liquid-mercury warning pulse between 20nm and 130nm (capped well below whiteout!)
  float silverWarn = smoothstep(20.0, 34.0, effNm) * (1.0 - smoothstep(95.0, 155.0, effNm));
  float silverPulse = 0.5 + 0.5 * sin(uTime * 8.5 - effNm * 0.16);
  filmCol += vec3(0.14, 0.20, 0.28) * silverWarn * (0.28 + 0.32 * silverPulse);

  // Marangoni surfactant pearlescent jewel swirl (deep saturated rainbow, never milky!)
  vec3 pearlJewel = vec3(
    0.50 + 0.50 * sin(uTime * 2.8 + vArenaPos.x * 6.5),
    0.22 + 0.45 * sin(uTime * 2.8 + vArenaPos.y * 6.5 + 2.094),
    0.55 + 0.45 * sin(uTime * 2.8 - vArenaPos.x * 6.5 + 4.188)
  );
  filmCol += pearlJewel * surfactant * 0.28;

  // Disciplined Dual HDR Studio Specular + Fresnel Grazing Reflection
  vec3 L1 = normalize(vec3(2.8, 5.6, 3.4));
  vec3 L2 = normalize(vec3(-3.6, 3.0, -2.6));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);
  float spec1 = pow(max(dot(N, H1), 0.0), 110.0);
  float spec2 = pow(max(dot(N, H2), 0.0), 58.0);

  vec3 studioSpec = uKeyLightColor * spec1 * 0.58 + uRimLightColor * spec2 * 0.34;
  vec3 envReflect = mix(uRimLightColor * 0.18, uKeyLightColor * 0.24, 0.5 + 0.5 * N.x) * fresnel;

  // Glossy darkroom glass opacity: deep obsidian richness while letting refracted caustics glow beneath
  float alpha = mix(0.76, 0.94, clamp(fresnel * 0.85 + smoothstep(80.0, 460.0, effNm) * 0.32, 0.0, 1.0));

  // Subtle golden stylus proximity caustic glint
  if (uTouchPos.z > 0.01) {
    float dTouch = length(vArenaPos - uTouchPos.xy);
    float glint = exp(-dTouch * dTouch * 68.0) * uTouchPos.z;
    filmCol += vec3(0.88, 0.62, 0.20) * glint * 0.24;
  }

  // Active Newton Black holes & razor-crisp beaded Taylor-Culick retracting rims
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
      // RUPTURED NEWTON BLACK HOLE: TRUE pitch-black (#020106) void interior + razor-thin beaded rim!
      float inside = 1.0 - smoothstep(r - 0.010, r + 0.004, d);
      voidCut = max(voidCut, inside);

      // High-contrast razor-crisp silver-white & violet beaded Taylor-Culick ring (~0.016 width!)
      float beads = 0.68 + 0.32 * sin(ang * 24.0 + uTime * 15.0) * cos(ang * 13.0 - uTime * 10.0);
      float rimBand = exp(-pow((d - (r + 0.009)) / 0.015, 2.0));
      float violetEdge = exp(-pow((d - (r + 0.022)) / 0.020, 2.0));
      rimEmission += vec3(1.18, 1.12, 1.38) * rimBand * beads;
      rimEmission += vec3(0.46, 0.16, 0.92) * violetEdge * 0.58;
    } else {
      // METASTABLE FLASH (<20nm about to pop): pitch-black core + thin crackling silver-violet ring
      float inside = 1.0 - smoothstep(r * 0.78, r * 1.02, d);
      voidCut = max(voidCut, inside * 0.92);
      float crackle = 0.55 + 0.45 * sin(ang * 18.0 - uTime * 26.0) * sin(uTime * 30.0);
      float ring = exp(-pow((d - r) / 0.014, 2.0));
      rimEmission += vec3(0.78, 0.88, 1.22) * ring * crackle;
    }
  }

  // Darken natural <20nm Newton Black fluid wake pockets to TRUE pitch-black (#020106)
  float naturalVoid = 1.0 - smoothstep(8.0, 20.0, thickNm);
  voidCut = max(voidCut, naturalVoid * 0.94);

  // Subtle meniscus copper highlight & rim-danger warning glow near outer copper bezel
  float edgeBand = smoothstep(-0.085, -0.002, sdf);
  vec3 edgeTint = mix(uKeyLightColor * 0.22, vec3(1.25, 0.14, 0.10), uRimDanger);
  float dangerPulse = 0.65 + 0.35 * sin(uTime * 14.0);
  vec3 rimAlert = edgeTint * edgeBand * (0.24 + uRimDanger * 0.85 * dangerPulse);

  vec3 normalRgb = filmCol + studioSpec * (1.0 - voidCut * 0.95) + envReflect * (1.0 - voidCut * 0.90) + rimAlert;

  // Discipline normal film peak HDR luminance <= 1.12 so normal membrane NEVER triggers whiteout bloom!
  float maxComp = max(normalRgb.r, max(normalRgb.g, normalRgb.b));
  if (maxComp > 1.12) {
    normalRgb *= (1.12 / maxComp);
  }

  // Cut cleanly to TRUE pitch-black (#020106) abyssal obsidian inside Newton Black tears
  vec3 pitchVoid = vec3(0.0012, 0.0006, 0.0032);
  vec3 finalRgb = mix(normalRgb, pitchVoid, voidCut * 0.985);

  // Add razor-crisp beaded Taylor-Culick rim emission (disciplined <= 1.45 HDR)
  rimEmission = min(rimEmission, vec3(1.42, 1.36, 1.45));
  finalRgb += rimEmission;

  // Subtle chromatic flash on huge chain-shreds (disciplined, no whiteout)
  finalRgb += vec3(0.42, 0.32, 0.62) * uHitstopFlash * 0.28;

  // Keep pitch-black Newton Black voids deep and dark (high opacity obsidian window)
  // so they read as true #020106 voids rather than washed-out grey floor cutouts!
  alpha = mix(alpha, 0.82, voidCut);
  alpha = max(alpha, clamp(length(rimEmission) * 0.72, 0.0, 1.0));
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
