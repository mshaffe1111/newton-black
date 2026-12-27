import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type {
  IQualityGovernor,
  IRendererEngine,
  RenderFrameData,
} from '../contracts/interfaces';
import type {
  BossRuntime,
  ChamberDef,
  DewEntity,
  EnemyEntity,
  EnemyKind,
  FrameShape,
  HazardFeature,
  ShockwavePulse,
  StitchArc,
  ThemeDef,
  Vec2,
} from '../contracts/types';
import { THEMES } from '../contracts/catalog';
import { QualityGovernor } from '../sim/qualityGovernor';
import { createThinFilmMaterial } from './shaders/thinFilmShader';
import { createCausticsMaterial } from './shaders/causticsShader';

const ARENA_RADIUS = 2.6;
const FLOOR_Y = -2.2;
const MAX_PARTICLES = 480;
const DUST_COUNT = 160;
const MAX_PULSES = 12;
const MAX_STITCHES = 10;

const FRAME_SHAPE_INDEX: Record<FrameShape, number> = {
  circle: 0,
  hex: 1,
  crown: 2,
  split: 3,
  catenoid: 4,
  crucible: 5,
};

const ENEMY_MODEL_KEYS: Record<EnemyKind, string> = {
  capillary_spider: 'enemy_spider',
  meniscus_leech: 'enemy_leech',
  prism_sentinel: 'enemy_sentinel',
  rival_skimmer: 'enemy_skimmer',
  thermal_mite: 'enemy_mite',
};

const ENEMY_AURA_COLORS: Record<EnemyKind, string> = {
  capillary_spider: '#ff3b5c',
  meniscus_leech: '#e642ff',
  prism_sentinel: '#4be8ff',
  rival_skimmer: '#ff52d9',
  thermal_mite: '#ff7b24',
};

const ALL_MODEL_KEYS = [
  'chamber_circle',
  'chamber_hex',
  'chamber_crown',
  'chamber_split',
  'chamber_catenoid',
  'chamber_crucible',
  'tension_pin',
  'cathedral_vault',
  'rotating_arm',
  'dew_orb',
  'enemy_spider',
  'enemy_leech',
  'enemy_sentinel',
  'enemy_skimmer',
  'enemy_mite',
  'boss_broodmother',
  'boss_helios',
  'boss_lung',
  'boss_sovereign',
  'boss_absolute_zero',
] as const;

interface TextureBundle {
  basaltAlbedo: THREE.Texture | null;
  basaltNormal: THREE.Texture | null;
  copperAlbedo: THREE.Texture | null;
  copperNormal: THREE.Texture | null;
  copperRoughness: THREE.Texture | null;
  muranoAlbedo: THREE.Texture | null;
  kintsugiAlbedo: THREE.Texture | null;
}

interface ParticleSlot {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  r: number;
  g: number;
  b: number;
  life: number;
  maxLife: number;
  size: number;
}

interface HazardInstance {
  feature: HazardFeature;
  root: THREE.Object3D;
  mat?: THREE.ShaderMaterial;
  extra?: THREE.Object3D;
}

interface EnemyVisual {
  kind: EnemyKind;
  root: THREE.Group;
  model: THREE.Group;
  auraMat: THREE.ShaderMaterial;
}

// =============================================================================
// Custom Lightweight GPU Effect Shaders (Zero 2D Canvas anywhere!)
// =============================================================================

const RING_AURA_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const RING_AURA_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTime;
uniform float uMode; // 0=enemy ring, 1=frost, 2=molten, 3=thumb ring, 4=marangoni pulse
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float ang = atan(p.y, p.x);

  if (uMode > 3.5) {
    // Iridescent Marangoni Pearl shockwave ring
    float ring = exp(-pow((r - 0.84) / 0.11, 2.0));
    float inner = exp(-pow((r - 0.65) / 0.16, 2.0)) * 0.35;
    vec3 prism = vec3(
      0.6 + 0.4 * sin(ang * 3.0 + uTime * 7.0),
      0.6 + 0.4 * sin(ang * 3.0 + uTime * 7.0 + 2.094),
      0.6 + 0.4 * sin(ang * 3.0 + uTime * 7.0 + 4.188)
    );
    vec3 col = mix(uColor, prism * 1.4, 0.55) * (1.2 + 0.3 * sin(ang * 10.0 - uTime * 12.0));
    float a = (ring + inner) * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
    return;
  }

  if (uMode > 2.5) {
    // Glowing 3D offset thumb contact ring radiating cleanly outside thumb footprint
    float outerRing = exp(-pow((r - 0.86) / 0.075, 2.0));
    float tickMarks = 0.72 + 0.28 * cos(ang * 12.0 + uTime * 4.0);
    float innerHalo = exp(-pow((r - 0.66) / 0.14, 2.0)) * 0.25;
    float a = (outerRing * tickMarks + innerHalo) * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor * 1.35, a);
    return;
  }

  if (uMode > 1.5) {
    // Molten kiln vent core
    float core = smoothstep(1.0, 0.12, r);
    float ring = exp(-pow((r - 0.76) / 0.14, 2.0));
    float pulse = 0.72 + 0.28 * sin(uTime * 6.5 - r * 8.0 + sin(ang * 6.0));
    vec3 col = mix(vec3(1.0, 0.24, 0.04), vec3(1.3, 0.85, 0.25), core * pulse);
    float a = (core * 0.38 + ring * 0.75) * uOpacity * pulse;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
    return;
  }

  if (uMode > 0.5) {
    // Sapphire frost vent ring
    float hex = 0.84 + 0.08 * cos(ang * 6.0 + uTime * 1.1);
    float ring = exp(-pow((r - hex) / 0.11, 2.0));
    float core = smoothstep(0.95, 0.05, r) * 0.24;
    float shimmer = 0.78 + 0.22 * sin(ang * 12.0 - uTime * 3.5);
    vec3 col = mix(vec3(0.25, 0.76, 1.0), vec3(0.82, 0.98, 1.0), ring) * shimmer;
    float a = (ring * 0.82 + core) * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
    return;
  }

  // High-contrast enemy meniscus contact ring
  float ring = exp(-pow((r - 0.82) / 0.13, 2.0));
  float a = ring * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor * 1.25, a);
}
`;

const SUNBEAM_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormal = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const SUNBEAM_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uColor;
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  float edge = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.45);
  float verticalFade = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.18, vUv.y);
  float rays = 0.72 + 0.28 * sin(vUv.x * 37.699 + uTime * 1.4);
  float alpha = edge * verticalFade * rays * 0.34;
  gl_FragColor = vec4(uColor * 1.35, alpha);
}
`;

const PARTICLE_VERT = /* glsl */ `
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
varying float vAlpha;
varying vec3 vColor;
void main() {
  vAlpha = aAlpha;
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp(aSize * (280.0 / max(1.0, -mv.z)), 1.0, 48.0);
  gl_Position = projectionMatrix * mv;
}
`;

const PARTICLE_FRAG = /* glsl */ `
precision highp float;
varying float vAlpha;
varying vec3 vColor;
void main() {
  if (vAlpha <= 0.005) discard;
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d2 = dot(c, c);
  if (d2 > 1.0) discard;
  float glow = exp(-d2 * 3.8);
  gl_FragColor = vec4(vColor * (0.9 + glow * 1.2), glow * vAlpha);
}
`;

const DUST_VERT = /* glsl */ `
attribute float aPhase;
attribute float aScale;
uniform float uTime;
varying float vTwinkle;
void main() {
  vec3 pos = position;
  pos.x += sin(uTime * 0.32 + aPhase) * 0.28;
  pos.y += sin(uTime * 0.45 + aPhase * 1.7) * 0.18;
  pos.z += cos(uTime * 0.28 + aPhase * 1.3) * 0.28;
  vTwinkle = 0.38 + 0.62 * (0.5 + 0.5 * sin(uTime * 1.6 + aPhase * 3.1));
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = clamp(aScale * (180.0 / max(1.0, -mv.z)), 1.2, 16.0);
  gl_Position = projectionMatrix * mv;
}
`;

const DUST_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uColor;
varying float vTwinkle;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d2 = dot(c, c);
  if (d2 > 1.0) discard;
  float soft = exp(-d2 * 4.2);
  gl_FragColor = vec4(uColor * 1.2, soft * vTwinkle * 0.55);
}
`;

// =============================================================================
// NewtonRenderer — Hardware-Accelerated WebGL2 Optical 3D Engine
// =============================================================================

export class NewtonRenderer implements IRendererEngine {
  private container: HTMLElement | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private pmremEnvTarget: THREE.WebGLRenderTarget | null = null;

  private quality: QualityGovernor;
  private lastAppliedTier: string = '';
  private lastMeshSegments = 0;
  private viewportW = 1280;
  private viewportH = 800;

  // Lighting
  private keyLight = new THREE.DirectionalLight('#ffdfb8', 2.4);
  private rimLight = new THREE.DirectionalLight('#9b6bff', 1.65);
  private fillLight = new THREE.PointLight('#ffd199', 1.4, 14, 1.5);
  private underLight = new THREE.PointLight('#6ce4ff', 0.9, 12, 1.8);
  private ambientLight = new THREE.HemisphereLight('#ffe7c7', '#140e24', 0.55);

  // Asset Caches
  private modelTemplates = new Map<string, THREE.Group>();
  private textures: TextureBundle = {
    basaltAlbedo: null,
    basaltNormal: null,
    copperAlbedo: null,
    copperNormal: null,
    copperRoughness: null,
    muranoAlbedo: null,
    kintsugiAlbedo: null,
  };

  // Live Fluid DataTexture (RGBA UnsignedByte — 100% WebGL2 mobile Safari safe!)
  private fluidWidth = 96;
  private fluidHeight = 96;
  private fluidUint8 = new Uint8Array(96 * 96 * 4);
  private fluidTexture: THREE.DataTexture;

  // Core Scene Meshes
  private membraneMesh: THREE.Mesh | null = null;
  private membraneMat: THREE.ShaderMaterial;
  private floorMesh: THREE.Mesh | null = null;
  private floorMat: THREE.ShaderMaterial;
  private cathedralRoot: THREE.Group | null = null;
  private dustPoints: THREE.Points | null = null;
  private dustMat: THREE.ShaderMaterial | null = null;

  // Chamber & Hazards
  private chamberRoot = new THREE.Group();
  private activeChamberMesh: THREE.Group | null = null;
  private activeFrameShape: FrameShape | null = null;
  private activeTheme: ThemeDef = THEMES.theme_copper_atelier;
  private hazardGroup = new THREE.Group();
  private hazards: HazardInstance[] = [];

  // Dynamic Gameplay Entities
  private enemyGroup = new THREE.Group();
  private enemyVisuals = new Map<number, EnemyVisual>();
  private dewGroup = new THREE.Group();
  private dewVisuals = new Map<number, THREE.Group>();
  private bossGroup = new THREE.Group();
  private activeBossModelKey: string | null = null;
  private activeBossModel: THREE.Group | null = null;
  private bossAuraRing: THREE.Mesh | null = null;
  private bossAuraMat: THREE.ShaderMaterial | null = null;
  private silkLinesGroup = new THREE.Group();

  // Interactive Effects: Thumb Ring, Shockwaves, Stitch Arcs, GPU Spark Pool
  private thumbRingMesh: THREE.Mesh | null = null;
  private thumbRingMat: THREE.ShaderMaterial | null = null;
  private pulseMeshes: Array<{ mesh: THREE.Mesh; mat: THREE.ShaderMaterial }> = [];
  private stitchRibbons: Array<{
    mesh: THREE.Mesh;
    mat: THREE.MeshBasicMaterial;
    positions: Float32Array;
  }> = [];
  private silkRibbons: Array<{
    mesh: THREE.Mesh;
    mat: THREE.MeshBasicMaterial;
    positions: Float32Array;
  }> = [];

  private particles: ParticleSlot[] = [];
  private particleGeom: THREE.BufferGeometry | null = null;
  private particlePosAttr: THREE.BufferAttribute | null = null;
  private particleColAttr: THREE.BufferAttribute | null = null;
  private particleSizeAttr: THREE.BufferAttribute | null = null;
  private particleAlphaAttr: THREE.BufferAttribute | null = null;
  private particleCursor = 0;

  // Raycasting & Projection
  private raycaster = new THREE.Raycaster();
  private arenaPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private tmpVec3 = new THREE.Vector3();
  private tmpNdc = new THREE.Vector2();
  private tmpColor = new THREE.Color();

  // Camera state
  private baseCamDist = 9.2;
  private camTiltRad = THREE.MathUtils.degToRad(14.5);

  constructor(initialQuality: 'auto' | 'ultra' | 'high' | 'medium' | 'low' = 'auto') {
    this.quality = new QualityGovernor(initialQuality);

    this.fluidTexture = new THREE.DataTexture(
      this.fluidUint8,
      this.fluidWidth,
      this.fluidHeight,
      THREE.RGBAFormat,
      THREE.UnsignedByteType
    );
    this.fluidTexture.magFilter = THREE.LinearFilter;
    this.fluidTexture.minFilter = THREE.LinearFilter;
    this.fluidTexture.wrapS = THREE.ClampToEdgeWrapping;
    this.fluidTexture.wrapT = THREE.ClampToEdgeWrapping;
    this.fluidTexture.generateMipmaps = false;
    this.fluidTexture.flipY = false;
    this.fluidTexture.needsUpdate = true;

    this.membraneMat = createThinFilmMaterial(this.fluidTexture);
    this.floorMat = createCausticsMaterial(this.fluidTexture);
  }

  async init(container: HTMLElement): Promise<void> {
    this.container = container;
    this.viewportW = Math.max(1, container.clientWidth || window.innerWidth);
    this.viewportH = Math.max(1, container.clientHeight || window.innerHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.quality.dprCap));
    renderer.setSize(this.viewportW, this.viewportH, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    this.renderer = renderer;

    // Museum-grade PMREM HDR Studio Reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    this.pmremEnvTarget = pmrem.fromScene(roomEnv, 0.04);
    this.scene.environment = this.pmremEnvTarget.texture;
    this.scene.environmentIntensity = 0.85;
    roomEnv.dispose();
    pmrem.dispose();

    // Fog & Lights
    this.scene.background = new THREE.Color(this.activeTheme.cathedralFog);
    this.scene.fog = new THREE.FogExp2(this.activeTheme.cathedralFog, 0.042);

    this.keyLight.position.set(4.5, 9.0, 5.2);
    this.rimLight.position.set(-5.8, 5.2, -5.0);
    this.fillLight.position.set(0.0, 2.8, 2.4);
    this.underLight.position.set(0.0, -1.6, 0.0);
    this.scene.add(this.ambientLight, this.keyLight, this.rimLight, this.fillLight, this.underLight);

    // Build Core Scene Layers
    this.buildCausticsFloor();
    this.buildMembraneMesh(this.quality.meshSegments);
    this.buildDustMotes();
    this.buildInteractiveEffects();

    this.scene.add(
      this.chamberRoot,
      this.hazardGroup,
      this.enemyGroup,
      this.dewGroup,
      this.bossGroup,
      this.silkLinesGroup
    );

    // Post-processing Selective HDR Bloom
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(this.scene, this.camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(this.viewportW, this.viewportH),
      0.42, // subtle museum HDR glow
      0.38,
      0.85
    );
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    this.composer = composer;
    this.bloomPass = bloomPass;

    // Load all sculpted .glb models and optional PBR textures in parallel
    await Promise.all([this.loadAllModels(), this.loadOptionalTextures()]);

    // Attach sculpted cathedral vault architecture
    const vaultTpl = this.modelTemplates.get('cathedral_vault');
    if (vaultTpl) {
      this.cathedralRoot = vaultTpl.clone(true);
      this.cathedralRoot.position.set(0, 0, 0);
      this.scene.add(this.cathedralRoot);
    }

    this.applyTheme(this.activeTheme);
    this.resize(this.viewportW, this.viewportH);
    this.lastAppliedTier = this.quality.tier;
  }

  private assetUrl(relPath: string): string {
    const metaEnv = (import.meta as unknown as { env?: { BASE_URL?: string } }).env;
    const base = metaEnv?.BASE_URL ?? './';
    return `${base.endsWith('/') ? base : `${base}/`}${relPath.replace(/^\/+/, '')}`;
  }

  private async loadAllModels(): Promise<void> {
    const loader = new GLTFLoader();
    await Promise.all(
      ALL_MODEL_KEYS.map(async (key) => {
        try {
          const gltf = await loader.loadAsync(this.assetUrl(`models/${key}.glb`));
          const root = new THREE.Group();
          root.name = key;
          root.add(gltf.scene);
          this.modelTemplates.set(key, root);
        } catch (err) {
          console.warn(`[NewtonRenderer] Could not load model ${key}.glb:`, err);
        }
      })
    );
  }

  private async loadOptionalTextures(): Promise<void> {
    const loader = new THREE.TextureLoader();
    const loadTex = (file: string, isColor: boolean): Promise<THREE.Texture | null> =>
      new Promise((resolve) => {
        loader.load(
          this.assetUrl(`textures/${file}`),
          (tex) => {
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
            resolve(tex);
          },
          undefined,
          () => resolve(null)
        );
      });

    const [
      basaltAlbedo,
      basaltNormal,
      copperAlbedo,
      copperNormal,
      copperRoughness,
      muranoAlbedo,
      kintsugiAlbedo,
    ] = await Promise.all([
      loadTex('basalt_albedo.jpg', true),
      loadTex('basalt_normal.jpg', false),
      loadTex('copper_albedo.jpg', true),
      loadTex('copper_normal.jpg', false),
      loadTex('copper_roughness.jpg', false),
      loadTex('murano_albedo.jpg', true),
      loadTex('kintsugi_albedo.jpg', true),
    ]);

    this.textures = {
      basaltAlbedo,
      basaltNormal,
      copperAlbedo,
      copperNormal,
      copperRoughness,
      muranoAlbedo,
      kintsugiAlbedo,
    };

    if (basaltAlbedo) {
      this.floorMat.uniforms.uAlbedoMap.value = basaltAlbedo;
      this.floorMat.uniforms.uHasAlbedo.value = 1;
    }
    if (basaltNormal) {
      this.floorMat.uniforms.uNormalMap.value = basaltNormal;
      this.floorMat.uniforms.uHasNormal.value = 1;
    }
  }

  private buildCausticsFloor(): void {
    const floorGeom = new THREE.PlaneGeometry(18, 18, 1, 1);
    floorGeom.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(floorGeom, this.floorMat);
    mesh.position.y = FLOOR_Y;
    mesh.renderOrder = -10;
    this.floorMesh = mesh;
    this.scene.add(mesh);
  }

  private buildMembraneMesh(segments: number): void {
    if (this.membraneMesh) {
      this.scene.remove(this.membraneMesh);
      this.membraneMesh.geometry.dispose();
    }
    const span = ARENA_RADIUS * 2.16;
    const geom = new THREE.PlaneGeometry(span, span, segments, segments);
    geom.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geom, this.membraneMat);
    mesh.renderOrder = 2;
    this.membraneMesh = mesh;
    this.lastMeshSegments = segments;
    this.scene.add(mesh);
  }

  private buildDustMotes(): void {
    const positions = new Float32Array(DUST_COUNT * 3);
    const phases = new Float32Array(DUST_COUNT);
    const scales = new Float32Array(DUST_COUNT);
    for (let i = 0; i < DUST_COUNT; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = 1.4 + Math.random() * 5.2;
      positions[i * 3] = Math.cos(ang) * rad;
      positions[i * 3 + 1] = -1.6 + Math.random() * 4.4;
      positions[i * 3 + 2] = Math.sin(ang) * rad;
      phases[i] = Math.random() * Math.PI * 2;
      scales[i] = 0.5 + Math.random() * 1.1;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geom.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: DUST_VERT,
      fragmentShader: DUST_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#ffdca8') },
      },
    });
    this.dustMat = mat;
    this.dustPoints = new THREE.Points(geom, mat);
    this.dustPoints.renderOrder = 4;
    this.scene.add(this.dustPoints);
  }

  private buildInteractiveEffects(): void {
    // 1. Offset 3D Thumb Contact Ring
    const thumbGeom = new THREE.PlaneGeometry(0.92, 0.92);
    thumbGeom.rotateX(-Math.PI / 2);
    this.thumbRingMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: RING_AURA_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#ffe4a3') },
        uOpacity: { value: 0 },
        uTime: { value: 0 },
        uMode: { value: 3 },
      },
    });
    this.thumbRingMesh = new THREE.Mesh(thumbGeom, this.thumbRingMat);
    this.thumbRingMesh.visible = false;
    this.thumbRingMesh.renderOrder = 10;
    this.scene.add(this.thumbRingMesh);

    // 2. Pooled Marangoni Shockwave Pulse Rings
    const pulseGeom = new THREE.PlaneGeometry(2, 2);
    pulseGeom.rotateX(-Math.PI / 2);
    for (let i = 0; i < MAX_PULSES; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: RING_AURA_VERT,
        fragmentShader: RING_AURA_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color('#ff88e8') },
          uOpacity: { value: 0 },
          uTime: { value: 0 },
          uMode: { value: 4 },
        },
      });
      const mesh = new THREE.Mesh(pulseGeom, mat);
      mesh.visible = false;
      mesh.renderOrder = 9;
      this.scene.add(mesh);
      this.pulseMeshes.push({ mesh, mat });
    }

    // 3. Pooled Jagged Volumetric 3D Copper/Tesla Stitch Arc Ribbons
    for (let i = 0; i < MAX_STITCHES; i++) {
      const segs = 16;
      const positions = new Float32Array((segs + 1) * 2 * 3);
      const indices: number[] = [];
      for (let k = 0; k < segs; k++) {
        const a = k * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geom.setIndex(indices);
      const mat = new THREE.MeshBasicMaterial({
        color: '#ffd26a',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.renderOrder = 12;
      this.scene.add(mesh);
      this.stitchRibbons.push({ mesh, mat, positions });
    }

    // 4. Pooled Boss Silk-Drain Tether Ribbons
    for (let i = 0; i < 6; i++) {
      const segs = 12;
      const positions = new Float32Array((segs + 1) * 2 * 3);
      const indices: number[] = [];
      for (let k = 0; k < segs; k++) {
        const a = k * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geom.setIndex(indices);
      const mat = new THREE.MeshBasicMaterial({
        color: '#ff427a',
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.renderOrder = 11;
      this.silkLinesGroup.add(mesh);
      this.silkRibbons.push({ mesh, mat, positions });
    }

    // 5. Boss Base Phase Aura Ring
    const bossAuraGeom = new THREE.PlaneGeometry(2, 2);
    bossAuraGeom.rotateX(-Math.PI / 2);
    this.bossAuraMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: RING_AURA_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#ff4d79') },
        uOpacity: { value: 0.72 },
        uTime: { value: 0 },
        uMode: { value: 0 },
      },
    });
    this.bossAuraRing = new THREE.Mesh(bossAuraGeom, this.bossAuraMat);
    this.bossAuraRing.visible = false;
    this.bossAuraRing.renderOrder = 6;
    this.bossGroup.add(this.bossAuraRing);

    // 6. Pooled 3D GPU Spark Particle Burst System
    const posArr = new Float32Array(MAX_PARTICLES * 3);
    const colArr = new Float32Array(MAX_PARTICLES * 3);
    const sizeArr = new Float32Array(MAX_PARTICLES);
    const alphaArr = new Float32Array(MAX_PARTICLES);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false,
        x: 0,
        y: -10,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        r: 1,
        g: 0.9,
        b: 0.6,
        life: 0,
        maxLife: 0.6,
        size: 1,
      });
    }
    const pGeom = new THREE.BufferGeometry();
    this.particlePosAttr = new THREE.BufferAttribute(posArr, 3);
    this.particleColAttr = new THREE.BufferAttribute(colArr, 3);
    this.particleSizeAttr = new THREE.BufferAttribute(sizeArr, 1);
    this.particleAlphaAttr = new THREE.BufferAttribute(alphaArr, 1);
    pGeom.setAttribute('position', this.particlePosAttr);
    pGeom.setAttribute('aColor', this.particleColAttr);
    pGeom.setAttribute('aSize', this.particleSizeAttr);
    pGeom.setAttribute('aAlpha', this.particleAlphaAttr);
    this.particleGeom = pGeom;

    const pMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const pPoints = new THREE.Points(pGeom, pMat);
    pPoints.frustumCulled = false;
    pPoints.renderOrder = 14;
    this.scene.add(pPoints);
  }

  resize(width: number, height: number): void {
    this.viewportW = Math.max(1, width);
    this.viewportH = Math.max(1, height);
    const aspect = this.viewportW / this.viewportH;

    this.camera.aspect = aspect;
    // Responsive multi-aspect FOV + camera distance so the copper bezel fills cleanly
    // across Portrait (390x844), Landscape (844x390), Laptop (1280x800), and Desktop (1920x1080)
    const fovDeg = aspect < 0.78 ? 44 : aspect > 1.85 ? 36 : 40;
    this.camera.fov = fovDeg;
    this.camera.updateProjectionMatrix();

    const vFovRad = THREE.MathUtils.degToRad(fovDeg);
    const hFovRad = 2 * Math.atan(Math.tan(vFovRad * 0.5) * aspect);
    // Target bounding radius of copper chamber bezel (ARENA_RADIUS * 1.18) with clean HUD margin
    const fitRadius = ARENA_RADIUS * (aspect < 0.78 ? 1.24 : aspect > 1.85 ? 1.26 : 1.22);
    const distV = fitRadius / Math.tan(vFovRad * 0.5);
    const distH = fitRadius / Math.tan(hFovRad * 0.5);
    this.baseCamDist = Math.max(distV, distH) * 1.04;

    this.updateCameraTransform(0, 0, false);

    if (this.renderer) {
      const dpr = Math.min(window.devicePixelRatio || 1, this.quality.dprCap);
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(this.viewportW, this.viewportH, false);
    }
    if (this.composer) {
      this.composer.setSize(this.viewportW, this.viewportH);
    }
    if (this.bloomPass) {
      this.bloomPass.setSize(this.viewportW, this.viewportH);
    }
  }

  private updateCameraTransform(time: number, shakeAmount: number, isTitleMode: boolean): void {
    const tilt = isTitleMode ? this.camTiltRad * 1.45 : this.camTiltRad;
    const dist = isTitleMode ? this.baseCamDist * 0.94 : this.baseCamDist;
    const orbitAng = isTitleMode ? Math.sin(time * 0.22) * 0.24 : 0;

    let sx = 0;
    let sy = 0;
    if (shakeAmount > 0.001) {
      sx = (Math.sin(time * 63.0) + Math.cos(time * 91.0)) * 0.14 * shakeAmount;
      sy = (Math.cos(time * 77.0) - Math.sin(time * 53.0)) * 0.14 * shakeAmount;
    }

    const horiz = Math.sin(tilt) * dist;
    const camY = Math.cos(tilt) * dist;
    this.camera.position.set(
      Math.sin(orbitAng) * horiz + sx,
      camY,
      Math.cos(orbitAng) * horiz + sy
    );
    // Slight vertical framing offset on portrait so top HUD sits comfortably above the chamber
    const lookZ = this.viewportW < this.viewportH ? -0.18 : 0.0;
    this.camera.lookAt(sx * 0.25, 0, lookZ + sy * 0.25);
  }

  applyTheme(theme: ThemeDef): void {
    this.activeTheme = theme;

    const fogCol = new THREE.Color(theme.cathedralFog);
    this.scene.background = fogCol;
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.copy(fogCol);
    }

    this.keyLight.color.set(theme.keyLightColor);
    this.rimLight.color.set(theme.rimLightColor);

    this.membraneMat.uniforms.uSpectralShift.value = theme.spectralShift;
    this.membraneMat.uniforms.uSaturationBoost.value = theme.saturationBoost;
    this.membraneMat.uniforms.uKeyLightColor.value.set(theme.keyLightColor);
    this.membraneMat.uniforms.uRimLightColor.value.set(theme.rimLightColor);

    this.floorMat.uniforms.uFloorTint.value.set(theme.floorTint);
    this.floorMat.uniforms.uKeyLightColor.value.set(theme.keyLightColor);
    this.floorMat.uniforms.uRimLightColor.value.set(theme.rimLightColor);
    this.floorMat.uniforms.uSpectralShift.value = theme.spectralShift;

    if (this.dustMat) {
      this.dustMat.uniforms.uColor.value.set(theme.keyLightColor);
    }

    this.styleChamberBezelMaterials();
  }

  private styleChamberBezelMaterials(): void {
    if (!this.activeChamberMesh) return;
    const theme = this.activeTheme;

    let albedoMap: THREE.Texture | null = this.textures.copperAlbedo;
    if (theme.id === 'theme_murano_glass' && this.textures.muranoAlbedo) {
      albedoMap = this.textures.muranoAlbedo;
    } else if (theme.id === 'theme_kyoto_kintsugi' && this.textures.kintsugiAlbedo) {
      albedoMap = this.textures.kintsugiAlbedo;
    }

    this.activeChamberMesh.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const mat = obj.material;
      if (!(mat instanceof THREE.MeshStandardMaterial)) return;
      const name = obj.name.toLowerCase();
      if (name.includes('bezel')) {
        mat.color.set(theme.bezelColor);
        mat.emissive.set(theme.bezelEmissive);
        mat.metalness = theme.bezelMetalness;
        mat.roughness = theme.bezelRoughness;
        mat.map = albedoMap;
        mat.normalMap = this.textures.copperNormal;
        mat.roughnessMap = this.textures.copperRoughness;
        mat.needsUpdate = true;
      } else if (name.includes('rim_glow')) {
        mat.color.set(theme.keyLightColor);
        mat.emissive.set(theme.bezelColor);
        mat.emissiveIntensity = 0.7;
        mat.needsUpdate = true;
      }
    });
  }

  setChamberGeometry(chamber: ChamberDef): void {
    this.membraneMat.uniforms.uFrameShape.value = FRAME_SHAPE_INDEX[chamber.frameShape];
    this.membraneMat.uniforms.uIsCatenoidFrame.value = chamber.frameShape === 'catenoid' ? 1 : 0;
    this.membraneMat.uniforms.uCatenoidCurvature.value = chamber.catenoidCurvature;

    // Swap sculpted 3D chamber bezel GLB if shape changed
    if (this.activeFrameShape !== chamber.frameShape || !this.activeChamberMesh) {
      if (this.activeChamberMesh) {
        this.chamberRoot.remove(this.activeChamberMesh);
        this.disposeObject(this.activeChamberMesh);
      }
      const key = `chamber_${chamber.frameShape}`;
      const tpl = this.modelTemplates.get(key) ?? this.modelTemplates.get('chamber_circle');
      if (tpl) {
        const clone = this.cloneWithUniqueMaterials(tpl);
        clone.scale.setScalar(ARENA_RADIUS);
        this.chamberRoot.add(clone);
        this.activeChamberMesh = clone;
        this.activeFrameShape = chamber.frameShape;
        this.styleChamberBezelMaterials();
      }
    }

    // Rebuild sculpted 3D hazard features for this chamber
    this.clearHazards();
    for (const f of chamber.features) {
      this.spawnHazardVisual(f);
    }
  }

  private clearHazards(): void {
    for (const h of this.hazards) {
      this.hazardGroup.remove(h.root);
      this.disposeObject(h.root);
    }
    this.hazards = [];
  }

  private spawnHazardVisual(feature: HazardFeature): void {
    const wx = feature.x * ARENA_RADIUS;
    const wz = -feature.y * ARENA_RADIUS;
    const worldRad = feature.radius * ARENA_RADIUS;

    if (feature.kind === 'pin') {
      const tpl = this.modelTemplates.get('tension_pin');
      if (!tpl) return;
      const pin = this.cloneWithUniqueMaterials(tpl);
      pin.position.set(wx, 0, wz);
      pin.scale.setScalar(Math.max(0.24, worldRad * 1.45));
      this.hazardGroup.add(pin);
      this.hazards.push({ feature, root: pin });
      return;
    }

    if (feature.kind === 'rotating_arm') {
      const tpl = this.modelTemplates.get('rotating_arm');
      if (!tpl) return;
      const arm = this.cloneWithUniqueMaterials(tpl);
      arm.position.set(wx, 0.03, wz);
      arm.scale.set(worldRad, ARENA_RADIUS * 0.34, worldRad);
      this.hazardGroup.add(arm);
      this.hazards.push({ feature, root: arm });
      return;
    }

    if (feature.kind === 'sunbeam') {
      const group = new THREE.Group();
      group.position.set(wx, 0, wz);
      const coneGeom = new THREE.ConeGeometry(worldRad * 1.22, 4.4, 32, 1, true);
      const coneMat = new THREE.ShaderMaterial({
        vertexShader: SUNBEAM_VERT,
        fragmentShader: SUNBEAM_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uColor: { value: new THREE.Color('#ffd873') },
          uTime: { value: 0 },
        },
      });
      const cone = new THREE.Mesh(coneGeom, coneMat);
      cone.position.y = 2.05;
      cone.renderOrder = 7;
      group.add(cone);

      const discGeom = new THREE.PlaneGeometry(worldRad * 2.3, worldRad * 2.3);
      discGeom.rotateX(-Math.PI / 2);
      const discMat = new THREE.ShaderMaterial({
        vertexShader: RING_AURA_VERT,
        fragmentShader: RING_AURA_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color('#ffe17d') },
          uOpacity: { value: 0.52 },
          uTime: { value: 0 },
          uMode: { value: 0 },
        },
      });
      const disc = new THREE.Mesh(discGeom, discMat);
      disc.position.y = 0.04;
      disc.renderOrder = 6;
      group.add(disc);

      this.hazardGroup.add(group);
      this.hazards.push({ feature, root: group, mat: coneMat });
      return;
    }

    if (feature.kind === 'frost_vent' || feature.kind === 'molten_vent') {
      const isMolten = feature.kind === 'molten_vent';
      const plane = new THREE.PlaneGeometry(worldRad * 2.2, worldRad * 2.2);
      plane.rotateX(-Math.PI / 2);
      const mat = new THREE.ShaderMaterial({
        vertexShader: RING_AURA_VERT,
        fragmentShader: RING_AURA_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color(isMolten ? '#ff571a' : '#58dcff') },
          uOpacity: { value: 0.82 },
          uTime: { value: 0 },
          uMode: { value: isMolten ? 2 : 1 },
        },
      });
      const mesh = new THREE.Mesh(plane, mat);
      mesh.position.set(wx, 0.045, wz);
      mesh.renderOrder = 6;
      this.hazardGroup.add(mesh);
      this.hazards.push({ feature, root: mesh, mat });
      return;
    }

    if (feature.kind === 'twin_drop') {
      const group = new THREE.Group();
      group.position.set(wx, 0, wz);
      const tpl = this.modelTemplates.get('dew_orb');
      let orb: THREE.Object3D | undefined;
      if (tpl) {
        orb = this.cloneWithUniqueMaterials(tpl);
        orb.scale.setScalar(0.18);
        orb.position.y = 1.6;
        group.add(orb);
      }
      const ringGeom = new THREE.PlaneGeometry(worldRad * 2.0, worldRad * 2.0);
      ringGeom.rotateX(-Math.PI / 2);
      const ringMat = new THREE.ShaderMaterial({
        vertexShader: RING_AURA_VERT,
        fragmentShader: RING_AURA_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color('#9deeff') },
          uOpacity: { value: 0.55 },
          uTime: { value: 0 },
          uMode: { value: 1 },
        },
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      ring.position.y = 0.04;
      ring.renderOrder = 6;
      group.add(ring);
      this.hazardGroup.add(group);
      this.hazards.push({ feature, root: group, mat: ringMat, extra: orb });
    }
  }

  screenToArena(clientX: number, clientY: number): Vec2 | null {
    if (!this.renderer) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    this.tmpNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.tmpNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.tmpNdc, this.camera);

    const hit = this.raycaster.ray.intersectPlane(this.arenaPlane, this.tmpVec3);
    if (!hit) return null;
    return {
      x: hit.x / ARENA_RADIUS,
      y: -hit.z / ARENA_RADIUS,
    };
  }

  arenaToScreen(x: number, y: number): Vec2 {
    if (!this.renderer) return { x: this.viewportW * 0.5, y: this.viewportH * 0.5 };
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.tmpVec3.set(x * ARENA_RADIUS, 0.12, -y * ARENA_RADIUS);
    this.tmpVec3.project(this.camera);
    return {
      x: rect.left + (this.tmpVec3.x * 0.5 + 0.5) * rect.width,
      y: rect.top + (-this.tmpVec3.y * 0.5 + 0.5) * rect.height,
    };
  }

  spawnBurstParticles(x: number, y: number, colorHex: string, count: number): void {
    this.tmpColor.set(colorHex);
    const wx = x * ARENA_RADIUS;
    const wz = -y * ARENA_RADIUS;
    const n = Math.min(count, 64);

    for (let i = 0; i < n; i++) {
      const slot = this.particles[this.particleCursor];
      this.particleCursor = (this.particleCursor + 1) % MAX_PARTICLES;

      const ang = Math.random() * Math.PI * 2;
      const spd = 0.7 + Math.random() * 2.8;
      slot.active = true;
      slot.x = wx + (Math.random() - 0.5) * 0.08;
      slot.y = 0.12 + Math.random() * 0.12;
      slot.z = wz + (Math.random() - 0.5) * 0.08;
      slot.vx = Math.cos(ang) * spd;
      slot.vy = 1.4 + Math.random() * 2.6;
      slot.vz = Math.sin(ang) * spd;
      slot.r = this.tmpColor.r;
      slot.g = this.tmpColor.g;
      slot.b = this.tmpColor.b;
      slot.maxLife = 0.36 + Math.random() * 0.42;
      slot.life = slot.maxLife;
      slot.size = 0.28 + Math.random() * 0.48;
    }
  }

  render(data: RenderFrameData, dt: number): void {
    if (!this.renderer) return;
    const safeDt = Math.min(0.05, Math.max(0.001, dt));

    // Update automatic QualityGovernor (60 FPS goal / 30 FPS floor)
    this.quality.recordFrame(safeDt * 1000);
    if (this.quality.tier !== this.lastAppliedTier) {
      this.lastAppliedTier = this.quality.tier;
      const dpr = Math.min(window.devicePixelRatio || 1, this.quality.dprCap);
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(this.viewportW, this.viewportH, false);
      if (this.composer) this.composer.setSize(this.viewportW, this.viewportH);
      if (this.quality.meshSegments !== this.lastMeshSegments) {
        this.buildMembraneMesh(this.quality.meshSegments);
      }
    }

    // Sync theme & chamber if changed externally
    if (data.theme.id !== this.activeTheme.id) {
      this.applyTheme(data.theme);
    }
    if (data.chamber.frameShape !== this.activeFrameShape) {
      this.setChamberGeometry(data.chamber);
    }

    // Pack live fluid PDE buffer -> WebGL2-safe UnsignedByte RGBA DataTexture
    this.uploadFluidTexture(data);

    // Update Thin-Film & Caustics Shader Uniforms
    const u = this.membraneMat.uniforms;
    u.uTime.value = data.time;
    u.uCatenoidCurvature.value = data.chamber.catenoidCurvature;
    u.uRimDanger.value = data.rimDanger;
    u.uHitstopFlash.value = data.hitstopFlash;
    u.uTouchPos.value.set(data.touchPos.x, data.touchPos.y, data.touchActive ? 1 : 0);

    const holesArr = u.uHoles.value as THREE.Vector4[];
    const holeCount = Math.min(6, data.holes.length);
    u.uHoleCount.value = holeCount;
    for (let i = 0; i < 6; i++) {
      if (i < holeCount) {
        const h = data.holes[i];
        holesArr[i].set(h.x, h.y, h.radius, h.state === 'ruptured' ? 2 : 1);
      } else {
        holesArr[i].set(0, 0, 0, 0);
      }
    }

    if (data.boss && data.boss.domeRadius > 0.01) {
      u.uBossDome.value.set(data.boss.x, data.boss.y, data.boss.domeRadius, 0.36);
    } else {
      u.uBossDome.value.set(0, 0, 0, 0);
    }

    this.floorMat.uniforms.uTime.value = data.time;
    if (this.dustMat) this.dustMat.uniforms.uTime.value = data.time;

    // Pulse bezel rim_glow with rimDanger
    this.updateChamberDangerGlow(data.time, data.rimDanger);

    // Animate Hazards, Enemies, Dew Orbs, Boss, Thumb Ring, Shockwaves, Stitch Arcs, Particles
    this.updateHazards(data);
    this.updateEnemies(data);
    this.updateDews(data);
    this.updateBoss(data, safeDt);
    this.updateThumbRing(data);
    this.updatePulses(data.pulses, data.time);
    this.updateStitches(data.stitches, data.time);
    this.updateParticles(safeDt);

    // Camera framing + title sway / hitstop shake
    this.updateCameraTransform(data.time, data.shakeAmount, data.isTitleMode);

    // Render with selective HDR UnrealBloom (or fast direct WebGL2 render on Low tier)
    if (this.composer && this.quality.bloomEnabled) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private uploadFluidTexture(data: RenderFrameData): void {
    const fluid = data.fluid;
    const w = fluid.simWidth;
    const h = fluid.simHeight;
    if (w !== this.fluidWidth || h !== this.fluidHeight) {
      this.fluidWidth = w;
      this.fluidHeight = h;
      this.fluidUint8 = new Uint8Array(w * h * 4);
      this.fluidTexture.dispose();
      this.fluidTexture = new THREE.DataTexture(
        this.fluidUint8,
        w,
        h,
        THREE.RGBAFormat,
        THREE.UnsignedByteType
      );
      this.fluidTexture.magFilter = THREE.LinearFilter;
      this.fluidTexture.minFilter = THREE.LinearFilter;
      this.fluidTexture.wrapS = THREE.ClampToEdgeWrapping;
      this.fluidTexture.wrapT = THREE.ClampToEdgeWrapping;
      this.fluidTexture.generateMipmaps = false;
      this.fluidTexture.flipY = false;
      this.membraneMat.uniforms.uFluidTex.value = this.fluidTexture;
      this.floorMat.uniforms.uFluidTex.value = this.fluidTexture;
    }

    const src = fluid.getThicknessData();
    const dst = this.fluidUint8;
    const len = dst.length;
    for (let i = 0; i < len; i++) {
      const v = src[i];
      dst[i] = v <= 0 ? 0 : v >= 1 ? 255 : (v * 255 + 0.5) | 0;
    }
    this.fluidTexture.needsUpdate = true;
  }

  private sampleSurfaceHeight(ax: number, ay: number, data: RenderFrameData): number {
    const r2 = ax * ax + ay * ay;
    const r = Math.sqrt(r2);
    const edgeDamp = Math.max(0, 1 - Math.max(0, (r - 0.82) / 0.2));

    // Read wave height directly from packed fluid texture
    const w = data.fluid.simWidth;
    const h = data.fluid.simHeight;
    const gx = Math.max(0, Math.min(w - 1, Math.round((ax * 0.5 + 0.5) * (w - 1))));
    const gy = Math.max(0, Math.min(h - 1, Math.round((ay * 0.5 + 0.5) * (h - 1))));
    const rawG = data.fluid.getThicknessData()[(gy * w + gx) * 4 + 1] ?? 0.5;
    const waveY = (rawG - 0.5) * 2 * 0.28 * edgeDamp;

    const sag = -0.055 * (1 - Math.min(1, r2));
    const saddleBase = ax * ax - ay * ay;
    const isCat = data.chamber.frameShape === 'catenoid';
    const rimSaddle = isCat
      ? 0.115 * ARENA_RADIUS
      : data.chamber.catenoidCurvature * 0.42 * Math.max(0, 1 - Math.max(0, (r - 0.6) / 0.38));

    return waveY + sag + saddleBase * rimSaddle;
  }

  private updateChamberDangerGlow(time: number, rimDanger: number): void {
    if (!this.activeChamberMesh) return;
    const pulse = 0.65 + 0.35 * Math.sin(time * 13.0);
    this.activeChamberMesh.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      if (obj.name.toLowerCase().includes('rim_glow') && obj.material instanceof THREE.MeshStandardMaterial) {
        if (rimDanger > 0.05) {
          obj.material.emissive.setRGB(1.0, 0.22 * (1 - rimDanger), 0.12);
          obj.material.emissiveIntensity = 0.8 + rimDanger * 2.2 * pulse;
        } else {
          obj.material.emissive.set(this.activeTheme.bezelColor);
          obj.material.emissiveIntensity = 0.55;
        }
      }
    });
  }

  private updateHazards(data: RenderFrameData): void {
    for (const h of this.hazards) {
      if (h.mat) {
        h.mat.uniforms.uTime.value = data.time;
      }
      if (h.feature.kind === 'rotating_arm') {
        const ang = data.time * (h.feature.speed ?? 0.6) + (h.feature.phase ?? 0);
        h.root.rotation.y = ang;
      } else if (h.feature.kind === 'pin') {
        const sy = this.sampleSurfaceHeight(h.feature.x, h.feature.y, data);
        h.root.position.y = sy;
      } else if (h.feature.kind === 'twin_drop' && h.extra) {
        const period = h.feature.speed ?? 4.0;
        const phase = ((data.time + (h.feature.phase ?? 0)) % period) / period;
        // Hover high, then plunge dramatically onto the membrane
        const dropY = phase < 0.78 ? 1.8 - phase * 0.35 : (1.0 - (phase - 0.78) / 0.22) * 1.5;
        h.extra.position.y = Math.max(0.08, dropY);
        h.extra.rotation.y = data.time * 2.2;
      }
    }
  }

  private updateEnemies(data: RenderFrameData): void {
    const aliveIds = new Set<number>();

    for (const e of data.enemies) {
      aliveIds.add(e.id);
      let vis = this.enemyVisuals.get(e.id);
      if (!vis) {
        vis = this.createEnemyVisual(e);
        if (!vis) continue;
        this.enemyVisuals.set(e.id, vis);
        this.enemyGroup.add(vis.root);
      }

      const wx = e.x * ARENA_RADIUS;
      const wz = -e.y * ARENA_RADIUS;
      const sy = this.sampleSurfaceHeight(e.x, e.y, data);
      const bob = Math.sin(data.time * 5.2 + e.phase) * 0.025;
      vis.root.position.set(wx, sy + 0.03 + bob, wz);

      // Scale cleanly to gameplay hitbox radius so silhouettes pop vividly
      const baseScale = Math.max(0.18, e.radius * ARENA_RADIUS * 1.18);
      vis.model.scale.setScalar(baseScale);

      // Orient toward movement velocity (or gentle spin for sentinels/leeches)
      const spd = Math.hypot(e.vx, e.vy);
      if (e.kind === 'capillary_spider' || e.kind === 'rival_skimmer' || e.kind === 'thermal_mite') {
        if (spd > 0.02) {
          const targetYaw = Math.atan2(e.vx, -e.vy);
          vis.model.rotation.y = targetYaw;
        }
        // Subtle bank into capillary gradient
        vis.model.rotation.z = Math.sin(data.time * 7.5 + e.phase) * (e.kind === 'capillary_spider' ? 0.11 : 0.06);
      } else {
        vis.model.rotation.y = data.time * (e.kind === 'prism_sentinel' ? 1.4 : 0.85) + e.phase;
      }

      // Animate internal sculpted GLB sub-parts
      vis.model.traverse((child) => {
        if (child.name === 'ring_inner') {
          child.rotation.x = data.time * 2.8 + e.phase;
          child.rotation.z = data.time * 1.9;
        } else if (child.name === 'ring_outer') {
          child.rotation.y = -data.time * 1.6;
        } else if (child.name === 'legs' && e.kind === 'capillary_spider') {
          child.position.y = Math.sin(data.time * 18.0 + e.phase) * 0.03;
        } else if (child.name === 'siphon_shell') {
          const pulse = 1.0 + Math.sin(data.time * 6.0 + e.phase) * 0.09;
          child.scale.set(1, pulse, 1);
        }
      });

      // Stun flash / contact ring visibility
      vis.auraMat.uniforms.uTime.value = data.time;
      vis.auraMat.uniforms.uOpacity.value = e.stunTimer > 0 ? 0.95 : 0.72;
    }

    // Remove dead enemy visuals cleanly
    for (const [id, vis] of this.enemyVisuals.entries()) {
      if (!aliveIds.has(id)) {
        this.enemyGroup.remove(vis.root);
        this.disposeObject(vis.root);
        this.enemyVisuals.delete(id);
      }
    }
  }

  private createEnemyVisual(enemy: EnemyEntity): EnemyVisual | undefined {
    const key = ENEMY_MODEL_KEYS[enemy.kind];
    const tpl = this.modelTemplates.get(key);
    if (!tpl) return undefined;

    const root = new THREE.Group();
    const model = this.cloneWithUniqueMaterials(tpl);
    root.add(model);

    // High-contrast meniscus ring underneath so enemy reads unmistakably against any film color
    const ringSpan = Math.max(0.45, enemy.radius * ARENA_RADIUS * 2.6);
    const auraGeom = new THREE.PlaneGeometry(ringSpan, ringSpan);
    auraGeom.rotateX(-Math.PI / 2);
    const auraMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: RING_AURA_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(ENEMY_AURA_COLORS[enemy.kind]) },
        uOpacity: { value: 0.72 },
        uTime: { value: 0 },
        uMode: { value: 0 },
      },
    });
    const auraMesh = new THREE.Mesh(auraGeom, auraMat);
    auraMesh.position.y = 0.015;
    auraMesh.renderOrder = 5;
    root.add(auraMesh);

    return { kind: enemy.kind, root, model, auraMat };
  }

  private updateDews(data: RenderFrameData): void {
    const aliveIds = new Set<number>();
    const tpl = this.modelTemplates.get('dew_orb');

    for (const dew of data.dews) {
      aliveIds.add(dew.id);
      let group = this.dewVisuals.get(dew.id);
      if (!group && tpl) {
        group = this.createDewVisual(dew, tpl);
        this.dewVisuals.set(dew.id, group);
        this.dewGroup.add(group);
      }
      if (!group) continue;

      const wx = dew.x * ARENA_RADIUS;
      const wz = -dew.y * ARENA_RADIUS;
      const sy = this.sampleSurfaceHeight(dew.x, dew.y, data);
      group.position.set(wx, sy + 0.16 + Math.sin(data.time * 4.5 + dew.id) * 0.04, wz);
      group.rotation.y = data.time * 2.1 + dew.id;
      const lifeFade = Math.min(1, dew.life / 0.8);
      group.scale.setScalar(0.16 * (0.7 + 0.3 * lifeFade));
    }

    for (const [id, group] of this.dewVisuals.entries()) {
      if (!aliveIds.has(id)) {
        this.dewGroup.remove(group);
        this.disposeObject(group);
        this.dewVisuals.delete(id);
      }
    }
  }

  private createDewVisual(dew: DewEntity, tpl: THREE.Group): THREE.Group {
    const clone = this.cloneWithUniqueMaterials(tpl);
    const bandHex =
      dew.targetBand === 'emerald' ? '#2ef2a6' : dew.targetBand === 'magenta' ? '#ff5ee0' : '#ffd557';
    clone.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.name === 'dew_core' && obj.material instanceof THREE.MeshStandardMaterial) {
        obj.material.color.set(bandHex);
        obj.material.emissive.set(bandHex);
        obj.material.emissiveIntensity = 1.45;
      }
    });
    return clone;
  }

  private updateBoss(data: RenderFrameData, dt: number): void {
    const boss = data.boss;
    if (!boss) {
      if (this.activeBossModel) this.activeBossModel.visible = false;
      if (this.bossAuraRing) this.bossAuraRing.visible = false;
      for (const r of this.silkRibbons) r.mesh.visible = false;
      return;
    }

    // Swap colossal sculpted Boss GLB when boss changes
    if (this.activeBossModelKey !== boss.def.modelKey || !this.activeBossModel) {
      if (this.activeBossModel) {
        this.bossGroup.remove(this.activeBossModel);
        this.disposeObject(this.activeBossModel);
      }
      const tpl = this.modelTemplates.get(boss.def.modelKey);
      if (tpl) {
        const clone = this.cloneWithUniqueMaterials(tpl);
        this.bossGroup.add(clone);
        this.activeBossModel = clone;
        this.activeBossModelKey = boss.def.modelKey;
      }
    }

    const wx = boss.x * ARENA_RADIUS;
    const wz = -boss.y * ARENA_RADIUS;
    const sy = this.sampleSurfaceHeight(boss.x, boss.y, data);
    const phaseSpeed = 1 + boss.phaseIndex * 0.55;

    if (this.activeBossModel) {
      this.activeBossModel.visible = true;
      this.activeBossModel.position.set(wx, sy + 0.08 + Math.sin(data.time * 2.4) * 0.05, wz);
      this.activeBossModel.scale.setScalar(0.56);
      this.activeBossModel.rotation.y = boss.angle;

      // Animate Boss sub-parts & hit-flash emissive pulse
      const flash = boss.hitFlash;
      this.activeBossModel.traverse((child) => {
        if (child.name === 'ring_outer') {
          child.rotation.y = data.time * 0.9 * phaseSpeed;
        } else if (child.name === 'ring_inner') {
          child.rotation.x = data.time * 1.4 * phaseSpeed;
          child.rotation.z = -data.time * 1.1 * phaseSpeed;
        }
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
          if (flash > 0.02) {
            child.material.emissiveIntensity = 1.0 + flash * 3.2;
          } else if (child.name === 'core') {
            child.material.emissiveIntensity = 1.2 + Math.sin(data.time * 6.0) * 0.35;
          } else {
            child.material.emissiveIntensity = 0.25;
          }
        }
      });
    }

    // Rotating base phase aura ring under boss
    if (this.bossAuraRing && this.bossAuraMat) {
      this.bossAuraRing.visible = true;
      this.bossAuraRing.position.set(wx, sy + 0.05, wz);
      const auraScale = 1.1 + boss.phaseIndex * 0.22 + Math.sin(data.time * 5.0) * 0.06;
      this.bossAuraRing.scale.setScalar(auraScale);
      this.bossAuraMat.uniforms.uTime.value = data.time;
      this.bossAuraMat.uniforms.uColor.value.set(
        boss.hitFlash > 0.1 ? '#ffffff' : boss.phaseIndex === 2 ? '#ff2a5f' : '#ff9842'
      );
    }

    // Silk-drain tether beams connecting boss to active silkNodes
    for (let i = 0; i < this.silkRibbons.length; i++) {
      const slot = this.silkRibbons[i];
      const node = boss.silkNodes[i];
      if (!node || !node.active) {
        slot.mesh.visible = false;
        continue;
      }
      slot.mesh.visible = true;
      const nx = node.x * ARENA_RADIUS;
      const nz = -node.y * ARENA_RADIUS;
      const dx = nx - wx;
      const dz = nz - wz;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      const px = -dz / len;
      const pz = dx / len;

      const segs = 12;
      const arr = slot.positions;
      for (let k = 0; k <= segs; k++) {
        const t = k / segs;
        const env = Math.sin(t * Math.PI);
        const cx = wx + dx * t + px * Math.sin(t * 14.0 - data.time * 16.0 + i) * 0.045 * env;
        const cy = sy + 0.42 * (1 - t) + env * 0.22;
        const cz = wz + dz * t + pz * Math.sin(t * 14.0 - data.time * 16.0 + i) * 0.045 * env;
        const hw = 0.028 * (0.45 + 0.55 * env);
        const o = k * 6;
        arr[o] = cx - px * hw;
        arr[o + 1] = cy;
        arr[o + 2] = cz - pz * hw;
        arr[o + 3] = cx + px * hw;
        arr[o + 4] = cy;
        arr[o + 5] = cz + pz * hw;
      }
      (slot.mesh.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    }
    void dt;
  }

  private updateThumbRing(data: RenderFrameData): void {
    if (!this.thumbRingMesh || !this.thumbRingMat) return;
    if (!data.touchActive || data.isTitleMode) {
      this.thumbRingMesh.visible = false;
      return;
    }
    this.thumbRingMesh.visible = true;
    const wx = data.touchPos.x * ARENA_RADIUS;
    const wz = -data.touchPos.y * ARENA_RADIUS;
    const sy = this.sampleSurfaceHeight(data.touchPos.x, data.touchPos.y, data);
    const spd = Math.hypot(data.touchVel.x, data.touchVel.y);
    const scale = 1.0 + Math.min(0.45, spd * 6.5);

    this.thumbRingMesh.position.set(wx, sy + 0.07, wz);
    this.thumbRingMesh.scale.setScalar(scale);
    this.thumbRingMat.uniforms.uTime.value = data.time;
    this.thumbRingMat.uniforms.uOpacity.value = 0.85;
  }

  private updatePulses(pulses: ShockwavePulse[], time: number): void {
    for (let i = 0; i < this.pulseMeshes.length; i++) {
      const slot = this.pulseMeshes[i];
      const p = pulses[i];
      if (!p || p.life <= 0) {
        slot.mesh.visible = false;
        continue;
      }
      slot.mesh.visible = true;
      slot.mesh.position.set(p.x * ARENA_RADIUS, 0.06, -p.y * ARENA_RADIUS);
      slot.mesh.scale.setScalar(Math.max(0.05, p.radius * ARENA_RADIUS));
      slot.mat.uniforms.uColor.value.set(p.colorHex || '#ff88e8');
      slot.mat.uniforms.uOpacity.value = Math.min(1, p.life * 1.6);
      slot.mat.uniforms.uTime.value = time;
    }
  }

  private updateStitches(stitches: StitchArc[], time: number): void {
    for (let i = 0; i < this.stitchRibbons.length; i++) {
      const slot = this.stitchRibbons[i];
      const st = stitches[i];
      if (!st || st.life <= 0) {
        slot.mesh.visible = false;
        continue;
      }
      slot.mesh.visible = true;
      const ratio = Math.max(0, Math.min(1, st.life / Math.max(0.05, st.maxLife)));
      slot.mat.color.set(st.isTesla ? '#a8f8ff' : '#ffd878');
      slot.mat.opacity = Math.min(1, ratio * 1.25);

      const x1 = st.x1 * ARENA_RADIUS;
      const z1 = -st.y1 * ARENA_RADIUS;
      const x2 = st.x2 * ARENA_RADIUS;
      const z2 = -st.y2 * ARENA_RADIUS;
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      const px = -dz / len;
      const pz = dx / len;

      const segs = 16;
      const arr = slot.positions;
      const amp = (st.isTesla ? 0.21 : 0.12) * (0.5 + 0.5 * ratio);
      const baseHalfW = (st.isTesla ? 0.052 : 0.038) * (0.4 + 0.6 * ratio);
      for (let k = 0; k <= segs; k++) {
        const t = k / segs;
        const env = Math.sin(t * Math.PI);
        const jag =
          (Math.sin(k * 9.7 + time * 55.0 + st.id * 3.1) * 0.6 +
            Math.cos(k * 17.3 - time * 72.0 + st.id) * 0.4) *
          amp *
          env;
        const cx = x1 + dx * t + px * jag;
        const cy = 0.08 + env * (st.isTesla ? 0.34 : 0.20) + Math.abs(jag) * 0.28;
        const cz = z1 + dz * t + pz * jag;
        const hw = baseHalfW * (0.35 + 0.65 * env);
        const o = k * 6;
        arr[o] = cx - px * hw;
        arr[o + 1] = cy;
        arr[o + 2] = cz - pz * hw;
        arr[o + 3] = cx + px * hw;
        arr[o + 4] = cy;
        arr[o + 5] = cz + pz * hw;
      }
      (slot.mesh.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    }
  }

  private updateParticles(dt: number): void {
    if (
      !this.particlePosAttr ||
      !this.particleColAttr ||
      !this.particleSizeAttr ||
      !this.particleAlphaAttr
    ) {
      return;
    }
    const pos = this.particlePosAttr.array as Float32Array;
    const col = this.particleColAttr.array as Float32Array;
    const size = this.particleSizeAttr.array as Float32Array;
    const alpha = this.particleAlphaAttr.array as Float32Array;

    const drag = Math.pow(0.18, dt);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) {
        alpha[i] = 0;
        continue;
      }
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        alpha[i] = 0;
        continue;
      }
      p.vx *= drag;
      p.vz *= drag;
      p.vy -= 5.4 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (p.y < -1.8) p.active = false;

      const t = p.life / p.maxLife;
      pos[i * 3] = p.x;
      pos[i * 3 + 1] = p.y;
      pos[i * 3 + 2] = p.z;
      col[i * 3] = p.r;
      col[i * 3 + 1] = p.g;
      col[i * 3 + 2] = p.b;
      size[i] = p.size * (0.45 + 0.55 * t);
      alpha[i] = Math.min(1, t * 1.4);
    }

    this.particlePosAttr.needsUpdate = true;
    this.particleColAttr.needsUpdate = true;
    this.particleSizeAttr.needsUpdate = true;
    this.particleAlphaAttr.needsUpdate = true;
  }

  private cloneWithUniqueMaterials(template: THREE.Group): THREE.Group {
    const clone = template.clone(true);
    clone.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        if (Array.isArray(obj.material)) {
          obj.material = obj.material.map((m) => m.clone());
        } else if (obj.material) {
          obj.material = obj.material.clone();
        }
      }
    });
    return clone;
  }

  private disposeObject(obj: THREE.Object3D): void {
    obj.traverse((child) => {
      if (child instanceof THREE.Mesh || child instanceof THREE.Line || child instanceof THREE.Points) {
        if (child.material) {
          if (Array.isArray(child.material)) {
            for (const m of child.material) m.dispose();
          } else {
            child.material.dispose();
          }
        }
      }
    });
  }

  getQualityGovernor(): IQualityGovernor {
    return this.quality;
  }

  dispose(): void {
    this.clearHazards();
    for (const [, vis] of this.enemyVisuals) {
      this.enemyGroup.remove(vis.root);
      this.disposeObject(vis.root);
    }
    this.enemyVisuals.clear();

    for (const [, g] of this.dewVisuals) {
      this.dewGroup.remove(g);
      this.disposeObject(g);
    }
    this.dewVisuals.clear();

    this.fluidTexture.dispose();
    this.membraneMat.dispose();
    this.floorMat.dispose();
    if (this.membraneMesh) this.membraneMesh.geometry.dispose();
    if (this.floorMesh) this.floorMesh.geometry.dispose();
    if (this.particleGeom) this.particleGeom.dispose();
    if (this.pmremEnvTarget) this.pmremEnvTarget.dispose();

    for (const tex of Object.values(this.textures)) {
      if (tex) tex.dispose();
    }

    if (this.composer) {
      this.composer.dispose();
      this.composer = null;
    }
    if (this.renderer) {
      this.renderer.dispose();
      if (this.renderer.domElement.parentElement) {
        this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
      }
      this.renderer = null;
    }
    this.container = null;
  }
}
