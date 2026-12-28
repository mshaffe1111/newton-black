import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import type {
  IQualityGovernor,
  IRendererEngine,
  RenderFrameData,
} from '../contracts/interfaces';
import type {
  ActId,
  ChamberDef,
  DewEntity,
  EnemyEntity,
  EnemyKind,
  FrameShape,
  HazardFeature,
  ShockwavePulse,
  StitchArc,
  ThemeDef,
  ThemeId,
  Vec2,
} from '../contracts/types';
import { THEMES } from '../contracts/catalog';
import { QualityGovernor } from '../sim/qualityGovernor';
import { GpuOpticalFluid } from './gpuFluid';
import { ShatterDebrisSystem } from './shatterPhysics';
import { WorldEnvironmentSystem, type ActSkyPalette, type WorldIntensityState } from './worldEnvironments';
import { createThinFilmMaterial } from './shaders/thinFilmShader';
import { createCausticsMaterial } from './shaders/causticsShader';

const ARENA_RADIUS = 2.6;
// Deep submerged 3D optical condenser basin 1.85m below the suspended liquid membrane!
const FLOOR_Y = -1.85;
const MAX_PARTICLES = 360;
const MAX_PULSES = 12;
const MAX_STITCHES = 10;
const MAX_DEEP_SHADOWS = 96;
const MAX_BUBBLES = 10;
const MAX_LASSO_SEGS = 48;
const MAX_SILK_FILAMENTS = 8;
const MAX_SOLAR_BEAMS = 6;
const MAX_RIVAL_TRAIL_SEGS = 28;
const MAX_BUBBLE_CHAINS = 6;
const MAX_BROOD_EGGS = 6;

export interface BroodEgg {
  id: number;
  x: number;
  y: number;
  progress: number;
}

export interface ThermalRingState {
  radius: number;
  intensity: number;
  inhaling: boolean;
}

export interface OnboardingGuideOverlay {
  step: number;
  totalSteps: number;
  kicker: string;
  instruction: string;
  gestureType: 'drag' | 'watch' | 'swipe' | 'circle' | 'tap';
  from: Vec2;
  to: Vec2;
  radius?: number;
}

export interface BubbleChainArc {
  x1: number;
  y1: number;
  z1: number;
  x2: number;
  y2: number;
  z2: number;
  life: number;
}

const BOSS_RELIC_KEYS = [
  'boss_broodmother',
  'boss_helios',
  'boss_lung',
  'boss_sovereign',
  'boss_absolute_zero',
] as const;

const BOSS_RELIC_FRAMING: ReadonlyArray<{ scale: number; centerY: number }> = [
  { scale: 0.92, centerY: 0.733 }, // 0: Capillary Broodmother
  { scale: 0.94, centerY: 0.780 }, // 1: Prism Helios
  { scale: 1.06, centerY: 0.800 }, // 2: Glassblower's Lung
  { scale: 0.90, centerY: 0.916 }, // 3: Rival Sovereign
  { scale: 0.90, centerY: 0.920 }, // 4: NEWTON BLACK
];

export interface SoapBubbleCage {
  id: number;
  x: number;
  y: number;
  altitude: number;
  radius: number;
  age: number;
  maxLife: number;
  trappedEnemyIds: number[];
  hue: number;
  popping: boolean;
}

export interface AudioFftBands {
  bass: number;
  mid: number;
  treble: number;
  energy: number;
  beatPulse: number;
}

export interface SilkFilament {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cutProgress: number;
}

export interface SolarBeamHazard {
  angle: number;
  width: number;
  intensity: number;
}

export interface RivalStylusState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  active: boolean;
  trail: Vec2[];
}

const FRAME_SHAPE_INDEX: Record<FrameShape, number> = {
  circle: 0,
  hex: 1,
  crown: 2,
  split: 3,
  catenoid: 4,
  crucible: 5,
};

const ENEMY_MODEL_KEYS: Record<string, string> = {
  capillary_spider: 'enemy_spider',
  meniscus_leech: 'enemy_leech',
  prism_sentinel: 'enemy_sentinel',
  rival_skimmer: 'enemy_skimmer',
  thermal_mite: 'enemy_mite',
  wave_manta: 'enemy_manta',
  manta: 'enemy_manta',
  silk_weaver: 'enemy_weaver',
  weaver: 'enemy_weaver',
  dew_mimic: 'enemy_mimic',
  mimic: 'enemy_mimic',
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
  'enemy_manta',
  'enemy_weaver',
  'enemy_mimic',
  'boss_broodmother',
  'boss_helios',
  'boss_lung',
  'boss_sovereign',
  'boss_absolute_zero',
] as const;

type ExtendedFluidField = RenderFrameData['fluid'] & {
  sampleWaveHeight?: (x: number, y: number) => number;
  sampleWaveSlope?: (x: number, y: number) => Vec2;
};

type ExtendedRenderFrameData = RenderFrameData & {
  cameraPunch?: number;
  cameraZoom?: number;
  chainBloom?: number;
  hitstopActive?: boolean;
  onboardingStep?: 0 | 1 | 2 | 3 | 4;
  onboardingTarget?: Vec2 | null;
  onboardingPathEnd?: Vec2 | null;
  resonance?: number;
  overdriveActive?: boolean;
  clutchWelds?: number;
  vesselTilt?: Vec2;
  parallaxTarget?: Vec2;
  actIndex?: number;
  previewActIndex?: number | null;
  mode?: string;
  isVictoryMode?: boolean;
  isZenMode?: boolean;
  zoneActive?: boolean;
  feverProgress?: number;
  combo?: number;
  focalSpot?: { x: number; y: number; radius: number } | null;
  bubbles?: SoapBubbleCage[];
  lassoPreview?: Vec2[];
  audioBands?: AudioFftBands;
  relicPreviewBoss?: number | null;
  relicOrbit?: { yaw: number; pitch: number };
  silkFilaments?: SilkFilament[];
  solarBeams?: SolarBeamHazard[];
  rivalStylus?: RivalStylusState | null;
  gateAngle?: number;
  catenoidBreath?: number;
  bossPhase?: number;
  vistaPulse?: number;
  bubbleChainArcs?: BubbleChainArc[];
  lassoGlow?: { x: number; y: number; radius: number; strength: number } | null;
  broodEggs?: BroodEgg[];
  thermalRing?: ThermalRingState | null;
  onboardingGuide?: OnboardingGuideOverlay | null;
  urgentHolePos?: Vec2 | null;
};

const ACT_ID_TO_INDEX: Record<ActId, number> = {
  act_1_copper: 1,
  act_2_prismatic: 2,
  act_3_cryoglass: 3,
  act_4_catenoid: 4,
  act_5_obsidian: 5,
};

interface ActVesselStyle {
  bezelColor: string;
  bezelEmissive: string;
  bezelMetalness: number;
  bezelRoughness: number;
  hullColor: string;
  hullMetalness: number;
  hullRoughness: number;
  trimColor: string;
  trimEmissive: string;
  trimEmissiveIntensity: number;
  crownColor: string;
  glassColor: string;
  underLight: string;
  floorTint: string;
  skyTopFallback: string;
  skyHorizonFallback: string;
  keyLightFallback: string;
  rimLightFallback: string;
  fogFallback: string;
}

// Five Unmistakable Sculpted Optical Vessel Materials — One Per World!
const ACT_VESSEL_STYLES: Record<number, ActVesselStyle> = {
  // Act 1 & Start Screen: Sunlit Venetian Cream-Travertine & Polished Gold
  1: {
    bezelColor: '#e4d6be',
    bezelEmissive: '#1e1608',
    bezelMetalness: 0.24,
    bezelRoughness: 0.34,
    hullColor: '#ccbba0',
    hullMetalness: 0.22,
    hullRoughness: 0.42,
    trimColor: '#e6b85a',
    trimEmissive: '#422c08',
    trimEmissiveIntensity: 0.08,
    crownColor: '#dcd2c0',
    glassColor: '#164568',
    underLight: '#ffd284',
    floorTint: '#14263b',
    skyTopFallback: '#1a689e',
    skyHorizonFallback: '#f5d29a',
    keyLightFallback: '#fff0d4',
    rimLightFallback: '#7cc6f5',
    fogFallback: '#ebd0a2',
  },
  // Act 2: Monsoon Weathered Verdigris Patina Copper & Warm Lantern Bronze
  2: {
    bezelColor: '#3b7b74',
    bezelEmissive: '#081e1c',
    bezelMetalness: 0.70,
    bezelRoughness: 0.36,
    hullColor: '#244d4c',
    hullMetalness: 0.68,
    hullRoughness: 0.40,
    trimColor: '#eb9648',
    trimEmissive: '#5a2a06',
    trimEmissiveIntensity: 0.14,
    crownColor: '#486e74',
    glassColor: '#102846',
    underLight: '#ff9a46',
    floorTint: '#101d32',
    skyTopFallback: '#141e44',
    skyHorizonFallback: '#425684',
    keyLightFallback: '#ffd8a4',
    rimLightFallback: '#74a8f0',
    fogFallback: '#28385c',
  },
  // Act 3: Borealis Translucent Glacial Ice-Quartz & Brushed Arctic Silver
  3: {
    bezelColor: '#7edcf6',
    bezelEmissive: '#124a64',
    bezelMetalness: 0.24,
    bezelRoughness: 0.14,
    hullColor: '#367ba4',
    hullMetalness: 0.30,
    hullRoughness: 0.20,
    trimColor: '#ddeaf7',
    trimEmissive: '#1e4e68',
    trimEmissiveIntensity: 0.12,
    crownColor: '#b8dcf0',
    glassColor: '#0c384e',
    underLight: '#46f2c8',
    floorTint: '#0b2234',
    skyTopFallback: '#081b30',
    skyHorizonFallback: '#227282',
    keyLightFallback: '#d8f6ff',
    rimLightFallback: '#4af0c4',
    fogFallback: '#163c52',
  },
  // Act 4: Monument Valley Rose-Sandstone Terracotta & Sunset Gold
  4: {
    bezelColor: '#d47f66',
    bezelEmissive: '#28100a',
    bezelMetalness: 0.20,
    bezelRoughness: 0.42,
    hullColor: '#a45846',
    hullMetalness: 0.22,
    hullRoughness: 0.46,
    trimColor: '#f5be66',
    trimEmissive: '#58280a',
    trimEmissiveIntensity: 0.10,
    crownColor: '#dfb098',
    glassColor: '#361c38',
    underLight: '#ff9468',
    floorTint: '#261428',
    skyTopFallback: '#48245c',
    skyHorizonFallback: '#f48e66',
    keyLightFallback: '#ffe0c0',
    rimLightFallback: '#f282a4',
    fogFallback: '#d47e68',
  },
  // Act 5: Solar Eclipse Fractured Mirror-Obsidian & Blinding White-Gold Ring
  5: {
    bezelColor: '#0b0e18',
    bezelEmissive: '#080b18',
    bezelMetalness: 0.94,
    bezelRoughness: 0.12,
    hullColor: '#070912',
    hullMetalness: 0.92,
    hullRoughness: 0.16,
    trimColor: '#fff2d0',
    trimEmissive: '#ffd886',
    trimEmissiveIntensity: 0.28,
    crownColor: '#1b2030',
    glassColor: '#080a1c',
    underLight: '#b8c4ff',
    floorTint: '#0a0d1a',
    skyTopFallback: '#050712',
    skyHorizonFallback: '#282644',
    keyLightFallback: '#fff6e4',
    rimLightFallback: '#9cb0ff',
    fogFallback: '#101222',
  },
};

interface EnemyCeramicPalette {
  bodyHex: string;
  bodyEmissive: string;
  bodyMetalness: number;
  bodyRoughness: number;
  limbHex: string;
  limbMetalness: number;
  limbRoughness: number;
  trimHex: string;
}

// Deep Saturated Museum Jewels with Bright Gold/Platinum Rims (0.05s pop across ALL 5 bright & dark worlds!)
const ENEMY_CERAMIC_PALETTES: Record<string, EnemyCeramicPalette> = {
  // Deep Imperial Ruby-Crimson Strider + Bright Gold Accents
  capillary_spider: {
    bodyHex: '#a80d30',
    bodyEmissive: '#380310',
    bodyMetalness: 0.34,
    bodyRoughness: 0.14,
    limbHex: '#3b0614',
    limbMetalness: 0.72,
    limbRoughness: 0.20,
    trimHex: '#ffd876',
  },
  // Molten Vermilion-Bronze Siphon Spinner + Gold Rim
  meniscus_leech: {
    bodyHex: '#cc430c',
    bodyEmissive: '#3d1202',
    bodyMetalness: 0.70,
    bodyRoughness: 0.16,
    limbHex: '#220c05',
    limbMetalness: 0.80,
    limbRoughness: 0.22,
    trimHex: '#ffd668',
  },
  // Royal Sapphire-Cobalt Crystal Splitter + Platinum Rim
  prism_sentinel: {
    bodyHex: '#103cb8',
    bodyEmissive: '#051446',
    bodyMetalness: 0.56,
    bodyRoughness: 0.14,
    limbHex: '#0a194d',
    limbMetalness: 0.84,
    limbRoughness: 0.18,
    trimHex: '#eaf6ff',
  },
  // Burnished Obsidian-Gold Stiletto Racer + Bright Gold Blades
  rival_skimmer: {
    bodyHex: '#191626',
    bodyEmissive: '#080612',
    bodyMetalness: 0.94,
    bodyRoughness: 0.12,
    limbHex: '#ffd269',
    limbMetalness: 0.96,
    limbRoughness: 0.14,
    trimHex: '#fff0c2',
  },
  // Deep Malachite-Emerald Scarab + Burnished Gold Rim
  thermal_mite: {
    bodyHex: '#0a7052',
    bodyEmissive: '#02261b',
    bodyMetalness: 0.42,
    bodyRoughness: 0.15,
    limbHex: '#06261d',
    limbMetalness: 0.72,
    limbRoughness: 0.22,
    trimHex: '#ffd264',
  },
  // Wave-Surfer Manta: Royal Ultramarine-Sapphire + Gilded Origami Wings
  wave_manta: {
    bodyHex: '#0f3cc4',
    bodyEmissive: '#051854',
    bodyMetalness: 0.60,
    bodyRoughness: 0.14,
    limbHex: '#ffd868',
    limbMetalness: 0.95,
    limbRoughness: 0.14,
    trimHex: '#fff0bc',
  },
  // Silk Weaver: Deep Imperial Jade-Emerald + Burnished Gold Loom Crown
  silk_weaver: {
    bodyHex: '#0a7554',
    bodyEmissive: '#03291d',
    bodyMetalness: 0.45,
    bodyRoughness: 0.15,
    limbHex: '#ffd466',
    limbMetalness: 0.94,
    limbRoughness: 0.16,
    trimHex: '#ffebaa',
  },
  // Dew Mimic: Gleaming Dew Gold Shell + Imperial Ruby Crystal Jaws
  dew_mimic: {
    bodyHex: '#f2c458',
    bodyEmissive: '#422c06',
    bodyMetalness: 0.94,
    bodyRoughness: 0.14,
    limbHex: '#c90e38',
    limbMetalness: 0.48,
    limbRoughness: 0.12,
    trimHex: '#ffe696',
  },
};
ENEMY_CERAMIC_PALETTES.manta = ENEMY_CERAMIC_PALETTES.wave_manta;
ENEMY_CERAMIC_PALETTES.weaver = ENEMY_CERAMIC_PALETTES.silk_weaver;
ENEMY_CERAMIC_PALETTES.mimic = ENEMY_CERAMIC_PALETTES.dew_mimic;
interface ConservatoryThemePalette {
  bgFog: string;
  keyLight: string;
  rimLight: string;
  hemiSky: string;
  hemiGround: string;
  bezelColor: string;
  bezelEmissive: string;
  trimColor: string;
  floorTint: string;
  workbenchSlate: string;
  workbenchTitanium: string;
  workbenchChampagne: string;
  condenserGlass: string;
}

const CONSERVATORY_PALETTES: Record<ThemeId, ConservatoryThemePalette> = {
  theme_copper_atelier: {
    bgFog: '#0a0e16',
    keyLight: '#ffebd0',
    rimLight: '#7cb2f2',
    hemiSky: '#9ebce0',
    hemiGround: '#101520',
    bezelColor: '#5c6678',
    bezelEmissive: '#060a12',
    trimColor: '#c2a274',
    floorTint: '#0e1420',
    workbenchSlate: '#181e2a',
    workbenchTitanium: '#404b5e',
    workbenchChampagne: '#8c7656',
    condenserGlass: '#0e1b2d',
  },
  theme_murano_glass: {
    bgFog: '#071224',
    keyLight: '#dff2ff',
    rimLight: '#84c4ff',
    hemiSky: '#9cc8f0',
    hemiGround: '#0c182c',
    bezelColor: '#3a70a8',
    bezelEmissive: '#081830',
    trimColor: '#a2b8d0',
    floorTint: '#0c1a30',
    workbenchSlate: '#132238',
    workbenchTitanium: '#3b5472',
    workbenchChampagne: '#7c96b4',
    condenserGlass: '#0f2844',
  },
  theme_kyoto_kintsugi: {
    bgFog: '#0c0e14',
    keyLight: '#ffefd4',
    rimLight: '#8ca6d6',
    hemiSky: '#a2b0cc',
    hemiGround: '#11141c',
    bezelColor: '#242936',
    bezelEmissive: '#0c0906',
    trimColor: '#d2ac5e',
    floorTint: '#11151e',
    workbenchSlate: '#171b26',
    workbenchTitanium: '#42495a',
    workbenchChampagne: '#9a8048',
    condenserGlass: '#121f30',
  },
  theme_obsidian_observatory: {
    bgFog: '#070a14',
    keyLight: '#e4e9ff',
    rimLight: '#66ccff',
    hemiSky: '#90a4d8',
    hemiGround: '#0c1020',
    bezelColor: '#4c5874',
    bezelEmissive: '#0a0d1e',
    trimColor: '#96a8cc',
    floorTint: '#0c1020',
    workbenchSlate: '#13182b',
    workbenchTitanium: '#3e4a69',
    workbenchChampagne: '#7d8eb4',
    condenserGlass: '#0e1e36',
  },
};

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
  disposableGeoms?: THREE.BufferGeometry[];
}

interface EnemyVisual {
  kind: EnemyKind;
  root: THREE.Group;
  model: THREE.Group;
  wakeMesh: THREE.Mesh;
  wakeMat: THREE.ShaderMaterial;
  coreMats: THREE.ShaderMaterial[];
  gaitPhase: number;
}

interface BubbleSlot {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
}

const ENEMY_PRISM_COLORS: Record<string, { deep: string; edge: string }> = {
  capillary_spider: { deep: '#4a0616', edge: '#ff325e' },
  meniscus_leech: { deep: '#3c1404', edge: '#ffae28' },
  prism_sentinel: { deep: '#062654', edge: '#28ebff' },
  rival_skimmer: { deep: '#320642', edge: '#ff56ec' },
  thermal_mite: { deep: '#042e20', edge: '#2effb4' },
  wave_manta: { deep: '#05245c', edge: '#38f2ff' },
  manta: { deep: '#05245c', edge: '#38f2ff' },
  silk_weaver: { deep: '#063220', edge: '#ffe468' },
  weaver: { deep: '#063220', edge: '#ffe468' },
  dew_mimic: { deep: '#420412', edge: '#ff2e58' },
  mimic: { deep: '#420412', edge: '#ff2e58' },
};

const BOSS_PRISM_COLORS: Record<string, { deep: string; edge: string }> = {
  boss_broodmother: { deep: '#24030c', edge: '#ff2e58' },
  boss_helios: { deep: '#240f02', edge: '#ffb42b' },
  boss_lung: { deep: '#2b0802', edge: '#ff521a' },
  boss_sovereign: { deep: '#16042e', edge: '#c068ff' },
  boss_absolute_zero: { deep: '#020208', edge: '#ffe6b0' },
};

/** Pure BufferGeometry faceted bipyramidal crystal armor shard (zero Box/Sphere primitives!) */
function createArmorCrystalGeometry(): THREE.BufferGeometry {
  const top: [number, number, number] = [0, 0.24, 0];
  const bot: [number, number, number] = [0, -0.22, 0];
  const r = 0.105;
  const ring: Array<[number, number, number]> = [
    [r, 0.02, 0],
    [0, 0.02, r],
    [-r, 0.02, 0],
    [0, 0.02, -r],
  ];
  const verts: number[] = [];
  const pushTri = (a: [number, number, number], b: [number, number, number], c: [number, number, number]) => {
    verts.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  };
  for (let i = 0; i < 4; i++) {
    const p0 = ring[i];
    const p1 = ring[(i + 1) % 4];
    pushTri(top, p1, p0);
    pushTri(bot, p0, p1);
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geom.computeVertexNormals();
  return geom;
}

/** Pure BufferGeometry sculpted 3D fountain-pen calligraphy nib for Boss 4 Rival Sovereign */
function createRivalNibGeometry(): THREE.BufferGeometry {
  const tip: [number, number, number] = [0, -0.44, 0];
  const crown: [number, number, number] = [0, 0.56, 0];
  const ring: Array<[number, number, number]> = [
    [0.14, 0.04, 0],
    [0, 0.08, 0.09],
    [-0.14, 0.04, 0],
    [0, 0.08, -0.09],
  ];
  const verts: number[] = [];
  const pushTri = (a: [number, number, number], b: [number, number, number], c: [number, number, number]) => {
    verts.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  };
  for (let i = 0; i < 4; i++) {
    const p0 = ring[i];
    const p1 = ring[(i + 1) % 4];
    pushTri(crown, p1, p0);
    pushTri(tip, p0, p1);
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geom.computeVertexNormals();
  return geom;
}

/** Pure BufferGeometry bold sculpted directional chevron arrowhead for 3D tutorial guides */
function createGuideChevronGeometry(): THREE.BufferGeometry {
  // Points along +Z in XZ plane (1.48x larger for unmistakable mobile readability)
  const verts = new Float32Array([
    0.0, 0.02, 0.33,   -0.24, 0.02, -0.15,   0.0, 0.02, -0.03,
    0.0, 0.02, 0.33,    0.0, 0.02, -0.03,    0.24, 0.02, -0.15,
  ]);
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  geom.computeVertexNormals();
  return geom;
}

/** Pure BufferGeometry sculpted translucent crystal gate prism blade for Act 3 Borealis */
function createPrismGateBladeGeometry(): THREE.BufferGeometry {
  const pts: Array<[number, number, number]> = [
    [-0.58, 0.0, 0.0],
    [0.58, 0.0, 0.0],
    [0.44, 0.24, 0.055],
    [-0.44, 0.24, 0.055],
    [0.44, 0.24, -0.055],
    [-0.44, 0.24, -0.055],
    [0.0, 0.36, 0.0],
  ];
  const tris: Array<[number, number, number]> = [
    [0, 1, 2], [0, 2, 3],
    [1, 0, 5], [1, 5, 4],
    [3, 2, 6], [2, 4, 6], [4, 5, 6], [5, 3, 6],
    [1, 4, 2], [0, 3, 5],
  ];
  const verts: number[] = [];
  for (const [ia, ib, ic] of tris) {
    verts.push(...pts[ia], ...pts[ib], ...pts[ic]);
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geom.computeVertexNormals();
  return geom;
}

// =============================================================================
// Custom Lightweight GPU Effect Shaders (Zero 2D Canvas anywhere!)
// =============================================================================

// Boss 5 NEWTON BLACK: Blazing Tilted Relativistic White-Gold Accretion Disk!
const ACCRETION_DISK_VERT = /* glsl */ `
varying vec3 vLocalPos;
varying vec3 vWorldPos;
void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const ACCRETION_DISK_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uFlare;
varying vec3 vLocalPos;
varying vec3 vWorldPos;

void main() {
  float r = length(vLocalPos.xz);
  // Radial envelope spanning disk inner edge (0.64) to outer corona feather (1.68)
  float innerFade = smoothstep(0.62, 0.80, r);
  float outerFade = 1.0 - smoothstep(1.18, 1.66, r);
  float band = innerFade * outerFade;
  if (band < 0.005) discard;

  float ang = atan(vLocalPos.z, vLocalPos.x);
  // Relativistic Keplerian spiral plasma filaments whipping faster near the event horizon
  float spiralA = 0.5 + 0.5 * sin(ang * 5.0 - r * 14.0 - uTime * 5.2);
  float spiralB = 0.5 + 0.5 * cos(ang * 9.0 - r * 22.0 - uTime * 7.8);
  float photonRing = exp(-pow((r - 0.78) / 0.085, 2.0));
  float filaments = pow(spiralA * 0.65 + spiralB * 0.35, 1.55);

  vec3 whiteGold = vec3(1.32, 1.24, 1.02);
  vec3 moltenChampagne = vec3(1.18, 0.78, 0.34);
  vec3 uvCorona = vec3(0.54, 0.62, 1.15);

  vec3 col = mix(moltenChampagne, whiteGold, clamp(photonRing * 0.92 + filaments * 0.45, 0.0, 1.0));
  col = mix(col, uvCorona, smoothstep(1.12, 1.58, r) * 0.62);
  col *= (0.72 + filaments * 0.78 + photonRing * 0.95) * (1.0 + uFlare * 0.55);

  float alpha = clamp((band * (0.48 + filaments * 0.44) + photonRing * 0.52) * (0.86 + uFlare * 0.14), 0.0, 0.96);
  gl_FragColor = vec4(col, alpha);
}
`;

// Soft Projected 3D Cast Shadow onto Deep Submerged Condenser Basin (y = -1.81m!)
const DEEP_SHADOW_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const DEEP_SHADOW_FRAG = /* glsl */ `
precision highp float;
uniform float uArenaRadius;
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  // Clip cleanly inside the submerged circular optical condenser basin
  float basinR = length(vWorldPos.xz) / (uArenaRadius * 0.96);
  if (basinR > 1.0) discard;
  float basinFade = 1.0 - smoothstep(0.84, 1.0, basinR);

  vec2 p = vUv * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float soft = exp(-r2 * 3.1) * (1.0 - r2);
  float a = soft * 0.64 * basinFade;
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.006, 0.009, 0.018, a);
}
`;

// Refractive Dichroic Optical Prism Lens Shader for Boss & Enemy Cores + Dew Orbs
// Deep smoked obsidian-jewel interior with razor-crisp cut-facet Fresnel fire (ZERO matte beige/pink!)
const PRISM_CORE_VERT = /* glsl */ `
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;
void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const PRISM_CORE_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uDeepColor;
uniform vec3 uEdgeColor;
uniform float uTime;
uniform float uFlare;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  // Smooth blown-glass dichroic optical lens normal (ZERO chunky low-poly pyramid triangles!)
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(abs(dot(N, V)), 0.03, 1.0);

  // Physical blown-glass Fresnel & razor-crisp curved studio reflections
  float fresnel = pow(1.0 - NdotV, 2.6);
  vec3 L1 = normalize(vec3(3.6, 7.2, 4.0));
  vec3 L2 = normalize(vec3(-4.2, 5.0, -3.5));
  float specKey = pow(max(dot(N, normalize(L1 + V)), 0.0), 190.0);
  float specRim = pow(max(dot(N, normalize(L2 + V)), 0.0), 90.0);

  // Swirling internal plasma/mercury caustic filament suspended inside pitch-dark blown glass
  float swirl =
    sin(vLocalPos.x * 11.0 + vLocalPos.y * 8.0 + uTime * 2.8) *
    cos(vLocalPos.z * 11.0 - uTime * 2.2) * 0.5 + 0.5;
  float innerCore = pow(swirl, 2.8) * (0.28 + uFlare * 0.65) * smoothstep(0.15, 0.92, NdotV);

  // Subtle chromatic dispersion along the grazing glass rim
  vec3 rainbow = vec3(
    0.58 + 0.42 * sin(NdotV * 7.5 + swirl * 2.0 + uTime * 1.8),
    0.52 + 0.42 * sin(NdotV * 7.5 + swirl * 2.0 + uTime * 1.8 + 2.094),
    0.66 + 0.34 * sin(NdotV * 7.5 + swirl * 2.0 + uTime * 1.8 + 4.188)
  );

  // Abyssal smoked-obsidian glass depth -> glowing internal jewel core -> blazing chromatic rim + pinpoint speculars
  vec3 obsidianGlass = vec3(0.008, 0.010, 0.018);
  vec3 jewelBody = mix(obsidianGlass, uDeepColor, 0.55) + uEdgeColor * innerCore * 0.88;
  vec3 rimFire = mix(uEdgeColor, rainbow, 0.28) * (fresnel * (1.28 + uFlare * 1.05));
  vec3 speculars = vec3(1.0, 0.98, 0.94) * specKey * 1.85 + vec3(0.76, 0.92, 1.0) * specRim * 0.85;

  vec3 col = jewelBody + rimFire + speculars + uEdgeColor * (uFlare * 0.22);
  gl_FragColor = vec4(col, 1.0);
}
`;

// Boss 5 Absolute Zero: Razor-Smooth Pitch-Black Event Horizon Singularity with Blinding Silver Einstein Ring!
const SINGULARITY_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uFlare;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  // Smooth sphere normal for true gravitational-lensing Einstein Ring!
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(abs(dot(N, V)), 0.02, 1.0);

  // Absolute pitch-black event horizon (#000003) swallowing all light in center
  vec3 voidCore = vec3(0.001, 0.0015, 0.004);

  // Blinding razor-crisp silver-white Einstein gravitational lensing ring + faint ultraviolet corona
  float einsteinRing = pow(1.0 - NdotV, 4.2);
  float uvHalo = pow(1.0 - NdotV, 2.2) * 0.22;
  float ang = atan(vLocalPos.z, vLocalPos.x);
  float warp = 0.84 + 0.16 * sin(ang * 6.0 - uTime * 3.8);

  vec3 silverWhite = vec3(0.96, 0.98, 1.0);
  vec3 uvViolet = vec3(0.45, 0.52, 1.0);

  vec3 col =
    voidCore +
    uvViolet * uvHalo * (1.0 + uFlare * 0.6) +
    silverWhite * einsteinRing * (2.1 + uFlare * 1.1) * warp;
  gl_FragColor = vec4(col, 1.0);
}
`;

// Diegetic 3D Bezel Resonance & Prism Overdrive Liquid-Gold Fire Ring
// Conforms dynamically in vertex shader to Circle, Hex, Crown, and 3D Catenoid bezels!
const RESONANCE_RING_VERT = /* glsl */ `
precision highp float;
uniform float uArenaRadius;
uniform int uFrameShape;
varying float vAngleNorm; // 0..1 symmetrically from 12 o'clock (North, -Z) around both sides
varying float vRadial;    // 0..1 across ring width
varying float vRawAngle;

void main() {
  // Input plane ring encoded via uv.x = angle [0..1], uv.y = radial [0..1]
  float theta = uv.x * 6.28318530718;
  vRawAngle = theta;
  // Symmetrical fill from top (12 o'clock = -Z -> theta = -PI/2 -> 3*PI/2)
  float dNorth = abs(atan(sin(theta + 1.5707963), cos(theta + 1.5707963))) / 3.14159265;
  vAngleNorm = dNorth;
  vRadial = uv.y;

  // Sleek precision-embedded optical groove width seated physically inside the machined vernier channel!
  float baseR = mix(1.054, 1.092, uv.y);
  float rScale = 1.0;
  float yOff = 0.059;
  float r = baseR * uArenaRadius;

  if (uFrameShape == 1) {
    // Exact 1:1 match to chamber_hex.glb (vertices at 0, 60, 120 deg; flat apothems at 30, 90, 150 deg!)
    float sector = mod(theta, 1.04719755) - 0.52359877;
    float hexGrooveApothem = 0.913656 + mix(0.052, 0.086, uv.y);
    r = (hexGrooveApothem / max(0.5, cos(sector))) * uArenaRadius;
    yOff = 0.058;
  } else if (uFrameShape == 2) {
    // Match 8-lobed crown chamber_crown.glb
    rScale = 1.0 + 0.045 * cos(8.0 * theta);
    r = baseR * rScale * uArenaRadius;
    yOff += 0.022 * cos(8.0 * theta);
  // Match 3D hyperbolic saddle chamber_catenoid.glb (0.22 * cos(2*theta))
  } else if (uFrameShape == 4) {
    yOff += 0.22 * cos(2.0 * theta);
  } else if (uFrameShape == 5) {
    // Match chamber_crucible.glb recessed vernier channel (r = 1.088, y = 0.064)
    r = mix(1.070, 1.106, uv.y) * uArenaRadius;
    yOff = 0.066;
  }

  vec3 pos = vec3(cos(theta) * r, yOff * uArenaRadius, sin(theta) * r);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const RESONANCE_RING_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uResonance;  // 0..1 fill gauge
uniform float uOverdrive;  // 0..1 Prism Overdrive intensity
varying float vAngleNorm;
varying float vRadial;
varying float vRawAngle;

void main() {
  float across = abs(vRadial * 2.0 - 1.0);
  float coreBand = exp(-pow(across / 0.42, 2.0));
  float outerGlow = exp(-pow(across / 0.85, 2.0)) * 0.45;

  // Progressively fills smoothly around the machined bezel from 12 o'clock down both sides
  float fillMask = 1.0 - smoothstep(uResonance - 0.025, uResonance + 0.015, vAngleNorm);
  float leadingTip = exp(-pow((vAngleNorm - uResonance) / 0.032, 2.0)) * step(0.02, uResonance) * (1.0 - uOverdrive * 0.5);

  // Animated liquid-gold & prismatic chromatic flame during Prism Overdrive!
  float shimmer = 0.78 + 0.22 * sin(vRawAngle * 14.0 - uTime * 9.5) * cos(vRawAngle * 7.0 + uTime * 5.2);
  vec3 liquidGold = vec3(1.18, 0.86, 0.34);
  vec3 prismFire = vec3(
    0.85 + 0.45 * sin(vRawAngle * 3.0 - uTime * 6.5),
    0.65 + 0.40 * sin(vRawAngle * 3.0 - uTime * 6.5 + 2.094),
    0.85 + 0.45 * sin(vRawAngle * 3.0 - uTime * 6.5 + 4.188)
  );

  vec3 gaugeCol = mix(vec3(0.92, 0.72, 0.36), liquidGold * 1.15, clamp(uResonance, 0.0, 1.0));
  vec3 activeCol = mix(gaugeCol, mix(liquidGold * 1.25, prismFire * 1.35, 0.48), uOverdrive);

  float visibleAmt = max(fillMask * (0.28 + uResonance * 0.72), uOverdrive);
  float intensity = (coreBand * 0.92 + outerGlow) * visibleAmt * shimmer + leadingTip * coreBand * 1.1;

  float alpha = clamp(intensity * (0.72 + uOverdrive * 0.28), 0.0, 0.96);
  if (alpha < 0.012 || (uResonance < 0.01 && uOverdrive < 0.01)) discard;

  gl_FragColor = vec4(activeCol * (0.95 + leadingTip * 0.65 + uOverdrive * 0.28), alpha);
}
`;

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
uniform float uMode; // 0=boss/sunbeam ring, 1=frost, 2=molten, 3=thumb/guide ring, 4=marangoni pulse
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float ang = atan(p.y, p.x);

  if (uMode > 3.5) {
    // Iridescent Marangoni Pearl shockwave ring
    float ring = exp(-pow((r - 0.86) / 0.085, 2.0));
    float inner = exp(-pow((r - 0.68) / 0.14, 2.0)) * 0.28;
    vec3 prism = vec3(
      0.62 + 0.38 * sin(ang * 3.0 + uTime * 7.0),
      0.62 + 0.38 * sin(ang * 3.0 + uTime * 7.0 + 2.094),
      0.68 + 0.32 * sin(ang * 3.0 + uTime * 7.0 + 4.188)
    );
    vec3 col = mix(uColor, prism * 1.28, 0.55) * (1.1 + 0.22 * sin(ang * 10.0 - uTime * 11.0));
    float a = (ring + inner) * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
    return;
  }

  if (uMode > 2.5) {
    // Precision machined reticle ring for active stylus / onboarding beacon
    float outerRing = exp(-pow((r - 0.86) / 0.062, 2.0));
    float tickMarks = 0.78 + 0.22 * cos(ang * 12.0 + uTime * 3.2);
    float innerHalo = exp(-pow((r - 0.64) / 0.12, 2.0)) * 0.20;
    float a = (outerRing * tickMarks + innerHalo) * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor * 1.22, a);
    return;
  }

  if (uMode > 1.5) {
    // Molten kiln vent core
    float core = smoothstep(1.0, 0.12, r);
    float ring = exp(-pow((r - 0.76) / 0.13, 2.0));
    float pulse = 0.74 + 0.26 * sin(uTime * 6.5 - r * 8.0 + sin(ang * 6.0));
    vec3 col = mix(vec3(1.0, 0.28, 0.06), vec3(1.25, 0.84, 0.34), core * pulse);
    float a = (core * 0.34 + ring * 0.72) * uOpacity * pulse;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
    return;
  }

  if (uMode > 0.5) {
    // Sapphire frost vent ring
    float hex = 0.84 + 0.07 * cos(ang * 6.0 + uTime * 1.1);
    float ring = exp(-pow((r - hex) / 0.10, 2.0));
    float core = smoothstep(0.95, 0.05, r) * 0.22;
    float shimmer = 0.80 + 0.20 * sin(ang * 12.0 - uTime * 3.5);
    vec3 col = mix(vec3(0.32, 0.80, 1.0), vec3(0.86, 0.98, 1.0), ring) * shimmer;
    float a = (ring * 0.78 + core) * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, a);
    return;
  }

  // Precision volumetric caustic rim-glow + animated telegraph iris ring (boss / sunbeam)
  float innerCaustic = exp(-pow((r - 0.74) / 0.14, 2.0)) * 0.32;
  float razorIris = exp(-pow((r - 0.86) / 0.042, 2.0)) * (0.78 + 0.22 * cos(ang * 12.0 - uTime * 5.0));
  float a = (razorIris + innerCaustic) * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor * 1.08, a);
}
`;

// Subtle physical liquid-surface meniscus indentation + delicate capillary wake ripples
// (NO cheap neon flat circle stickers!)
const WAKE_INDENT_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uSpeed;
uniform float uStun;
uniform float uOpacity;
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  // Deep crisp dark-obsidian contact shadow disc directly beneath the jewel creature
  // so every enemy pops in 0.05s across ALL 5 bright sunlit & dark eclipse worlds!
  float contactCore = smoothstep(0.68, 0.10, r) * 0.94;
  float dimpleShadow = smoothstep(0.88, 0.22, r) * 0.68;
  float silhouetteRing = exp(-pow((r - 0.56) / 0.11, 2.0)) * 0.48;

  // Subtle concentric expanding liquid-surface capillary meniscus ripples
  float phase1 = fract(uTime * (0.65 + uSpeed * 0.55));
  float phase2 = fract(phase1 + 0.5);
  float rWave1 = 0.46 + phase1 * 0.48;
  float rWave2 = 0.46 + phase2 * 0.48;

  float ripple1 = exp(-pow((r - rWave1) / 0.040, 2.0)) * (1.0 - phase1) * 0.30;
  float ripple2 = exp(-pow((r - rWave2) / 0.040, 2.0)) * (1.0 - phase2) * 0.30;

  // Grazing specular silver-gold highlight on the outer capillary ripple only
  float highlight = clamp(ripple1 + ripple2, 0.0, 0.54);
  vec3 darkMeniscus = vec3(0.002, 0.004, 0.010);
  vec3 silverGlint = mix(vec3(0.84, 0.78, 0.64), vec3(0.76, 0.96, 1.0), uStun);

  float specBias = 0.55 + 0.45 * clamp(dot(normalize(p + vec2(0.0001)), normalize(vec2(0.65, 0.76))), -1.0, 1.0);
  vec3 col = mix(darkMeniscus, silverGlint * specBias, highlight * (0.56 + uStun * 0.44) * smoothstep(0.42, 0.66, r));

  float alpha = clamp(max(contactCore, dimpleShadow) + silhouetteRing * 0.45 + highlight * 0.45, 0.0, 0.95) * uOpacity;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

// Dark obsidian contact shadow rendered with NormalBlending beneath bosses & dew orbs
const CONTACT_SHADOW_FRAG = /* glsl */ `
precision highp float;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;
  float coreShadow = smoothstep(0.94, 0.12, r) * 0.78;
  float meniscusRim = exp(-pow((r - 0.74) / 0.13, 2.0)) * 0.44;
  float a = clamp(coreShadow + meniscusRim, 0.0, 0.86) * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.010, 0.012, 0.024, a);
}
`;

// In-world 3D luminous onboarding gesture guide arc on the liquid membrane
const GUIDE_ARC_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const GUIDE_ARC_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uOpacity;
uniform float uIsLoop;
uniform vec3 uBaseColor;
uniform vec3 uHotColor;
varying vec2 vUv;
void main() {
  if (uOpacity <= 0.005) discard;
  float across = abs(vUv.y * 2.0 - 1.0);
  float endFade = mix(smoothstep(0.0, 0.07, vUv.x) * smoothstep(1.0, 0.93, vUv.x), 1.0, uIsLoop);

  float head = fract(uTime * 0.62);
  float dAhead = head - vUv.x;
  if (uIsLoop > 0.5 && dAhead < 0.0) dAhead += 1.0;
  float cometTrail = smoothstep(0.42, 0.0, dAhead) * step(0.0, dAhead);
  float cometHead = exp(-pow(min(abs(vUv.x - head), 1.0 - abs(vUv.x - head)) / 0.055, 2.0));

  // Crisp marching dashes (high contrast on both bright Act 1 and dark Act 5!)
  float dashWave = sin(vUv.x * 44.0 - uTime * 5.2);
  float dashMask = smoothstep(-0.18, 0.24, dashWave);
  float bodyMask = max(dashMask, clamp(cometTrail * 0.95 + cometHead * 1.2, 0.0, 1.0));

  // Outer dark obsidian contrast sleeve (2x wider than bright core)
  float shadowBand = (1.0 - smoothstep(0.58, 0.98, across)) * (0.38 + 0.62 * bodyMask);
  // Inner blazing saturated gold / electric-cyan core
  float coreBand = (1.0 - smoothstep(0.18, 0.50, across)) * (0.28 + 0.72 * bodyMask);

  vec3 obsidian = vec3(0.035, 0.055, 0.11);
  vec3 brightCol = mix(uBaseColor, uHotColor, clamp(cometHead * 0.92 + cometTrail * 0.42, 0.0, 1.0));
  vec3 col = mix(obsidian, brightCol, smoothstep(0.18, 0.62, coreBand));

  float alpha = max(shadowBand * 0.84, coreBand * 0.98) * endFade * uOpacity;
  if (alpha < 0.015) discard;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
}
`;

// High-contrast dark-obsidian outlined ring for tutorial targets, tap ripples & urgent hole warning!
const GUIDE_RING_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;
void main() {
  if (uOpacity <= 0.005) discard;
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;
  float ang = atan(p.y, p.x);

  // Dark obsidian under-ring hugging both inner and outer edges of the glowing ring
  float ringDist = abs(r - 0.72);
  float shadowRing = 1.0 - smoothstep(0.11, 0.24, ringDist);
  float brightRing = 1.0 - smoothstep(0.035, 0.105, ringDist);
  float shimmer = 0.86 + 0.14 * sin(ang * 6.0 - uTime * 7.0);

  vec3 obsidian = vec3(0.035, 0.055, 0.11);
  vec3 col = mix(obsidian, uColor * (1.08 * shimmer), smoothstep(0.15, 0.65, brightRing));
  float a = max(shadowRing * 0.82, brightRing * 0.98) * uOpacity;
  if (a < 0.015) discard;
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.96));
}
`;

// Dark obsidian contrast collar seated beneath the gliding geodesic fingertip orb
const GUIDE_COLLAR_FRAG = /* glsl */ `
precision highp float;
uniform float uOpacity;
uniform vec3 uRimColor;
varying vec2 vUv;
void main() {
  if (uOpacity <= 0.005) discard;
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;
  float darkDisc = 1.0 - smoothstep(0.52, 0.98, r);
  float rim = exp(-pow((r - 0.66) / 0.12, 2.0));
  vec3 obsidian = vec3(0.035, 0.055, 0.11);
  vec3 col = mix(obsidian, uRimColor, rim * 0.85);
  float a = max(darkDisc * 0.86, rim * 0.92) * uOpacity;
  if (a < 0.015) discard;
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.95));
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
  // Silky Gaussian radial & vertical feathering — ZERO hard cone edges!
  float edge = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 2.35);
  float verticalFade = pow(max(0.0, sin(vUv.y * 3.14159265)), 2.2);
  float rays = 0.80 + 0.20 * sin(vUv.x * 25.1327 + uTime * 1.4);
  float alpha = edge * verticalFade * rays * 0.26;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(uColor * 1.18, alpha);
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
  gl_PointSize = clamp(aSize * (220.0 / max(1.0, -mv.z)), 1.0, 26.0);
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
  float glow = exp(-d2 * 5.2);
  gl_FragColor = vec4(vColor * (0.9 + glow * 1.1), glow * vAlpha);
}
`;

// =============================================================================
// Floating 3D Iridescent Thin-Film Soap Bubble Cage Shader (Geodesic Icosahedron)
// Physically wobbles in spherical harmonics, reflects overhead skylights,
// crystal-clear center so trapped jewel enemies shine inside, rainbow Fresnel rim,
// and pulsing molten-gold equatorial tap cue!
// =============================================================================
const BUBBLE_CAGE_VERT = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uHue;
uniform float uPop;
uniform float uBeatPulse;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  vec3 p = position;
  float ph = uHue * 6.2831853;
  float w1 = sin(p.x * 3.8 + uTime * 3.6 + ph) * cos(p.y * 4.0 - uTime * 3.1);
  float w2 = sin((p.z - p.x) * 5.4 + uTime * 4.9 - ph) * 0.5;
  float wobbleAmp = (0.044 + uBeatPulse * 0.026 + uPop * 0.055);
  float disp = (w1 * 0.68 + w2 * 0.32) * wobbleAmp;

  vec3 displaced = p * (1.0 + disp + uPop * 0.14);
  displaced.y *= 1.0 - 0.032 * sin(uTime * 4.4 + ph);
  vLocalPos = p;

  // Perturbed analytic surface normal for liquid-glass reflection shimmer
  vec3 gradW = vec3(
    cos(p.x * 3.8 + uTime * 3.6 + ph) * cos(p.y * 4.0 - uTime * 3.1),
    -sin(p.x * 3.8 + uTime * 3.6 + ph) * sin(p.y * 4.0 - uTime * 3.1),
    cos((p.z - p.x) * 5.4 + uTime * 4.9 - ph) * 0.5
  ) * wobbleAmp * 2.2;
  vec3 localN = normalize(normal - gradW);

  vec4 wp = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * localN);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const BUBBLE_CAGE_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uHue;
uniform float uPop;
uniform float uHasTrapped;
uniform float uBeatPulse;
uniform vec3 uSkyTop;
uniform vec3 uSkyHorizon;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(abs(dot(N, V)), 0.02, 1.0);
  float oneMinus = max(0.0, 1.0 - NdotV);
  float fresnel = oneMinus * oneMinus * sqrt(oneMinus);

  // Swirling soap-film thin-film rainbow interference across the curved glass shell
  float filmPhase =
    NdotV * 6.8 +
    uHue * 6.2831853 +
    sin(vLocalPos.y * 5.0 - uTime * 2.5 + vLocalPos.x * 3.6) * 1.15 +
    cos(vLocalPos.z * 4.4 + uTime * 2.0) * 0.85;
  vec3 rainbow = vec3(
    0.58 + 0.42 * sin(filmPhase),
    0.58 + 0.42 * sin(filmPhase + 2.094395),
    0.64 + 0.36 * sin(filmPhase + 4.18879)
  );

  // Dual overhead conservatory skylight catchlights + reflected sky tint
  vec3 R = reflect(-V, N);
  vec3 skyRefl = mix(uSkyHorizon, uSkyTop, clamp(R.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 L1 = normalize(vec3(3.4, 7.6, 3.8));
  vec3 L2 = normalize(vec3(-4.2, 5.2, -3.4));
  float specKey = pow(max(dot(N, normalize(L1 + V)), 0.0), 120.0);
  float specRim = pow(max(dot(N, normalize(L2 + V)), 0.0), 56.0);
  float skyWindow = smoothstep(0.58, 0.90, dot(N, normalize(vec3(-0.34, 0.84, 0.40))));

  // Pulsing molten-gold equatorial tap-target halo when enemies are caged inside!
  float eq = vLocalPos.y;
  float tapBand = exp(-eq * eq * 42.0) * uHasTrapped * (0.58 + 0.42 * sin(uTime * 8.4 + uBeatPulse * 3.0));
  vec3 goldTap = vec3(1.25, 0.94, 0.42) * tapBand * (0.48 + fresnel * 0.90);

  vec3 iridescentShell = mix(skyRefl * 0.65, rainbow * 1.18, 0.62 + fresnel * 0.32);
  vec3 col =
    iridescentShell * (0.34 + fresnel * 1.18 + uBeatPulse * 0.16) +
    vec3(1.0, 0.98, 0.92) * (specKey * 1.65 + skyWindow * 0.48) +
    vec3(0.76, 0.94, 1.0) * specRim * 0.72 +
    goldTap +
    vec3(1.15, 1.08, 1.25) * uPop * 0.55;

  // Crystal-clear center (0.11) so trapped deep-jewel creatures shine vividly -> iridescent rim (0.90)!
  float alpha = clamp(
    0.11 + fresnel * 0.80 + specKey * 0.58 + skyWindow * 0.22 + tapBand * 0.30 + uPop * 0.25,
    0.0,
    0.95
  );
  gl_FragColor = vec4(col, alpha);
}
`;

// Live Luminous 3D Lasso Loop Preview Ribbon
const LASSO_RIBBON_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const LASSO_RIBBON_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uClosing;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  if (uOpacity <= 0.005) discard;
  float across = abs(vUv.y * 2.0 - 1.0);
  float core = exp(-across * across * 6.5);
  float endFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);
  float shimmer = 0.76 + 0.24 * sin(vUv.x * 28.0 - uTime * 9.5);
  vec3 pearl = vec3(0.76, 0.95, 1.0);
  vec3 moltenGold = vec3(1.22, 0.92, 0.44);
  vec3 col = mix(pearl, moltenGold, clamp(uClosing, 0.0, 1.0)) * (0.95 + shimmer * 0.30);
  float a = core * endFade * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
}
`;

// Boss 2 Helios: Enriched 3D Volumetric Golden Solar-Lens Beam Shader (razor white-gold core + amber refractive rails!)
const SOLAR_BEAM_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SOLAR_BEAM_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
void main() {
  if (uIntensity <= 0.005) discard;
  float across = abs(vUv.y * 2.0 - 1.0);
  float razorCore = exp(-across * across * 32.0);
  float innerGlow = exp(-across * across * 9.0) * 0.65;
  float edgeRail = exp(-pow(across - 0.42, 2.0) * 30.0) * 0.46;
  float outerHalo = exp(-across * across * 2.6) * 0.34;
  float alongFade = smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
  float shimmer = 0.84 + 0.16 * sin(vUv.x * 32.0 - uTime * 13.5);

  vec3 whiteCore = vec3(1.42, 1.34, 1.08);
  vec3 venetianGold = vec3(1.24, 0.86, 0.28);
  vec3 warmAmber = vec3(1.08, 0.48, 0.14);

  vec3 col = warmAmber * outerHalo + venetianGold * (innerGlow + edgeRail) + whiteCore * razorCore;
  col *= shimmer;
  float a = clamp((razorCore * 0.96 + innerGlow * 0.72 + edgeRail * 0.58 + outerHalo) * alongFade * uIntensity, 0.0, 0.96);
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
}
`;

// Boss 4 Rival Sovereign: Dedicated Electric Royal-Amethyst & Orchid Calligraphy Ink Trail Shader!
const RIVAL_TRAIL_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  if (uOpacity <= 0.005) discard;
  float across = abs(vUv.y * 2.0 - 1.0);
  float core = exp(-across * across * 11.0);
  float halo = exp(-across * across * 2.8) * 0.58;
  float tailFade = smoothstep(0.0, 0.12, vUv.x);
  float headBoost = smoothstep(0.75, 1.0, vUv.x) * 0.45;
  float pulse = 0.84 + 0.16 * sin(vUv.x * 24.0 - uTime * 12.0);
  vec3 royalAmethyst = vec3(0.68, 0.22, 1.18);
  vec3 electricOrchid = vec3(1.22, 0.54, 1.38);
  vec3 whiteViolet = vec3(1.32, 0.96, 1.42);
  vec3 col = mix(royalAmethyst, electricOrchid, core) * (0.95 + pulse * 0.25) + whiteViolet * (core * headBoost);
  float a = clamp((core * 0.92 + halo) * tailFade * uOpacity, 0.0, 0.96);
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
}
`;

// Boss 1 Broodmother: Sculpted Translucent Amber-Gold Crystalline Egg Pod Shader!
const BROOD_EGG_VERT = /* glsl */ `
uniform float uTime;
uniform float uProgress;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;
void main() {
  float pulseRate = 5.0 + uProgress * 14.0;
  float throb = 1.0 + sin(uTime * pulseRate) * (0.04 + uProgress * 0.08);
  vec3 p = position * vec3(throb, 1.28 * (2.0 - throb), throb);
  vLocalPos = p;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const BROOD_EGG_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uProgress;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;
void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(abs(dot(N, V)), 0.03, 1.0);
  float oneMinus = max(0.0, 1.0 - NdotV);
  float fresnel = oneMinus * oneMinus;

  vec3 L1 = normalize(vec3(3.4, 7.6, 3.8));
  float spec = pow(max(dot(N, normalize(L1 + V)), 0.0), 96.0);
  float pulse = 0.5 + 0.5 * sin(uTime * (6.0 + uProgress * 14.0));

  vec3 deepHoney = vec3(0.46, 0.16, 0.02);
  vec3 amberGold = vec3(1.16, 0.68, 0.16);
  vec3 rubyEmbryo = vec3(1.24, 0.18, 0.24);
  vec3 rimGold = vec3(1.32, 0.96, 0.42);

  float embryoMask = smoothstep(0.18, 0.92, NdotV) * (0.35 + uProgress * 0.65);
  vec3 col =
    mix(deepHoney, amberGold, 0.48 + fresnel * 0.52) +
    rubyEmbryo * embryoMask * (0.45 + pulse * 0.55) +
    rimGold * fresnel * (0.95 + uProgress * 0.55) +
    vec3(1.0, 0.96, 0.86) * spec * 1.45;

  float alpha = clamp(0.76 + fresnel * 0.22 + spec * 0.18, 0.0, 0.96);
  gl_FragColor = vec4(col, alpha);
}
`;

// Boss 3 Glassblower's Lung: 3D Lifted Molten-Gold -> Icy-Cyan Thermal Glass Shock Ring Shader!
const THERMAL_RING_VERT = /* glsl */ `
uniform float uTime;
uniform float uInhaling;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vAngle;
void main() {
  vAngle = atan(position.z, position.x);
  float wave = sin(vAngle * 10.0 - uTime * (uInhaling > 0.5 ? -8.0 : 10.0)) * 0.028;
  vec3 p = position + vec3(0.0, wave, 0.0);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const THERMAL_RING_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uIntensity;
uniform float uInhaling;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vAngle;
void main() {
  if (uIntensity <= 0.005) discard;
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(abs(dot(N, V)), 0.04, 1.0);
  float oneMinus = max(0.0, 1.0 - NdotV);
  float fresnel = oneMinus * oneMinus;

  float shimmer = 0.78 + 0.22 * sin(vAngle * 14.0 - uTime * 11.0);
  // Exhale: blazing molten orange-gold core with iridescent icy-cyan quench rim!
  // Inhale: crystalline sapphire-cyan vacuum suction ring!
  vec3 moltenCore = vec3(1.32, 0.62, 0.14);
  vec3 whiteGold = vec3(1.36, 1.12, 0.66);
  vec3 cryoCyan = vec3(0.32, 0.94, 1.32);

  vec3 exhaleCol = mix(moltenCore, whiteGold, NdotV * 0.65) + cryoCyan * fresnel * 0.95;
  vec3 inhaleCol = mix(vec3(0.18, 0.56, 1.12), cryoCyan, 0.55 + fresnel * 0.45);
  vec3 col = mix(exhaleCol, inhaleCol, uInhaling) * shimmer;

  float a = clamp((0.48 + fresnel * 0.52) * uIntensity, 0.0, 0.95);
  gl_FragColor = vec4(col, a);
}
`;

// =============================================================================
// NewtonRenderer — Hardware-Accelerated WebGL2 Optical 3D Conservatory Engine
// =============================================================================

export class NewtonRenderer implements IRendererEngine {
  private container: HTMLElement | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private pmremEnvTarget: THREE.WebGLRenderTarget | null = null;

  private quality: QualityGovernor;
  private lastAppliedTier: string = '';
  private lastMeshSegments = 0;
  private viewportW = 1280;
  private viewportH = 800;

  // Calibrated Full-Spectrum World Conservatory Lighting (bright sunlit Act 1 through Eclipse Act 5!)
  private keyLight = new THREE.DirectionalLight('#fff0d4', 1.75);
  private rimLight = new THREE.DirectionalLight('#7cc6f5', 1.25);
  private spotLight = new THREE.SpotLight('#fff4de', 2.8, 26, Math.PI * 0.42, 0.85, 1.2);
  private underLight = new THREE.PointLight('#ffd284', 1.05, 12, 1.5);
  private ambientLight = new THREE.HemisphereLight('#d6e8ff', '#2a221c', 0.68);

  // 5-World Full-Screen Architectural 3D Environment System (zero black screen void!)
  private worldEnv: WorldEnvironmentSystem | null = null;
  private activeActIndex = 1;
  private previewActOverride: number | null = null;
  private monsoonRainAccum = 0;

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

  // High-Res GPU Optical Fluid Engine + CPU Sync Hint Texture
  private gpuFluid = new GpuOpticalFluid({ mobileSize: 256, desktopSize: 512 });
  private fluidWidth = 96;
  private fluidHeight = 96;
  private fluidUint8 = new Uint8Array(96 * 96 * 4);
  private fluidTexture: THREE.DataTexture;
  private lastChamberId: string = '';
  private prevTouchActive = false;
  private prevTouchPos: Vec2 = { x: 0, y: 0 };
  private seenPulseIds = new Set<number>();
  private seenStitchIds = new Set<number>();

  // Real 3D Shatter Debris Physics System
  private shatterSystem = new ShatterDebrisSystem(ARENA_RADIUS);

  // Core Scene Meshes & True-3D Physical Gimbal Pivot
  private vesselPivot = new THREE.Group();
  private membraneMesh: THREE.Mesh | null = null;
  private membraneMat: THREE.ShaderMaterial;
  private floorMesh: THREE.Mesh | null = null;
  private floorMat: THREE.ShaderMaterial;
  private workbenchRoot: THREE.Group | null = null;

  // Submerged Rotating Astrolabe Basin Hardware (y = -1.78m, dramatic 3D parallax + FFT beat pulse!)
  private submergedAstrolabeGroup = new THREE.Group();
  private submergedOuterRing: THREE.Mesh | null = null;
  private submergedInnerRing: THREE.Mesh | null = null;
  private splitMiniAstrolabeLeft: THREE.Mesh | null = null;
  private splitMiniAstrolabeRight: THREE.Mesh | null = null;
  private submergedOuterMat: THREE.MeshStandardMaterial | null = null;
  private submergedInnerMat: THREE.MeshStandardMaterial | null = null;
  private astrolabeAngleOuter = 0;
  private astrolabeAngleInner = 0;

  // Floating 3D Iridescent Soap Bubble Cages & Live Lasso Preview Ribbon
  private bubbleGroup = new THREE.Group();
  private bubbleGeom: THREE.IcosahedronGeometry | null = null;
  private bubbleSlots: BubbleSlot[] = [];
  private trappedEnemyMap = new Map<number, SoapBubbleCage>();
  private prevBubbleMap = new Map<number, { wx: number; wy: number; wz: number; hue: number; trapped: number; popped: boolean }>();
  private lassoRibbonMesh: THREE.Mesh | null = null;
  private lassoRibbonMat: THREE.ShaderMaterial | null = null;
  private lassoRibbonPositions: Float32Array | null = null;

  // Interactive 360-deg 3D Boss Relic Gallery Inspector Stage (ATELIER -> RELICS)
  private relicStageGroup = new THREE.Group();
  private relicPivot = new THREE.Group();
  private relicModel: THREE.Group | null = null;
  private relicBossIndex = -1;
  private relicCoreMats: THREE.ShaderMaterial[] = [];
  private relicPedestalRing: THREE.Mesh | null = null;
  private relicHaloMesh: THREE.Mesh | null = null;
  private relicHaloMat: THREE.ShaderMaterial | null = null;
  private relicLight: THREE.PointLight | null = null;
  private relicOverrideBoss: number | null = null;
  private relicYaw = 0;
  private relicPitch = 0.14;
  // Milestone 2: Silk Weaver Filaments, Boss 2 Solar Beams, Boss 4 Rival Calligraphy Nib & Act 3 Prism Gates
  private spectacleGroup = new THREE.Group();
  private silkFilamentRibbons: Array<{
    mesh: THREE.Mesh;
    mat: THREE.MeshBasicMaterial;
    positions: Float32Array;
  }> = [];
  private solarBeamSlots: Array<{
    group: THREE.Group;
    mat: THREE.ShaderMaterial;
  }> = [];
  private rivalNibGroup = new THREE.Group();
  private rivalNibMat: THREE.ShaderMaterial | null = null;
  private rivalHaloMesh: THREE.Mesh | null = null;
  private rivalHaloMat: THREE.ShaderMaterial | null = null;
  private rivalTrailMesh: THREE.Mesh | null = null;
  private rivalTrailMat: THREE.ShaderMaterial | null = null;
  private rivalTrailPositions: Float32Array | null = null;
  private act3GateGroup = new THREE.Group();
  private act3GateMat: THREE.ShaderMaterial | null = null;
  private broodEggGeom: THREE.IcosahedronGeometry | null = null;
  private broodEggSlots: Array<{
    root: THREE.Group;
    mat: THREE.ShaderMaterial;
  }> = [];
  private prevBroodEggMap = new Map<number, { ax: number; ay: number; wx: number; wy: number; wz: number; progress: number }>();
  private thermalRingMesh: THREE.Mesh | null = null;
  private thermalRingMat: THREE.ShaderMaterial | null = null;
  private bubbleChainRibbons: Array<{
    mesh: THREE.Mesh;
    mat: THREE.MeshBasicMaterial;
    positions: Float32Array;
  }> = [];
  private smoothVortexSpin = 0;

  private smoothAudioBass = 0;
  private smoothBeatPulse = 0;
  private isCurrentlyZenMode = false;
  private worldIntensityState: WorldIntensityState & {
    bass: number;
    mid: number;
    treble: number;
    beatPulse: number;
    bossPhase: number;
    bossActive: boolean;
    vistaPulse: number;
  } = {
    combo: 0,
    overdrive: 0,
    danger: 0,
    parallaxX: 0,
    parallaxY: 0,
    isTitle: true,
    bass: 0,
    mid: 0,
    treble: 0,
    beatPulse: 0,
    bossPhase: 0,
    bossActive: false,
    vistaPulse: 0,
  };

  // Act 1 Moving Golden Sunbeam Focal Spot 3D Optical Shaft
  private focalSpotMesh: THREE.Mesh | null = null;
  private focalSpotMat: THREE.ShaderMaterial | null = null;

  // Real 3D Projected Cast Shadows onto the Deep Submerged Condenser Basin (y = -1.81m)
  private deepShadowMesh: THREE.InstancedMesh | null = null;
  private deepShadowMat: THREE.ShaderMaterial;
  private shadowDummy = new THREE.Object3D();
  private shadowZeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
  private shardShadowBuf: Array<{ x: number; y: number; z: number; radius: number }> = [];

  // Chamber & Hazards
  private chamberRoot = new THREE.Group();
  private activeChamberMesh: THREE.Group | null = null;
  private activeFrameShape: FrameShape | null = null;
  private activeActId: ActId = 'act_1_copper';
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
  private activeBossCoreMats: THREE.ShaderMaterial[] = [];
  private bossArmorGroup = new THREE.Group();
  private bossArmorNodes: THREE.Mesh[] = [];
  private bossArmorMat: THREE.ShaderMaterial | null = null;
  private lastBossPhase = -1;
  private bossAuraRing: THREE.Mesh | null = null;
  private bossAuraMat: THREE.ShaderMaterial | null = null;
  private bossShadowRing: THREE.Mesh | null = null;
  private silkLinesGroup = new THREE.Group();

  // Diegetic 3D Bezel Resonance & Prism Zone Liquid-Gold Fire Ring
  private resonanceRingMesh: THREE.Mesh | null = null;
  private resonanceRingMat: THREE.ShaderMaterial | null = null;
  private smoothResonance = 0;
  private smoothOverdrive = 0;
  private smoothZoneActive = 0;

  // In-world 3D Onboarding Gesture Guide (5-gesture visual coach: drag / watch / swipe / circle / tap + urgent danger!)
  private guideArcMesh: THREE.Mesh | null = null;
  private guideArcMat: THREE.ShaderMaterial | null = null;
  private guideArcPositions: Float32Array | null = null;
  private guideCometRing: THREE.Mesh | null = null;
  private guideCometMat: THREE.ShaderMaterial | null = null;
  private guideRippleRing2: THREE.Mesh | null = null;
  private guideRippleMat2: THREE.ShaderMaterial | null = null;
  private guideFingerOrb: THREE.Mesh | null = null;
  private guideFingerMat: THREE.ShaderMaterial | null = null;
  private guideFingerCollar: THREE.Mesh | null = null;
  private guideFingerCollarMat: THREE.ShaderMaterial | null = null;
  private guideChevronMesh: THREE.Mesh | null = null;
  private guideChevronMat: THREE.MeshBasicMaterial | null = null;
  private guideChevronShadow: THREE.Mesh | null = null;
  private guideChevronShadowMat: THREE.MeshBasicMaterial | null = null;
  private urgentHoleRing: THREE.Mesh | null = null;
  private urgentHoleMat: THREE.ShaderMaterial | null = null;
  private guideFade = 0;
  private guideStart: Vec2 = { x: -0.52, y: -0.08 };
  private guideEnd: Vec2 = { x: 0.52, y: 0.08 };
  private guideRadius = 0.34;
  private guideMode: 'curve' | 'line' | 'circle' | 'pulse' = 'curve';

  // Shared reusable 1x1 XZ PlaneGeometry (eliminates per-enemy/dew/hazard GPU BufferGeometry leaks!)
  private unitPlaneGeom: THREE.PlaneGeometry;
  private tmpActiveIds = new Set<number>();
  private contextLost = false;
  private onContextLostBound: ((e: Event) => void) | null = null;
  private onContextRestoredBound: (() => void) | null = null;

  // Shared Dark Contact Shadow ShaderMaterial (NormalBlending)
  private contactShadowMat: THREE.ShaderMaterial;

  // Interactive Effects: Thumb Ring, Shockwaves, Stitch Arcs, Micro-Spark Pool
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

  // Raycasting & Projection (exact tilted vesselPivot plane intersection!)
  private raycaster = new THREE.Raycaster();
  private arenaPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private tmpVec3 = new THREE.Vector3();
  private tmpNormal3 = new THREE.Vector3();
  private tmpMat4 = new THREE.Matrix4();
  private tmpNdc = new THREE.Vector2();
  private tmpColor = new THREE.Color();

  // Cinematic 0.85s Cubic-Ease-Out 3D Camera Dive, Victory ±14-deg Orbit, Live Parallax Sway & Punch
  private baseFovDeg = 40;
  private baseCamDist = 11.2;
  private diveProgress = 1; // 1 = grand 35-deg elevated Title vista, 0 = tactile 27-deg Play view
  private diveTimer = 0.85;
  private diveStartVal = 1;
  private diveTargetVal = 1;
  private prevIsTitleMode = true;
  private victoryModeFlag = false;
  private victoryOrbitBlend = 0;
  private victorySparkAccum = 0;
  private worldShiftFlash = 0;
  // 1.9s Skippable Monument Valley Panoramic Vista Sweep on World arrival
  private vistaSweepTimer = 1.9;
  private vistaSweepSign = 1;
  private vistaSweepBlend = 0;
  private prevVistaPulse = 0;
  private currentTiltRad = THREE.MathUtils.degToRad(35.0);
  private tiltVelocity = 0;
  private targetTiltRad = THREE.MathUtils.degToRad(35.0);
  private orbitPhase = 0;
  private parallaxYaw = 0;
  private parallaxPitch = 0;
  private vesselTiltX = 0;
  private vesselTiltZ = 0;
  private punchPos = 0;
  private punchVel = 0;
  private smoothExternalZoom = 0;
  private prevHitstopFlash = 0;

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

    this.unitPlaneGeom = new THREE.PlaneGeometry(1, 1);
    this.unitPlaneGeom.rotateX(-Math.PI / 2);

    this.membraneMat = createThinFilmMaterial(this.fluidTexture);
    this.floorMat = createCausticsMaterial(this.fluidTexture);
    this.deepShadowMat = new THREE.ShaderMaterial({
      vertexShader: DEEP_SHADOW_VERT,
      fragmentShader: DEEP_SHADOW_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uArenaRadius: { value: ARENA_RADIUS },
      },
    });
    this.contactShadowMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: CONTACT_SHADOW_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uOpacity: { value: 0.86 },
      },
    });
  }

  private computeEffectiveDpr(): number {
    const raw = window.devicePixelRatio || 1;
    const viewportCap = this.viewportW >= 1600 ? 1.0 : this.viewportW >= 1200 ? 1.15 : 2.0;
    return Math.min(raw, viewportCap, this.quality.dprCap);
  }

  private computeBloomSize(): { w: number; h: number } {
    const halfW = Math.max(1, Math.floor(this.viewportW * 0.5));
    const halfH = Math.max(1, Math.floor(this.viewportH * 0.5));
    const maxDim = Math.max(halfW, halfH);
    if (maxDim <= 640) return { w: halfW, h: halfH };
    const scale = 640 / maxDim;
    return {
      w: Math.max(1, Math.floor(halfW * scale)),
      h: Math.max(1, Math.floor(halfH * scale)),
    };
  }

  /** Optional impact camera punch hook (also triggered automatically by large shatter bursts & hitstop). */
  triggerCameraPunch(strength: number): void {
    const clamped = Math.max(0, Math.min(1.0, strength));
    this.punchVel = Math.max(this.punchVel, clamped * 11.5);
  }

  /**
   * Live-transforms the 3D World & sculpted vessel behind the Chambers Atlas when browsing World Tabs I–V!
   * Pass null (or enter gameplay) to restore default Act selection.
   */
  previewAct(actIndex: number | null): void {
    if (actIndex === null || actIndex < 1 || actIndex > 5) {
      this.previewActOverride = null;
      return;
    }
    const clamped = Math.round(actIndex);
    this.previewActOverride = clamped;
    if (this.activeActIndex !== clamped) {
      this.activeActIndex = clamped;
      this.worldShiftFlash = 1.0;
      this.gpuFluid.triggerWorldShiftBloom();
      this.worldEnv?.setAct(clamped);
      this.applyVisualAtmosphere();
    }
  }

  /** Optional hook to toggle celebratory ±14-deg Victory 3D camera orbit directly. */
  setVictoryMode(active: boolean): void {
    this.victoryModeFlag = active;
  }

  /** Optional imperative hook to showcase one of the 5 Boss Relic Sculptures (0..4) or null to hide. */
  setRelicPreview(bossIndex: number | null): void {
    if (bossIndex === null || bossIndex < 0 || bossIndex >= BOSS_RELIC_KEYS.length) {
      this.relicOverrideBoss = null;
      return;
    }
    this.relicOverrideBoss = Math.round(bossIndex);
  }

  /** Interactive 360-degree finger/mouse drag orbit for the 3D Boss Relic Gallery sculpture. */
  orbitRelic(dx: number, dy: number): void {
    this.relicYaw += dx * 0.012;
    this.relicPitch = THREE.MathUtils.clamp(this.relicPitch + dy * 0.009, -0.78, 0.78);
  }

  /** Optional hook forwarded to GpuOpticalFluid for Boss 3 thermal inhale/exhale liquid waves (#183/#186). */
  injectThermalPulse(radius: number, inhaling: boolean, intensity = 1.0): void {
    this.gpuFluid.injectThermalPulse(radius, inhaling, intensity);
  }

  /**
   * Captures a clean, HUD-free high-res PNG postcard directly from the WebGL2 framebuffer
   * (zero CanvasRenderingContext2D, zero preserveDrawingBuffer perf cost!).
   */
  captureCleanPostcard(): string {
    if (!this.renderer) return '';
    if (this.composer && this.quality.bloomEnabled) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
    return this.renderer.domElement.toDataURL('image/png');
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
    renderer.toneMappingExposure = 0.94;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(this.computeEffectiveDpr());
    renderer.setSize(this.viewportW, this.viewportH, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    this.renderer = renderer;

    // Mobile app-switch WebGL context loss resilience (prevents blank frame after phone lock/unlock!)
    this.onContextLostBound = (e: Event) => {
      e.preventDefault();
      this.contextLost = true;
    };
    this.onContextRestoredBound = () => {
      this.contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', this.onContextLostBound, false);
    renderer.domElement.addEventListener('webglcontextrestored', this.onContextRestoredBound, false);

    // Initialize high-res WebGL2 GPU Ping-Pong Optical Fluid FBOs (256 mobile / 320 desktop for locked 60 FPS @ 1080p!)
    const fluidRes = Math.min(this.viewportW, this.viewportH) < 760 ? 256 : 320;
    this.gpuFluid.init(renderer, fluidRes);
    this.bindGpuOpticalTexture();

    // Museum-grade PMREM HDR Studio Reflections calibrated so brushed titanium & champagne gleam cleanly without whiteout
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    this.pmremEnvTarget = pmrem.fromScene(roomEnv, 0.04);
    this.scene.environment = this.pmremEnvTarget.texture;
    this.scene.environmentIntensity = 0.62;
    roomEnv.dispose();
    pmrem.dispose();

    // Mount 5-World Full-Screen Architectural 3D Environment System (zero black screen void!)
    this.scene.background = null;
    this.scene.fog = new THREE.FogExp2('#ebd0a2', 0.0018);
    this.worldEnv = new WorldEnvironmentSystem(this.scene);
    this.worldEnv.setAct(1);

    this.keyLight.position.set(4.8, 9.4, 5.2);
    this.rimLight.position.set(-5.8, 6.8, -5.0);
    this.spotLight.position.set(1.2, 8.6, 2.2);
    this.spotLight.target.position.set(0, -0.3, 0);
    this.underLight.position.set(0.0, -1.45, 0.0);
    this.scene.add(
      this.ambientLight,
      this.keyLight,
      this.rimLight,
      this.spotLight,
      this.spotLight.target,
      this.underLight
    );

    // Build Core Scene Layers + Interior-Clipped Deep Condenser Basin + Submerged Parallax Astrolabe + Cast Shadows!
    this.scene.add(this.vesselPivot);
    this.buildCausticsFloor();
    this.buildSubmergedAstrolabe();
    this.buildDeepShadowLayer();
    this.buildMembraneMesh(this.quality.meshSegments);
    this.buildInteractiveEffects();
    this.buildBubbleAndRelicLayers();
    this.buildMilestone2Spectacles();

    // Mount the suspended 3D chamber vessel & all gameplay entities onto the physical gimbal pivot!
    this.vesselPivot.add(
      this.chamberRoot,
      this.hazardGroup,
      this.enemyGroup,
      this.dewGroup,
      this.bossGroup,
      this.silkLinesGroup,
      this.bubbleGroup,
      this.spectacleGroup,
      this.shatterSystem.getObject()
    );
    this.scene.add(this.relicStageGroup);

    // Post-processing Selective HDR Bloom + OutputPass (REQUIRED in Three.js r172 for ACESFilmicToneMapping + sRGB!)
    const composer = new EffectComposer(renderer);
    composer.setPixelRatio(this.computeEffectiveDpr());
    const renderPass = new RenderPass(this.scene, this.camera);
    const bSize = this.computeBloomSize();
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(bSize.w, bSize.h),
      0.16,
      0.30,
      1.06
    );
    const outputPass = new OutputPass();
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);
    this.composer = composer;
    this.bloomPass = bloomPass;

    // Load all sculpted .glb models and optional PBR textures in parallel
    await Promise.all([this.loadAllModels(), this.loadOptionalTextures()]);

    // Attach sculpted Architectural Optical Conservatory Workbench cleanly beneath & framing the aperture
    const vaultTpl = this.modelTemplates.get('cathedral_vault');
    if (vaultTpl) {
      this.workbenchRoot = this.cloneWithUniqueMaterials(vaultTpl);
      this.workbenchRoot.position.set(0, 0, 0);
      this.styleWorkbenchMaterials();
      this.scene.add(this.workbenchRoot);
    }

    this.applyTheme(this.activeTheme);
    this.resize(this.viewportW, this.viewportH);
    this.lastAppliedTier = this.quality.tier;
  }

  private bindGpuOpticalTexture(): void {
    const tex = this.gpuFluid.getOpticalTexture();
    const texel = this.gpuFluid.getTexelSize();

    if (this.membraneMat.uniforms.uOpticalTex) {
      this.membraneMat.uniforms.uOpticalTex.value = tex;
    }
    if (this.membraneMat.uniforms.uFluidTex) {
      this.membraneMat.uniforms.uFluidTex.value = tex;
    }
    if (this.membraneMat.uniforms.uTexelSize) {
      (this.membraneMat.uniforms.uTexelSize.value as THREE.Vector2).copy(texel);
    }

    if (this.floorMat.uniforms.uOpticalTex) {
      this.floorMat.uniforms.uOpticalTex.value = tex;
    }
    if (this.floorMat.uniforms.uFluidTex) {
      this.floorMat.uniforms.uFluidTex.value = tex;
    }
    if (this.floorMat.uniforms.uTexelSize) {
      (this.floorMat.uniforms.uTexelSize.value as THREE.Vector2).copy(texel);
    }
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

    const maxAniso = this.renderer ? Math.min(4, this.renderer.capabilities.getMaxAnisotropy()) : 1;
    for (const tex of [copperAlbedo, copperNormal, copperRoughness, muranoAlbedo, kintsugiAlbedo]) {
      if (tex) {
        tex.repeat.set(2, 2);
        tex.anisotropy = maxAniso;
        tex.needsUpdate = true;
      }
    }
    for (const tex of [basaltAlbedo, basaltNormal]) {
      if (tex) {
        tex.repeat.set(5, 5);
        tex.anisotropy = maxAniso;
        tex.needsUpdate = true;
      }
    }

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
    // Strictly inside the tapered chalice inner basin wall (r = 0.96 * R = 2.496m < chalice outer 2.60m at y=-1.85)
    // so ZERO dark pixels can ever poke through the sculpted outer chalice lip!
    const floorGeom = new THREE.CircleGeometry(ARENA_RADIUS * 0.96, 64);
    floorGeom.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(floorGeom, this.floorMat);
    mesh.position.y = FLOOR_Y;
    mesh.renderOrder = -10;
    this.floorMesh = mesh;
    this.scene.add(mesh);
  }

  private buildSubmergedAstrolabe(): void {
    // Counter-rotating brass & brushed-titanium astrolabe caliper rings submerged 1.78m below the soap film
    // Creates unmistakable real-time 3D parallax depth through the translucent membrane & open tears!
    const outerGeom = new THREE.TorusGeometry(1.78, 0.032, 8, 64);
    outerGeom.rotateX(Math.PI / 2);
    const outerMat = new THREE.MeshStandardMaterial({
      color: '#a88a58',
      metalness: 0.92,
      roughness: 0.24,
      emissive: '#382a14',
      emissiveIntensity: 0.35,
    });
    this.submergedOuterMat = outerMat;
    this.submergedOuterRing = new THREE.Mesh(outerGeom, outerMat);
    this.submergedOuterRing.position.y = FLOOR_Y + 0.08;
    this.submergedOuterRing.renderOrder = -8;
    this.submergedAstrolabeGroup.add(this.submergedOuterRing);

    const innerGeom = new THREE.TorusGeometry(1.06, 0.024, 8, 48);
    innerGeom.rotateX(Math.PI / 2);
    const innerMat = new THREE.MeshStandardMaterial({
      color: '#7c96b8',
      metalness: 0.90,
      roughness: 0.22,
      emissive: '#1e324a',
      emissiveIntensity: 0.40,
    });
    this.submergedInnerMat = innerMat;
    this.submergedInnerRing = new THREE.Mesh(innerGeom, innerMat);
    this.submergedInnerRing.position.y = FLOOR_Y + 0.14;
    this.submergedInnerRing.renderOrder = -8;
    this.submergedAstrolabeGroup.add(this.submergedInnerRing);

    // Dual counter-rotating mini astrolabe condensers for Split-Film Twin-Vessel chambers!
    const miniGeom = new THREE.TorusGeometry(0.68, 0.024, 8, 40);
    miniGeom.rotateX(Math.PI / 2);
    this.splitMiniAstrolabeLeft = new THREE.Mesh(miniGeom, outerMat);
    this.splitMiniAstrolabeLeft.position.set(-1.14, FLOOR_Y + 0.14, 0);
    this.splitMiniAstrolabeLeft.visible = false;
    this.splitMiniAstrolabeLeft.renderOrder = -8;
    this.submergedAstrolabeGroup.add(this.splitMiniAstrolabeLeft);

    this.splitMiniAstrolabeRight = new THREE.Mesh(miniGeom, innerMat);
    this.splitMiniAstrolabeRight.position.set(1.14, FLOOR_Y + 0.14, 0);
    this.splitMiniAstrolabeRight.visible = false;
    this.splitMiniAstrolabeRight.renderOrder = -8;
    this.submergedAstrolabeGroup.add(this.splitMiniAstrolabeRight);

    this.scene.add(this.submergedAstrolabeGroup);
  }

  private buildDeepShadowLayer(): void {
    // Instanced soft directional-light cast shadows projected down onto the submerged y = -1.81m basin floor!
    const geom = new THREE.PlaneGeometry(1, 1);
    geom.rotateX(-Math.PI / 2);
    const mesh = new THREE.InstancedMesh(geom, this.deepShadowMat, MAX_DEEP_SHADOWS);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.renderOrder = -5;
    for (let i = 0; i < MAX_DEEP_SHADOWS; i++) {
      mesh.setMatrixAt(i, this.shadowZeroMat);
    }
    mesh.instanceMatrix.needsUpdate = true;
    this.deepShadowMesh = mesh;
    this.scene.add(mesh);
  }

  private buildMembraneMesh(segments: number): void {
    if (this.membraneMesh) {
      this.vesselPivot.remove(this.membraneMesh);
      this.membraneMesh.geometry.dispose();
    }
    const span = ARENA_RADIUS * 2.16;
    const geom = new THREE.PlaneGeometry(span, span, segments, segments);
    geom.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geom, this.membraneMat);
    mesh.renderOrder = 2;
    this.membraneMesh = mesh;
    this.lastMeshSegments = segments;
    this.vesselPivot.add(mesh);
  }

  private buildInteractiveEffects(): void {
    // 1. Offset 3D Thumb Contact Reticle
    const thumbGeom = new THREE.PlaneGeometry(0.92, 0.92);
    thumbGeom.rotateX(-Math.PI / 2);
    this.thumbRingMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: RING_AURA_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#e8f2ff') },
        uOpacity: { value: 0 },
        uTime: { value: 0 },
        uMode: { value: 3 },
      },
    });
    this.thumbRingMesh = new THREE.Mesh(thumbGeom, this.thumbRingMat);
    this.thumbRingMesh.visible = false;
    this.thumbRingMesh.renderOrder = 10;
    this.vesselPivot.add(this.thumbRingMesh);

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
          uColor: { value: new THREE.Color('#9ad8ff') },
          uOpacity: { value: 0 },
          uTime: { value: 0 },
          uMode: { value: 4 },
        },
      });
      const mesh = new THREE.Mesh(pulseGeom, mat);
      mesh.visible = false;
      mesh.renderOrder = 9;
      this.vesselPivot.add(mesh);
      this.pulseMeshes.push({ mesh, mat });
    }

    // 3. Pooled Taut 3D Copper/Tesla Violin-String Stitch Arc Ribbons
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
        color: '#f5dfaa',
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
      this.vesselPivot.add(mesh);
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

    // 5. Boss Base Phase Aura Ring + High-Contrast Dark Obsidian Contact Shadow Ring
    const bossShadowGeom = new THREE.PlaneGeometry(2.3, 2.3);
    bossShadowGeom.rotateX(-Math.PI / 2);
    this.bossShadowRing = new THREE.Mesh(bossShadowGeom, this.contactShadowMat);
    this.bossShadowRing.visible = false;
    this.bossShadowRing.renderOrder = 4;
    this.bossGroup.add(this.bossShadowRing);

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
        uOpacity: { value: 0.58 },
        uTime: { value: 0 },
        uMode: { value: 0 },
      },
    });
    this.bossAuraRing = new THREE.Mesh(bossAuraGeom, this.bossAuraMat);
    this.bossAuraRing.visible = false;
    this.bossAuraRing.renderOrder = 6;
    this.bossGroup.add(this.bossAuraRing);

    // 5a. 6 Sculpted Orbiting Boss Crystal Armor Nodes (2 visibly shatter per Boss phase break!)
    const armorGeom = createArmorCrystalGeometry();
    this.bossArmorMat = new THREE.ShaderMaterial({
      vertexShader: PRISM_CORE_VERT,
      fragmentShader: PRISM_CORE_FRAG,
      uniforms: {
        uDeepColor: { value: new THREE.Color('#24030c') },
        uEdgeColor: { value: new THREE.Color('#ff4266') },
        uTime: { value: 0 },
        uFlare: { value: 0.25 },
      },
    });
    for (let i = 0; i < 6; i++) {
      const shard = new THREE.Mesh(armorGeom, this.bossArmorMat);
      shard.visible = false;
      shard.renderOrder = 7;
      this.bossArmorGroup.add(shard);
      this.bossArmorNodes.push(shard);
    }
    this.bossGroup.add(this.bossArmorGroup);

    // 5a-2. Act 1 Moving Golden Sunbeam Focal Spot 3D Optical Shaft (silky Gaussian feathered!)
    const focalConeGeom = new THREE.CylinderGeometry(0.45, 0.72, 4.8, 28, 1, true);
    this.focalSpotMat = new THREE.ShaderMaterial({
      vertexShader: SUNBEAM_VERT,
      fragmentShader: SUNBEAM_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color('#ffe094') },
        uTime: { value: 0 },
      },
    });
    this.focalSpotMesh = new THREE.Mesh(focalConeGeom, this.focalSpotMat);
    this.focalSpotMesh.visible = false;
    this.focalSpotMesh.renderOrder = 7;
    this.vesselPivot.add(this.focalSpotMesh);

    // 5b. In-World 3D Onboarding Gesture Guide Arc on Membrane
    this.buildOnboardingGuideArc();

    // 5c. Diegetic 3D Bezel Resonance & Prism Overdrive Fire Ring
    this.buildResonanceBezelRing();

    // 6. Pooled Crisp Micro-Spark Mist (complements 3D Instanced ShatterDebrisSystem)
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
        g: 0.94,
        b: 0.85,
        life: 0,
        maxLife: 0.45,
        size: 0.4,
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
    this.vesselPivot.add(pPoints);
  }

  private sampleGuidePath(t: number): { ax: number; ay: number } {
    if (this.guideMode === 'circle') {
      const ang = t * Math.PI * 2;
      return {
        ax: this.guideStart.x + Math.cos(ang) * this.guideRadius,
        ay: this.guideStart.y + Math.sin(ang) * this.guideRadius,
      };
    }
    if (this.guideMode === 'line') {
      return {
        ax: this.guideStart.x + (this.guideEnd.x - this.guideStart.x) * t,
        ay: this.guideStart.y + (this.guideEnd.y - this.guideStart.y) * t,
      };
    }
    // Graceful sweeping arc between guideStart and guideEnd
    const lx = this.guideStart.x + (this.guideEnd.x - this.guideStart.x) * t;
    const ly = this.guideStart.y + (this.guideEnd.y - this.guideStart.y) * t;
    const perpOffset = Math.sin(t * Math.PI * 1.25) * 0.14;
    const dx = this.guideEnd.x - this.guideStart.x;
    const dy = this.guideEnd.y - this.guideStart.y;
    const len = Math.max(0.01, Math.hypot(dx, dy));
    return {
      ax: lx + (-dy / len) * perpOffset,
      ay: ly + (dx / len) * perpOffset,
    };
  }

  private rebuildGuideArcGeometry(): void {
    if (!this.guideArcMesh || !this.guideArcPositions) return;
    const segs = 48;
    const positions = this.guideArcPositions;
    // 2.15x wider ribbon to hold both the dark obsidian contrast sleeve and blazing saturated inner core
    const hw = this.guideMode === 'line' ? 0.20 : this.guideMode === 'circle' ? 0.185 : 0.215;
    const y = 0.145;

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const tPrev = this.guideMode === 'circle' ? (t + 0.99) % 1.0 : Math.max(0, t - 0.01);
      const tNext = this.guideMode === 'circle' ? (t + 0.01) % 1.0 : Math.min(1, t + 0.01);
      const p0 = this.sampleGuidePath(tPrev);
      const p1 = this.sampleGuidePath(tNext);
      const dx = (p1.ax - p0.ax) * ARENA_RADIUS;
      const dz = -(p1.ay - p0.ay) * ARENA_RADIUS;
      const len = Math.max(0.001, Math.hypot(dx, dz));
      const px = -dz / len;
      const pz = dx / len;

      const c = this.sampleGuidePath(t);
      const wx = c.ax * ARENA_RADIUS;
      const wz = -c.ay * ARENA_RADIUS;

      const vo = i * 6;
      positions[vo] = wx - px * hw;
      positions[vo + 1] = y;
      positions[vo + 2] = wz - pz * hw;
      positions[vo + 3] = wx + px * hw;
      positions[vo + 4] = y;
      positions[vo + 5] = wz + pz * hw;
    }

    const posAttr = this.guideArcMesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    posAttr.needsUpdate = true;
  }

  private buildOnboardingGuideArc(): void {
    const segs = 48;
    const positions = new Float32Array((segs + 1) * 2 * 3);
    const uvs = new Float32Array((segs + 1) * 2 * 2);
    const indices: number[] = [];

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const uo = i * 4;
      uvs[uo] = t;
      uvs[uo + 1] = 0;
      uvs[uo + 2] = t;
      uvs[uo + 3] = 1;
    }

    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    this.guideArcPositions = positions;

    this.guideArcMat = new THREE.ShaderMaterial({
      vertexShader: GUIDE_ARC_VERT,
      fragmentShader: GUIDE_ARC_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uIsLoop: { value: 0 },
        uBaseColor: { value: new THREE.Color('#ffe14a') },
        uHotColor: { value: new THREE.Color('#ffffff') },
      },
    });
    this.guideArcMesh = new THREE.Mesh(geom, this.guideArcMat);
    this.guideArcMesh.visible = false;
    this.guideArcMesh.frustumCulled = false;
    this.guideArcMesh.renderOrder = 14;
    this.vesselPivot.add(this.guideArcMesh);
    this.rebuildGuideArcGeometry();

    const cometGeom = new THREE.PlaneGeometry(0.92, 0.92);
    cometGeom.rotateX(-Math.PI / 2);
    this.guideCometMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: GUIDE_RING_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#ffe14a') },
        uOpacity: { value: 0 },
        uTime: { value: 0 },
      },
    });
    this.guideCometRing = new THREE.Mesh(cometGeom, this.guideCometMat);
    this.guideCometRing.visible = false;
    this.guideCometRing.renderOrder = 15;
    this.vesselPivot.add(this.guideCometRing);

    // Secondary concentric pulsing obsidian-outlined ripple ring for unmistakable TAP / WATCH cues
    this.guideRippleMat2 = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: GUIDE_RING_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#1ef4ff') },
        uOpacity: { value: 0 },
        uTime: { value: 0 },
      },
    });
    this.guideRippleRing2 = new THREE.Mesh(this.unitPlaneGeom, this.guideRippleMat2);
    this.guideRippleRing2.visible = false;
    this.guideRippleRing2.renderOrder = 15;
    this.vesselPivot.add(this.guideRippleRing2);

    // Dark obsidian contrast collar seated beneath the gliding geodesic fingertip orb
    this.guideFingerCollarMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: GUIDE_COLLAR_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uOpacity: { value: 0 },
        uRimColor: { value: new THREE.Color('#ffe14a') },
      },
    });
    this.guideFingerCollar = new THREE.Mesh(this.unitPlaneGeom, this.guideFingerCollarMat);
    this.guideFingerCollar.visible = false;
    this.guideFingerCollar.renderOrder = 15;
    this.vesselPivot.add(this.guideFingerCollar);

    // Heroic 1.44x luminous 3D geodesic fingertip orb gliding along DRAG / SWIPE / CIRCLE paths or bobbing on TAP!
    const fingerGeom = new THREE.IcosahedronGeometry(0.165, 2);
    this.guideFingerMat = new THREE.ShaderMaterial({
      vertexShader: PRISM_CORE_VERT,
      fragmentShader: PRISM_CORE_FRAG,
      uniforms: {
        uDeepColor: { value: new THREE.Color('#140d04') },
        uEdgeColor: { value: new THREE.Color('#ffe44d') },
        uTime: { value: 0 },
        uFlare: { value: 1.0 },
      },
    });
    this.guideFingerOrb = new THREE.Mesh(fingerGeom, this.guideFingerMat);
    this.guideFingerOrb.visible = false;
    this.guideFingerOrb.renderOrder = 17;
    this.vesselPivot.add(this.guideFingerOrb);

    // Bold 1.48x 3D directional arrowhead chevron + dark obsidian under-shadow collar
    const chevGeom = createGuideChevronGeometry();
    this.guideChevronShadowMat = new THREE.MeshBasicMaterial({
      color: '#090e1c',
      transparent: true,
      opacity: 0.88,
      blending: THREE.NormalBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.guideChevronShadow = new THREE.Mesh(chevGeom, this.guideChevronShadowMat);
    this.guideChevronShadow.visible = false;
    this.guideChevronShadow.renderOrder = 16;
    this.vesselPivot.add(this.guideChevronShadow);

    this.guideChevronMat = new THREE.MeshBasicMaterial({
      color: '#ffe44d',
      transparent: true,
      opacity: 0.98,
      blending: THREE.NormalBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.guideChevronMesh = new THREE.Mesh(chevGeom, this.guideChevronMat);
    this.guideChevronMesh.visible = false;
    this.guideChevronMesh.renderOrder = 17;
    this.vesselPivot.add(this.guideChevronMesh);

    // Act 1 Urgent Overgrown Hole Crimson-Gold Danger Warning Ring with dark obsidian contrast outline!
    this.urgentHoleMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: GUIDE_RING_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#ff2a3c') },
        uOpacity: { value: 0 },
        uTime: { value: 0 },
      },
    });
    this.urgentHoleRing = new THREE.Mesh(this.unitPlaneGeom, this.urgentHoleMat);
    this.urgentHoleRing.visible = false;
    this.urgentHoleRing.renderOrder = 15;
    this.vesselPivot.add(this.urgentHoleRing);
  }

  private buildResonanceBezelRing(): void {
    const segs = 128;
    const positions = new Float32Array((segs + 1) * 2 * 3);
    const uvs = new Float32Array((segs + 1) * 2 * 2);
    const indices: number[] = [];

    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const uo = i * 4;
      uvs[uo] = u;
      uvs[uo + 1] = 0;
      uvs[uo + 2] = u;
      uvs[uo + 3] = 1;
    }
    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geom.setIndex(indices);

    this.resonanceRingMat = new THREE.ShaderMaterial({
      vertexShader: RESONANCE_RING_VERT,
      fragmentShader: RESONANCE_RING_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uArenaRadius: { value: ARENA_RADIUS },
        uFrameShape: { value: 0 },
        uTime: { value: 0 },
        uResonance: { value: 0 },
        uOverdrive: { value: 0 },
      },
    });
    this.resonanceRingMesh = new THREE.Mesh(geom, this.resonanceRingMat);
    this.resonanceRingMesh.visible = false;
    this.resonanceRingMesh.frustumCulled = false;
    this.resonanceRingMesh.renderOrder = 8;
    this.vesselPivot.add(this.resonanceRingMesh);
  }

  private buildBubbleAndRelicLayers(): void {
    // 1. Pooled Geodesic Iridescent 3D Soap Bubble Cages (IcosahedronGeometry(1, 4), zero SphereGeometry!)
    this.bubbleGeom = new THREE.IcosahedronGeometry(1, 4);
    for (let i = 0; i < MAX_BUBBLES; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: BUBBLE_CAGE_VERT,
        fragmentShader: BUBBLE_CAGE_FRAG,
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
        uniforms: {
          uTime: { value: 0 },
          uHue: { value: 0 },
          uPop: { value: 0 },
          uHasTrapped: { value: 0 },
          uBeatPulse: { value: 0 },
          uSkyTop: { value: new THREE.Color('#1a689e') },
          uSkyHorizon: { value: new THREE.Color('#f5d29a') },
        },
      });
      const mesh = new THREE.Mesh(this.bubbleGeom, mat);
      mesh.visible = false;
      mesh.renderOrder = 13;
      this.bubbleGroup.add(mesh);
      this.bubbleSlots.push({ mesh, mat });
    }

    // 2. Live Glowing 3D Lasso Loop Preview Ribbon
    const positions = new Float32Array((MAX_LASSO_SEGS + 1) * 2 * 3);
    const uvs = new Float32Array((MAX_LASSO_SEGS + 1) * 2 * 2);
    const indices: number[] = [];
    for (let i = 0; i <= MAX_LASSO_SEGS; i++) {
      const t = i / MAX_LASSO_SEGS;
      uvs[i * 4] = t;
      uvs[i * 4 + 1] = 0;
      uvs[i * 4 + 2] = t;
      uvs[i * 4 + 3] = 1;
    }
    for (let i = 0; i < MAX_LASSO_SEGS; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
    const lassoGeom = new THREE.BufferGeometry();
    lassoGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    lassoGeom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    lassoGeom.setIndex(indices);
    this.lassoRibbonPositions = positions;

    this.lassoRibbonMat = new THREE.ShaderMaterial({
      vertexShader: LASSO_RIBBON_VERT,
      fragmentShader: LASSO_RIBBON_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uClosing: { value: 0 },
        uOpacity: { value: 0 },
      },
    });
    this.lassoRibbonMesh = new THREE.Mesh(lassoGeom, this.lassoRibbonMat);
    this.lassoRibbonMesh.visible = false;
    this.lassoRibbonMesh.frustumCulled = false;
    this.lassoRibbonMesh.renderOrder = 12;
    this.bubbleGroup.add(this.lassoRibbonMesh);

    // 3. Interactive 360-deg 3D Boss Relic Gallery Pedestal Stage (exact center-of-mass pivot + museum spotlight!)
    this.relicStageGroup.visible = false;
    this.relicStageGroup.position.set(0, 1.08, 0.10);
    this.relicStageGroup.add(this.relicPivot);

    this.relicLight = new THREE.PointLight('#fff2d4', 0, 7.5, 1.4);
    this.relicLight.position.set(1.5, 1.8, 2.2);
    this.relicStageGroup.add(this.relicLight);

    const pedGeom = new THREE.TorusGeometry(1.22, 0.026, 12, 64);
    pedGeom.rotateX(Math.PI / 2);
    const pedMat = new THREE.MeshStandardMaterial({
      color: '#e8bc62',
      metalness: 0.95,
      roughness: 0.16,
      emissive: '#6e4a12',
      emissiveIntensity: 0.35,
    });
    this.relicPedestalRing = new THREE.Mesh(pedGeom, pedMat);
    this.relicPedestalRing.position.y = -0.96;
    this.relicPedestalRing.renderOrder = 8;
    this.relicStageGroup.add(this.relicPedestalRing);

    this.relicHaloMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: RING_AURA_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#ffd878') },
        uOpacity: { value: 0.62 },
        uTime: { value: 0 },
        uMode: { value: 0 },
      },
    });
    this.relicHaloMesh = new THREE.Mesh(this.unitPlaneGeom, this.relicHaloMat);
    this.relicHaloMesh.position.y = -0.94;
    this.relicHaloMesh.scale.setScalar(2.85);
    this.relicHaloMesh.renderOrder = 7;
    this.relicStageGroup.add(this.relicHaloMesh);
  }

  private buildMilestone2Spectacles(): void {
    // 1. Pooled Silk Weaver Taut Golden 3D Filaments (8 ribbons)
    for (let i = 0; i < MAX_SILK_FILAMENTS; i++) {
      const segs = 14;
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
        color: '#ffe278',
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.renderOrder = 11;
      this.spectacleGroup.add(mesh);
      this.silkFilamentRibbons.push({ mesh, mat, positions });
    }

    // 2. Pooled Boss 2 Helios Volumetric 3D Golden Solar-Lens Beams (crossed horizontal + vertical light fins!)
    const beamHorizGeom = new THREE.PlaneGeometry(ARENA_RADIUS * 1.04, 0.48);
    beamHorizGeom.rotateX(-Math.PI / 2);
    beamHorizGeom.translate(ARENA_RADIUS * 0.52, 0, 0);
    const beamVertGeom = new THREE.PlaneGeometry(ARENA_RADIUS * 1.04, 0.34);
    beamVertGeom.translate(ARENA_RADIUS * 0.52, 0, 0);
    for (let i = 0; i < MAX_SOLAR_BEAMS; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: SOLAR_BEAM_VERT,
        fragmentShader: SOLAR_BEAM_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
        },
      });
      const grp = new THREE.Group();
      const mH = new THREE.Mesh(beamHorizGeom, mat);
      const mV = new THREE.Mesh(beamVertGeom, mat);
      mH.renderOrder = 10;
      mV.renderOrder = 10;
      grp.add(mH, mV);
      grp.visible = false;
      this.spectacleGroup.add(grp);
      this.solarBeamSlots.push({ group: grp, mat });
    }

    // 3. Boss 4 Rival Sovereign Sculpted 3D Amethyst-and-Gold Spectral Calligraphy Nib + Electric Violet Halo & Trail!
    const nibGeom = createRivalNibGeometry();
    this.rivalNibMat = new THREE.ShaderMaterial({
      vertexShader: PRISM_CORE_VERT,
      fragmentShader: PRISM_CORE_FRAG,
      uniforms: {
        uDeepColor: { value: new THREE.Color('#280646') },
        uEdgeColor: { value: new THREE.Color('#e878ff') },
        uTime: { value: 0 },
        uFlare: { value: 0.72 },
      },
    });
    const nibMesh = new THREE.Mesh(nibGeom, this.rivalNibMat);
    nibMesh.renderOrder = 12;
    this.rivalNibGroup.add(nibMesh);

    const collarGeom = new THREE.TorusGeometry(0.155, 0.028, 8, 24);
    collarGeom.rotateX(Math.PI / 2);
    const collarMat = new THREE.MeshStandardMaterial({
      color: '#ffd86e',
      metalness: 0.96,
      roughness: 0.14,
      emissive: '#b87616',
      emissiveIntensity: 0.55,
    });
    const collarMesh = new THREE.Mesh(collarGeom, collarMat);
    collarMesh.position.y = 0.06;
    collarMesh.renderOrder = 12;
    this.rivalNibGroup.add(collarMesh);
    this.rivalNibGroup.scale.setScalar(1.38);
    this.rivalNibGroup.visible = false;
    this.spectacleGroup.add(this.rivalNibGroup);

    this.rivalHaloMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: RING_AURA_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color('#e068ff') },
        uOpacity: { value: 0.85 },
        uTime: { value: 0 },
        uMode: { value: 3 },
      },
    });
    this.rivalHaloMesh = new THREE.Mesh(this.unitPlaneGeom, this.rivalHaloMat);
    this.rivalHaloMesh.scale.setScalar(0.92);
    this.rivalHaloMesh.visible = false;
    this.rivalHaloMesh.renderOrder = 11;
    this.spectacleGroup.add(this.rivalHaloMesh);

    const tPositions = new Float32Array((MAX_RIVAL_TRAIL_SEGS + 1) * 2 * 3);
    const tUvs = new Float32Array((MAX_RIVAL_TRAIL_SEGS + 1) * 2 * 2);
    const tIndices: number[] = [];
    for (let i = 0; i <= MAX_RIVAL_TRAIL_SEGS; i++) {
      const t = i / MAX_RIVAL_TRAIL_SEGS;
      tUvs[i * 4] = t;
      tUvs[i * 4 + 1] = 0;
      tUvs[i * 4 + 2] = t;
      tUvs[i * 4 + 3] = 1;
    }
    for (let i = 0; i < MAX_RIVAL_TRAIL_SEGS; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      tIndices.push(a, b, c, b, d, c);
    }
    const trailGeom = new THREE.BufferGeometry();
    trailGeom.setAttribute('position', new THREE.BufferAttribute(tPositions, 3));
    trailGeom.setAttribute('uv', new THREE.BufferAttribute(tUvs, 2));
    trailGeom.setIndex(tIndices);
    this.rivalTrailPositions = tPositions;
    this.rivalTrailMat = new THREE.ShaderMaterial({
      vertexShader: LASSO_RIBBON_VERT,
      fragmentShader: RIVAL_TRAIL_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
    });
    this.rivalTrailMesh = new THREE.Mesh(trailGeom, this.rivalTrailMat);
    this.rivalTrailMesh.visible = false;
    this.rivalTrailMesh.frustumCulled = false;
    this.rivalTrailMesh.renderOrder = 11;
    this.spectacleGroup.add(this.rivalTrailMesh);

    // 4. Act 3 Borealis Translucent Crystal Prism Gates (2 sculpted crystal blades orbiting inner perimeter!)
    const gateBladeGeom = createPrismGateBladeGeometry();
    this.act3GateMat = new THREE.ShaderMaterial({
      vertexShader: PRISM_CORE_VERT,
      fragmentShader: PRISM_CORE_FRAG,
      transparent: true,
      uniforms: {
        uDeepColor: { value: new THREE.Color('#083448') },
        uEdgeColor: { value: new THREE.Color('#4cf5ff') },
        uTime: { value: 0 },
        uFlare: { value: 0.35 },
      },
    });
    for (let i = 0; i < 2; i++) {
      const blade = new THREE.Mesh(gateBladeGeom, this.act3GateMat);
      const ang = i * Math.PI;
      const rad = ARENA_RADIUS * 0.89;
      blade.position.set(Math.cos(ang) * rad, 0.04, Math.sin(ang) * rad);
      blade.rotation.y = -ang + Math.PI / 2;
      blade.renderOrder = 8;
      this.act3GateGroup.add(blade);
    }
    this.act3GateGroup.visible = false;
    this.spectacleGroup.add(this.act3GateGroup);

    // 5. Pooled Airborne Bubble-to-Bubble Prismatic Chain Arcs (6 luminous 3D lightning ribbons!)
    for (let i = 0; i < MAX_BUBBLE_CHAINS; i++) {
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
        color: '#8cf6ff',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.renderOrder = 14;
      this.spectacleGroup.add(mesh);
      this.bubbleChainRibbons.push({ mesh, mat, positions });
    }

    // 6. Pooled Boss 1 Broodmother Sculpted Translucent Amber-Gold Crystalline Egg Pods (6 slots!)
    this.broodEggGeom = new THREE.IcosahedronGeometry(0.18, 2);
    for (let i = 0; i < MAX_BROOD_EGGS; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: BROOD_EGG_VERT,
        fragmentShader: BROOD_EGG_FRAG,
        transparent: true,
        depthWrite: true,
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
        },
      });
      const root = new THREE.Group();
      const pod = new THREE.Mesh(this.broodEggGeom, mat);
      pod.position.y = 0.18;
      pod.renderOrder = 7;
      root.add(pod);

      const shadow = new THREE.Mesh(this.unitPlaneGeom, this.contactShadowMat);
      shadow.position.y = 0.015;
      shadow.scale.setScalar(0.68);
      shadow.renderOrder = 4;
      root.add(shadow);

      root.visible = false;
      this.spectacleGroup.add(root);
      this.broodEggSlots.push({ root, mat });
    }

    // 7. Boss 3 Glassblower's Lung 3D Lifted Molten-Gold -> Icy-Cyan Thermal Shock Ring
    const thermalGeom = new THREE.TorusGeometry(1.0, 0.052, 14, 96);
    thermalGeom.rotateX(Math.PI / 2);
    this.thermalRingMat = new THREE.ShaderMaterial({
      vertexShader: THERMAL_RING_VERT,
      fragmentShader: THERMAL_RING_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0 },
        uInhaling: { value: 0 },
      },
    });
    this.thermalRingMesh = new THREE.Mesh(thermalGeom, this.thermalRingMat);
    this.thermalRingMesh.visible = false;
    this.thermalRingMesh.renderOrder = 10;
    this.spectacleGroup.add(this.thermalRingMesh);
  }

  resize(width: number, height: number): void {
    this.viewportW = Math.max(1, width);
    this.viewportH = Math.max(1, height);
    const aspect = this.viewportW / this.viewportH;

    this.camera.aspect = aspect;
    // Enlarged full-bleed mobile & desktop framing:
    // - Portrait (390x844): chamber fills ~90% of screen width so the liquid feels HUGE under your thumb, 100% unclipped!
    // - Landscape (844x390), Laptop (1280x800), Desktop (1920x1080): commanding ~85-88% height, 100% unclipped!
    const fovDeg = aspect < 0.78 ? 42 : aspect > 1.85 ? 36 : 38;
    this.baseFovDeg = fovDeg;
    this.camera.fov = fovDeg;
    this.camera.updateProjectionMatrix();

    const vFovRad = THREE.MathUtils.degToRad(fovDeg);
    const hFovRad = 2 * Math.atan(Math.tan(vFovRad * 0.5) * aspect);

    const fitRadiusH = ARENA_RADIUS * (aspect < 0.78 ? 1.320 : 1.36);
    const fitRadiusV = ARENA_RADIUS * (aspect > 1.85 ? 1.44 : aspect < 0.78 ? 1.34 : 1.42);
    const distV = fitRadiusV / Math.tan(vFovRad * 0.5);
    const distH = fitRadiusH / Math.tan(hFovRad * 0.5);
    this.baseCamDist = Math.max(distV, distH);

    this.updateCameraTransform(0, 0, this.diveProgress > 0.5, false, 0.016, 0, 0, 0);

    if (this.renderer) {
      const dpr = this.computeEffectiveDpr();
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(this.viewportW, this.viewportH, false);
      if (this.composer) {
        this.composer.setPixelRatio(dpr);
        this.composer.setSize(this.viewportW, this.viewportH);
      }
    }
    if (this.bloomPass) {
      const bSize = this.computeBloomSize();
      this.bloomPass.setSize(bSize.w, bSize.h);
    }
  }

  private updateCameraTransform(
    time: number,
    shakeAmount: number,
    isTitleMode: boolean,
    isVictoryMode: boolean,
    dt: number,
    externalPunch: number,
    targetParallaxX: number,
    targetParallaxY: number
  ): void {
    // 1. Exact 0.85s Cubic-Ease-Out 3D Camera Dive (grand 35-deg elevated Title vista -> tactile 27-deg Play!)
    if (isTitleMode !== this.prevIsTitleMode) {
      this.prevIsTitleMode = isTitleMode;
      this.diveStartVal = this.diveProgress;
      this.diveTargetVal = isTitleMode ? 1.0 : 0.0;
      this.diveTimer = 0;
    }
    const diveDuration = 0.85;
    if (this.diveTimer < diveDuration) {
      this.diveTimer = Math.min(diveDuration, this.diveTimer + dt);
      const u = this.diveTimer / diveDuration;
      const eased = 1.0 - Math.pow(1.0 - u, 3);
      this.diveProgress = THREE.MathUtils.lerp(this.diveStartVal, this.diveTargetVal, eased);
    } else {
      this.diveProgress = this.diveTargetVal;
    }

    // 1b. Smooth Victory Orbit blend (silky ±14-deg celebratory sinusoidal 3D glide over glistening vessel!)
    const targetVic = isVictoryMode && !isTitleMode ? 1.0 : 0.0;
    this.victoryOrbitBlend += (targetVic - this.victoryOrbitBlend) * Math.min(1, dt * 3.2);

    // 1c. Skippable 1.9s Monument Valley Panoramic Vista Sweep (yaw ±16 deg -> 0, pitch 38 deg -> 27 deg!)
    let vistaWeight = 0;
    if (!isTitleMode && !isVictoryMode && this.vistaSweepTimer < 1.9) {
      this.vistaSweepTimer = Math.min(1.9, this.vistaSweepTimer + dt);
      const u = this.vistaSweepTimer / 1.9;
      vistaWeight = Math.pow(1.0 - u, 3);
    }
    this.vistaSweepBlend += (vistaWeight - this.vistaSweepBlend) * Math.min(1, dt * (vistaWeight > this.vistaSweepBlend ? 12.0 : 9.0));

    // 2. Smooth Live Thumb-Follow 3D Parallax Sway (shifts inner vessel walls, deep basin rings & shadows!)
    const pLerp = Math.min(1, dt * 5.2);
    this.parallaxYaw += (THREE.MathUtils.clamp(targetParallaxX, -1, 1) * 0.115 - this.parallaxYaw) * pLerp;
    this.parallaxPitch += (THREE.MathUtils.clamp(targetParallaxY, -1, 1) * 0.042 - this.parallaxPitch) * pLerp;

    // 3. Smoothly interpolate oblique camera pitch:
    //    - 35-deg grand elevated Title vista (smoothly cubic-eased by diveProgress!)
    //    - 38-deg high-arc Monument Valley Panoramic Vista Sweep on fresh World entry!
    //    - 32-deg triumphant Victory orbit vista
    //    - 27-deg Play / 31-deg Boss & Catenoid combat perspective
    const dive01 = THREE.MathUtils.clamp(this.diveProgress, 0, 1);
    const titlePitchRad = THREE.MathUtils.degToRad(35.0);
    const vistaPitchRad = THREE.MathUtils.degToRad(38.0);
    const victoryPitchRad = THREE.MathUtils.degToRad(32.0);
    const combatTilt = this.targetTiltRad - this.parallaxPitch;
    const combatOrVista = THREE.MathUtils.lerp(combatTilt, vistaPitchRad, this.vistaSweepBlend);
    const combatOrVictory = THREE.MathUtils.lerp(combatOrVista, victoryPitchRad, this.victoryOrbitBlend);
    const desiredTilt = THREE.MathUtils.lerp(combatOrVictory, titlePitchRad, dive01);

    const tiltStiff = 26.0;
    const tiltDamp = 10.4;
    const tiltAcc = (desiredTilt - this.currentTiltRad) * tiltStiff - this.tiltVelocity * tiltDamp;
    this.tiltVelocity += tiltAcc * dt;
    this.currentTiltRad += this.tiltVelocity * dt;
    // During active 0.85s dive-in, track the exact cubic-ease curve crisply without spring lag
    const tilt = this.diveTimer < diveDuration ? desiredTilt : this.currentTiltRad;

    // 4. Spring-damped Impact Camera Punch (subtle FOV/Z kick on multi-shreds & boss phase breaks)
    const punchTarget = Math.max(0, Math.min(1, externalPunch));
    const punchAcc = (punchTarget - this.punchPos) * 145.0 - this.punchVel * 19.0;
    this.punchVel += punchAcc * dt;
    this.punchPos = THREE.MathUtils.clamp(this.punchPos + this.punchVel * dt, 0, 1.15);

    const effectivePunch = Math.max(this.punchPos, punchTarget * 0.65);

    const desiredFov = this.baseFovDeg - effectivePunch * 2.15;
    if (Math.abs(this.camera.fov - desiredFov) > 0.01) {
      this.camera.fov = desiredFov;
      this.camera.updateProjectionMatrix();
    }

    // Pull-back calibration for bold 27-38 deg oblique tilt so 100% of rim stays unclipped on all 4 viewports!
    const aspect = this.viewportW / Math.max(1, this.viewportH);
    const obliqueExcess = Math.max(0, tilt - THREE.MathUtils.degToRad(24.0));
    const pitchMargin = 1.0 + obliqueExcess * (aspect < 0.78 ? 0.11 : 0.28);
    // Grand slightly wider conservatory vista on Title (1.055x) & Panoramic Sweep (1.05x) diving into commanding 1.0x combat!
    const titleWideZoom = THREE.MathUtils.lerp(1.0, aspect < 0.78 ? 1.055 : 1.045, dive01);
    const vistaWideZoom = THREE.MathUtils.lerp(1.0, 1.05, this.vistaSweepBlend);
    const victoryZoom = THREE.MathUtils.lerp(1.0, 1.04, this.victoryOrbitBlend);
    const overdriveZoom = 1.0 - Math.max(this.smoothOverdrive * 0.045, this.smoothExternalZoom * 0.065);
    const dist = this.baseCamDist * pitchMargin * titleWideZoom * vistaWideZoom * victoryZoom * overdriveZoom - effectivePunch * 0.42;

    if (isTitleMode) {
      this.orbitPhase = Math.sin(time * 0.24) * 0.20;
    } else {
      this.orbitPhase *= Math.max(0, 1 - dt * 6.5);
    }
    // Triumphant ±14 deg smooth sinusoidal Victory orbit + ±16 deg Monument Valley Panoramic Vista Sweep!
    const victoryOrbit = Math.sin(time * 0.48) * THREE.MathUtils.degToRad(14.0) * this.victoryOrbitBlend;
    const vistaOrbit = this.vistaSweepSign * THREE.MathUtils.degToRad(16.0) * this.vistaSweepBlend;
    const orbitAng =
      this.orbitPhase * dive01 +
      victoryOrbit +
      vistaOrbit +
      this.parallaxYaw * (1.0 - dive01 * 0.65) * (1.0 - this.victoryOrbitBlend) * (1.0 - this.vistaSweepBlend);

    let sx = 0;
    let sy = 0;
    if (shakeAmount > 0.001) {
      sx = (Math.sin(time * 63.0) + Math.cos(time * 91.0)) * 0.13 * shakeAmount;
      sy = (Math.cos(time * 77.0) - Math.sin(time * 53.0)) * 0.13 * shakeAmount;
    }

    const horiz = Math.sin(tilt) * dist;
    const camY = Math.cos(tilt) * dist;
    this.camera.position.set(
      Math.sin(orbitAng) * horiz + sx,
      camY,
      Math.cos(orbitAng) * horiz + sy
    );

    const playLookZ = aspect < 0.78 ? -0.10 : 0.0;
    const titleLookZ = aspect < 0.78 ? 0.12 : 0.04;
    const lookZ = THREE.MathUtils.lerp(playLookZ, titleLookZ, dive01);
    const lookY = THREE.MathUtils.lerp(-0.18, -0.22, dive01);
    this.camera.lookAt(sx * 0.25, lookY, lookZ + sy * 0.25);
  }

  private getActivePalette(): ConservatoryThemePalette {
    return CONSERVATORY_PALETTES[this.activeTheme.id] ?? CONSERVATORY_PALETTES.theme_copper_atelier;
  }

  private getActiveActVesselStyle(): ActVesselStyle {
    return ACT_VESSEL_STYLES[this.activeActIndex] ?? ACT_VESSEL_STYLES[1];
  }

  private getActiveSkyPalette(): ActSkyPalette {
    if (this.worldEnv) {
      return this.worldEnv.getActSkyPalette(this.activeActIndex);
    }
    const v = this.getActiveActVesselStyle();
    return {
      skyTop: new THREE.Color(v.skyTopFallback),
      skyHorizon: new THREE.Color(v.skyHorizonFallback),
      keyLight: new THREE.Color(v.keyLightFallback),
      rimLight: new THREE.Color(v.rimLightFallback),
      fogColor: new THREE.Color(v.fogFallback),
    };
  }

  private applyVisualAtmosphere(): void {
    const vessel = this.getActiveActVesselStyle();
    const skyPal = this.getActiveSkyPalette();
    const isEclipse = this.activeActIndex === 5;

    // Keep background null so the radius-40 inverted 3D world sky dome renders edge-to-edge!
    // Ultra-light fog (0.0018) keeps distant 3D architecture vivid & prevents milky grey washout!
    this.scene.background = null;
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.copy(skyPal.fogColor);
      this.scene.fog.density = isEclipse ? 0.0022 : 0.0018;
    }

    const keyCol = skyPal.keyLight.clone();
    const rimCol = skyPal.rimLight.clone();
    const hemiSky = skyPal.skyTop.clone().lerp(new THREE.Color('#ffffff'), isEclipse ? 0.25 : 0.45);
    const hemiGnd = skyPal.skyHorizon.clone().multiplyScalar(isEclipse ? 0.22 : 0.36);

    this.keyLight.color.copy(keyCol);
    this.keyLight.intensity = isEclipse ? 1.55 : 1.80;
    this.rimLight.color.copy(rimCol);
    this.rimLight.intensity = isEclipse ? 1.15 : 1.28;
    this.spotLight.color.copy(keyCol);
    this.underLight.color.set(vessel.underLight);
    this.underLight.intensity = isEclipse ? 0.92 : 1.05;
    this.ambientLight.color.copy(hemiSky);
    this.ambientLight.groundColor.copy(hemiGnd);
    this.ambientLight.intensity = isEclipse ? 0.45 : 0.72;

    // Sync @fluid-engine's Act-Matched Sky-Reflecting Liquid Crystal & Deep Basin uniforms!
    const mu = this.membraneMat.uniforms;
    mu.uSpectralShift.value = this.activeTheme.spectralShift;
    mu.uSaturationBoost.value = this.activeTheme.saturationBoost;
    mu.uKeyLightColor.value.copy(keyCol);
    mu.uRimLightColor.value.copy(rimCol);
    if (mu.uActIndex) mu.uActIndex.value = this.activeActIndex;
    if (mu.uSkyTop) (mu.uSkyTop.value as THREE.Color).copy(skyPal.skyTop);
    if (mu.uSkyHorizon) (mu.uSkyHorizon.value as THREE.Color).copy(skyPal.skyHorizon);

    const fu = this.floorMat.uniforms;
    fu.uFloorTint.value.set(vessel.floorTint);
    fu.uKeyLightColor.value.copy(keyCol);
    fu.uRimLightColor.value.copy(rimCol);
    fu.uSpectralShift.value = this.activeTheme.spectralShift;
    if (fu.uActIndex) fu.uActIndex.value = this.activeActIndex;
    if (fu.uSkyTop) (fu.uSkyTop.value as THREE.Color).copy(skyPal.skyTop);
    if (fu.uSkyHorizon) (fu.uSkyHorizon.value as THREE.Color).copy(skyPal.skyHorizon);

    this.styleChamberBezelMaterials();
    this.styleWorkbenchMaterials();
  }

  applyTheme(theme: ThemeDef): void {
    this.activeTheme = theme;
    this.applyVisualAtmosphere();
  }

  private styleWorkbenchMaterials(): void {
    if (!this.workbenchRoot) return;
    const vessel = this.getActiveActVesselStyle();
    const pal = this.getActivePalette();
    const useSpecialty = this.activeTheme.id !== 'theme_copper_atelier';

    this.workbenchRoot.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const name = obj.name.toLowerCase();
      const mat = obj.material;
      if (!(mat instanceof THREE.MeshStandardMaterial)) return;

      if (name.includes('vessel_hull') || name.includes('slate') || name.includes('basalt')) {
        // Sculpted exterior suspended chalice hull tailored to each of the 5 Worlds!
        mat.color.set(vessel.hullColor);
        if (useSpecialty) {
          mat.color.lerp(this.tmpColor.set(pal.bezelColor), 0.35);
        }
        mat.metalness = vessel.hullMetalness;
        mat.roughness = vessel.hullRoughness;
        mat.envMapIntensity = 0.85;
        mat.normalMap = this.textures.basaltNormal;
        mat.normalScale.set(0.14, 0.14);
        mat.needsUpdate = true;
      } else if (name.includes('crown') || name.includes('titanium')) {
        mat.color.set(vessel.crownColor);
        if (useSpecialty) {
          mat.color.lerp(this.tmpColor.set(pal.workbenchTitanium), 0.35);
        }
        mat.roughness = 0.24;
        mat.metalness = this.activeActIndex === 1 || this.activeActIndex === 4 ? 0.42 : 0.86;
        mat.envMapIntensity = 0.84;
        mat.normalMap = this.textures.copperNormal;
        mat.normalScale.set(0.10, 0.10);
        mat.needsUpdate = true;
      } else if (name.includes('ribs') || name.includes('champagne') || name.includes('astrolabe') || name.includes('bronze') || name.includes('brass')) {
        mat.color.set(vessel.trimColor);
        mat.emissive.set(vessel.trimEmissive);
        mat.emissiveIntensity = vessel.trimEmissiveIntensity;
        mat.roughness = 0.20;
        mat.metalness = 0.94;
        mat.envMapIntensity = 0.90;
        mat.needsUpdate = true;
      } else if (name.includes('well_depth')) {
        // Luminous submerged graduation depth rings inside the 1.85m optical chamber wall!
        mat.color.set(vessel.trimColor);
        mat.emissive.set(vessel.underLight);
        mat.emissiveIntensity = 0.48;
        mat.roughness = 0.22;
        mat.metalness = 0.86;
        mat.needsUpdate = true;
      } else if (name.includes('glass')) {
        // Recessed optical sapphire condenser lens at the bottom of the 1.85m chalice
        mat.color.set(vessel.glassColor);
        mat.emissive.set(vessel.underLight);
        mat.emissiveIntensity = 0.14;
        mat.roughness = 0.06;
        mat.metalness = 0.28;
        mat.envMapIntensity = 0.88;
        mat.needsUpdate = true;
      }
    });
  }

  private styleChamberBezelMaterials(): void {
    if (!this.activeChamberMesh) return;
    const theme = this.activeTheme;
    const pal = this.getActivePalette();
    const vessel = this.getActiveActVesselStyle();
    const useSpecialty = theme.id !== 'theme_copper_atelier';

    // Specialty Atelier unlockable textures (Murano Cobalt / Kyoto Kintsugi)
    let albedoMap: THREE.Texture | null = null;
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
        mat.color.set(vessel.bezelColor);
        mat.emissive.set(vessel.bezelEmissive);
        mat.emissiveIntensity = this.activeActIndex === 3 ? 0.22 : 0.06;
        mat.metalness = vessel.bezelMetalness;
        mat.roughness = vessel.bezelRoughness;
        if (useSpecialty) {
          mat.color.lerp(this.tmpColor.set(pal.bezelColor), 0.58);
          mat.metalness = theme.id === 'theme_murano_glass' ? 0.62 : 0.86;
          mat.roughness = theme.id === 'theme_murano_glass' ? 0.15 : 0.26;
        }
        mat.envMapIntensity = 0.82;
        mat.map = albedoMap;
        mat.normalMap = this.textures.copperNormal;
        mat.normalScale.set(0.14, 0.14);
        mat.roughnessMap = null;
        mat.needsUpdate = true;
      } else if (name.includes('hex_adapter') || name.includes('obsidian_armor')) {
        mat.color.set(vessel.hullColor).multiplyScalar(this.activeActIndex === 5 ? 0.85 : 0.55);
        mat.emissive.set(this.activeActIndex === 5 ? '#121828' : '#000000');
        mat.emissiveIntensity = this.activeActIndex === 5 ? 0.14 : 0.0;
        mat.metalness = Math.max(0.55, vessel.hullMetalness);
        mat.roughness = 0.24;
        mat.envMapIntensity = 0.72;
        mat.needsUpdate = true;
      } else if (name.includes('brass')) {
        const isSplitVessel = this.activeFrameShape === 'split';
        mat.color.set(vessel.trimColor);
        if (useSpecialty) {
          mat.color.lerp(this.tmpColor.set(pal.trimColor), 0.45);
        }
        mat.emissive.set(vessel.trimEmissive);
        mat.emissiveIntensity = isSplitVessel ? Math.max(0.16, vessel.trimEmissiveIntensity) : vessel.trimEmissiveIntensity;
        mat.metalness = isSplitVessel ? 0.96 : 0.94;
        mat.roughness = isSplitVessel ? 0.14 : 0.18;
        mat.envMapIntensity = isSplitVessel ? 1.06 : 0.88;
        mat.needsUpdate = true;
      } else if (name.includes('rim_glow')) {
        mat.color.set(vessel.trimColor);
        mat.emissive.set(vessel.underLight);
        mat.emissiveIntensity = 0.24;
        mat.needsUpdate = true;
      }
    });
  }

  setChamberGeometry(chamber: ChamberDef): void {
    const shapeIdx = FRAME_SHAPE_INDEX[chamber.frameShape];
    this.membraneMat.uniforms.uFrameShape.value = shapeIdx;
    this.membraneMat.uniforms.uIsCatenoidFrame.value = chamber.frameShape === 'catenoid' ? 1 : 0;
    this.membraneMat.uniforms.uCatenoidCurvature.value = chamber.catenoidCurvature;
    if (this.floorMat.uniforms.uFrameShape) {
      this.floorMat.uniforms.uFrameShape.value = shapeIdx;
    }
    if (this.floorMat.uniforms.uSplitBridge) {
      this.floorMat.uniforms.uSplitBridge.value = chamber.frameShape === 'split' ? 1.0 : 0.0;
    }
    const isSplit = chamber.frameShape === 'split';
    if (this.submergedInnerRing) this.submergedInnerRing.visible = !isSplit;
    if (this.splitMiniAstrolabeLeft) this.splitMiniAstrolabeLeft.visible = isSplit;
    if (this.splitMiniAstrolabeRight) this.splitMiniAstrolabeRight.visible = isSplit;
    if (this.resonanceRingMat) {
      this.resonanceRingMat.uniforms.uFrameShape.value = shapeIdx;
    }

    // Switch 5-World Environment & Sculpted Vessel Material (Acts I–V!)
    const nextActIdx = ACT_ID_TO_INDEX[chamber.actId] ?? 1;
    if (this.activeActId !== chamber.actId || this.activeActIndex !== nextActIdx) {
      this.activeActId = chamber.actId;
      this.activeActIndex = nextActIdx;
      this.worldEnv?.setAct(nextActIdx);
      this.applyVisualAtmosphere();
    }

    // Reset GPU optical fluid state & clear transient shatter shards when chamber switches
    if (this.lastChamberId !== chamber.id) {
      this.lastChamberId = chamber.id;
      this.seenPulseIds.clear();
      this.seenStitchIds.clear();
      this.shatterSystem.clear();
      if (this.renderer) {
        this.gpuFluid.reset(chamber);
        this.bindGpuOpticalTexture();
      }
    }

    // Swap sculpted 3D chamber aperture GLB if shape changed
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
      if (h.disposableGeoms) {
        for (const g of h.disposableGeoms) g.dispose();
      }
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
      // Upgrade Tension Pins to dark mirror-obsidian collar + brushed champagne-gold ring + jewel prism cap!
      pin.traverse((child) => {
        if (!(child instanceof THREE.Mesh) || !(child.material instanceof THREE.MeshStandardMaterial)) return;
        const nm = child.name.toLowerCase();
        if (nm === 'crystal_tip') {
          const tipMat = new THREE.ShaderMaterial({
            vertexShader: PRISM_CORE_VERT,
            fragmentShader: PRISM_CORE_FRAG,
            uniforms: {
              uDeepColor: { value: new THREE.Color('#241404') },
              uEdgeColor: { value: new THREE.Color('#e8be70') },
              uTime: { value: 0 },
              uFlare: { value: 0.25 },
            },
          });
          child.material.dispose();
          child.material = tipMat;
        } else if (nm === 'spindle') {
          child.material.color.set('#0b0f18');
          child.material.metalness = 0.90;
          child.material.roughness = 0.18;
          child.material.envMapIntensity = 0.72;
        } else if (nm === 'collar') {
          child.material.color.set('#b8945c');
          child.material.metalness = 0.94;
          child.material.roughness = 0.18;
          child.material.envMapIntensity = 0.85;
        }
      });
      pin.position.set(wx, 0, wz);
      pin.scale.setScalar(Math.max(0.26, worldRad * 1.50));
      this.hazardGroup.add(pin);
      this.hazards.push({ feature, root: pin });
      return;
    }

    if (feature.kind === 'rotating_arm') {
      const tpl = this.modelTemplates.get('rotating_arm');
      if (!tpl) return;
      const arm = this.cloneWithUniqueMaterials(tpl);
      // Match Split Frame & Tension Pin luxury hardware: burnished champagne-gold blade + mirror-obsidian hub!
      arm.traverse((child) => {
        if (!(child instanceof THREE.Mesh) || !(child.material instanceof THREE.MeshStandardMaterial)) return;
        const nm = child.name.toLowerCase();
        if (nm.includes('blade')) {
          child.material.color.set('#b89254');
          child.material.emissive.set('#000000');
          child.material.emissiveIntensity = 0.0;
          child.material.metalness = 0.94;
          child.material.roughness = 0.22;
          child.material.envMapIntensity = 0.78;
        } else if (nm.includes('hub')) {
          child.material.color.set('#0b0f18');
          child.material.emissive.set('#000000');
          child.material.emissiveIntensity = 0.0;
          child.material.metalness = 0.90;
          child.material.roughness = 0.16;
          child.material.envMapIntensity = 0.72;
        } else if (nm.includes('plow')) {
          child.material.color.set('#d9b066');
          child.material.emissive.set('#a87424');
          child.material.emissiveIntensity = 0.35;
          child.material.metalness = 0.85;
          child.material.roughness = 0.18;
        }
        child.material.needsUpdate = true;
      });
      arm.position.set(wx, 0.03, wz);
      arm.scale.set(worldRad, ARENA_RADIUS * 0.34, worldRad);
      this.hazardGroup.add(arm);
      this.hazards.push({ feature, root: arm });
      return;
    }

    if (feature.kind === 'sunbeam') {
      const group = new THREE.Group();
      group.position.set(wx, 0, wz);
      const isEclipseAct = this.activeActId === 'act_5_obsidian';
      const beamHex = isEclipseAct ? '#a4b8ff' : '#ffe8a8';
      const coneGeom = new THREE.ConeGeometry(worldRad * 1.22, 4.4, 32, 1, true);
      const coneMat = new THREE.ShaderMaterial({
        vertexShader: SUNBEAM_VERT,
        fragmentShader: SUNBEAM_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uColor: { value: new THREE.Color(beamHex) },
          uTime: { value: 0 },
        },
      });
      const cone = new THREE.Mesh(coneGeom, coneMat);
      cone.position.y = 2.05;
      cone.renderOrder = 7;
      group.add(cone);

      const discMat = new THREE.ShaderMaterial({
        vertexShader: RING_AURA_VERT,
        fragmentShader: RING_AURA_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color(beamHex) },
          uOpacity: { value: isEclipseAct ? 0.32 : 0.48 },
          uTime: { value: 0 },
          uMode: { value: 0 },
        },
      });
      const disc = new THREE.Mesh(this.unitPlaneGeom, discMat);
      disc.position.y = 0.04;
      disc.scale.setScalar(worldRad * 2.3);
      disc.renderOrder = 6;
      group.add(disc);

      this.hazardGroup.add(group);
      this.hazards.push({ feature, root: group, mat: coneMat, disposableGeoms: [coneGeom] });
      return;
    }

    if (feature.kind === 'frost_vent' || feature.kind === 'molten_vent') {
      const isMolten = feature.kind === 'molten_vent';
      const mat = new THREE.ShaderMaterial({
        vertexShader: RING_AURA_VERT,
        fragmentShader: RING_AURA_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color(isMolten ? '#ff571a' : '#58dcff') },
          uOpacity: { value: 0.78 },
          uTime: { value: 0 },
          uMode: { value: isMolten ? 2 : 1 },
        },
      });
      const mesh = new THREE.Mesh(this.unitPlaneGeom, mat);
      mesh.position.set(wx, 0.045, wz);
      mesh.scale.setScalar(worldRad * 2.2);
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
        orb.scale.setScalar(0.20);
        orb.position.y = 1.6;
        group.add(orb);
      }
      const ringMat = new THREE.ShaderMaterial({
        vertexShader: RING_AURA_VERT,
        fragmentShader: RING_AURA_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color('#9deeff') },
          uOpacity: { value: 0.52 },
          uTime: { value: 0 },
          uMode: { value: 1 },
        },
      });
      const ring = new THREE.Mesh(this.unitPlaneGeom, ringMat);
      ring.position.y = 0.04;
      ring.scale.setScalar(worldRad * 2.0);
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

    // Exact tilted 3D vessel plane intersection (stays pixel-accurate during Gravity tilt & Boss recoil!)
    this.vesselPivot.updateMatrixWorld();
    this.tmpNormal3.set(0, 1, 0).transformDirection(this.vesselPivot.matrixWorld).normalize();
    this.tmpVec3.setFromMatrixPosition(this.vesselPivot.matrixWorld);
    this.arenaPlane.setFromNormalAndCoplanarPoint(this.tmpNormal3, this.tmpVec3);

    const hit = this.raycaster.ray.intersectPlane(this.arenaPlane, this.tmpVec3);
    if (!hit) return null;

    // Convert world hit cleanly into vesselPivot local arena coordinates
    this.vesselPivot.worldToLocal(hit);
    return {
      x: hit.x / ARENA_RADIUS,
      y: -hit.z / ARENA_RADIUS,
    };
  }

  arenaToScreen(x: number, y: number): Vec2 {
    if (!this.renderer) return { x: this.viewportW * 0.5, y: this.viewportH * 0.5 };
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.vesselPivot.updateMatrixWorld();
    this.tmpVec3.set(x * ARENA_RADIUS, 0.12, -y * ARENA_RADIUS);
    this.vesselPivot.localToWorld(this.tmpVec3);
    this.tmpVec3.project(this.camera);
    return {
      x: rect.left + (this.tmpVec3.x * 0.5 + 0.5) * rect.width,
      y: rect.top + (-this.tmpVec3.y * 0.5 + 0.5) * rect.height,
    };
  }

  spawnBurstParticles(x: number, y: number, colorHex: string, count: number): void {
    const isSunlitTitle = this.prevIsTitleMode;
    // Belt-and-suspenders guard (#179 Catch #1): NEVER spawn floating shards in open sky outside Start rim!
    if (isSunlitTitle && Math.hypot(x, y) > 0.95) return;
    const isZen = this.isCurrentlyZenMode;
    const effectiveHex = isSunlitTitle
      ? (Math.random() < 0.55 ? '#ffe39b' : '#64ebfa')
      : colorHex;
    this.tmpColor.set(effectiveHex);
    const wx = x * ARENA_RADIUS;
    const wz = -y * ARENA_RADIUS;

    // 1. Real 3D Shatter Debris Physics: rainbow prism glints in Zen, champagne/turquoise on Title,
    //    faceted obsidian-and-mercury crystal shards in Combat!
    const shardCount = isSunlitTitle
      ? Math.min(12, Math.max(5, Math.round(count * 0.45)))
      : Math.min(44, Math.max(8, Math.round(count * 0.72)));
    const shatterIntensity = isSunlitTitle ? 0.62 : count >= 30 ? 1.28 : count >= 18 ? 1.05 : 0.85;
    const shardMode: boolean | 'rainbow' = isZen ? 'rainbow' : isSunlitTitle;
    this.shatterSystem.spawnShatter(wx, 0.14, wz, effectiveHex, shardCount, shatterIntensity, shardMode);

    // Trigger subtle impact camera punch on energetic multi-shreds / ruptures (combat only)
    if (!isSunlitTitle && !isZen && count >= 18) {
      this.triggerCameraPunch(Math.min(0.85, (count - 10) / 38));
    }

    // 2. Crisp specular micro-droplet spray complementing the physical 3D shards
    const n = Math.min(Math.round(count * 0.55), 32);
    for (let i = 0; i < n; i++) {
      const slot = this.particles[this.particleCursor];
      this.particleCursor = (this.particleCursor + 1) % MAX_PARTICLES;

      const ang = Math.random() * Math.PI * 2;
      const spd = 0.8 + Math.random() * 2.9;
      slot.active = true;
      slot.x = wx + (Math.random() - 0.5) * 0.08;
      slot.y = 0.12 + Math.random() * 0.12;
      slot.z = wz + (Math.random() - 0.5) * 0.08;
      slot.vx = Math.cos(ang) * spd;
      slot.vy = 1.5 + Math.random() * 2.5;
      slot.vz = Math.sin(ang) * spd;
      slot.r = this.tmpColor.r;
      slot.g = this.tmpColor.g;
      slot.b = this.tmpColor.b;
      slot.maxLife = 0.28 + Math.random() * 0.34;
      slot.life = slot.maxLife;
      slot.size = 0.18 + Math.random() * 0.30;
    }
  }

  render(rawData: RenderFrameData, dt: number): void {
    if (!this.renderer || this.contextLost) return;
    const data = rawData as ExtendedRenderFrameData;
    const safeDt = Math.min(0.05, Math.max(0.001, dt));

    // Update automatic QualityGovernor (60 FPS goal / 30 FPS floor)
    this.quality.recordFrame(safeDt * 1000);
    if (this.quality.tier !== this.lastAppliedTier) {
      this.lastAppliedTier = this.quality.tier;
      const dpr = this.computeEffectiveDpr();
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(this.viewportW, this.viewportH, false);
      if (this.composer) {
        this.composer.setPixelRatio(dpr);
        this.composer.setSize(this.viewportW, this.viewportH);
      }
      if (this.bloomPass) {
        this.bloomPass.setSize(
          Math.max(1, Math.floor(this.viewportW * 0.5)),
          Math.max(1, Math.floor(this.viewportH * 0.5))
        );
      }
      if (this.quality.meshSegments !== this.lastMeshSegments) {
        this.buildMembraneMesh(this.quality.meshSegments);
      }
    }

    // Clear leftover dark combat shards & sparks immediately when returning to the sunlit Title Conservatory!
    if (data.isTitleMode && !this.prevIsTitleMode) {
      this.shatterSystem.clear();
      this.prevBubbleMap.clear();
      for (let i = 0; i < MAX_PARTICLES; i++) {
        this.particles[i].active = false;
      }
    }
    this.isCurrentlyZenMode = Boolean(data.isZenMode);

    // Sync theme, chamber & 5-World Act Index (honors live Chambers Atlas previewAct & Zen 5-World switcher!)
    if (data.theme.id !== this.activeTheme.id) {
      this.applyTheme(data.theme);
    }
    if (data.chamber.frameShape !== this.activeFrameShape || data.chamber.id !== this.lastChamberId) {
      this.setChamberGeometry(data.chamber);
    }
    if (!data.isTitleMode && this.previewActOverride !== null) {
      this.previewActOverride = null;
    }
    const framePreview =
      typeof data.previewActIndex === 'number' && data.previewActIndex >= 1 && data.previewActIndex <= 5
        ? Math.round(data.previewActIndex)
        : null;
    const explicitAct =
      typeof data.actIndex === 'number' && data.actIndex >= 1 && data.actIndex <= 5
        ? Math.round(data.actIndex)
        : null;
    const desiredActIdx = data.isTitleMode
      ? (framePreview ?? this.previewActOverride ?? 1)
      : (explicitAct ?? ACT_ID_TO_INDEX[data.chamber.actId] ?? 1);
    if (desiredActIdx !== this.activeActIndex) {
      this.activeActIndex = desiredActIdx;
      this.worldShiftFlash = 1.0;
      this.gpuFluid.triggerWorldShiftBloom();
      this.worldEnv?.setAct(desiredActIdx);
      this.applyVisualAtmosphere();
    }
    if (this.worldShiftFlash > 0) {
      this.worldShiftFlash = Math.max(0, this.worldShiftFlash - safeDt / 0.70);
    }

    // Smooth Live WebAudio FFT Bands (zero-GC) for Tetris-Effect Synesthetic World + Liquid + Astrolabe Resonance!
    const ab = data.audioBands;
    const rawBass = ab ? THREE.MathUtils.clamp(ab.bass, 0, 1) : 0;
    const rawMid = ab ? THREE.MathUtils.clamp(ab.mid, 0, 1) : 0;
    const rawTreble = ab ? THREE.MathUtils.clamp(ab.treble, 0, 1) : 0;
    const rawBeat = ab ? THREE.MathUtils.clamp(ab.beatPulse, 0, 1) : 0;
    const fftLerp = Math.min(1, safeDt * 14.0);
    this.smoothAudioBass += (rawBass - this.smoothAudioBass) * fftLerp;
    this.smoothBeatPulse += (rawBeat - this.smoothBeatPulse) * fftLerp;
    this.gpuFluid.setAudioResonance(this.smoothAudioBass, this.smoothBeatPulse);

    // 1. Upload CPU fluid hint & step High-Res WebGL2 GPU Optical Fluid FBOs!
    this.uploadFluidTexture(data);
    this.stepGpuOpticalFluid(data, safeDt);
    this.bindGpuOpticalTexture();

    // 2. Update Thin-Film & Caustics Shader Uniforms
    const u = this.membraneMat.uniforms;
    u.uTime.value = data.time;
    const catBreath = typeof data.catenoidBreath === 'number' ? data.catenoidBreath : 0;
    u.uCatenoidCurvature.value = data.chamber.catenoidCurvature + catBreath * 0.18;
    if (this.activeChamberMesh && data.chamber.frameShape === 'catenoid') {
      this.activeChamberMesh.scale.set(ARENA_RADIUS, ARENA_RADIUS * (1.0 + catBreath * 0.20), ARENA_RADIUS);
    } else if (this.activeChamberMesh) {
      this.activeChamberMesh.scale.setScalar(ARENA_RADIUS);
    }
    u.uRimDanger.value = data.rimDanger;
    u.uHitstopFlash.value = data.hitstopFlash;
    u.uTouchPos.value.set(data.touchPos.x, data.touchPos.y, data.touchActive ? 1 : 0);

    // Act 1 Moving Golden Sunbeam Focal Spot (2x SOLAR SCORCH beacon on liquid + deep basin caustic pool + 3D shaft!)
    const fs = data.focalSpot;
    if (fs && !data.isTitleMode) {
      if (u.uFocalSpot) {
        (u.uFocalSpot.value as THREE.Vector4).set(fs.x, fs.y, fs.radius, 1.0);
      }
      if (this.floorMat.uniforms.uFocalSpot) {
        (this.floorMat.uniforms.uFocalSpot.value as THREE.Vector4).set(fs.x, fs.y, fs.radius, 1.0);
      }
      if (this.focalSpotMesh && this.focalSpotMat) {
        this.focalSpotMesh.visible = true;
        this.focalSpotMesh.position.set(fs.x * ARENA_RADIUS, 2.35, -fs.y * ARENA_RADIUS);
        const sc = Math.max(0.55, fs.radius * ARENA_RADIUS * 1.45);
        this.focalSpotMesh.scale.set(sc, 1.0, sc);
        this.focalSpotMat.uniforms.uTime.value = data.time;
      }
    } else {
      if (u.uFocalSpot) {
        (u.uFocalSpot.value as THREE.Vector4).set(0, 0, 0, 0);
      }
      if (this.floorMat.uniforms.uFocalSpot) {
        (this.floorMat.uniforms.uFocalSpot.value as THREE.Vector4).set(0, 0, 0, 0);
      }
      if (this.focalSpotMesh) this.focalSpotMesh.visible = false;
    }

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

    if (data.boss && data.boss.def.id === 'boss_absolute_zero') {
      // Final Boss 5 NEWTON BLACK: plunges the 3D soap membrane downward into a deep warped gravitational funnel!
      u.uBossDome.value.set(data.boss.x, data.boss.y, 0.54, -0.44);
    } else if (data.boss && data.boss.domeRadius > 0.01) {
      u.uBossDome.value.set(data.boss.x, data.boss.y, data.boss.domeRadius, 0.42);
    } else {
      u.uBossDome.value.set(0, 0, 0, 0);
    }

    this.floorMat.uniforms.uTime.value = data.time;

    // 3. Detect hitstop rising spikes to trigger camera punch automatically
    if (data.hitstopFlash > this.prevHitstopFlash + 0.18) {
      this.triggerCameraPunch(Math.min(0.95, data.hitstopFlash * 0.92));
    }
    this.prevHitstopFlash = data.hitstopFlash;

    // 4. Pulse aperture rim_glow + Diegetic 3D Bezel Resonance & PRISM ZONE Liquid-Gold Fire Ring!
    const rawRes = typeof data.feverProgress === 'number'
      ? data.feverProgress
      : typeof data.resonance === 'number'
        ? data.resonance
        : 0;
    const targetRes = THREE.MathUtils.clamp(rawRes, 0, 1);
    const targetZone = data.zoneActive ? 1.0 : 0.0;
    const targetOvd = data.overdriveActive || data.zoneActive ? 1.0 : 0.0;
    this.smoothResonance += (targetRes - this.smoothResonance) * Math.min(1, safeDt * 10.0);
    this.smoothOverdrive += (targetOvd - this.smoothOverdrive) * Math.min(1, safeDt * 8.0);
    this.smoothZoneActive += (targetZone - this.smoothZoneActive) * Math.min(1, safeDt * 8.0);
    if (u.uResonance) u.uResonance.value = this.smoothResonance;
    if (u.uOverdrive) u.uOverdrive.value = this.smoothOverdrive;
    if (u.uZoneActive) u.uZoneActive.value = this.smoothZoneActive;
    if (u.uReagentStyle) {
      const actFrost = this.activeActIndex === 3 ? 0.78 : 0.0;
      const goldMetal = Math.min(1.0, this.smoothOverdrive * 0.92 + (this.activeActIndex === 1 ? 0.28 : 0));
      const hasTesla = data.stitches.some((s) => s.life > 0 && s.isTesla);
      const teslaAmt = hasTesla ? 1.0 : this.activeActIndex === 2 ? 0.35 : 0.0;
      const voidLens = this.activeActIndex === 5 ? 0.85 : 0.0;
      (u.uReagentStyle.value as THREE.Vector4).set(actFrost, goldMetal, teslaAmt, voidLens);
    }
    if (this.floorMat.uniforms.uOverdrive) {
      this.floorMat.uniforms.uOverdrive.value = this.smoothOverdrive;
    }
    if (this.floorMat.uniforms.uZoneActive) {
      this.floorMat.uniforms.uZoneActive.value = this.smoothZoneActive;
    }
    const chainBloom = typeof data.chainBloom === 'number' ? THREE.MathUtils.clamp(data.chainBloom, 0, 1) : 0;
    const targetZoom = typeof data.cameraZoom === 'number' ? THREE.MathUtils.clamp(data.cameraZoom, 0, 1) : 0;
    this.smoothExternalZoom += (targetZoom - this.smoothExternalZoom) * Math.min(1, safeDt * 7.5);
    const shiftVal = Math.max(this.worldShiftFlash, this.gpuFluid.getWorldShiftBloom());
    if (u.uWorldShift) u.uWorldShift.value = shiftVal;
    if (u.uAudioBass) u.uAudioBass.value = this.smoothAudioBass;
    if (u.uBeatPulse) u.uBeatPulse.value = this.smoothBeatPulse;
    if (this.floorMat.uniforms.uAudioBass) this.floorMat.uniforms.uAudioBass.value = this.smoothAudioBass;
    if (this.floorMat.uniforms.uBeatPulse) this.floorMat.uniforms.uBeatPulse.value = this.smoothBeatPulse;

    if (this.bloomPass) {
      this.bloomPass.strength =
        0.16 +
        this.smoothOverdrive * 0.12 +
        chainBloom * 0.12 +
        data.hitstopFlash * 0.08 +
        shiftVal * 0.07 +
        this.smoothBeatPulse * 0.035;
    }
    this.updateChamberDangerGlow(data.time, data.rimDanger, this.smoothResonance, this.smoothOverdrive);
    this.updateResonanceBezelRing(data.time, this.smoothResonance, this.smoothOverdrive, data.isTitleMode);

    // 5. Physical 3D Vessel Gimbal Rocking & Gravity Slope Tilt!
    const rawTiltX = data.vesselTilt
      ? data.vesselTilt.x
      : data.chamber.gravitySlope.x * 0.35;
    const rawTiltY = data.vesselTilt
      ? data.vesselTilt.y
      : data.chamber.gravitySlope.y * 0.35;
    // Map arena gravitySlope (x, y -> world x, -z) to smooth visible 3D gimbal pitch & roll (±7.5 deg max)
    const targetRotZ = THREE.MathUtils.clamp(-rawTiltX * 0.34, -0.14, 0.14);
    const targetRotX = THREE.MathUtils.clamp(rawTiltY * 0.34, -0.14, 0.14);
    const gimAlpha = Math.min(1, safeDt * 7.5);
    this.vesselTiltX += (targetRotX - this.vesselTiltX) * gimAlpha;
    this.vesselTiltZ += (targetRotZ - this.vesselTiltZ) * gimAlpha;
    this.vesselPivot.rotation.set(this.vesselTiltX, 0, this.vesselTiltZ);

    // Trigger 1.9s Skippable Monument Valley Panoramic Vista Sweep on World arrival (cancels instantly on touch!)
    const curVistaPulse = typeof data.vistaPulse === 'number' ? data.vistaPulse : 0;
    if (!data.isTitleMode && curVistaPulse > 0.72 && this.prevVistaPulse <= 0.72) {
      this.vistaSweepTimer = 0;
      this.vistaSweepSign = this.activeActIndex % 2 === 0 ? -1 : 1;
    }
    if (data.touchActive && this.vistaSweepTimer < 1.9) {
      this.vistaSweepTimer = 1.9;
    }
    this.prevVistaPulse = curVistaPulse;

    // Animate submerged counter-rotating astrolabe rings (single OR Twin-Vessel dual mini condensers) with live FFT beat!
    this.astrolabeAngleOuter += safeDt * (0.12 + this.smoothBeatPulse * 0.28 + this.smoothOverdrive * 0.18);
    this.astrolabeAngleInner -= safeDt * (0.21 + this.smoothAudioBass * 0.36 + this.smoothOverdrive * 0.25);
    if (this.submergedOuterRing) this.submergedOuterRing.rotation.z = this.astrolabeAngleOuter;
    if (this.submergedInnerRing) this.submergedInnerRing.rotation.z = this.astrolabeAngleInner;
    if (this.splitMiniAstrolabeLeft) this.splitMiniAstrolabeLeft.rotation.z = this.astrolabeAngleInner * 1.15;
    if (this.splitMiniAstrolabeRight) this.splitMiniAstrolabeRight.rotation.z = -this.astrolabeAngleInner * 1.15;
    if (this.submergedOuterMat) this.submergedOuterMat.emissiveIntensity = 0.35 + this.smoothBeatPulse * 0.42;
    if (this.submergedInnerMat) this.submergedInnerMat.emissiveIntensity = 0.40 + this.smoothAudioBass * 0.48;
    this.underLight.intensity = (this.activeActIndex === 5 ? 0.92 : 1.05) + this.smoothBeatPulse * 0.35;

    // 6. Animate Floating 3D Soap Bubbles, Lasso, Milestone 2 Spectacles, Hazards, Enemies, Dews, Boss & Relic Gallery!
    this.updateBubblesAndLasso(data, safeDt);
    this.updateMilestone2Spectacles(data, safeDt);
    this.updateHazards(data);
    this.updateEnemies(data, safeDt);
    this.updateDews(data);
    this.updateBoss(data, safeDt);
    this.updateRelicGallery(data, safeDt);
    this.updateThumbRing(data);
    this.updateOnboardingGuide(data, safeDt);
    this.updatePulses(data.pulses, data.time);
    this.updateStitches(data.stitches, data.time);
    this.updateParticles(safeDt);
    this.shatterSystem.update(safeDt);
    this.updateDeepShadows(data);

    // 7. Cinematic 0.85s Dive-In (35->27 deg), Victory ±14-deg Orbit & Live Parallax Sway!
    const isVictoryMode = data.mode === 'victory' || Boolean(data.isVictoryMode) || this.victoryModeFlag;
    if (isVictoryMode && !data.isTitleMode) {
      this.victorySparkAccum += safeDt;
      if (this.victorySparkAccum >= 1.05) {
        this.victorySparkAccum = 0;
        const vAng = Math.random() * Math.PI * 2;
        const vRad = 0.45 + Math.random() * 0.40;
        const vessel = this.getActiveActVesselStyle();
        this.shatterSystem.spawnShatter(
          Math.cos(vAng) * vRad * ARENA_RADIUS,
          0.18,
          -Math.sin(vAng) * vRad * ARENA_RADIUS,
          vessel.trimColor,
          10,
          0.78,
          true
        );
      }
    } else {
      this.victorySparkAccum = 0;
    }

    const isDramatic3D =
      data.chamber.frameShape === 'catenoid' ||
      data.chamber.catenoidCurvature >= 0.18 ||
      data.boss !== null;
    this.targetTiltRad = THREE.MathUtils.degToRad(
      data.isZenMode ? 29.0 : isDramatic3D ? 31.0 : 27.0
    );

    const extPunch = typeof data.cameraPunch === 'number' ? data.cameraPunch : 0;
    const px = data.parallaxTarget ? data.parallaxTarget.x : data.touchActive ? data.touchPos.x : 0;
    const py = data.parallaxTarget ? data.parallaxTarget.y : data.touchActive ? data.touchPos.y : 0;
    this.updateCameraTransform(
      data.time,
      data.shakeAmount,
      data.isTitleMode,
      isVictoryMode,
      safeDt,
      extPunch,
      px,
      py
    );

    // 7b. Update Living 5-World Full-Screen 3D Environment System with Live WebAudio FFT + Boss Phase + Vista Pulse!
    const comboEnergy = typeof data.combo === 'number' ? THREE.MathUtils.clamp(data.combo / 4.0, 0, 1.5) : 0;
    const effBossPhase = typeof data.bossPhase === 'number' ? data.bossPhase : (data.boss ? data.boss.phaseIndex : 0);
    this.worldIntensityState.combo = comboEnergy;
    this.worldIntensityState.overdrive = this.smoothOverdrive;
    this.worldIntensityState.danger = THREE.MathUtils.clamp(data.rimDanger, 0, 1);
    this.worldIntensityState.parallaxX = px;
    this.worldIntensityState.parallaxY = py;
    this.worldIntensityState.isTitle = data.isTitleMode;
    this.worldIntensityState.bass = this.smoothAudioBass;
    this.worldIntensityState.mid = rawMid;
    this.worldIntensityState.treble = rawTreble;
    this.worldIntensityState.beatPulse = this.smoothBeatPulse;
    this.worldIntensityState.bossPhase = effBossPhase;
    this.worldIntensityState.bossActive = data.boss !== null;
    this.worldIntensityState.vistaPulse = typeof data.vistaPulse === 'number' ? data.vistaPulse : 0;
    this.worldEnv?.update(data.time, safeDt, this.worldIntensityState as WorldIntensityState);

    // 7. Render with selective HDR UnrealBloom (or fast direct WebGL2 render on Low tier)
    if (this.composer && this.quality.bloomEnabled) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private stepGpuOpticalFluid(data: ExtendedRenderFrameData, dt: number): void {
    // Gentle sync with CPU gameplay SoapFilmField so visual thin/thick bands match gameplay traps
    this.gpuFluid.setCpuFluidHint(this.fluidTexture, data.isTitleMode ? 0.04 : 0.09);

    // Stylus carving & elastic dimple — OR live touchable Title Screen rainbow dome ripples!
    if (data.touchActive) {
      const dx = this.prevTouchActive
        ? data.touchPos.x - this.prevTouchPos.x
        : data.touchVel.x * dt;
      const dy = this.prevTouchActive
        ? data.touchPos.y - this.prevTouchPos.y
        : data.touchVel.y * dt;
      if (data.isTitleMode) {
        this.gpuFluid.injectTitleRipple(data.touchPos.x, data.touchPos.y, dx, dy, !this.prevTouchActive);
      } else {
        this.gpuFluid.injectStylus(data.touchPos.x, data.touchPos.y, dx, dy, 1.0);
      }
      this.prevTouchPos.x = data.touchPos.x;
      this.prevTouchPos.y = data.touchPos.y;
      this.prevTouchActive = true;
    } else {
      this.prevTouchActive = false;
    }

    // Marangoni Pearl shockwaves & Clutch Weld liquid-gold super-waves (inject once on spawn)
    this.tmpActiveIds.clear();
    for (const p of data.pulses) {
      if (p.life <= 0) continue;
      this.tmpActiveIds.add(p.id);
      if (!this.seenPulseIds.has(p.id)) {
        this.seenPulseIds.add(p.id);
        const colLower = (p.colorHex || '').toLowerCase();
        const isGoldClutch =
          p.strength >= 1.28 ||
          colLower.includes('ffd') ||
          colLower.includes('ffe') ||
          colLower.includes('f5c') ||
          colLower.includes('ffc');
        if (data.isTitleMode) {
          this.gpuFluid.injectTitleRipple(p.x, p.y, 0, 0, true);
        } else if (isGoldClutch) {
          this.gpuFluid.injectClutchWeld(p.x, p.y, Math.max(0.45, p.maxRadius * 0.72));
        } else {
          this.gpuFluid.injectPearl(p.x, p.y, Math.max(0.24, p.maxRadius * 0.65), p.strength);
        }
      }
    }
    for (const id of this.seenPulseIds) {
      if (!this.tmpActiveIds.has(id)) this.seenPulseIds.delete(id);
    }

    // Active Newton Black holes (metastable dimples & ruptured smooth liquid retraction)
    for (let i = 0; i < Math.min(6, data.holes.length); i++) {
      const h = data.holes[i];
      this.gpuFluid.injectHole(h.x, h.y, h.radius, h.state);
    }

    // Copper/Tesla Stitch Welds (inject once on spawn)
    this.tmpActiveIds.clear();
    for (const st of data.stitches) {
      if (st.life <= 0) continue;
      this.tmpActiveIds.add(st.id);
      if (!this.seenStitchIds.has(st.id)) {
        this.seenStitchIds.add(st.id);
        this.gpuFluid.injectStitch(st.x1, st.y1, st.x2, st.y2, st.isTesla);
      }
    }
    for (const id of this.seenStitchIds) {
      if (!this.tmpActiveIds.has(id)) this.seenStitchIds.delete(id);
    }

    // Subtle liquid capillary wakes under moving creatures & bosses
    const maxWakes = Math.min(10, data.enemies.length);
    for (let i = 0; i < maxWakes; i++) {
      const e = data.enemies[i];
      const drain = e.kind === 'meniscus_leech' ? 0.35 : 0.08;
      this.gpuFluid.injectWake(e.x, e.y, e.vx, e.vy, Math.max(0.06, e.radius * 0.95), drain);
    }
    if (data.boss) {
      this.gpuFluid.injectWake(data.boss.x, data.boss.y, 0, 0, 0.16, 0.2);
    }

    // Act 2 Monsoon Observatory: periodic soft raindrop ripples directly on the live GPU liquid!
    if (this.activeActIndex === 2 && !data.isTitleMode) {
      this.monsoonRainAccum += dt;
      if (this.monsoonRainAccum >= 0.62) {
        this.monsoonRainAccum = 0;
        const rAng = Math.random() * Math.PI * 2;
        const rDist = Math.sqrt(Math.random()) * 0.72;
        if (typeof (this.gpuFluid as unknown as { injectRaindrop?: (x: number, y: number, s?: number) => void }).injectRaindrop === 'function') {
          (this.gpuFluid as unknown as { injectRaindrop: (x: number, y: number, s?: number) => void }).injectRaindrop(
            Math.cos(rAng) * rDist,
            Math.sin(rAng) * rDist,
            0.78
          );
        }
      }
    }

    // Step multi-pass WebGL2 ping-pong FBO optical fluid simulation
    const fluidDt = data.hitstopActive ? dt * 0.25 : dt;
    this.gpuFluid.step(fluidDt, data.chamber);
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
    // Synced exact to thinFilmShader.ts silky 5-tap wave height (0.48) & edgeDamp (0.68..0.90)!
    const edgeDamp = 1.0 - THREE.MathUtils.smoothstep(r, 0.68, 0.90);
    const extFluid = data.fluid as ExtendedFluidField;

    let rawWave = 0;
    if (typeof extFluid.sampleWaveHeight === 'function') {
      rawWave = THREE.MathUtils.clamp(extFluid.sampleWaveHeight(ax, ay), -1.0, 1.0) * 0.46;
    } else {
      const w = data.fluid.simWidth;
      const h = data.fluid.simHeight;
      const gx = Math.max(0, Math.min(w - 1, Math.round((ax * 0.5 + 0.5) * (w - 1))));
      const gy = Math.max(0, Math.min(h - 1, Math.round((ay * 0.5 + 0.5) * (h - 1))));
      const rawG = data.fluid.getThicknessData()[(gy * w + gx) * 4 + 1] ?? 0.5;
      rawWave = (rawG - 0.5) * 2.0;
    }
    const waveY = THREE.MathUtils.clamp(rawWave * 0.48, -0.28, 0.32) * edgeDamp;

    const sag = -0.088 * (1 - Math.min(1, r2));
    const rimCurl = THREE.MathUtils.smoothstep(r, 0.82, 1.0) * 0.078;
    const saddleBase = ax * ax - ay * ay;
    const isCat = data.chamber.frameShape === 'catenoid';
    // Synced to chamber_catenoid.glb (0.22 * R * cos(2*theta))!
    const rimSaddle = isCat
      ? 0.22 * ARENA_RADIUS
      : data.chamber.catenoidCurvature * 0.62 * Math.max(0, 1 - Math.max(0, (r - 0.58) / 0.40));

    return waveY + sag + rimCurl + saddleBase * rimSaddle;
  }

  private sampleSurfaceSlope(ax: number, ay: number, data: RenderFrameData): Vec2 {
    const extFluid = data.fluid as ExtendedFluidField;
    if (typeof extFluid.sampleWaveSlope === 'function') {
      return extFluid.sampleWaveSlope(ax, ay);
    }
    const eps = 0.04;
    const hR = this.sampleSurfaceHeight(ax + eps, ay, data);
    const hL = this.sampleSurfaceHeight(ax - eps, ay, data);
    const hU = this.sampleSurfaceHeight(ax, ay + eps, data);
    const hD = this.sampleSurfaceHeight(ax, ay - eps, data);
    return {
      x: (hR - hL) / (2 * eps * ARENA_RADIUS),
      y: (hU - hD) / (2 * eps * ARENA_RADIUS),
    };
  }

  /**
   * Projects soft directional-light-offset 3D shadows through the translucent soap film
   * down onto the deep illuminated condenser basin at y = -1.81m!
   */
  private updateDeepShadows(data: RenderFrameData): void {
    if (!this.deepShadowMesh) return;
    this.vesselPivot.updateMatrixWorld();

    // Key directional light vector (4.8, 9.4, 5.2) -> shadow casts opposite along (-0.51, -0.55) per meter height!
    const projX = -4.8 / 9.4;
    const projZ = -5.2 / 9.4;
    const shadowY = FLOOR_Y + 0.04;
    let cursor = 0;

    const pushShadow = (localX: number, localY: number, localZ: number, radius: number) => {
      if (cursor >= MAX_DEEP_SHADOWS) return;
      this.tmpVec3.set(localX, localY, localZ);
      this.vesselPivot.localToWorld(this.tmpVec3);
      const heightAboveBasin = Math.max(0.25, this.tmpVec3.y - shadowY);
      const sx = this.tmpVec3.x + heightAboveBasin * projX;
      const sz = this.tmpVec3.z + heightAboveBasin * projZ;
      // Soft penumbra spread increases naturally with height above the submerged basin!
      const spread = radius * (1.0 + heightAboveBasin * 0.16);
      this.shadowDummy.position.set(sx, shadowY, sz);
      this.shadowDummy.rotation.set(0, 0, 0);
      this.shadowDummy.scale.set(spread * 2.2, 1, spread * 2.2);
      this.shadowDummy.updateMatrix();
      this.deepShadowMesh!.setMatrixAt(cursor++, this.shadowDummy.matrix);
    };

    // 1. Boss dramatic 3D cast shadow
    if (data.boss && this.activeBossModel && this.activeBossModel.visible) {
      const bp = this.activeBossModel.position;
      pushShadow(bp.x, bp.y + 0.35, bp.z, 0.92);
    }

    // 2. Every living 3D Enemy (matched to 1.55x heroic creature scale!)
    for (const e of data.enemies) {
      const vis = this.enemyVisuals.get(e.id);
      if (!vis) continue;
      const ep = vis.root.position;
      pushShadow(ep.x, ep.y + 0.14, ep.z, Math.max(0.38, e.radius * ARENA_RADIUS * 2.15));
    }

    // 3. Tension Pins, Rotating Sweeper Arm & Dew Orbs
    for (const h of this.hazards) {
      if (h.feature.kind === 'pin') {
        pushShadow(h.root.position.x, h.root.position.y + 0.16, h.root.position.z, 0.24);
      } else if (h.feature.kind === 'rotating_arm') {
        const ang = h.root.rotation.y;
        const armLen = h.feature.radius * ARENA_RADIUS;
        for (const frac of [0.0, 0.45, 0.85]) {
          pushShadow(
            h.root.position.x + Math.cos(-ang) * armLen * frac,
            h.root.position.y + 0.08,
            h.root.position.z + Math.sin(-ang) * armLen * frac,
            frac === 0 ? 0.24 : 0.16
          );
        }
      }
    }
    for (const [, g] of this.dewVisuals) {
      pushShadow(g.position.x, g.position.y + 0.16, g.position.z, 0.18);
    }

    // 4. Floating 3D Soap Bubble Cages casting elevated parallax shadows onto the deep -1.81m basin!
    for (let i = 0; i < this.bubbleSlots.length; i++) {
      const bm = this.bubbleSlots[i].mesh;
      if (!bm.visible) continue;
      pushShadow(bm.position.x, bm.position.y, bm.position.z, Math.max(0.28, bm.scale.x * 0.92));
    }

    // 5. Boss 1 Amber Brood Egg Pods cast shadows
    for (let i = 0; i < this.broodEggSlots.length; i++) {
      const er = this.broodEggSlots[i].root;
      if (!er.visible) continue;
      pushShadow(er.position.x, er.position.y + 0.18, er.position.z, 0.28);
    }

    // 6. Floating 3D Boss Relic Gallery Sculpture cast shadow
    if (this.relicStageGroup.visible && this.relicModel) {
      pushShadow(0, 1.0, 0.12, 0.96);
    }

    // 6. Flying 3D Shatter Shards casting moving mid-air shadows across the deep basin!
    this.shardShadowBuf.length = 0;
    this.shatterSystem.collectShadowCasters(this.shardShadowBuf, 24);
    for (let i = 0; i < this.shardShadowBuf.length; i++) {
      const s = this.shardShadowBuf[i];
      pushShadow(s.x, s.y, s.z, s.radius);
    }

    // Hide unused shadow instances
    for (let i = cursor; i < MAX_DEEP_SHADOWS; i++) {
      this.deepShadowMesh.setMatrixAt(i, this.shadowZeroMat);
    }
    this.deepShadowMesh.instanceMatrix.needsUpdate = true;
  }

  private updateChamberDangerGlow(
    time: number,
    rimDanger: number,
    resonance: number,
    overdrive: number
  ): void {
    if (!this.activeChamberMesh) return;
    const pal = this.getActivePalette();
    const pulse = 0.65 + 0.35 * Math.sin(time * 13.0);
    const goldPulse = 0.78 + 0.22 * Math.sin(time * 9.0);
    this.activeChamberMesh.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const nm = obj.name.toLowerCase();
      if (nm.includes('rim_glow') && obj.material instanceof THREE.MeshStandardMaterial) {
        if (rimDanger > 0.05) {
          obj.material.emissive.setRGB(1.0, 0.20 * (1 - rimDanger), 0.16);
          obj.material.emissiveIntensity = 0.72 + rimDanger * 1.45 * pulse;
        } else if (overdrive > 0.05) {
          obj.material.emissive.setRGB(1.0, 0.78, 0.34);
          obj.material.emissiveIntensity = 0.55 + overdrive * 0.95 * goldPulse;
        } else if (resonance > 0.08) {
          obj.material.emissive.set(pal.rimLight).lerp(this.tmpColor.set('#ffd478'), resonance * 0.85);
          obj.material.emissiveIntensity = 0.18 + resonance * 0.42;
        } else {
          obj.material.emissive.set(pal.rimLight);
          obj.material.emissiveIntensity = 0.18;
        }
      } else if (nm.includes('brass') && obj.material instanceof THREE.MeshStandardMaterial) {
        // Ignites the physical machined champagne-brass collar in liquid gold during Prism Overdrive!
        if (overdrive > 0.04) {
          obj.material.emissive.set('#d99830');
          obj.material.emissiveIntensity = overdrive * 0.58 * goldPulse;
        } else if (resonance > 0.25) {
          obj.material.emissive.set('#966820');
          obj.material.emissiveIntensity = (resonance - 0.25) * 0.24;
        } else {
          obj.material.emissive.set('#000000');
          obj.material.emissiveIntensity = 0.0;
        }
      }
    });
  }

  private updateResonanceBezelRing(
    time: number,
    resonance: number,
    overdrive: number,
    isTitleMode: boolean
  ): void {
    if (!this.resonanceRingMesh || !this.resonanceRingMat) return;
    if (isTitleMode || (resonance < 0.015 && overdrive < 0.015)) {
      this.resonanceRingMesh.visible = false;
      return;
    }
    this.resonanceRingMesh.visible = true;
    this.resonanceRingMat.uniforms.uTime.value = time;
    this.resonanceRingMat.uniforms.uResonance.value = resonance;
    this.resonanceRingMat.uniforms.uOverdrive.value = overdrive;
  }

  /**
   * Upgrades Boss & Enemy GLBs into museum-grade optical sculptures:
   * - High-contrast ceramic/porcelain/jewel Enemy silhouettes (0.1s readability!)
   * - Clearcoated mirror-obsidian & champagne Boss hulls + Boss 5 Relativistic Accretion Disk
   * - Fresnel-refractive dichroic crystal prism shader cores
   */
  private upgradeSculptureMaterials(
    root: THREE.Group,
    deepHex: string,
    edgeHex: string,
    isBoss: boolean,
    enemyKind?: string
  ): THREE.ShaderMaterial[] {
    const coreMats: THREE.ShaderMaterial[] = [];
    const ceramicPal = enemyKind ? (ENEMY_CERAMIC_PALETTES[enemyKind] ?? null) : null;

    root.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const oldMat = child.material;
      if (!(oldMat instanceof THREE.MeshStandardMaterial)) return;
      const nm = child.name.toLowerCase();

      // Boss 5 Blazing White-Gold Relativistic Accretion Disk!
      if (nm.includes('accretion_disk')) {
        const diskMat = new THREE.ShaderMaterial({
          vertexShader: ACCRETION_DISK_VERT,
          fragmentShader: ACCRETION_DISK_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          uniforms: {
            uTime: { value: 0 },
            uFlare: { value: 0 },
          },
        });
        oldMat.dispose();
        child.material = diskMat;
        child.renderOrder = 8;
        coreMats.push(diskMat);
        return;
      }

      const isPrismCore =
        nm === 'core' ||
        nm === 'prism_core' ||
        nm === 'siphon_core' ||
        nm === 'wake_core' ||
        nm === 'lens_core' ||
        nm === 'magma_spines';

      if (isPrismCore) {
        const prismMat = new THREE.ShaderMaterial({
          vertexShader: PRISM_CORE_VERT,
          fragmentShader: PRISM_CORE_FRAG,
          uniforms: {
            uDeepColor: { value: new THREE.Color(deepHex) },
            uEdgeColor: { value: new THREE.Color(edgeHex) },
            uTime: { value: 0 },
            uFlare: { value: 0 },
          },
        });
        oldMat.dispose();
        child.material = prismMat;
        coreMats.push(prismMat);
        return;
      }

      // Boss 5 Event-Horizon Singularity: pitch-black obsidian core + razor silver-white Einstein ring!
      if (nm.includes('singularity')) {
        const singMat = new THREE.ShaderMaterial({
          vertexShader: PRISM_CORE_VERT,
          fragmentShader: SINGULARITY_FRAG,
          depthWrite: true,
          uniforms: {
            uTime: { value: 0 },
            uFlare: { value: 0 },
          },
        });
        oldMat.dispose();
        child.material = singMat;
        child.renderOrder = 9;
        coreMats.push(singMat);
        return;
      }

      // Deep saturated museum-jewel enemy silhouettes with bright gold/platinum rims!
      if (!isBoss && ceramicPal) {
        const isBody =
          nm.includes('body') ||
          nm.includes('carapace') ||
          nm.includes('siphon_shell') ||
          nm.includes('twin_hulls') ||
          nm.includes('shell_upper') ||
          nm.includes('shell_lower');
        const isTrim =
          nm.includes('crest') ||
          nm.includes('gold') ||
          nm.includes('ring_outer') ||
          nm.includes('spinneret_crown');
        const col = new THREE.Color(
          isBody ? ceramicPal.bodyHex : isTrim ? ceramicPal.trimHex : ceramicPal.limbHex
        );
        const phys = new THREE.MeshPhysicalMaterial({
          color: col,
          emissive: new THREE.Color(isBody ? ceramicPal.bodyEmissive : isTrim ? ceramicPal.trimHex : '#000000'),
          emissiveIntensity: isBody ? 0.28 : isTrim ? 0.14 : 0.0,
          metalness: isBody ? ceramicPal.bodyMetalness : isTrim ? 0.94 : ceramicPal.limbMetalness,
          roughness: isBody ? ceramicPal.bodyRoughness : isTrim ? 0.15 : ceramicPal.limbRoughness,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
          iridescence: isBody ? 0.26 : 0.30,
          iridescenceIOR: 1.42,
          envMapIntensity: 0.96,
        });
        oldMat.dispose();
        child.material = phys;
        return;
      }

      const isObsidian =
        nm.includes('body') ||
        nm.includes('carapace') ||
        nm.includes('siphon_shell') ||
        nm.includes('twin_hulls') ||
        nm.includes('void_gem') ||
        nm.includes('furnace_iron') ||
        nm.includes('bellows_copper') ||
        (isBoss && nm.includes('ring_inner'));

      const isChampagneTrim =
        nm.includes('crest_brass') ||
        nm.includes('ring_outer') ||
        nm.includes('gold_bridge');

      const col = isObsidian
        ? new THREE.Color('#090d18')
        : isChampagneTrim
          ? new THREE.Color('#d4ab62')
          : new THREE.Color('#222b3e');

      const phys = new THREE.MeshPhysicalMaterial({
        color: col,
        metalness: 0.92,
        roughness: isObsidian ? 0.13 : isChampagneTrim ? 0.18 : 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: isObsidian ? 0.05 : 0.12,
        iridescence: isObsidian ? 0.36 : 0.24,
        iridescenceIOR: 1.38,
        iridescenceThicknessRange: [280, 400],
        envMapIntensity: isObsidian ? 0.85 : 0.82,
      });
      oldMat.dispose();
      child.material = phys;
    });

    return coreMats;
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
        const dropY = phase < 0.78 ? 1.8 - phase * 0.35 : (1.0 - (phase - 0.78) / 0.22) * 1.5;
        h.extra.position.y = Math.max(0.08, dropY);
        h.extra.rotation.y = data.time * 2.2;
      }
    }
  }

  private updateEnemies(data: RenderFrameData, dt: number): void {
    this.tmpActiveIds.clear();

    for (const e of data.enemies) {
      this.tmpActiveIds.add(e.id);
      let vis = this.enemyVisuals.get(e.id);
      if (!vis) {
        vis = this.createEnemyVisual(e);
        if (!vis) continue;
        this.enemyVisuals.set(e.id, vis);
        this.enemyGroup.add(vis.root);
      }

      const trappedBubble = this.trappedEnemyMap.get(e.id);
      const baseScale = Math.max(0.40, e.radius * ARENA_RADIUS * 2.52);

      if (trappedBubble) {
        // Enemy is caged inside a floating 3D Iridescent Soap Bubble — lift & gently tumble in zero-G!
        const bRadWorld = Math.max(0.26, trappedBubble.radius * ARENA_RADIUS);
        const bSy = this.sampleSurfaceHeight(trappedBubble.x, trappedBubble.y, data);
        const bubbleCenterY = bSy + trappedBubble.altitude + bRadWorld * 0.78;
        const slotIdx = Math.max(0, trappedBubble.trappedEnemyIds.indexOf(e.id));
        const multiCount = Math.max(1, trappedBubble.trappedEnemyIds.length);
        const orbitR = multiCount > 1 ? bRadWorld * 0.34 : 0.0;
        const orbitAng = data.time * 2.2 + (slotIdx / multiCount) * Math.PI * 2;
        const wx = trappedBubble.x * ARENA_RADIUS + Math.cos(orbitAng) * orbitR;
        const wz = -trappedBubble.y * ARENA_RADIUS + Math.sin(orbitAng) * orbitR;
        const floatBob = Math.sin(data.time * 3.8 + e.phase) * 0.05;

        vis.root.position.set(wx, bubbleCenterY + floatBob, wz);
        vis.root.rotation.x = Math.sin(data.time * 2.6 + e.phase) * 0.55;
        vis.root.rotation.z = Math.cos(data.time * 2.1 + e.phase) * 0.48;
        vis.model.rotation.y = data.time * 2.8 + e.phase;
        vis.model.scale.setScalar(baseScale * 0.88);
        vis.wakeMesh.visible = false;
      } else {
        const wx = e.x * ARENA_RADIUS;
        const wz = -e.y * ARENA_RADIUS;
        const sy = this.sampleSurfaceHeight(e.x, e.y, data);
        const slope = this.sampleSurfaceSlope(e.x, e.y, data);
        const spd = Math.hypot(e.vx, e.vy);
        vis.gaitPhase += dt * (7.5 + spd * 24.0);

        const bob = Math.sin(data.time * 5.2 + e.phase) * 0.028;
        vis.root.position.set(wx, sy + 0.032 + bob, wz);
        vis.wakeMesh.visible = true;

        // Wave-surfing 3D pitch & roll: creatures visibly rear up on Gold crests & tilt into craters!
        const pitchWave = THREE.MathUtils.clamp(slope.y * 0.55, -0.34, 0.34);
        const rollWave = THREE.MathUtils.clamp(-slope.x * 0.55, -0.34, 0.34);
        vis.root.rotation.x += (pitchWave - vis.root.rotation.x) * Math.min(1, dt * 10.0);
        vis.root.rotation.z += (rollWave - vis.root.rotation.z) * Math.min(1, dt * 10.0);

        // Scaled up ~1.55x into heroic high-contrast jewel sculptures with instant 0.05s readability!
        vis.model.scale.setScalar(baseScale);

        // Orient cleanly toward movement velocity with dynamic banking (honors ecologyRole: manta | weaver | mimic!)
        const extRole = (e as EnemyEntity & { ecologyRole?: string }).ecologyRole;
        const kindStr = extRole ?? (e.kind as string);
        if (
          kindStr === 'capillary_spider' ||
          kindStr === 'rival_skimmer' ||
          kindStr === 'thermal_mite' ||
          kindStr === 'wave_manta' ||
          kindStr === 'manta' ||
          kindStr === 'silk_weaver' ||
          kindStr === 'weaver'
        ) {
          if (spd > 0.015) {
            const targetYaw = Math.atan2(e.vx, -e.vy);
            vis.model.rotation.y = targetYaw;
          }
          const isManta = kindStr === 'wave_manta' || kindStr === 'manta';
          vis.model.rotation.z = isManta
            ? THREE.MathUtils.clamp(-e.vx * 0.55, -0.42, 0.42)
            : Math.sin(vis.gaitPhase) * (kindStr === 'capillary_spider' ? 0.13 : 0.08);
        } else {
          vis.model.rotation.y = data.time * (kindStr === 'prism_sentinel' ? 1.55 : 0.92) + e.phase;
        }
      }
      const spd = Math.hypot(e.vx, e.vy);
      const extEnemy = e as EnemyEntity & { mimicRevealed?: boolean; state?: string };
      const mimicOpen = Boolean(extEnemy.mimicRevealed || extEnemy.state === 'revealed' || extEnemy.state === 'chasing');

      // Expressive articulated sub-part animation (stepping legs, manta wings, weaver crown, mimic jaws!)
      const stepSin = Math.sin(vis.gaitPhase);
      const stepCos = Math.cos(vis.gaitPhase);
      const mantaFlap = Math.sin(data.time * (5.8 + spd * 6.5) + e.phase) * 0.38;
      vis.model.traverse((child) => {
        if (child.name === 'legs_a') {
          child.position.y = Math.max(0, stepSin) * 0.075;
          child.rotation.x = stepCos * 0.14;
        } else if (child.name === 'legs_b') {
          child.position.y = Math.max(0, -stepSin) * 0.075;
          child.rotation.x = -stepCos * 0.14;
        } else if (child.name === 'legs') {
          child.position.y = Math.sin(vis.gaitPhase) * 0.04;
        } else if (child.name === 'wing_left') {
          child.rotation.z = mantaFlap;
        } else if (child.name === 'wing_right') {
          child.rotation.z = -mantaFlap;
        } else if (child.name === 'spinneret_crown') {
          child.rotation.y = data.time * 3.4 + e.phase;
        } else if (child.name === 'shell_upper') {
          const targetOpen = mimicOpen ? -0.88 : 0.0;
          child.rotation.x += (targetOpen - child.rotation.x) * Math.min(1, dt * 11.0);
          child.position.y = mimicOpen ? 0.12 : 0.0;
        } else if (child.name === 'shell_lower') {
          const targetOpen = mimicOpen ? 0.68 : 0.0;
          child.rotation.x += (targetOpen - child.rotation.x) * Math.min(1, dt * 11.0);
          child.position.y = mimicOpen ? -0.08 : 0.0;
        } else if (child.name === 'jaws_ruby') {
          child.visible = mimicOpen;
          if (mimicOpen) {
            child.scale.setScalar(1.0 + Math.sin(data.time * 16.0 + e.phase) * 0.10);
          }
        } else if (child.name === 'ring_inner') {
          child.rotation.x = data.time * 3.1 + e.phase;
          child.rotation.z = data.time * 2.1;
        } else if (child.name === 'ring_outer') {
          child.rotation.y = -data.time * 1.8;
        } else if (child.name === 'skimmer_blades') {
          child.rotation.y = data.time * 5.8 + e.phase;
        } else if (child.name === 'siphon_shell') {
          const pulse = 1.0 + Math.sin(data.time * 6.5 + e.phase) * 0.12;
          child.scale.set(1.0 + (1.0 - pulse) * 0.35, pulse, 1.0 + (1.0 - pulse) * 0.35);
        } else if (child.name === 'siphon_ribs') {
          child.rotation.y = -data.time * 1.1;
        } else if (
          child.name === 'prism_core' ||
          child.name === 'siphon_core' ||
          child.name === 'wake_core' ||
          child.name === 'lens_core'
        ) {
          const prismPulse = 1.0 + Math.sin(data.time * 7.2 + e.phase) * 0.11;
          child.scale.setScalar(prismPulse);
        }
      });

      // Animate refractive dichroic optical prism cores on every living enemy
      for (const cm of vis.coreMats) {
        cm.uniforms.uTime.value = data.time + e.phase;
        cm.uniforms.uFlare.value = e.stunTimer > 0 ? 0.95 : 0.15 + 0.15 * Math.sin(data.time * 5.2 + e.phase);
      }

      // Subtle liquid-surface capillary wake indentation ring (NO cheap neon stickers!)
      vis.wakeMat.uniforms.uTime.value = data.time + e.phase;
      vis.wakeMat.uniforms.uSpeed.value = Math.min(1.8, spd * 3.2);
      vis.wakeMat.uniforms.uStun.value = e.stunTimer > 0 ? 1.0 : 0.0;
      vis.wakeMat.uniforms.uOpacity.value = 0.88;
    }

    // Remove dead enemy visuals cleanly
    for (const [id, vis] of this.enemyVisuals.entries()) {
      if (!this.tmpActiveIds.has(id)) {
        this.enemyGroup.remove(vis.root);
        this.disposeObject(vis.root);
        this.enemyVisuals.delete(id);
      }
    }
  }

  private createEnemyVisual(enemy: EnemyEntity): EnemyVisual | undefined {
    const extRole = (enemy as EnemyEntity & { ecologyRole?: string }).ecologyRole;
    const kindKey = extRole ?? (enemy.kind as string);
    const key = ENEMY_MODEL_KEYS[kindKey] ?? 'enemy_spider';
    const tpl = this.modelTemplates.get(key) ?? this.modelTemplates.get('enemy_spider');
    if (!tpl) return undefined;

    const root = new THREE.Group();
    const model = this.cloneWithUniqueMaterials(tpl);
    const prismPal = ENEMY_PRISM_COLORS[kindKey] ?? ENEMY_PRISM_COLORS.capillary_spider;
    const coreMats = this.upgradeSculptureMaterials(model, prismPal.deep, prismPal.edge, false, kindKey);
    root.add(model);

    // Crisp physical liquid-surface wake indentation & grounding shadow ring (zero-leak shared unitPlaneGeom!)
    const wakeSpan = Math.max(0.96, enemy.radius * ARENA_RADIUS * 4.85);
    const wakeMat = new THREE.ShaderMaterial({
      vertexShader: RING_AURA_VERT,
      fragmentShader: WAKE_INDENT_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uSpeed: { value: 0 },
        uStun: { value: 0 },
        uOpacity: { value: 0.88 },
      },
    });
    const wakeMesh = new THREE.Mesh(this.unitPlaneGeom, wakeMat);
    wakeMesh.position.y = 0.010;
    wakeMesh.scale.setScalar(wakeSpan);
    wakeMesh.renderOrder = 4;
    root.add(wakeMesh);

    return { kind: enemy.kind, root, model, wakeMesh, wakeMat, coreMats, gaitPhase: enemy.phase };
  }

  /**
   * Animates floating 3D Iridescent Soap Bubble Cages, feeds bubble-lift liquid pedestals to
   * GpuOpticalFluid/thinFilmShader, bursts 36 elevated rainbow crystal shards on pop, and renders
   * the live luminous 3D Lasso loop preview ribbon!
   */
  private updateBubblesAndLasso(data: ExtendedRenderFrameData, dt: number): void {
    this.trappedEnemyMap.clear();
    const bubbles = data.bubbles ?? [];
    const skyPal = this.getActiveSkyPalette();

    this.tmpActiveIds.clear();
    let newestLiftBubble: SoapBubbleCage | null = null;

    for (let i = 0; i < MAX_BUBBLES; i++) {
      const slot = this.bubbleSlots[i];
      const b = bubbles[i];
      if (!b) {
        slot.mesh.visible = false;
        continue;
      }
      this.tmpActiveIds.add(b.id);
      for (let t = 0; t < b.trappedEnemyIds.length; t++) {
        this.trappedEnemyMap.set(b.trappedEnemyIds[t], b);
      }

      const wx = b.x * ARENA_RADIUS;
      const wz = -b.y * ARENA_RADIUS;
      const sy = this.sampleSurfaceHeight(b.x, b.y, data);
      const worldRad = Math.max(0.28, b.radius * ARENA_RADIUS);
      const inflate = Math.min(1.0, Math.sqrt(Math.max(0.05, b.age / 0.24)));
      const hoverBob = Math.sin(data.time * 2.8 + b.id * 1.7) * 0.045;
      const wy = sy + b.altitude + worldRad * 0.78 + hoverBob;

      slot.mesh.visible = true;
      slot.mesh.position.set(wx, wy, wz);
      slot.mesh.scale.setScalar(worldRad * inflate);

      const u = slot.mat.uniforms;
      u.uTime.value = data.time;
      u.uHue.value = b.hue;
      u.uPop.value = b.popping ? 1.0 : 0.0;
      u.uHasTrapped.value = b.trappedEnemyIds.length > 0 ? 1.0 : 0.0;
      u.uBeatPulse.value = this.smoothBeatPulse;
      (u.uSkyTop.value as THREE.Color).copy(skyPal.skyTop);
      (u.uSkyHorizon.value as THREE.Color).copy(skyPal.skyHorizon);

      // Inject concentric lifted liquid crown into GPU optical fluid on freshly inflating bubbles!
      const prev = this.prevBubbleMap.get(b.id);
      if (!prev) {
        this.gpuFluid.injectBubbleLift(b.x, b.y, Math.max(0.16, b.radius), 1.05);
      }
      if (!newestLiftBubble || b.age < newestLiftBubble.age) {
        newestLiftBubble = b;
      }

      // Burst 36 rainbow crystal shards at elevated 3D bubble altitude the exact frame popping starts!
      if (b.popping && (!prev || !prev.popped)) {
        this.tmpColor.setHSL(b.hue % 1.0, 0.92, 0.68);
        this.shatterSystem.spawnShatter(wx, wy, wz, `#${this.tmpColor.getHexString()}`, 36, 1.32, 'rainbow');
        this.gpuFluid.injectChainPop(b.x, b.y, Math.max(0.24, b.radius * 1.45), 1.15);
        if (b.trappedEnemyIds.length > 0) {
          this.triggerCameraPunch(Math.min(0.92, 0.45 + b.trappedEnemyIds.length * 0.18));
        }
      }
      this.prevBubbleMap.set(b.id, {
        wx,
        wy,
        wz,
        hue: b.hue,
        trapped: b.trappedEnemyIds.length,
        popped: b.popping || Boolean(prev?.popped),
      });
    }

    // If a bubble vanished instantaneously (popped on the same tick before popping flag persisted), burst shards!
    for (const [id, info] of this.prevBubbleMap.entries()) {
      if (!this.tmpActiveIds.has(id)) {
        if (!info.popped) {
          this.tmpColor.setHSL(info.hue % 1.0, 0.92, 0.68);
          this.shatterSystem.spawnShatter(info.wx, info.wy, info.wz, `#${this.tmpColor.getHexString()}`, 36, 1.28, 'rainbow');
          if (info.trapped > 0) {
            this.triggerCameraPunch(Math.min(0.88, 0.40 + info.trapped * 0.16));
          }
        }
        this.prevBubbleMap.delete(id);
      }
    }

    // Drive thinFilmShader.ts 3D catenoid liquid pedestal underneath the active floating soap bubble!
    if (this.membraneMat.uniforms.uBubblePos) {
      const bp = this.membraneMat.uniforms.uBubblePos.value as THREE.Vector4;
      if (newestLiftBubble) {
        const pedestalFade = Math.max(0.0, 1.0 - newestLiftBubble.altitude * 0.85);
        bp.set(
          newestLiftBubble.x,
          newestLiftBubble.y,
          Math.max(0.14, newestLiftBubble.radius),
          THREE.MathUtils.clamp(pedestalFade, 0.15, 1.0)
        );
      } else {
        bp.set(0, 0, 0, 0);
      }
    }

    // Render live glowing 3D Lasso loop preview ribbon & feed uLassoGlow golden tension halo (#169)!
    if (this.lassoRibbonMesh && this.lassoRibbonMat && this.lassoRibbonPositions) {
      const pts = data.lassoPreview;
      if (!pts || pts.length < 3 || data.isTitleMode) {
        this.lassoRibbonMesh.visible = false;
        if (this.membraneMat.uniforms.uLassoGlow) {
          (this.membraneMat.uniforms.uLassoGlow.value as THREE.Vector4).set(0, 0, 0, 0);
        }
        if (this.floorMat.uniforms.uLassoGlow) {
          (this.floorMat.uniforms.uLassoGlow.value as THREE.Vector4).set(0, 0, 0, 0);
        }
      } else {
        this.lassoRibbonMesh.visible = true;
        const arr = this.lassoRibbonPositions;
        const lastIdx = pts.length - 1;
        const closeDist = Math.hypot(pts[lastIdx].x - pts[0].x, pts[lastIdx].y - pts[0].y);
        const closing01 = THREE.MathUtils.clamp(1.0 - (closeDist - 0.12) / 0.42, 0, 1);
        const hw = 0.042 + closing01 * 0.022;

        // Compute loop centroid & radius for liquid surface golden tension halo (uLassoGlow)
        let sumX = 0;
        let sumY = 0;
        for (let j = 0; j < pts.length; j++) {
          sumX += pts[j].x;
          sumY += pts[j].y;
        }
        const cxLoop = sumX / pts.length;
        const cyLoop = sumY / pts.length;
        let maxR = 0.12;
        for (let j = 0; j < pts.length; j++) {
          const d = Math.hypot(pts[j].x - cxLoop, pts[j].y - cyLoop);
          if (d > maxR) maxR = d;
        }
        const lg = data.lassoGlow;
        const glowX = lg && lg.strength > 0.01 ? lg.x : cxLoop;
        const glowY = lg && lg.strength > 0.01 ? lg.y : cyLoop;
        const glowR = lg && lg.strength > 0.01 ? Math.min(0.45, Math.max(0.10, lg.radius)) : Math.min(0.45, maxR);
        const glowS = lg && lg.strength > 0.01 ? THREE.MathUtils.clamp(lg.strength, 0, 1) : 0.35 + closing01 * 0.65;
        if (this.membraneMat.uniforms.uLassoGlow) {
          (this.membraneMat.uniforms.uLassoGlow.value as THREE.Vector4).set(glowX, glowY, glowR, glowS);
        }
        if (this.floorMat.uniforms.uLassoGlow) {
          (this.floorMat.uniforms.uLassoGlow.value as THREE.Vector4).set(glowX, glowY, glowR, glowS);
        }
        this.gpuFluid.injectLassoTension(glowX, glowY, glowR, glowS * 0.65);

        for (let k = 0; k <= MAX_LASSO_SEGS; k++) {
          const frac = (k / MAX_LASSO_SEGS) * lastIdx;
          const i0 = Math.min(lastIdx, Math.floor(frac));
          const i1 = Math.min(lastIdx, i0 + 1);
          const f = frac - i0;
          const ax = pts[i0].x + (pts[i1].x - pts[i0].x) * f;
          const ay = pts[i0].y + (pts[i1].y - pts[i0].y) * f;

          const pPrev = pts[Math.max(0, i0 - 1)];
          const pNext = pts[Math.min(lastIdx, i1 + 1)];
          const dx = (pNext.x - pPrev.x) * ARENA_RADIUS;
          const dz = -(pNext.y - pPrev.y) * ARENA_RADIUS;
          const len = Math.max(0.001, Math.hypot(dx, dz));
          const px = -dz / len;
          const pz = dx / len;

          const wx = ax * ARENA_RADIUS;
          const wz = -ay * ARENA_RADIUS;
          const wy = 0.11 + closing01 * 0.04;
          const o = k * 6;
          arr[o] = wx - px * hw;
          arr[o + 1] = wy;
          arr[o + 2] = wz - pz * hw;
          arr[o + 3] = wx + px * hw;
          arr[o + 4] = wy;
          arr[o + 5] = wz + pz * hw;
        }
        (this.lassoRibbonMesh.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
        this.lassoRibbonMat.uniforms.uTime.value = data.time;
        this.lassoRibbonMat.uniforms.uClosing.value = closing01;
        this.lassoRibbonMat.uniforms.uOpacity.value = 0.72 + closing01 * 0.25;
      }
    }
    void dt;
  }

  /**
   * Renders interactive 360-degree spinnable 3D Boss Relic Sculptures suspended in a museum
   * spotlight above the sunlit conservatory when inspecting ATELIER -> RELICS!
   */
  private updateRelicGallery(data: ExtendedRenderFrameData, dt: number): void {
    const rawIdx =
      typeof data.relicPreviewBoss === 'number'
        ? data.relicPreviewBoss
        : this.relicOverrideBoss;
    const validIdx =
      rawIdx !== null && rawIdx >= 0 && rawIdx < BOSS_RELIC_KEYS.length
        ? Math.round(rawIdx)
        : null;

    if (validIdx === null || !data.isTitleMode) {
      this.relicStageGroup.visible = false;
      if (this.relicLight) this.relicLight.intensity = 0;
      return;
    }

    if (this.relicBossIndex !== validIdx || !this.relicModel) {
      if (this.relicModel) {
        this.relicPivot.remove(this.relicModel);
        this.disposeObject(this.relicModel);
        this.relicModel = null;
      }
      const key = BOSS_RELIC_KEYS[validIdx];
      const tpl = this.modelTemplates.get(key);
      if (tpl) {
        const clone = this.cloneWithUniqueMaterials(tpl);
        const pal = BOSS_PRISM_COLORS[key] ?? BOSS_PRISM_COLORS.boss_broodmother;
        const frame = BOSS_RELIC_FRAMING[validIdx] ?? BOSS_RELIC_FRAMING[0];
        this.relicCoreMats = this.upgradeSculptureMaterials(clone, pal.deep, pal.edge, true);
        clone.scale.setScalar(frame.scale);
        // Offset model vertically inside relicPivot so true 3D geometric center sits at (0,0,0)!
        clone.position.set(0, -frame.centerY * frame.scale, 0);
        this.relicPivot.add(clone);
        this.relicModel = clone;
        this.relicBossIndex = validIdx;
        if (this.relicHaloMat) {
          this.relicHaloMat.uniforms.uColor.value.set(pal.edge);
        }
      }
    }

    this.relicStageGroup.visible = true;
    if (this.relicLight) this.relicLight.intensity = 1.95;
    const bob = Math.sin(data.time * 1.9) * 0.065;

    const extYaw = data.relicOrbit ? data.relicOrbit.yaw : this.relicYaw;
    const extPitch = data.relicOrbit ? data.relicOrbit.pitch : this.relicPitch;

    this.relicPivot.position.y = bob;
    this.relicPivot.rotation.y = extYaw + data.time * 0.42;
    this.relicPivot.rotation.x = THREE.MathUtils.clamp(extPitch, -0.78, 0.78);

    if (this.relicModel) {
      this.relicModel.traverse((child) => {
        if (child.name === 'ring_outer') {
          child.rotation.y = data.time * 0.95;
        } else if (child.name === 'ring_inner') {
          child.rotation.x = data.time * 1.35;
          child.rotation.z = -data.time * 0.95;
        } else if (child.name === 'accretion_disk') {
          child.rotation.x = 0.28 + Math.sin(data.time * 0.8) * 0.05;
          child.rotation.z = -0.18;
          child.rotation.y = data.time * 1.75;
        }
      });
      for (const cm of this.relicCoreMats) {
        cm.uniforms.uTime.value = data.time;
        cm.uniforms.uFlare.value = 0.25 + 0.18 * Math.sin(data.time * 2.6) + this.smoothBeatPulse * 0.35;
      }
    }

    if (this.relicPedestalRing) {
      this.relicPedestalRing.rotation.z = data.time * 0.32;
    }
    if (this.relicHaloMat) {
      this.relicHaloMat.uniforms.uTime.value = data.time;
      this.relicHaloMat.uniforms.uOpacity.value = 0.56 + this.smoothBeatPulse * 0.24;
    }
    void dt;
  }

  /**
   * Milestone 2 Showstopping 3D Spectacles:
   * - Silk Weaver taut golden 3D filaments + fluid tension crease (#149)
   * - Boss 2 Helios sweeping volumetric 3D golden solar-lens beams
   * - Boss 4 Rival Sovereign sculpted 3D amethyst-gold calligraphy nib + violet ribbon + fluid ink (#149)
   * - Boss 5 Phase 3 relativistic event-horizon vortex + outer obsidian bezel fracture/levitation
   * - Act 3 Borealis rotating translucent crystal prism gates
   */
  private updateMilestone2Spectacles(data: ExtendedRenderFrameData, dt: number): void {
    // 1. Silk Weaver Taut Golden 3D Filaments + fluid tension crease
    const filaments = data.silkFilaments ?? [];
    for (let i = 0; i < MAX_SILK_FILAMENTS; i++) {
      const slot = this.silkFilamentRibbons[i];
      const f = filaments[i];
      if (!f || data.isTitleMode) {
        slot.mesh.visible = false;
        continue;
      }
      slot.mesh.visible = true;
      const cut = THREE.MathUtils.clamp(f.cutProgress, 0, 1);
      slot.mat.color.set(cut > 0.25 ? '#ffffff' : '#ffe278');
      slot.mat.opacity = 0.88 - cut * 0.35;

      this.gpuFluid.injectSilkCrease(f.x1, f.y1, f.x2, f.y2, 0.85);

      const x1 = f.x1 * ARENA_RADIUS;
      const z1 = -f.y1 * ARENA_RADIUS;
      const x2 = f.x2 * ARENA_RADIUS;
      const z2 = -f.y2 * ARENA_RADIUS;
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      const px = -dz / len;
      const pz = dx / len;

      const segs = 14;
      const arr = slot.positions;
      const vib = (0.018 + cut * 0.075) * Math.sin(data.time * 48.0 + f.id * 2.1);
      const baseHw = 0.032 + cut * 0.025;
      for (let k = 0; k <= segs; k++) {
        const t = k / segs;
        const env = Math.sin(t * Math.PI);
        const cx = x1 + dx * t + px * vib * env;
        const cy = 0.08 + env * 0.14;
        const cz = z1 + dz * t + pz * vib * env;
        const hw = baseHw * (0.45 + 0.55 * env);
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

    // 2. Boss 2 Helios Rotating 3D Volumetric Golden Solar-Lens Beams (crossed H+V luminous fins!)
    const beams = data.solarBeams ?? [];
    const bx = data.boss ? data.boss.x * ARENA_RADIUS : 0;
    const bz = data.boss ? -data.boss.y * ARENA_RADIUS : 0;
    const bSy = data.boss ? this.sampleSurfaceHeight(data.boss.x, data.boss.y, data) : 0;
    for (let i = 0; i < MAX_SOLAR_BEAMS; i++) {
      const slot = this.solarBeamSlots[i];
      const bm = beams[i];
      if (!bm || bm.intensity <= 0.01 || data.isTitleMode) {
        slot.group.visible = false;
        continue;
      }
      slot.group.visible = true;
      slot.group.position.set(bx, bSy + 0.24, bz);
      slot.group.rotation.y = bm.angle;
      const wScale = Math.max(0.55, bm.width * 4.2);
      slot.group.scale.set(1.0, 1.0, wScale);
      slot.mat.uniforms.uTime.value = data.time;
      slot.mat.uniforms.uIntensity.value = THREE.MathUtils.clamp(bm.intensity * 1.15, 0, 1.25);
    }

    // 3. Boss 4 Rival Sovereign Sculpted 3D Amethyst-Gold Calligraphy Nib + Electric Royal-Violet Halo & Trail
    const rs = data.rivalStylus;
    if (rs && rs.active && !data.isTitleMode) {
      const rx = rs.x * ARENA_RADIUS;
      const rz = -rs.y * ARENA_RADIUS;
      const rSy = this.sampleSurfaceHeight(rs.x, rs.y, data);
      this.rivalNibGroup.visible = true;
      this.rivalNibGroup.position.set(rx, rSy + 0.52 + Math.sin(data.time * 6.5) * 0.04, rz);
      this.rivalNibGroup.rotation.z = THREE.MathUtils.clamp(-rs.vx * 0.45, -0.35, 0.35);
      this.rivalNibGroup.rotation.x = THREE.MathUtils.clamp(rs.vy * 0.45, -0.35, 0.35);
      this.rivalNibGroup.rotation.y = data.time * 2.2;
      if (this.rivalNibMat) {
        this.rivalNibMat.uniforms.uTime.value = data.time;
        this.rivalNibMat.uniforms.uFlare.value = 0.72 + this.smoothBeatPulse * 0.45;
      }
      if (this.rivalHaloMesh && this.rivalHaloMat) {
        this.rivalHaloMesh.visible = true;
        this.rivalHaloMesh.position.set(rx, rSy + 0.09, rz);
        this.rivalHaloMat.uniforms.uTime.value = data.time;
        this.rivalHaloMat.uniforms.uOpacity.value = 0.84 + this.smoothBeatPulse * 0.16;
      }

      // Inject electric royal-violet counter-surfactant ink ridge into GpuOpticalFluid + thinFilmShader (#149)!
      this.gpuFluid.injectRivalStylus(rs.x, rs.y, rs.vx, rs.vy, 1.0);
      if (this.membraneMat.uniforms.uRivalPos) {
        (this.membraneMat.uniforms.uRivalPos.value as THREE.Vector4).set(rs.x, rs.y, 0.18, 1.0);
      }

      // Render glowing electric royal-violet 3D calligraphy ribbon along rs.trail
      if (this.rivalTrailMesh && this.rivalTrailMat && this.rivalTrailPositions && rs.trail.length >= 2) {
        this.rivalTrailMesh.visible = true;
        const pts = rs.trail;
        const lastIdx = pts.length - 1;
        const arr = this.rivalTrailPositions;
        for (let k = 0; k <= MAX_RIVAL_TRAIL_SEGS; k++) {
          const frac = (k / MAX_RIVAL_TRAIL_SEGS) * lastIdx;
          const i0 = Math.min(lastIdx, Math.floor(frac));
          const i1 = Math.min(lastIdx, i0 + 1);
          const f = frac - i0;
          const ax = pts[i0].x + (pts[i1].x - pts[i0].x) * f;
          const ay = pts[i0].y + (pts[i1].y - pts[i0].y) * f;
          const pPrev = pts[Math.max(0, i0 - 1)];
          const pNext = pts[Math.min(lastIdx, i1 + 1)];
          const dx = (pNext.x - pPrev.x) * ARENA_RADIUS;
          const dz = -(pNext.y - pPrev.y) * ARENA_RADIUS;
          const len = Math.max(0.001, Math.hypot(dx, dz));
          const px = -dz / len;
          const pz = dx / len;
          const wx = ax * ARENA_RADIUS;
          const wz = -ay * ARENA_RADIUS;
          const hw = 0.088 * (0.38 + 0.62 * (k / MAX_RIVAL_TRAIL_SEGS));
          const o = k * 6;
          arr[o] = wx - px * hw;
          arr[o + 1] = 0.11;
          arr[o + 2] = wz - pz * hw;
          arr[o + 3] = wx + px * hw;
          arr[o + 4] = 0.11;
          arr[o + 5] = wz + pz * hw;
        }
        (this.rivalTrailMesh.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
        this.rivalTrailMat.uniforms.uTime.value = data.time;
        this.rivalTrailMat.uniforms.uOpacity.value = 0.94;
      } else if (this.rivalTrailMesh) {
        this.rivalTrailMesh.visible = false;
      }
    } else {
      this.rivalNibGroup.visible = false;
      if (this.rivalHaloMesh) this.rivalHaloMesh.visible = false;
      if (this.rivalTrailMesh) this.rivalTrailMesh.visible = false;
      if (this.membraneMat.uniforms.uRivalPos) {
        (this.membraneMat.uniforms.uRivalPos.value as THREE.Vector4).set(0, 0, 0, 0);
      }
    }

    // 4. Boss 5 Phase 3 Relativistic Event-Horizon Swirl (#149) + Outer Obsidian Bezel Fracture/Levitation!
    const effBossPhase = typeof data.bossPhase === 'number' ? data.bossPhase : (data.boss ? data.boss.phaseIndex : 0);
    const isBoss5Phase3 =
      !data.isTitleMode &&
      data.boss !== null &&
      this.activeActIndex === 5 &&
      effBossPhase >= 2;
    const targetVortex = isBoss5Phase3 ? 1.0 : 0.0;
    this.smoothVortexSpin += (targetVortex - this.smoothVortexSpin) * Math.min(1, dt * 3.5);
    this.gpuFluid.setVortexSpin(
      this.smoothVortexSpin,
      data.boss ? data.boss.x : 0,
      data.boss ? data.boss.y : 0
    );
    if (this.membraneMat.uniforms.uVortexSpin) {
      this.membraneMat.uniforms.uVortexSpin.value = this.smoothVortexSpin;
    }
    if (this.floorMat.uniforms.uVortexSpin) {
      this.floorMat.uniforms.uVortexSpin.value = this.smoothVortexSpin;
    }
    if (this.activeChamberMesh) {
      this.activeChamberMesh.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const nm = child.name.toLowerCase();
        if (nm.includes('obsidian_armor') || nm.includes('brass')) {
          if (this.smoothVortexSpin > 0.01) {
            const lift = this.smoothVortexSpin * (0.042 + 0.016 * Math.sin(data.time * 3.2));
            const expand = 1.0 + this.smoothVortexSpin * 0.032;
            child.position.y = lift;
            child.scale.set(expand, 1.0, expand);
          } else if (child.position.y !== 0 || child.scale.x !== 1) {
            child.position.y = 0;
            child.scale.set(1, 1, 1);
          }
        }
      });
    }

    // 5. Act 3 Borealis Sliding Translucent Crystal Prism Gates (gateAngle)
    if (this.activeActIndex === 3 && !data.isTitleMode && typeof data.gateAngle === 'number') {
      this.act3GateGroup.visible = true;
      this.act3GateGroup.rotation.y = data.gateAngle;
      if (this.act3GateMat) {
        this.act3GateMat.uniforms.uTime.value = data.time;
        this.act3GateMat.uniforms.uFlare.value = 0.35 + this.smoothBeatPulse * 0.45;
      }
    } else {
      this.act3GateGroup.visible = false;
    }

    // 6. Airborne Bubble-to-Bubble Prismatic Chain Arcs (CHAIN CAGE xN!)
    const chainArcs = data.bubbleChainArcs ?? [];
    for (let i = 0; i < MAX_BUBBLE_CHAINS; i++) {
      const slot = this.bubbleChainRibbons[i];
      const arc = chainArcs[i];
      if (!arc || arc.life <= 0.01 || data.isTitleMode) {
        slot.mesh.visible = false;
        continue;
      }
      slot.mesh.visible = true;
      const alpha = THREE.MathUtils.clamp(arc.life * 2.4, 0, 1);
      slot.mat.opacity = alpha;
      slot.mat.color.setHSL((data.time * 0.8 + i * 0.19) % 1.0, 0.92, 0.72);

      const x1 = arc.x1 * ARENA_RADIUS;
      const y1 = Math.max(0.28, arc.z1 + 0.34);
      const z1 = -arc.y1 * ARENA_RADIUS;
      const x2 = arc.x2 * ARENA_RADIUS;
      const y2 = Math.max(0.28, arc.z2 + 0.34);
      const z2 = -arc.y2 * ARENA_RADIUS;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dz = z2 - z1;
      const hLen = Math.max(0.01, Math.hypot(dx, dz));
      const px = -dz / hLen;
      const pz = dx / hLen;

      const segs = 12;
      const arr = slot.positions;
      for (let k = 0; k <= segs; k++) {
        const t = k / segs;
        const env = Math.sin(t * Math.PI);
        const jag = (Math.sin(k * 11.3 + data.time * 68.0 + i * 2.7) * 0.65 + Math.cos(k * 19.1 - data.time * 82.0) * 0.35) * 0.14 * env;
        const cx = x1 + dx * t + px * jag;
        const cy = y1 + dy * t + env * 0.24 + Math.abs(jag) * 0.35;
        const cz = z1 + dz * t + pz * jag;
        const hw = (0.044 + 0.025 * env) * alpha;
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

    // 7. Boss 1 Broodmother Sculpted Translucent Amber-Gold Crystalline Egg Pods (BROOD CRUSH!)
    const eggs = data.broodEggs ?? [];
    this.tmpActiveIds.clear();
    for (let i = 0; i < MAX_BROOD_EGGS; i++) {
      const slot = this.broodEggSlots[i];
      const eg = eggs[i];
      if (!eg || data.isTitleMode) {
        slot.root.visible = false;
        continue;
      }
      this.tmpActiveIds.add(eg.id);
      const wx = eg.x * ARENA_RADIUS;
      const wz = -eg.y * ARENA_RADIUS;
      const sy = this.sampleSurfaceHeight(eg.x, eg.y, data);
      slot.root.visible = true;
      slot.root.position.set(wx, sy + 0.02, wz);
      slot.root.rotation.y = data.time * (0.9 + eg.progress * 1.4) + eg.id;
      const scale = 0.92 + eg.progress * 0.34;
      slot.root.scale.setScalar(scale);
      slot.mat.uniforms.uTime.value = data.time;
      slot.mat.uniforms.uProgress.value = THREE.MathUtils.clamp(eg.progress, 0, 1);
      this.gpuFluid.injectBroodEggDimple(eg.x, eg.y, eg.progress);
      this.prevBroodEggMap.set(eg.id, { ax: eg.x, ay: eg.y, wx, wy: sy + 0.22, wz, progress: eg.progress });
    }
    for (const [id, info] of this.prevBroodEggMap.entries()) {
      if (!this.tmpActiveIds.has(id)) {
        if (!data.isTitleMode && info.progress < 0.96) {
          this.shatterSystem.spawnShatter(info.wx, info.wy, info.wz, '#ffb838', 26, 1.25, true);
          this.gpuFluid.injectBroodCrush(info.ax, info.ay);
          this.triggerCameraPunch(0.45);
        }
        this.prevBroodEggMap.delete(id);
      }
    }

    // 8. Boss 3 Glassblower's Lung 3D Lifted Molten-Gold -> Icy-Cyan Thermal Glass Shock Ring (THERMAL QUENCH!)
    const tr = data.thermalRing;
    if (this.thermalRingMesh && this.thermalRingMat) {
      if (tr && tr.intensity > 0.01 && !data.isTitleMode) {
        this.thermalRingMesh.visible = true;
        const rWorld = Math.max(0.24, tr.radius * ARENA_RADIUS);
        const tSy = data.boss ? this.sampleSurfaceHeight(data.boss.x, data.boss.y, data) : 0;
        this.thermalRingMesh.position.set(bx, tSy + 0.14 + tr.intensity * 0.12, bz);
        this.thermalRingMesh.scale.set(rWorld, 1.0 + tr.intensity * 0.55, rWorld);
        this.thermalRingMat.uniforms.uTime.value = data.time;
        this.thermalRingMat.uniforms.uIntensity.value = THREE.MathUtils.clamp(tr.intensity, 0, 1.2);
        this.thermalRingMat.uniforms.uInhaling.value = tr.inhaling ? 1.0 : 0.0;
        // Sympathetic deep basin illumination + thinFilm/caustics uThermalRing + GPU fluid wave (#186)
        if (!tr.inhaling) {
          this.underLight.color.set('#ff9238');
          this.underLight.intensity = 1.45;
        }
        if (this.membraneMat.uniforms.uThermalRing) {
          (this.membraneMat.uniforms.uThermalRing.value as THREE.Vector4).set(
            tr.radius,
            tr.intensity,
            tr.inhaling ? 1.0 : 0.0,
            0
          );
        }
        if (this.floorMat.uniforms.uThermalRing) {
          (this.floorMat.uniforms.uThermalRing.value as THREE.Vector4).set(
            tr.radius,
            tr.intensity,
            tr.inhaling ? 1.0 : 0.0,
            0
          );
        }
        this.gpuFluid.injectThermalPulse(tr.radius, tr.inhaling, tr.intensity);
      } else {
        this.thermalRingMesh.visible = false;
        if (this.membraneMat.uniforms.uThermalRing) {
          (this.membraneMat.uniforms.uThermalRing.value as THREE.Vector4).set(0, 0, 0, 0);
        }
        if (this.floorMat.uniforms.uThermalRing) {
          (this.floorMat.uniforms.uThermalRing.value as THREE.Vector4).set(0, 0, 0, 0);
        }
      }
    }
  }

  private updateDews(data: RenderFrameData): void {
    this.tmpActiveIds.clear();
    const tpl = this.modelTemplates.get('dew_orb');

    for (const dew of data.dews) {
      this.tmpActiveIds.add(dew.id);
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
      const bob = Math.sin(data.time * 4.5 + dew.id) * 0.04;
      group.position.set(wx, sy + 0.02, wz);
      const orbChild = group.children[0];
      if (orbChild) {
        orbChild.position.y = 0.16 + bob;
        orbChild.rotation.y = data.time * 2.1 + dew.id;
      }
      const lifeFade = Math.min(1, dew.life / 0.8);
      group.scale.setScalar(0.22 * (0.72 + 0.28 * lifeFade));
    }

    for (const [id, group] of this.dewVisuals.entries()) {
      if (!this.tmpActiveIds.has(id)) {
        this.dewGroup.remove(group);
        this.disposeObject(group);
        this.dewVisuals.delete(id);
      }
    }
  }

  private createDewVisual(dew: DewEntity, tpl: THREE.Group): THREE.Group {
    const root = new THREE.Group();
    const clone = this.cloneWithUniqueMaterials(tpl);
    const dewColors =
      dew.targetBand === 'emerald'
        ? { deep: '#062b22', edge: '#34e8be' }
        : dew.targetBand === 'magenta'
          ? { deep: '#2b0726', edge: '#f062d8' }
          : { deep: '#2b1b04', edge: '#ffd670' };
    clone.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.name === 'dew_core' && obj.material instanceof THREE.MeshStandardMaterial) {
        const prismMat = new THREE.ShaderMaterial({
          vertexShader: PRISM_CORE_VERT,
          fragmentShader: PRISM_CORE_FRAG,
          uniforms: {
            uDeepColor: { value: new THREE.Color(dewColors.deep) },
            uEdgeColor: { value: new THREE.Color(dewColors.edge) },
            uTime: { value: dew.id * 1.3 },
            uFlare: { value: 0.35 },
          },
        });
        obj.material.dispose();
        obj.material = prismMat;
      }
    });
    clone.position.y = 0.16;
    root.add(clone);

    const shadowMesh = new THREE.Mesh(this.unitPlaneGeom, this.contactShadowMat);
    shadowMesh.position.y = 0.01;
    shadowMesh.scale.setScalar(2.6);
    shadowMesh.renderOrder = 4;
    root.add(shadowMesh);

    return root;
  }

  private updateBoss(data: RenderFrameData, dt: number): void {
    const boss = data.boss;
    if (!boss) {
      if (this.activeBossModel) this.activeBossModel.visible = false;
      if (this.bossAuraRing) this.bossAuraRing.visible = false;
      if (this.bossShadowRing) this.bossShadowRing.visible = false;
      this.bossArmorGroup.visible = false;
      this.lastBossPhase = -1;
      for (const r of this.silkRibbons) r.mesh.visible = false;
      return;
    }

    if (this.activeBossModelKey !== boss.def.modelKey || !this.activeBossModel) {
      if (this.activeBossModel) {
        this.bossGroup.remove(this.activeBossModel);
        this.disposeObject(this.activeBossModel);
      }
      const tpl = this.modelTemplates.get(boss.def.modelKey);
      if (tpl) {
        const clone = this.cloneWithUniqueMaterials(tpl);
        const pal = BOSS_PRISM_COLORS[boss.def.modelKey] ?? BOSS_PRISM_COLORS.boss_broodmother;
        this.activeBossCoreMats = this.upgradeSculptureMaterials(clone, pal.deep, pal.edge, true);
        if (this.bossArmorMat) {
          this.bossArmorMat.uniforms.uDeepColor.value.set(pal.deep);
          this.bossArmorMat.uniforms.uEdgeColor.value.set(pal.edge);
        }
        this.bossGroup.add(clone);
        this.activeBossModel = clone;
        this.activeBossModelKey = boss.def.modelKey;
        this.lastBossPhase = boss.phaseIndex;
      }
    }

    const wx = boss.x * ARENA_RADIUS;
    const wz = -boss.y * ARENA_RADIUS;
    const sy = this.sampleSurfaceHeight(boss.x, boss.y, data);
    const bSlope = this.sampleSurfaceSlope(boss.x, boss.y, data);
    const phaseSpeed = 1 + boss.phaseIndex * 0.55;
    // Telegraph flare ramps brightly during final 0.85s before boss attack!
    const telegraphFlare = boss.attackTimer < 0.85 ? 1.0 - Math.max(0, boss.attackTimer) / 0.85 : 0.0;
    const totalFlare = Math.min(1.2, boss.hitFlash * 1.15 + telegraphFlare * 0.85);

    if (this.activeBossModel) {
      this.activeBossModel.visible = true;
      this.activeBossModel.position.set(wx, sy + 0.08 + Math.sin(data.time * 2.4) * 0.055, wz);
      this.activeBossModel.scale.setScalar(0.74);
      this.activeBossModel.rotation.y = boss.angle;
      // Boss visibly pitches & rolls on giant 3D wave swells!
      this.activeBossModel.rotation.x = THREE.MathUtils.clamp(bSlope.y * 0.35, -0.22, 0.22);
      this.activeBossModel.rotation.z = THREE.MathUtils.clamp(-bSlope.x * 0.35, -0.22, 0.22);

      const flash = boss.hitFlash;
      this.activeBossModel.traverse((child) => {
        if (child.name === 'ring_outer') {
          child.rotation.y = data.time * (0.9 + telegraphFlare * 1.4) * phaseSpeed;
        } else if (child.name === 'ring_inner') {
          child.rotation.x = data.time * (1.4 + telegraphFlare * 1.6) * phaseSpeed;
          child.rotation.z = -data.time * 1.1 * phaseSpeed;
        } else if (child.name === 'accretion_disk') {
          // Majestic relativistic tilt & Keplerian rotation around Boss 5's Event Horizon!
          child.rotation.x = 0.28 + Math.sin(data.time * 0.9) * 0.06;
          child.rotation.z = -0.18 + Math.cos(data.time * 0.7) * 0.05;
          child.rotation.y = data.time * (1.8 + telegraphFlare * 1.5);
        }
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshPhysicalMaterial) {
          const isTrim = child.name === 'ring_outer' || child.name === 'crest_brass';
          if (flash > 0.02 && isTrim) {
            child.material.emissive.set('#ff9a52');
            child.material.emissiveIntensity = flash * 0.45;
          } else if (telegraphFlare > 0.15 && isTrim) {
            child.material.emissive.set('#d98438');
            child.material.emissiveIntensity = telegraphFlare * 0.38;
          } else {
            child.material.emissive.set('#000000');
            child.material.emissiveIntensity = 0.0;
          }
        }
      });

      for (const cm of this.activeBossCoreMats) {
        cm.uniforms.uTime.value = data.time;
        cm.uniforms.uFlare.value = totalFlare;
      }

      // 6 Orbiting Crystal Armor Nodes — visibly shatter 2 nodes into flying 3D shards per phase break!
      const intactCount = Math.max(2, 6 - boss.phaseIndex * 2);
      const pal = BOSS_PRISM_COLORS[boss.def.modelKey] ?? BOSS_PRISM_COLORS.boss_broodmother;
      if (this.lastBossPhase >= 0 && boss.phaseIndex > this.lastBossPhase) {
        const prevIntact = Math.max(2, 6 - this.lastBossPhase * 2);
        for (let k = intactCount; k < prevIntact; k++) {
          const node = this.bossArmorNodes[k];
          if (node) {
            this.shatterSystem.spawnShatter(
              wx + node.position.x,
              sy + 0.45 + node.position.y,
              wz + node.position.z,
              pal.edge,
              22,
              1.35
            );
          }
        }
        this.triggerCameraPunch(0.88);
      }
      this.lastBossPhase = boss.phaseIndex;

      this.bossArmorGroup.visible = true;
      this.bossArmorGroup.position.set(wx, sy + 0.42, wz);
      if (this.bossArmorMat) {
        this.bossArmorMat.uniforms.uTime.value = data.time;
        this.bossArmorMat.uniforms.uFlare.value = Math.min(1.0, totalFlare * 0.85 + 0.25);
      }
      const orbitR = 0.92 + telegraphFlare * 0.14;
      for (let i = 0; i < this.bossArmorNodes.length; i++) {
        const node = this.bossArmorNodes[i];
        const alive = i < intactCount;
        node.visible = alive;
        if (!alive) continue;
        const baseAng = (i / intactCount) * Math.PI * 2 + data.time * (1.25 * phaseSpeed);
        const tiltWave = Math.sin(baseAng * 2.0 + data.time * 2.1) * 0.18;
        node.position.set(Math.cos(baseAng) * orbitR, tiltWave, Math.sin(baseAng) * orbitR);
        node.rotation.set(data.time * 1.8 + i, baseAng, data.time * 1.4);
        node.scale.setScalar(0.95 + telegraphFlare * 0.24);
      }
    }

    if (this.bossShadowRing) {
      this.bossShadowRing.visible = true;
      this.bossShadowRing.position.set(wx, sy + 0.025, wz);
      const shadowScale = 1.42 + boss.phaseIndex * 0.16;
      this.bossShadowRing.scale.setScalar(shadowScale);
    }

    if (this.bossAuraRing && this.bossAuraMat) {
      this.bossAuraRing.visible = true;
      this.bossAuraRing.position.set(wx, sy + 0.048, wz);
      const auraScale = 1.24 + boss.phaseIndex * 0.18 + telegraphFlare * 0.18 + Math.sin(data.time * 5.0) * 0.04;
      this.bossAuraRing.scale.setScalar(auraScale);
      this.bossAuraMat.uniforms.uTime.value = data.time;
      this.bossAuraMat.uniforms.uOpacity.value = 0.42 + telegraphFlare * 0.46 + boss.hitFlash * 0.3;
      this.bossAuraMat.uniforms.uColor.value.set(
        boss.hitFlash > 0.1
          ? '#fff0d0'
          : telegraphFlare > 0.25
            ? '#ff4d72'
            : boss.phaseIndex === 2
              ? '#ff4266'
              : '#c9b082'
      );
    }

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

  private updateOnboardingGuide(data: ExtendedRenderFrameData, dt: number): void {
    // 1. Act 1 Urgent Overgrown Hole Pulsing Crimson-Gold Danger Warning Ring (urgentHolePos)
    if (this.urgentHoleRing && this.urgentHoleMat) {
      const uh = data.urgentHolePos;
      if (uh && !data.isTitleMode) {
        const sy = this.sampleSurfaceHeight(uh.x, uh.y, data);
        const pulse = 0.5 + 0.5 * Math.sin(data.time * 12.0);
        this.urgentHoleRing.visible = true;
        this.urgentHoleRing.position.set(uh.x * ARENA_RADIUS, sy + 0.11, -uh.y * ARENA_RADIUS);
        this.urgentHoleRing.scale.setScalar(1.18 + pulse * 0.38);
        this.urgentHoleMat.uniforms.uTime.value = data.time * 2.2;
        this.urgentHoleMat.uniforms.uOpacity.value = 0.68 + pulse * 0.30;
        this.urgentHoleMat.uniforms.uColor.value.set(pulse > 0.55 ? '#ff3444' : '#ffd25a');
      } else {
        this.urgentHoleRing.visible = false;
      }
    }

    if (!this.guideArcMesh || !this.guideArcMat || !this.guideCometRing || !this.guideCometMat) return;

    const og = data.onboardingGuide;
    const step = data.onboardingStep;
    const hasRichGuide = Boolean(og && !data.isTitleMode);
    const hasLegacyGuide = !hasRichGuide && typeof step === 'number' && step < 4 && !data.isTitleMode;
    const shouldShow = hasRichGuide || hasLegacyGuide;
    const targetFade = shouldShow ? 1 : 0;
    this.guideFade += (targetFade - this.guideFade) * Math.min(1, dt * 8.0);

    if (this.guideFade < 0.01) {
      this.guideArcMesh.visible = false;
      this.guideCometRing.visible = false;
      if (this.guideRippleRing2) this.guideRippleRing2.visible = false;
      if (this.guideFingerCollar) this.guideFingerCollar.visible = false;
      if (this.guideFingerOrb) this.guideFingerOrb.visible = false;
      if (this.guideChevronShadow) this.guideChevronShadow.visible = false;
      if (this.guideChevronMesh) this.guideChevronMesh.visible = false;
      return;
    }

    // Resolve normalized gestureType + anchor coordinates from rich OnboardingGuideOverlay (or legacy fallback)
    const gestureType: 'drag' | 'watch' | 'swipe' | 'circle' | 'tap' = og
      ? og.gestureType
      : step === 0
        ? 'drag'
        : step === 1
          ? 'watch'
          : step === 2
            ? 'swipe'
            : 'tap';
    const fromPt = og ? og.from : (data.onboardingTarget ?? { x: -0.44, y: -0.06 });
    const toPt = og ? og.to : (data.onboardingPathEnd ?? { x: 0.44, y: 0.08 });
    const circleRad = Math.max(0.18, Math.min(0.58, og?.radius ?? 0.34));

    if (gestureType === 'drag' || gestureType === 'swipe' || gestureType === 'circle') {
      const nextMode: 'curve' | 'line' | 'circle' =
        gestureType === 'circle' ? 'circle' : gestureType === 'swipe' ? 'line' : 'curve';
      const needsRebuild =
        this.guideMode !== nextMode ||
        Math.hypot(fromPt.x - this.guideStart.x, fromPt.y - this.guideStart.y) > 0.008 ||
        Math.hypot(toPt.x - this.guideEnd.x, toPt.y - this.guideEnd.y) > 0.008 ||
        Math.abs(circleRad - this.guideRadius) > 0.008;
      if (needsRebuild) {
        this.guideMode = nextMode;
        this.guideStart = { x: fromPt.x, y: fromPt.y };
        this.guideEnd = { x: toPt.x, y: toPt.y };
        this.guideRadius = circleRad;
        this.rebuildGuideArcGeometry();
      }

      const isSwipe = gestureType === 'swipe';
      const isCircle = gestureType === 'circle';
      // Saturated high-contrast electric-gold & electric-cyan (pops over bright Act 1 sunlight!)
      const baseHex = isSwipe ? '#1ef4ff' : isCircle ? '#ffd43b' : '#ffe14a';
      const hotHex = isSwipe ? '#d8ffff' : '#fff8c4';

      this.guideArcMesh.visible = true;
      this.guideCometRing.visible = true;
      if (this.guideRippleRing2) this.guideRippleRing2.visible = false;

      this.guideArcMat.uniforms.uBaseColor.value.set(baseHex);
      this.guideArcMat.uniforms.uHotColor.value.set(hotHex);
      this.guideArcMat.uniforms.uIsLoop.value = isCircle ? 1.0 : 0.0;
      this.guideArcMat.uniforms.uTime.value = data.time * (isSwipe ? 1.65 : isCircle ? 1.05 : 1.0);
      this.guideArcMat.uniforms.uOpacity.value = this.guideFade;

      const speed = isSwipe ? 1.18 : isCircle ? 0.44 : 0.60;
      const headT = (data.time * speed) % 1.0;
      const headPt = this.sampleGuidePath(headT);
      const aheadT = isCircle ? (headT + 0.04) % 1.0 : Math.min(1.0, headT + 0.04);
      const aheadPt = this.sampleGuidePath(aheadT);
      const sy = this.sampleSurfaceHeight(headPt.ax, headPt.ay, data);
      const wx = headPt.ax * ARENA_RADIUS;
      const wz = -headPt.ay * ARENA_RADIUS;
      const fadeEnv = isCircle ? 1.0 : 0.58 + 0.42 * Math.sin(headT * Math.PI);

      this.guideCometRing.position.set(wx, sy + 0.16, wz);
      this.guideCometRing.scale.setScalar(0.92 + 0.20 * Math.sin(data.time * 7.5));
      this.guideCometMat.uniforms.uColor.value.set(baseHex);
      this.guideCometMat.uniforms.uTime.value = data.time;
      this.guideCometMat.uniforms.uOpacity.value = this.guideFade * fadeEnv;

      if (this.guideFingerCollar && this.guideFingerCollarMat) {
        this.guideFingerCollar.visible = true;
        this.guideFingerCollar.position.set(wx, sy + 0.165, wz);
        this.guideFingerCollar.scale.setScalar(0.62 + 0.08 * Math.sin(data.time * 9.0));
        this.guideFingerCollarMat.uniforms.uOpacity.value = this.guideFade * fadeEnv;
        this.guideFingerCollarMat.uniforms.uRimColor.value.set(baseHex);
      }
      if (this.guideFingerOrb && this.guideFingerMat) {
        this.guideFingerOrb.visible = true;
        this.guideFingerOrb.position.set(wx, sy + 0.30 + Math.sin(data.time * 8.0) * 0.035, wz);
        this.guideFingerOrb.scale.setScalar(1.0 + 0.14 * Math.sin(data.time * 9.0));
        this.guideFingerMat.uniforms.uTime.value = data.time;
        this.guideFingerMat.uniforms.uEdgeColor.value.set(baseHex);
      }
      if (this.guideChevronMesh && this.guideChevronMat) {
        const dirX = (aheadPt.ax - headPt.ax) * ARENA_RADIUS;
        const dirZ = -(aheadPt.ay - headPt.ay) * ARENA_RADIUS;
        const dirLen = Math.max(0.001, Math.hypot(dirX, dirZ));
        const cx = wx + (dirX / dirLen) * 0.38;
        const cz = wz + (dirZ / dirLen) * 0.38;
        const rotY = Math.atan2(dirX, dirZ);
        const chevScale = isSwipe ? 1.38 : 1.18;

        this.guideChevronMesh.visible = true;
        this.guideChevronMesh.position.set(cx, sy + 0.21, cz);
        this.guideChevronMesh.rotation.y = rotY;
        this.guideChevronMesh.scale.setScalar(chevScale);
        this.guideChevronMat.color.set(baseHex);
        this.guideChevronMat.opacity = this.guideFade * fadeEnv * 0.98;

        if (this.guideChevronShadow && this.guideChevronShadowMat) {
          this.guideChevronShadow.visible = true;
          this.guideChevronShadow.position.set(cx, sy + 0.185, cz);
          this.guideChevronShadow.rotation.y = rotY;
          this.guideChevronShadow.scale.setScalar(chevScale * 1.34);
          this.guideChevronShadowMat.opacity = this.guideFade * fadeEnv * 0.88;
        }
      }
    } else {
      // 'watch' (Step 2) or 'tap' (Step 4b floating bubble / Step 5 Blast Orb)
      this.guideMode = 'pulse';
      this.guideArcMesh.visible = false;
      this.guideCometRing.visible = true;
      if (this.guideChevronShadow) this.guideChevronShadow.visible = false;
      if (this.guideChevronMesh) this.guideChevronMesh.visible = false;

      const isTap = gestureType === 'tap';
      const sy = this.sampleSurfaceHeight(fromPt.x, fromPt.y, data);
      // If tapping a hovering 3D soap bubble, elevate target rings right onto the bubble!
      let targetY = sy + 0.16;
      if (isTap && data.bubbles && data.bubbles.length > 0) {
        for (const b of data.bubbles) {
          if (Math.hypot(b.x - fromPt.x, b.y - fromPt.y) < 0.35) {
            targetY = sy + b.altitude + Math.max(0.28, b.radius * ARENA_RADIUS) * 0.78;
            break;
          }
        }
      }
      const wx = fromPt.x * ARENA_RADIUS;
      const wz = -fromPt.y * ARENA_RADIUS;
      const waveA = (data.time * (isTap ? 1.45 : 1.05)) % 1.0;
      const waveB = (waveA + 0.5) % 1.0;
      const ringHex = isTap ? '#1ef4ff' : '#ffd43b';

      this.guideCometRing.position.set(wx, targetY, wz);
      this.guideCometRing.scale.setScalar(isTap ? 0.65 + waveA * 1.65 : 1.05 + 0.28 * Math.sin(data.time * 6.0));
      this.guideCometMat.uniforms.uColor.value.set(ringHex);
      this.guideCometMat.uniforms.uTime.value = data.time;
      this.guideCometMat.uniforms.uOpacity.value = this.guideFade * (isTap ? (1.0 - waveA) * 0.98 : 0.92);

      if (this.guideRippleRing2 && this.guideRippleMat2) {
        this.guideRippleRing2.visible = isTap;
        if (isTap) {
          this.guideRippleRing2.position.set(wx, targetY + 0.015, wz);
          this.guideRippleRing2.scale.setScalar(0.55 + waveB * 1.48);
          this.guideRippleMat2.uniforms.uColor.value.set('#ffe14a');
          this.guideRippleMat2.uniforms.uTime.value = data.time;
          this.guideRippleMat2.uniforms.uOpacity.value = this.guideFade * (1.0 - waveB) * 0.95;
        }
      }
      if (this.guideFingerCollar && this.guideFingerCollarMat) {
        this.guideFingerCollar.visible = isTap;
        if (isTap) {
          this.guideFingerCollar.position.set(wx, targetY + 0.02, wz);
          this.guideFingerCollar.scale.setScalar(0.66);
          this.guideFingerCollarMat.uniforms.uOpacity.value = this.guideFade;
          this.guideFingerCollarMat.uniforms.uRimColor.value.set('#1ef4ff');
        }
      }
      if (this.guideFingerOrb && this.guideFingerMat) {
        this.guideFingerOrb.visible = isTap;
        if (isTap) {
          const tapBounce = Math.abs(Math.sin(data.time * 5.2)) * 0.28;
          this.guideFingerOrb.position.set(wx, targetY + 0.18 + tapBounce, wz);
          this.guideFingerOrb.scale.setScalar(1.08 - tapBounce * 0.42);
          this.guideFingerMat.uniforms.uTime.value = data.time;
          this.guideFingerMat.uniforms.uEdgeColor.value.set('#1ef4ff');
        }
      }
    }
  }

  private updatePulses(pulses: ShockwavePulse[], time: number): void {
    for (let i = 0; i < this.pulseMeshes.length; i++) {
      const slot = this.pulseMeshes[i];
      const p = pulses[i];
      if (!p || p.life <= 0 || (this.prevIsTitleMode && Math.hypot(p.x, p.y) > 0.95)) {
        slot.mesh.visible = false;
        continue;
      }
      slot.mesh.visible = true;
      slot.mesh.position.set(p.x * ARENA_RADIUS, 0.06, -p.y * ARENA_RADIUS);
      slot.mesh.scale.setScalar(Math.max(0.05, p.radius * ARENA_RADIUS));
      slot.mat.uniforms.uColor.value.set(p.colorHex || '#a8dcff');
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
      slot.mat.color.set(st.isTesla ? '#9ef6ff' : '#f5e2b2');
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
      // Long DOUBLE SUTURE violin strings (maxLife >= 0.55) vibrate as taut plucked harmonic filaments!
      const isViolinSuture = st.maxLife >= 0.55;
      if (isViolinSuture) {
        slot.mat.color.set(st.isTesla ? '#9ef8ff' : '#ffd876');
      }
      const amp = (st.isTesla ? 0.21 : isViolinSuture ? 0.085 : 0.12) * (0.35 + 0.65 * ratio);
      const baseHalfW = (st.isTesla ? 0.054 : isViolinSuture ? 0.050 : 0.038) * (0.4 + 0.6 * ratio);
      for (let k = 0; k <= segs; k++) {
        const t = k / segs;
        const env = Math.sin(t * Math.PI);
        const jag = isViolinSuture
          ? Math.sin(t * Math.PI * 2.0) * Math.sin(time * 92.0 + st.id * 2.3) * amp * env
          : (Math.sin(k * 9.7 + time * 55.0 + st.id * 3.1) * 0.6 +
              Math.cos(k * 17.3 - time * 72.0 + st.id) * 0.4) *
            amp *
            env;
        const cx = x1 + dx * t + px * jag;
        const cy = 0.09 + env * (st.isTesla ? 0.34 : isViolinSuture ? 0.24 : 0.20) + Math.abs(jag) * 0.28;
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
      p.vy -= 5.8 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (p.y < -1.2) p.active = false;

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
            for (const m of child.material) {
              if (m !== this.contactShadowMat) m.dispose();
            }
          } else if (child.material !== this.contactShadowMat) {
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

    this.worldEnv?.dispose();
    this.worldEnv = null;
    this.gpuFluid.dispose();
    this.shatterSystem.dispose();
    this.fluidTexture.dispose();
    this.membraneMat.dispose();
    this.floorMat.dispose();
    this.deepShadowMat.dispose();
    this.contactShadowMat.dispose();
    for (const s of this.silkFilamentRibbons) {
      s.mesh.geometry.dispose();
      s.mat.dispose();
    }
    this.silkFilamentRibbons = [];
    if (this.solarBeamSlots.length > 0) {
      this.solarBeamSlots[0].group.traverse((c) => {
        if (c instanceof THREE.Mesh) c.geometry.dispose();
      });
      for (const s of this.solarBeamSlots) s.mat.dispose();
      this.solarBeamSlots = [];
    }
    if (this.rivalHaloMat) this.rivalHaloMat.dispose();
    if (this.broodEggGeom) this.broodEggGeom.dispose();
    for (const eg of this.broodEggSlots) eg.mat.dispose();
    this.broodEggSlots = [];
    if (this.thermalRingMesh) this.thermalRingMesh.geometry.dispose();
    if (this.thermalRingMat) this.thermalRingMat.dispose();
    this.rivalNibGroup.traverse((c) => {
      if (c instanceof THREE.Mesh) {
        c.geometry.dispose();
        if (c.material instanceof THREE.Material) c.material.dispose();
      }
    });
    if (this.rivalTrailMesh) this.rivalTrailMesh.geometry.dispose();
    if (this.rivalTrailMat) this.rivalTrailMat.dispose();
    this.act3GateGroup.traverse((c) => {
      if (c instanceof THREE.Mesh) c.geometry.dispose();
    });
    if (this.act3GateMat) this.act3GateMat.dispose();
    for (const bc of this.bubbleChainRibbons) {
      bc.mesh.geometry.dispose();
      bc.mat.dispose();
    }
    this.bubbleChainRibbons = [];
    if (this.splitMiniAstrolabeLeft) {
      this.splitMiniAstrolabeLeft.geometry.dispose();
      this.splitMiniAstrolabeLeft = null;
      this.splitMiniAstrolabeRight = null;
    }
    if (this.bubbleGeom) this.bubbleGeom.dispose();
    for (const slot of this.bubbleSlots) slot.mat.dispose();
    this.bubbleSlots = [];
    if (this.lassoRibbonMesh) this.lassoRibbonMesh.geometry.dispose();
    if (this.lassoRibbonMat) this.lassoRibbonMat.dispose();
    if (this.relicModel) {
      this.relicPivot.remove(this.relicModel);
      this.disposeObject(this.relicModel);
      this.relicModel = null;
    }
    if (this.relicPedestalRing) {
      this.relicPedestalRing.geometry.dispose();
      (this.relicPedestalRing.material as THREE.Material).dispose();
    }
    if (this.relicHaloMat) this.relicHaloMat.dispose();
    if (this.bossArmorNodes.length > 0) {
      this.bossArmorNodes[0].geometry.dispose();
      this.bossArmorNodes = [];
    }
    if (this.bossArmorMat) this.bossArmorMat.dispose();
    if (this.focalSpotMesh) this.focalSpotMesh.geometry.dispose();
    if (this.focalSpotMat) this.focalSpotMat.dispose();
    if (this.deepShadowMesh) this.deepShadowMesh.geometry.dispose();
    if (this.submergedOuterRing) {
      this.submergedOuterRing.geometry.dispose();
      (this.submergedOuterRing.material as THREE.Material).dispose();
    }
    if (this.submergedInnerRing) {
      this.submergedInnerRing.geometry.dispose();
      (this.submergedInnerRing.material as THREE.Material).dispose();
    }
    if (this.guideArcMesh) this.guideArcMesh.geometry.dispose();
    if (this.guideArcMat) this.guideArcMat.dispose();
    if (this.guideCometRing) this.guideCometRing.geometry.dispose();
    if (this.guideCometMat) this.guideCometMat.dispose();
    if (this.guideRippleMat2) this.guideRippleMat2.dispose();
    if (this.guideFingerCollarMat) this.guideFingerCollarMat.dispose();
    if (this.guideFingerOrb) this.guideFingerOrb.geometry.dispose();
    if (this.guideFingerMat) this.guideFingerMat.dispose();
    if (this.guideChevronMesh) this.guideChevronMesh.geometry.dispose();
    if (this.guideChevronShadowMat) this.guideChevronShadowMat.dispose();
    if (this.guideChevronMat) this.guideChevronMat.dispose();
    if (this.urgentHoleMat) this.urgentHoleMat.dispose();
    if (this.resonanceRingMesh) this.resonanceRingMesh.geometry.dispose();
    if (this.resonanceRingMat) this.resonanceRingMat.dispose();
    if (this.membraneMesh) this.membraneMesh.geometry.dispose();
    if (this.floorMesh) this.floorMesh.geometry.dispose();
    if (this.particleGeom) this.particleGeom.dispose();
    if (this.pmremEnvTarget) this.pmremEnvTarget.dispose();

    for (const tex of Object.values(this.textures)) {
      if (tex) tex.dispose();
    }

    this.unitPlaneGeom.dispose();
    if (this.composer) {
      this.composer.dispose();
      this.composer = null;
    }
    if (this.renderer) {
      if (this.onContextLostBound) {
        this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLostBound, false);
        this.onContextLostBound = null;
      }
      if (this.onContextRestoredBound) {
        this.renderer.domElement.removeEventListener('webglcontextrestored', this.onContextRestoredBound, false);
        this.onContextRestoredBound = null;
      }
      this.renderer.dispose();
      if (this.renderer.domElement.parentElement) {
        this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
      }
      this.renderer = null;
    }
    this.container = null;
  }
}
