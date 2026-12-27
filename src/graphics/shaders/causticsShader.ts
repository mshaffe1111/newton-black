import * as THREE from 'three';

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

export const CAUSTICS_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D uFluidTex;
uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform float uHasAlbedo;
uniform float uHasNormal;
uniform float uTime;
uniform float uArenaRadius;
uniform vec3 uFloorTint;
uniform vec3 uKeyLightColor;
uniform vec3 uRimLightColor;
uniform float uSpectralShift;

varying vec2 vUv;
varying vec3 vWorldPos;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

vec3 causticSample(vec2 arenaPos) {
  vec2 fuv = arenaPos * 0.5 + 0.5;
  if (fuv.x < 0.0 || fuv.x > 1.0 || fuv.y < 0.0 || fuv.y > 1.0) return vec3(0.0);

  // Finite-difference wave curvature focusing light into bright caustic filaments
  float eps = 0.018;
  vec4 c0 = texture2D(uFluidTex, fuv);
  float hL = texture2D(uFluidTex, clamp(fuv - vec2(eps, 0.0), 0.01, 0.99)).g;
  float hR = texture2D(uFluidTex, clamp(fuv + vec2(eps, 0.0), 0.01, 0.99)).g;
  float hD = texture2D(uFluidTex, clamp(fuv - vec2(0.0, eps), 0.01, 0.99)).g;
  float hU = texture2D(uFluidTex, clamp(fuv + vec2(0.0, eps), 0.01, 0.99)).g;

  vec2 grad = vec2(hR - hL, hU - hD);
  float focus = clamp(abs(hL + hR + hD + hU - 4.0 * c0.g) * 14.0 + length(grad) * 3.8, 0.0, 2.2);

  // Chromatic dispersion: R, G, B bend slightly differently through the soap membrane
  float rThick = texture2D(uFluidTex, clamp(fuv + grad * 0.055, 0.01, 0.99)).r * 700.0;
  float gThick = c0.r * 700.0;
  float bThick = texture2D(uFluidTex, clamp(fuv - grad * 0.055, 0.01, 0.99)).r * 700.0;

  vec3 opd = 2.66 * vec3(rThick, gThick, bThick) + uSpectralShift;
  vec3 disp = sin(3.14159265 * opd / vec3(632.0, 535.0, 456.0));
  disp = disp * disp;

  // Shimmering animated refractive web
  float web1 = noise(arenaPos * 5.8 + grad * 5.0 + vec2(uTime * 0.25, -uTime * 0.18));
  float web2 = noise(arenaPos * 10.5 - grad * 4.0 - vec2(uTime * 0.32, uTime * 0.24));
  float filament = pow(clamp(1.0 - abs(web1 - web2) * 3.2, 0.0, 1.0), 3.0);

  // Direct light shaft through Newton Black void tears!
  float tearWindow = (1.0 - c0.a) * 0.72;
  vec3 directBeam = uKeyLightColor * tearWindow;

  return disp * (0.28 + focus * 0.65 + filament * 0.55) + directBeam;
}

void main() {
  // Project world XZ onto arena [-1, 1] scaled slightly wider for 2.2m downward refraction spread
  vec2 arenaPos = vec2(vWorldPos.x, -vWorldPos.z) / (uArenaRadius * 1.12);
  float r = length(arenaPos);

  // Basalt cathedral stone base (optional external texture + procedural carved basalt grain)
  vec2 tileUv = vWorldPos.xz * 0.22;
  float grain = noise(tileUv * 12.0) * 0.5 + noise(tileUv * 28.0) * 0.3 + noise(tileUv * 60.0) * 0.2;
  vec3 stone = uFloorTint * (0.68 + grain * 0.62);
  if (uHasAlbedo > 0.5) {
    vec3 texCol = texture2D(uAlbedoMap, fract(tileUv)).rgb;
    stone = mix(stone, texCol * (uFloorTint * 3.2 + vec3(0.08)), 0.65);
  }

  // Subtle inlaid brass astrolabe floor geometry rings carved into the cathedral basalt
  float distM = length(vWorldPos.xz);
  float ring1 = smoothstep(0.04, 0.0, abs(distM - uArenaRadius * 1.08));
  float ring2 = smoothstep(0.035, 0.0, abs(distM - uArenaRadius * 1.52));
  float spokeAng = atan(vWorldPos.z, vWorldPos.x);
  float spokes = smoothstep(0.015, 0.0, abs(sin(spokeAng * 4.0))) * smoothstep(uArenaRadius * 1.55, uArenaRadius * 1.06, distM) * smoothstep(uArenaRadius * 1.02, uArenaRadius * 1.12, distM);
  stone += vec3(0.32, 0.21, 0.10) * (ring1 * 0.55 + ring2 * 0.40 + spokes * 0.30);

  // Perturbed lighting from basalt normal map (or procedural grain slope)
  vec3 N = vec3(0.0, 1.0, 0.0);
  if (uHasNormal > 0.5) {
    vec3 nm = texture2D(uNormalMap, fract(tileUv)).xyz * 2.0 - 1.0;
    N = normalize(vec3(nm.x * 0.45, 1.0, nm.y * 0.45));
  }
  vec3 L = normalize(vec3(2.2, 6.0, 2.5));
  float ndl = clamp(dot(N, L), 0.25, 1.0);
  stone *= ndl;

  // Soft shadow cast by the overhead copper chamber bezel
  float bezelShadow = 1.0 - 0.58 * exp(-pow((r - 1.04) / 0.14, 2.0));
  stone *= bezelShadow;

  // Refracted chromatic caustics projected inside the chamber aperture
  float apertureMask = 1.0 - smoothstep(0.86, 1.04, r);
  vec3 caustics = causticSample(arenaPos) * apertureMask;

  // Radial vignette blending cleanly into cathedral fog
  float vignette = smoothstep(8.2, 1.6, distM);
  vec3 col = (stone + caustics * 0.72) * vignette;
  col += uRimLightColor * 0.035 * (1.0 - vignette);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function createCausticsMaterial(fluidTexture: THREE.DataTexture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: CAUSTICS_VERTEX_SHADER,
    fragmentShader: CAUSTICS_FRAGMENT_SHADER,
    uniforms: {
      uFluidTex: { value: fluidTexture },
      uAlbedoMap: { value: null },
      uNormalMap: { value: null },
      uHasAlbedo: { value: 0 },
      uHasNormal: { value: 0 },
      uTime: { value: 0 },
      uArenaRadius: { value: 2.6 },
      uFloorTint: { value: new THREE.Color('#110d18') },
      uKeyLightColor: { value: new THREE.Color('#ffdfb8') },
      uRimLightColor: { value: new THREE.Color('#9b6bff') },
      uSpectralShift: { value: 0 },
    },
  });
}
