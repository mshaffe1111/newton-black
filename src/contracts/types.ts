export type ActId =
  | 'act_1_copper'
  | 'act_2_prismatic'
  | 'act_3_cryoglass'
  | 'act_4_catenoid'
  | 'act_5_obsidian';

export type ChamberId =
  | 'c1_1' | 'c1_2' | 'c1_3' | 'c1_4' | 'c1_5'
  | 'c2_1' | 'c2_2' | 'c2_3' | 'c2_4' | 'c2_5'
  | 'c3_1' | 'c3_2' | 'c3_3' | 'c3_4' | 'c3_5'
  | 'c4_1' | 'c4_2' | 'c4_3' | 'c4_4' | 'c4_5'
  | 'c5_1' | 'c5_2' | 'c5_3' | 'c5_4' | 'c5_5';

export type BossId =
  | 'boss_broodmother'
  | 'boss_helios'
  | 'boss_lung'
  | 'boss_sovereign'
  | 'boss_absolute_zero';

export type ReagentId =
  | 'reagent_cryo_glycerin'
  | 'reagent_tesla_filament'
  | 'reagent_bipolar_surfactant'
  | 'reagent_mercury_crests'
  | 'reagent_solar_caustic'
  | 'reagent_prism_split'
  | 'reagent_magnetic_pins'
  | 'reagent_harmonic_echo'
  | 'reagent_silver_armor'
  | 'reagent_void_siphon'
  | 'reagent_copper_resonance'
  | 'reagent_capillary_surge'
  | 'reagent_volatile_dew'
  | 'reagent_obsidian_edge'
  | 'reagent_amber_viscosity'
  | 'reagent_needle_stitch'
  | 'reagent_refraction_lens'
  | 'reagent_pearl_cascade'
  | 'reagent_meniscus_shield'
  | 'reagent_quantum_rim'
  | 'reagent_thermal_balance'
  | 'reagent_gilded_wake'
  | 'reagent_catenoid_flux'
  | 'reagent_zero_point';

export type ThemeId =
  | 'theme_copper_atelier'
  | 'theme_murano_glass'
  | 'theme_kyoto_kintsugi'
  | 'theme_obsidian_observatory';

export type FrameShape =
  | 'circle'
  | 'hex'
  | 'crown'
  | 'split'
  | 'catenoid'
  | 'crucible';

export type EnemyKind =
  | 'capillary_spider'
  | 'meniscus_leech'
  | 'prism_sentinel'
  | 'rival_skimmer'
  | 'thermal_mite';

export type QualityTier = 'ultra' | 'high' | 'medium' | 'low';

export type GameMode = 'campaign' | 'endless' | 'daily';

export type GamePhase =
  | 'title'
  | 'atlas'
  | 'playing'
  | 'paused'
  | 'reagent_draft'
  | 'victory'
  | 'defeat'
  | 'atelier'
  | 'codex'
  | 'settings';

export type AudioTrackId =
  | 'bgm_title'
  | 'bgm_act1'
  | 'bgm_act2'
  | 'bgm_act3'
  | 'bgm_act4'
  | 'bgm_act5'
  | 'bgm_boss_standard'
  | 'bgm_boss_final'
  | 'bgm_victory';

export type SfxId =
  | 'sfx_drag_glide'
  | 'sfx_pearl_pop'
  | 'sfx_meta_crackle'
  | 'sfx_rupture_pop'
  | 'sfx_shred_combo'
  | 'sfx_stitch_weld'
  | 'sfx_tesla_arc'
  | 'sfx_boss_hit'
  | 'sfx_ui_blade'
  | 'sfx_rim_warning'
  | 'sfx_rim_shatter';

export type VoId =
  | 'vo_welcome'
  | 'vo_act1_intro'
  | 'vo_act2_intro'
  | 'vo_act3_intro'
  | 'vo_act4_intro'
  | 'vo_act5_intro'
  | 'vo_boss_broodmother'
  | 'vo_boss_helios'
  | 'vo_boss_lung'
  | 'vo_boss_sovereign'
  | 'vo_boss_zero'
  | 'vo_victory';

export interface Vec2 {
  x: number;
  y: number;
}

export interface HazardFeature {
  kind: 'pin' | 'rotating_arm' | 'sunbeam' | 'frost_vent' | 'molten_vent' | 'twin_drop';
  x: number;
  y: number;
  radius: number;
  speed?: number;
  phase?: number;
}

export interface ChamberDef {
  id: ChamberId;
  actId: ActId;
  index: number; // 1..25
  chamberInAct: number; // 1..5
  name: string;
  subtitle: string;
  frameShape: FrameShape;
  durationSec: number;
  guidedOnboarding?: boolean;
  gravitySlope: Vec2; // non-zero drains film downhill
  catenoidCurvature: number; // 0 = flat plane, >0 = 3D saddle/hourglass curvature
  features: HazardFeature[];
  enemyMix: EnemyKind[];
  spawnIntervalSec: number;
  maxEnemies: number;
  parScore: number;
  parChain: number;
  bossId?: BossId;
  essenceReward: number;
}

export interface BossPhaseDef {
  phase: 1 | 2 | 3;
  hpThreshold: number; // 1.0, 0.66, 0.33
  attackIntervalSec: number;
  pattern: 'silk_drain' | 'prism_sweep' | 'pressure_dome' | 'mirror_wake' | 'zero_collapse';
  label: string;
}

export interface BossDef {
  id: BossId;
  actId: ActId;
  name: string;
  title: string;
  maxHp: number;
  modelKey: string;
  voId: VoId;
  phases: BossPhaseDef[];
}

export interface ReagentModifiers {
  tearExpandScale?: number;        // <1 slows tear expansion (Cryo-Glycerin)
  stitchLightningDamage?: number;  // Tesla Filament arc damage & range
  pearlDoubleWave?: boolean;       // Bipolar Surfactant double shockwave
  crestPushPower?: number;         // Mercury Heavy-Crests ridge knockback
  causticBurnDps?: number;         // Solar Caustic Lens burns enemies on gold crests
  prismRicochetCount?: number;     // Prism Split spawns bouncing mini-pearls
  pinGravityPull?: number;         // Magnetic Copper Pins pull enemies onto pins
  shredScoreMultiplier?: number;   // Multiplier boost on chain shreds
  silverDrainResist?: number;      // Reduces passive drain below 150nm
  shredPearlRefill?: number;       // Extra Pearl charge per shred
  stitchRadiusBonus?: number;      // Wider one-thumb stitch hitbox
  metaFlashBonusSec?: number;      // Extra seconds of metastable warning before pop
  dewExplodeRadius?: number;       // Volatile Dew erupts when swept
  wakeDrainEfficiency?: number;    // Faster intentional trap-wake carving
  emeraldSlowBoost?: number;       // Thick emerald slows predators harder
  stitchHealAmount?: number;       // Extra film thickness restored on stitch
  pearlRadiusScale?: number;       // Larger Marangoni shockwave radius
  pearlMaxChargesBonus?: number;   // +1 max Pearl charge
  rimGraceShield?: boolean;        // Once per chamber, bounces 1 fatal rim touch inward
  rimShredRadiusBonus?: number;    // Wider Taylor-Culick rim shred zone
  thermalShield?: boolean;         // Negates molten/frost penalty & empowers player
  goldWaveSpeedBonus?: number;     // Faster wave & dew pull along gold crests
  bossDamageBonus?: number;        // Extra damage dealt to Boss cores on shred/pop
  zeroPointSurge?: boolean;        // Stitching a large tear fires a free Marangoni Pearl
}

export interface ReagentDef {
  id: ReagentId;
  name: string;
  tag: string;
  summary: string;
  accentHex: string;
  rarity: 'common' | 'rare' | 'sovereign';
  iconSymbol: string;
  modifiers: ReagentModifiers;
}

export interface ThemeDef {
  id: ThemeId;
  name: string;
  tagline: string;
  unlockCost: number;
  unlockAct?: ActId;
  bezelColor: string;
  bezelEmissive: string;
  bezelMetalness: number;
  bezelRoughness: number;
  cathedralFog: string;
  keyLightColor: string;
  rimLightColor: string;
  floorTint: string;
  spectralShift: number; // shifts optical interference phase slightly per atelier material
  saturationBoost: number;
}

export interface ActDef {
  id: ActId;
  number: number;
  name: string;
  subtitle: string;
  twistLabel: string;
  bgmId: AudioTrackId;
  voId: VoId;
  accentHex: string;
  chamberIds: ChamberId[];
  bossId: BossId;
}

export interface ChamberRecord {
  cleared: boolean;
  stars: 0 | 1 | 2 | 3;
  bestScore: number;
  bestChain: number;
}

export interface AudioSettings {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  voVolume: number;
  muted: boolean;
}

export interface SaveData {
  version: number;
  highestUnlockedIndex: number; // 1..25
  essences: number;
  chambers: Partial<Record<ChamberId, ChamberRecord>>;
  unlockedThemes: ThemeId[];
  activeTheme: ThemeId;
  endlessBestScore: number;
  endlessBestWave: number;
  dailyRecords: Record<string, number>;
  qualityPreference: 'auto' | QualityTier;
  audio: AudioSettings;
  onboardingCompleted: boolean;
  hapticsEnabled: boolean;
}

export interface HoleEntity {
  id: number;
  x: number; // normalized arena coords -1..1
  y: number;
  radius: number;
  state: 'metastable' | 'ruptured';
  metaTimer: number;
  metaDuration: number;
  age: number;
  kills: number;
  dangerRatio: number; // 0..1 proximity to outer copper rim
}

export interface EnemyEntity {
  id: number;
  kind: EnemyKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  radius: number;
  phase: number;
  stunTimer: number;
  slowFactor: number;
  armorShield: number;
  trailTimer: number;
}

export interface DewEntity {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetBand: 'gold' | 'magenta' | 'emerald';
  life: number;
  maxLife: number;
  value: number;
}

export interface BossRuntime {
  def: BossDef;
  hp: number;
  maxHp: number;
  phaseIndex: 0 | 1 | 2;
  x: number;
  y: number;
  angle: number;
  attackTimer: number;
  hitFlash: number;
  vulnerableTimer: number;
  silkNodes: Array<{ x: number; y: number; active: boolean }>;
  domeRadius: number;
}

export interface StitchArc {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
  maxLife: number;
  isTesla: boolean;
}

export interface ShockwavePulse {
  id: number;
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  strength: number;
  colorHex: string;
}

export interface FloatingCallout {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  scale: number;
  life: number;
  maxLife: number;
}

export interface OnboardingState {
  active: boolean;
  step: 0 | 1 | 2 | 3 | 4; // 0=drag, 1=pop, 2=stitch, 3=pearl, 4=done
  stepProgress: number;
  promptTitle: string;
  promptHint: string;
}

export interface HudSnapshot {
  phase: GamePhase;
  mode: GameMode;
  chamber: ChamberDef;
  act: ActDef;
  score: number;
  chain: number;
  bestChainInRun: number;
  timeRemaining: number;
  pearls: number;
  maxPearls: number;
  pearlCharge: number; // 0..1 partial refill
  rimIntegrity: number; // 0..1 (1=safe, 0=popped)
  rimDanger: number; // 0..1 proximity alert
  activeReagents: ReagentId[];
  draftChoices: ReagentId[];
  boss: {
    name: string;
    title: string;
    hp: number;
    maxHp: number;
    phase: number;
    phaseLabel: string;
  } | null;
  onboarding: OnboardingState;
  endlessWave: number;
  fps: number;
  qualityTier: QualityTier;
  earnedStars: 0 | 1 | 2 | 3;
  earnedEssences: number;
  zeroPopBonus: boolean;
  shredsTotal: number;
  stitchesTotal: number;
  soundMuted: boolean;
}
