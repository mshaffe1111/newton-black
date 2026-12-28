import {
  ACTS,
  BOSSES,
  CHAMBERS,
  REAGENTS,
  THEMES,
  getActById,
  getChamberById,
} from '../contracts/catalog';
import type {
  IAudioEngine,
  IGameController,
  IRendererEngine,
  RenderFrameData,
} from '../contracts/interfaces';
import type {
  ActDef,
  AudioSettings,
  BossRuntime,
  ChamberDef,
  ChamberId,
  DewEntity,
  EnemyEntity,
  EnemyKind,
  FloatingCallout,
  FrameShape,
  GameMode,
  GamePhase,
  HazardFeature,
  HoleEntity,
  HudSnapshot,
  OnboardingState,
  QualityTier,
  ReagentId,
  SaveData,
  ShockwavePulse,
  StitchArc,
  ThemeId,
  Vec2,
} from '../contracts/types';
import { AudioEngine, type AudioFftBands } from '../audio/AudioEngine';
import {
  computeLassoPreviewBounds,
  detectClosedLassoLoop,
  findChainBubbleNeighbors,
  isCurvingTowardClosure,
  pointInPolygon,
  type BubbleChainArc,
  type SoapBubbleCage,
} from '../sim/bubbleLasso';
import { SoapFilmField } from '../sim/fluidField';
import {
  compileReagentStats,
  computeChamberStars,
  computeLiveStarProgress,
  computeShredPoints,
  detectActiveSynergies,
  getSynergyPartners,
  type CompiledPhysicsStats,
} from '../sim/reagentMath';
import {
  getDailyBestScore as readDailyBestScore,
  isChamberUnlocked as checkChamberUnlocked,
  loadGyroEnabled,
  loadSaveData,
  mergeAudioSettings,
  persistGyroEnabled,
  persistSaveData,
  recordDailyScore,
  setSaveQualityPreference,
} from '../sim/saveStore';

const LOCAL_BUILD_ID = 'nb-20261227-004';

export interface OnboardingGuideOverlay {
  step: number;        // 0..4
  totalSteps: number;  // 5
  kicker: string;
  instruction: string;
  gestureType: 'drag' | 'watch' | 'swipe' | 'circle' | 'tap';
  from: Vec2;
  to: Vec2;
  radius?: number;
}

export type EcologyRole = 'manta' | 'weaver' | 'mimic';

export interface GameplayEnemyEntity extends EnemyEntity {
  ecologyRole?: EcologyRole;
  mimicRevealed?: boolean;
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

export interface BroodEggSac {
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

export interface GameplayRenderFrameData extends RenderFrameData {
  cameraPunch?: number;
  cameraZoom?: number;
  chainBloom?: number;
  hitstopActive?: boolean;
  onboardingStep?: 0 | 1 | 2 | 3 | 4;
  onboardingTarget?: Vec2 | null;
  onboardingPathEnd?: Vec2 | null;
  resonance?: number;
  overdriveActive?: boolean;
  zoneActive?: boolean;
  feverProgress?: number;
  actIndex?: number;
  combo?: number;
  focalSpot?: { x: number; y: number; radius: number } | null;
  vesselTilt?: Vec2;
  parallaxTarget?: Vec2;
  isVictoryMode?: boolean;
  bubbles?: SoapBubbleCage[];
  lassoPreview?: Vec2[];
  lassoGlow?: { x: number; y: number; radius: number; strength: number } | null;
  bubbleChainArcs?: BubbleChainArc[];
  audioBands?: AudioFftBands;
  isZenMode?: boolean;
  relicPreviewBoss?: number | null;
  relicOrbit?: { yaw: number; pitch: number };
  silkFilaments?: SilkFilament[];
  solarBeams?: SolarBeamHazard[];
  rivalStylus?: RivalStylusState | null;
  gateAngle?: number;
  catenoidBreath?: number;
  bossPhase?: number;
  bossActive?: boolean;
  vistaPulse?: number;
  broodEggs?: BroodEggSac[];
  thermalRing?: ThermalRingState | null;
  onboardingGuide?: OnboardingGuideOverlay | null;
  urgentHolePos?: Vec2 | null;
}

export interface GameplayHudSnapshot extends HudSnapshot {
  resonance?: number;
  overdriveActive?: boolean;
  zoneActive?: boolean;
  feverProgress?: number;
  actIndex?: number;
  cascadeMultiplier?: number;
  clutchWelds?: number;
  clutchWeldsTotal?: number;
  chainBloom?: number;
  activeSynergies?: string[];
  bossPhaseBanner?: string;
  dailyTwist?: string;
  dailyTwistLabel?: string;
  dailyBestScore?: number;
  dailyNewBest?: boolean;
  bubbles?: SoapBubbleCage[];
  bubbleCount?: number;
  audioBands?: AudioFftBands;
  isZenMode?: boolean;
  zenActIndex?: number;
  zenAmbient?: boolean;
  relicPreviewBoss?: number | null;
  gyroEnabled?: boolean;
  bubbleHintReady?: boolean;
  liveStars?: number;
  nextStarScore?: number | null;
  newlyUnlockedRelicBoss?: number | null;
  onboardingGuide?: OnboardingGuideOverlay | null;
  defeatTip?: string;
}

interface ZoneCascadeEvent {
  x: number;
  y: number;
  basePts: number;
  color: string;
}

interface MonsoonRainRing {
  id: number;
  x: number;
  y: number;
  radius: number;
  life: number;
}

interface DelayedPearlWave {
  x: number;
  y: number;
  timer: number;
  radius: number;
  strength: number;
  colorHex: string;
}

interface MicroPearlProjectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  bouncesLeft: number;
  life: number;
}

interface TwinDropTracker {
  feature: HazardFeature;
  timer: number;
}

interface StitchSpringMeta {
  cx: number;
  cy: number;
  angle: number;
  baseSpan: number;
  isGuide: boolean;
}

export interface UpdateCheckResult {
  status: 'up_to_date' | 'updated' | 'error';
  buildId: string;
  message: string;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function distSegmentToPoint(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  px: number,
  py: number
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return Math.hypot(px - x1, py - y1);
  const t = clamp(((px - x1) * dx + (py - y1) * dy) / lenSq, 0, 1);
  const cx = x1 + t * dx;
  const cy = y1 + t * dy;
  return Math.hypot(px - cx, py - cy);
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getTodayDateKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function hashDateKey(dateKey: string): number {
  let h = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    h ^= dateKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export class GameController implements IGameController {
  private renderer: IRendererEngine;
  private audio: IAudioEngine;
  private mountEl: HTMLElement;
  private fluid = new SoapFilmField(96, 96);
  private save: SaveData;

  private phase: GamePhase = 'title';
  private previousMenuPhase: GamePhase = 'title';
  private mode: GameMode = 'campaign';
  private chamber: ChamberDef = CHAMBERS[0];
  private act: ActDef = ACTS[0];
  private activeReagents: ReagentId[] = [];
  private draftChoices: ReagentId[] = [];
  private stats: CompiledPhysicsStats = compileReagentStats([]);
  private previewThemeId: ThemeId | null = null;
  private previewActIndex: number | null = null;

  private holes: HoleEntity[] = [];
  private enemies: GameplayEnemyEntity[] = [];
  private dews: DewEntity[] = [];
  private boss: BossRuntime | null = null;
  private bossTelegraphed = false;
  private bossInvulnTimer = 0;
  private bossDamageIcd = 0;
  private stitches: StitchArc[] = [];
  private stitchMeta = new Map<number, StitchSpringMeta>();
  private pulses: ShockwavePulse[] = [];
  private callouts: FloatingCallout[] = [];
  private delayedWaves: DelayedPearlWave[] = [];
  private microPearls: MicroPearlProjectile[] = [];
  private twinDropTrackers: TwinDropTracker[] = [];
  private enemyTelegraphed = new Set<number>();

  private nextEntityId = 1;
  private simTime = 0;
  private score = 0;
  private chain = 0; // Cascade tier 0..5 -> 1x / 2x / 4x / 8x / 16x
  private shredStreak = 0; // Consecutive rapid shreds before decay
  private chainDecayTimer = 0;
  private bestChainInRun = 0;
  private timeRemaining = 65;
  private pearls = 3;
  private pearlCharge = 0;
  private rimShields = 3;
  private readonly maxRimShields = 3;
  private rimIntegrity = 1;
  private rimDanger = 0;
  private rimBreachCooldown = 0;
  private rimGraceUsed = false;
  private zeroPopBonus = true;
  private shredsTotal = 0;
  private stitchesTotal = 0;
  private clutchWeldsTotal = 0;
  private earnedStars: 0 | 1 | 2 | 3 = 0;
  private earnedEssences = 0;

  // PRISM ZONE Fever Mode (5.5s Tetris-Effect bullet-time + Balatro Symphonic Cascade!)
  private resonance = 0;
  private overdriveActive = false;
  private overdriveTimer = 0;
  private resonanceIdleTimer = 0;
  private zoneCascadeQueue: ZoneCascadeEvent[] = [];
  private zoneCascadeStep = 0;
  private zoneCascadeTimer = 0;
  private titleChimeDist = 0;
  private packWaveCounter = 0;

  // 5 Act-Unique Environmental Mechanics state
  private focalSpot: { x: number; y: number; radius: number } | null = null;
  private actMechanicTimer = 0;
  private monsoonRings: MonsoonRainRing[] = [];
  private frozenEnemies = new Map<number, number>();
  private desertWindActive = false;
  private desertWindDir: Vec2 = { x: 1, y: 0 };
  private desertWindTimer = 3.2;

  private spawnTimer = 0.6;
  private dewSpawnTimer = 2.0;
  private hitstopTimer = 0;
  private hitstopFlash = 0;
  private shakeAmount = 0;
  private cameraPunch = 0;
  private cameraZoom = 0;
  private chainBloom = 0;
  private tiltRecoil: Vec2 = { x: 0, y: 0 };
  private parallaxFocus: Vec2 = { x: 0, y: 0 };
  private wakeCarveCooldown = 0;
  private dragCarveDist = 0;
  private moltenSpawnCooldown = 0;
  private lastSnapPopCalloutTime = -9;
  private crescendoTriggered = false;

  // Endless & Daily state
  private endlessWave = 1;
  private rng: () => number = Math.random;
  private activeDailyKey = getTodayDateKey();
  private activeDailyTwist = '';
  private dailyNewBest = false;
  private pendingNextChamberId: ChamberId | null = null;
  private bossPhaseBanner = '';
  private bossPhaseBannerTimer = 0;
  private titleAmbientPulseTimer = 1.4;

  // Milestone 1: 3D Floating Soap Bubble-Lasso, Zen Optical Sandbox, 3D Relic Gallery & Real-Phone Gyroscope
  private bubbles: SoapBubbleCage[] = [];
  private trappedEnemyIdsSet = new Set<number>();
  private dragTrail: Vec2[] = [];
  private isZenMode = false;
  private zenActIndex = 1;
  private relicPreviewBoss: number | null = null;
  private relicOrbit: { yaw: number; pitch: number } = { yaw: 0.35, pitch: 0.12 };
  private gyroEnabled = false;
  private gyroTarget: Vec2 = { x: 0, y: 0 };
  private gyroTilt: Vec2 = { x: 0, y: 0 };
  private lastScreenX = 0;
  private lastScreenY = 0;
  private fallbackAudioBands: AudioFftBands = { bass: 0, mid: 0, treble: 0, energy: 0, beatPulse: 0 };
  private boundOnDeviceOrientation: (e: DeviceOrientationEvent) => void;

  // Milestone 2: Living Creature Ecology, Boss Set-Pieces, Morphing Arenas & Zen ASMR Chimes
  private silkFilaments: SilkFilament[] = [];
  private silkFilamentOwners = new Map<number, number>();
  private solarBeams: SolarBeamHazard[] = [];
  private solarDeflectCooldown = 0;
  private rivalStylus: RivalStylusState | null = null;
  private duelParryCooldown = 0;
  private gateAngle = 0;
  private catenoidBreath = 0;
  private vistaPulseTimer = 2.0;
  private zenAmbient = false;
  private zenAmbientTimer = 2.0;
  private zenAmbientBeatCount = 0;

  // Milestone 3A: Bubble-Chain Domino Cascade + Rising Loop-Trace Shimmer
  private pendingBubbleChains: Array<{
    bubbleId: number;
    timer: number;
    originX: number;
    originY: number;
    originZ: number;
    step: number;
    trappedTotal: number;
    trigger: 'tap' | 'slash';
  }> = [];
  private bubbleChainArcs: BubbleChainArc[] = [];
  private lassoShimmerStep = 0;
  private lassoShimmerDist = 0;

  // Milestone 3B: Live 3-Star Milestones, Boss 1 Amber Eggs, Boss 3 Thermal Ring & Boss Relic Victory Unlock
  private liveStarsEarned = 0;
  private newlyUnlockedRelicBoss: number | null = null;
  private broodEggs: BroodEggSac[] = [];
  private broodEggSpawnTimer = 3.2;
  private thermalRing: ThermalRingState | null = null;
  private thermalCycleTimer = 2.8;
  private thermalQuenchCooldown = 0;

  // Guided 4-Beat Interactive Show-Don't-Tell Onboarding ("First Touch" on c1_1)
  private onboarding: OnboardingState = {
    active: false,
    step: 4,
    stepProgress: 0,
    promptTitle: '',
    promptHint: '',
  };
  private onboardingDragDist = 0;
  private onboardingPulseTimer = 0;
  private onboardingGuidePhase = 0;
  private onboardingStepTimer = 0;
  private defeatTip = '';

  // One-thumb pointer state
  private pointerDown = false;
  private activePointerId: number | null = null;
  private pointerDownTime = 0;
  private lastMoveTime = 0;
  private pointerDownPos: Vec2 = { x: 0, y: 0 };
  private pointerPos: Vec2 = { x: 0, y: 0 };
  private pointerVel: Vec2 = { x: 0, y: 0 };
  private pointerTravel = 0;
  private dragDidStitch = false;
  private dragDidCarve = false;
  private lastCarvePos: Vec2 = { x: 9, y: 9 };
  private welcomeVoPlayed = false;
  private announcedActs = new Set<string>();
  private listeners = new Set<() => void>();
  private hudDirty = true;
  private hudEmitAccum = 0;
  private boundOnPointerDown: (e: PointerEvent) => void;
  private boundOnPointerMove: (e: PointerEvent) => void;
  private boundOnPointerUp: (e: PointerEvent) => void;
  private boundOnKeyDown: (e: KeyboardEvent) => void;

  constructor(
    renderer: IRendererEngine,
    audio: IAudioEngine,
    mountEl: HTMLElement
  ) {
    this.renderer = renderer;
    this.audio = audio;
    this.mountEl = mountEl;
    this.save = loadSaveData();
    this.audio.applySettings(this.save.audio);
    this.renderer.getQualityGovernor().setPreference(this.save.qualityPreference);

    this.boundOnPointerDown = (e) => this.handlePointerDown(e);
    this.boundOnPointerMove = (e) => this.handlePointerMove(e);
    this.boundOnPointerUp = (e) => this.handlePointerUp(e);
    this.boundOnKeyDown = (e) => this.handleKeyDown(e);
    this.boundOnDeviceOrientation = (e) => this.handleDeviceOrientation(e);
    this.gyroEnabled = loadGyroEnabled();
  }

  async start(): Promise<void> {
    await this.renderer.init(this.mountEl);
    this.renderer.applyTheme(THEMES[this.save.activeTheme]);
    this.renderer.setChamberGeometry(this.chamber);
    this.fluid.reset(this.chamber);

    this.mountEl.addEventListener('pointerdown', this.boundOnPointerDown, { passive: false });
    window.addEventListener('pointermove', this.boundOnPointerMove, { passive: false });
    window.addEventListener('pointerup', this.boundOnPointerUp);
    window.addEventListener('pointercancel', this.boundOnPointerUp);
    window.addEventListener('keydown', this.boundOnKeyDown);
    if (this.gyroEnabled && typeof window !== 'undefined') {
      window.addEventListener('deviceorientation', this.boundOnDeviceOrientation);
    }

    this.installDiagnosticHandle();
    this.audio.playMusic('bgm_title');
    this.setActAmbienceAudio(1);
    this.notifyUI();
  }

  onHudChange(cb: () => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  private notifyUI(): void {
    this.hudDirty = false;
    for (const cb of this.listeners) cb();
  }

  // ---------- ENHANCED AUDIO DISPATCH HELPERS ----------

  private playSfxSpatial(sfxId: Parameters<IAudioEngine['playSfx']>[0], pitch = 1.0, gain = 1.0, panX = 0): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playSfx(sfxId, pitch, gain, panX);
    } else {
      this.audio.playSfx(sfxId, pitch, gain);
    }
  }

  private playComboAudio(chain: number, panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playComboShred(chain, panX);
    } else {
      this.audio.playSfx('sfx_shred_combo', 0.96 + chain * 0.08, 0.95);
    }
  }

  private playStitchAudio(isClutch: boolean, radius: number, panX: number): void {
    this.playSfxSpatial('sfx_stitch_weld', 1.0 + Math.min(0.28, radius), 0.96, panX);
    if (this.audio instanceof AudioEngine) {
      this.audio.playStitchHarmonic(isClutch, panX);
    }
  }

  private playSubThumpAudio(intensity: number, startHz = 108): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playSubThump(intensity, startHz);
    }
  }

  private playOnboardingAudio(completedStep: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playOnboardingChime(completedStep);
    } else {
      this.audio.playSfx('sfx_ui_blade', 1.2 + completedStep * 0.08, 0.85);
    }
  }

  private playClutchAudio(panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playClutchChord(panX, Math.max(1, this.chain));
    } else {
      this.audio.playSfx('sfx_stitch_weld', 1.25, 1.0);
    }
  }

  private playBrinkAudio(panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playBrinkChord(panX);
    } else {
      this.audio.playSfx('sfx_stitch_weld', 1.4, 1.0);
    }
  }

  private playSutureAudio(panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playSutureChord(panX, Math.max(1, this.chain));
    } else {
      this.audio.playSfx('sfx_stitch_weld', 1.35, 1.0);
    }
  }

  private playOverdriveAudio(): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playOverdriveSwell();
    } else {
      this.audio.playSfx('sfx_pearl_pop', 1.2, 1.0);
    }
  }

  private playTitleChimeAudio(x: number, y: number, intensity = 0.75): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playTitleChime(x, y, intensity);
    }
  }

  private playTitleArpeggioAudio(x: number, y: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playTitleArpeggio(x, y);
    }
  }

  private playZoneCascadeAudio(stepIdx: number, panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playZoneCascadeNote(stepIdx, panX);
    } else {
      this.audio.playSfx('sfx_shred_combo', 1.0 + stepIdx * 0.14, 1.0);
    }
  }

  private playCryoShatterAudio(panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playCryoShatter(panX, Math.max(1, this.chain));
    } else {
      this.audio.playSfx('sfx_shred_combo', 1.6, 0.95);
    }
  }

  private setComboAudioIntensity(chain: number, overdriveActive: boolean): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.setComboIntensity(chain, overdriveActive);
    }
  }

  private setActAmbienceAudio(actIndex: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.setActAmbience(actIndex);
    }
  }

  private playBubbleInflateAudio(radius: number, panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playBubbleInflate(radius, panX);
    } else {
      this.audio.playSfx('sfx_pearl_pop', 1.25, 0.72);
    }
  }

  private playBubblePopAudio(trappedCount: number, panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playBubblePopChord(trappedCount, panX);
    } else {
      this.audio.playSfx('sfx_shred_combo', 1.25, 0.96);
    }
  }

  private playAirSutureAudio(panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playAirSutureChord(panX);
    } else {
      this.audio.playSfx('sfx_stitch_weld', 1.38, 0.96);
    }
  }

  private playLassoShimmerAudio(progress01: number, panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playLassoShimmer(progress01, panX);
    }
  }

  private playBubbleChainAudio(step: number, trappedTotal: number, panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playBubbleChainChord(step, trappedTotal, panX);
    } else {
      this.audio.playSfx('sfx_shred_combo', 1.2 + step * 0.14, 0.98);
    }
  }

  private playShutterAudio(): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playShutterChime();
    } else {
      this.audio.playSfx('sfx_ui_blade', 1.45, 0.8);
    }
  }

  private playStarEarnedAudio(starIndex: 1 | 2 | 3): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playStarEarnedChime(starIndex);
    } else {
      this.audio.playSfx('sfx_pearl_pop', 1.2 + starIndex * 0.12, 0.72);
    }
  }

  private playBroodCrushAudio(panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playBroodCrushChord(panX);
    } else {
      this.audio.playSfx('sfx_shred_combo', 1.24, 0.92);
    }
  }

  private playThermalQuenchAudio(panX: number): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playThermalQuenchChord(panX);
    } else {
      this.audio.playSfx('sfx_stitch_weld', 1.42, 0.96);
    }
  }

  private playRelicUnlockAudio(): void {
    if (this.audio instanceof AudioEngine) {
      this.audio.playRelicUnlockFanfare();
    } else {
      this.audio.playSfx('sfx_pearl_pop', 1.35, 0.95);
    }
  }

  private getLiveAudioBands(): AudioFftBands {
    if (this.audio instanceof AudioEngine) {
      return this.audio.getAudioBands();
    }
    return this.fallbackAudioBands;
  }

  getRenderer(): IRendererEngine {
    return this.renderer;
  }

  getSave(): SaveData {
    return this.save;
  }

  getMode(): GameMode {
    return this.mode;
  }

  getDailyDateKey(): string {
    return getTodayDateKey();
  }

  getDailyBestScore(): number {
    return readDailyBestScore(this.save, this.activeDailyKey);
  }

  getCallouts(): FloatingCallout[] {
    return this.callouts;
  }

  getHud(): GameplayHudSnapshot {
    const gov = this.renderer.getQualityGovernor();
    return {
      phase: this.phase,
      mode: this.mode,
      chamber: this.chamber,
      act: this.act,
      score: Math.round(this.score),
      chain: this.chain,
      bestChainInRun: this.bestChainInRun,
      timeRemaining: Math.max(0, this.timeRemaining),
      pearls: this.pearls,
      maxPearls: this.stats.maxPearls,
      pearlCharge: this.pearlCharge,
      rimIntegrity: this.rimIntegrity,
      rimDanger: this.rimDanger,
      activeReagents: [...this.activeReagents],
      draftChoices: [...this.draftChoices],
      boss: this.boss
        ? {
            name: this.boss.def.name,
            title: this.boss.def.title,
            hp: Math.max(0, Math.round(this.boss.hp)),
            maxHp: this.boss.maxHp,
            phase: this.boss.phaseIndex + 1,
            phaseLabel: this.boss.def.phases[this.boss.phaseIndex].label,
          }
        : null,
      onboarding: { ...this.onboarding },
      endlessWave: this.endlessWave,
      fps: gov.fps,
      qualityTier: gov.tier,
      earnedStars: this.earnedStars,
      earnedEssences: this.earnedEssences,
      zeroPopBonus: this.zeroPopBonus,
      shredsTotal: this.shredsTotal,
      stitchesTotal: this.stitchesTotal,
      soundMuted: this.save.audio.muted,
      resonance: this.resonance,
      overdriveActive: this.overdriveActive,
      zoneActive: this.overdriveActive,
      feverProgress: this.resonance,
      actIndex: this.isZenMode
        ? this.zenActIndex
        : this.previewActIndex ?? (this.phase === 'title' || this.phase === 'atelier' ? 1 : this.act.number),
      cascadeMultiplier: this.chain > 0 ? Math.pow(2, Math.min(5, this.chain - 1)) : 1,
      clutchWelds: this.clutchWeldsTotal,
      clutchWeldsTotal: this.clutchWeldsTotal,
      chainBloom: this.chainBloom,
      activeSynergies: detectActiveSynergies(this.activeReagents).map((s) => s.name),
      bossPhaseBanner: this.bossPhaseBanner || undefined,
      dailyTwist: this.mode === 'daily' && this.activeDailyTwist ? this.activeDailyTwist : undefined,
      dailyTwistLabel: this.mode === 'daily' && this.activeDailyTwist ? this.activeDailyTwist : undefined,
      dailyBestScore:
        this.mode === 'daily'
          ? Math.max(readDailyBestScore(this.save, this.activeDailyKey), Math.round(this.score))
          : readDailyBestScore(this.save, getTodayDateKey()),
      dailyNewBest: this.mode === 'daily' && this.dailyNewBest ? true : undefined,
      bubbles: this.bubbles,
      bubbleCount: this.bubbles.length,
      audioBands: this.getLiveAudioBands(),
      isZenMode: this.isZenMode,
      zenActIndex: this.zenActIndex,
      zenAmbient: this.zenAmbient,
      relicPreviewBoss: this.relicPreviewBoss,
      gyroEnabled: this.gyroEnabled,
      bubbleHintReady:
        !this.onboarding.active &&
        !this.isZenMode &&
        this.phase === 'playing' &&
        this.enemies.length >= 2 &&
        this.bubbles.length === 0 &&
        (this.chamber.index >= 2 || this.mode === 'endless'),
      liveStars:
        !this.isZenMode && this.chamber.parScore > 0
          ? computeLiveStarProgress(this.score, this.chamber.parScore).liveStars
          : 0,
      nextStarScore:
        !this.isZenMode && this.chamber.parScore > 0
          ? computeLiveStarProgress(this.score, this.chamber.parScore).nextStarScore
          : null,
      newlyUnlockedRelicBoss: this.phase === 'victory' ? this.newlyUnlockedRelicBoss : null,
      onboardingGuide: this.getOnboardingGuideOverlay(),
      defeatTip: this.phase === 'defeat' && this.defeatTip ? this.defeatTip : undefined,
    };
  }

  // ---------- NAVIGATION & MODE ENTRY ----------

  continueCampaign(): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    const idx = clamp(this.save.highestUnlockedIndex, 1, CHAMBERS.length);
    const target = CHAMBERS[idx - 1] ?? CHAMBERS[0];
    this.startCampaignChamber(target.id);
  }

  startCampaignChamber(chamberId: ChamberId): void {
    this.audio.unlock();
    this.isZenMode = false;
    this.relicPreviewBoss = null;
    this.mode = 'campaign';
    this.rng = Math.random;
    const nextChamber = getChamberById(chamberId);
    const switchingAct = nextChamber.actId !== this.chamber.actId || this.phase === 'title' || this.phase === 'atlas';
    if (switchingAct || nextChamber.chamberInAct === 1) {
      this.activeReagents = [];
    }
    this.loadChamber(nextChamber, switchingAct);
  }

  startEndless(): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    this.isZenMode = false;
    this.relicPreviewBoss = null;
    this.mode = 'endless';
    this.endlessWave = 1;
    this.activeReagents = [];
    this.rng = Math.random;
    const waveChamber = this.buildEndlessChamber(1);
    this.loadChamber(waveChamber, true);
  }

  startDaily(): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    this.isZenMode = false;
    this.relicPreviewBoss = null;
    this.mode = 'daily';
    this.activeDailyKey = getTodayDateKey();
    this.rng = mulberry32(hashDateKey(this.activeDailyKey));

    // Deterministic starting sovereign/rare reagent for today's Daily Seeded Chamber
    const specialReagents = REAGENTS.filter((r) => r.rarity !== 'common');
    const picked = specialReagents[Math.floor(this.rng() * specialReagents.length)] ?? REAGENTS[0];
    this.activeReagents = [picked.id];

    const dailyChamber = this.buildDailyChamber(this.activeDailyKey);
    this.loadChamber(dailyChamber, true);
  }

  private buildEndlessChamber(wave: number): ChamberDef {
    // 5-World Tetris-Effect Journey: cycle through all 5 distinct 3D Worlds every wave!
    const actIdx = (wave - 1) % ACTS.length;
    const act = ACTS[actIdx];
    const worldNames = [
      'Solar Conservatory',
      'Monsoon Observatory',
      'Borealis Sanctuary',
      'Vermilion Mirage',
      'Solar Eclipse',
    ];
    const worldShapes: FrameShape[] = ['circle', 'hex', 'crown', 'catenoid', 'crucible'];
    const shape = wave >= 6 && wave % 2 === 0 ? 'split' : worldShapes[actIdx];
    const isBossWave = wave % 5 === 0;
    const bossIds = Object.keys(BOSSES) as Array<keyof typeof BOSSES>;
    const bossId = isBossWave ? bossIds[(Math.floor(wave / 5) - 1) % bossIds.length] : undefined;

    const features: HazardFeature[] = [];
    if (actIdx === 0) {
      features.push({ kind: 'sunbeam', x: 0, y: 0.14, radius: 0.23 });
    } else if (actIdx === 1) {
      features.push({ kind: 'twin_drop', x: 0, y: 0.08, radius: 0.18, speed: Math.max(2.6, 4.0 - wave * 0.08) });
    } else if (actIdx === 2) {
      features.push({ kind: 'frost_vent', x: -0.36, y: -0.24, radius: 0.21 });
      features.push({ kind: 'molten_vent', x: 0.36, y: 0.24, radius: 0.19 });
    } else if (actIdx === 3) {
      features.push({ kind: 'molten_vent', x: 0.32, y: -0.24, radius: 0.2 });
      features.push({ kind: 'sunbeam', x: -0.24, y: 0.2, radius: 0.21 });
    } else {
      features.push({ kind: 'rotating_arm', x: 0, y: 0, radius: 0.58, speed: 0.65 + wave * 0.04 });
    }

    if (wave >= 2) {
      features.push({ kind: 'pin', x: -0.36, y: 0.22, radius: 0.08 });
      features.push({ kind: 'pin', x: 0.36, y: -0.22, radius: 0.08 });
    }
    if (wave >= 6 && actIdx !== 4) {
      features.push({ kind: 'rotating_arm', x: 0, y: 0, radius: 0.56, speed: 0.62 + wave * 0.03 });
    }

    const enemyMix: EnemyKind[] =
      wave === 1
        ? ['capillary_spider', 'meniscus_leech']
        : wave <= 3
          ? ['capillary_spider', 'meniscus_leech', 'prism_sentinel']
          : ['capillary_spider', 'meniscus_leech', 'prism_sentinel', 'thermal_mite', 'rival_skimmer'];

    const loopChamberSlot = isBossWave ? 5 : ((Math.floor((wave - 1) / ACTS.length) % 4) + 1);
    const worldName = worldNames[actIdx];

    return {
      id: `c${actIdx + 1}_${loopChamberSlot}` as ChamberId,
      actId: act.id,
      index: Math.min(25, wave),
      chamberInAct: loopChamberSlot,
      name: isBossWave ? `Wave ${wave} · ${worldName} Boss` : `Wave ${wave} · ${worldName}`,
      subtitle: isBossWave
        ? 'Vanquish the sovereign guardian to ascend.'
        : 'Journey across all five worlds with stacking synergies.',
      frameShape: shape,
      durationSec: isBossWave ? 160 : 50 + Math.min(26, wave * 2),
      gravitySlope:
        actIdx === 3 || wave >= 4
          ? { x: Math.sin(wave * 1.1) * 0.18, y: -0.15 }
          : { x: 0, y: 0 },
      catenoidCurvature: actIdx === 3 ? Math.min(0.48, 0.24 + wave * 0.03) : Math.min(0.42, wave * 0.04),
      features,
      enemyMix,
      spawnIntervalSec: isBossWave
        ? Math.max(2.1, 2.9 - wave * 0.05)
        : Math.max(1.2, 2.45 - wave * 0.11),
      maxEnemies: isBossWave
        ? Math.min(10, 6 + Math.floor(wave / 3))
        : Math.min(16, 6 + wave),
      parScore: 5500 + wave * 2800,
      parChain: Math.min(8, 3 + Math.floor(wave / 2)),
      bossId,
      essenceReward: 140 + wave * 45,
    };
  }

  private buildDailyChamber(dateKey: string): ChamberDef {
    const actIdx = Math.floor(this.rng() * ACTS.length);
    const act = ACTS[actIdx];

    const dailyTwists: Array<{
      twist: string;
      desc: string;
      shape: FrameShape;
      gravitySlope: Vec2;
      catenoidCurvature: number;
      spawnIntervalSec: number;
      maxEnemies: number;
      features: HazardFeature[];
    }> = [
      {
        twist: 'SOLAR BLITZ',
        desc: 'Sunbeam scorch focal spot and swift hunter packs.',
        shape: 'circle',
        gravitySlope: { x: 0.06, y: -0.06 },
        catenoidCurvature: 0.14,
        spawnIntervalSec: 1.58,
        maxEnemies: 12,
        features: [
          { kind: 'sunbeam', x: 0.14, y: -0.1, radius: 0.24 },
          { kind: 'pin', x: -0.36, y: 0.22, radius: 0.08 },
          { kind: 'pin', x: 0.36, y: -0.22, radius: 0.08 },
        ],
      },
      {
        twist: 'MONSOON TEMPEST',
        desc: 'Raindrop shock rings and twin capillary drops.',
        shape: 'hex',
        gravitySlope: { x: -0.1, y: -0.12 },
        catenoidCurvature: 0.18,
        spawnIntervalSec: 1.72,
        maxEnemies: 11,
        features: [
          { kind: 'twin_drop', x: 0, y: 0.08, radius: 0.19, speed: 3.4 },
          { kind: 'sunbeam', x: -0.26, y: -0.16, radius: 0.22 },
          { kind: 'pin', x: 0.34, y: 0.22, radius: 0.08 },
        ],
      },
      {
        twist: 'BOREALIS GLASS',
        desc: 'Cryo-freeze pockets and brittle thermal vents.',
        shape: 'crown',
        gravitySlope: { x: 0, y: -0.1 },
        catenoidCurvature: 0.22,
        spawnIntervalSec: 1.78,
        maxEnemies: 11,
        features: [
          { kind: 'frost_vent', x: -0.35, y: 0.24, radius: 0.22 },
          { kind: 'molten_vent', x: 0.35, y: -0.24, radius: 0.2 },
          { kind: 'frost_vent', x: 0.08, y: 0.32, radius: 0.19 },
        ],
      },
      {
        twist: 'MIRAGE GALE',
        desc: 'Curved catenoid dome and shifting desert gusts.',
        shape: 'catenoid',
        gravitySlope: { x: 0.22, y: -0.16 },
        catenoidCurvature: 0.38,
        spawnIntervalSec: 1.7,
        maxEnemies: 11,
        features: [
          { kind: 'molten_vent', x: -0.32, y: -0.2, radius: 0.21 },
          { kind: 'sunbeam', x: 0.28, y: 0.18, radius: 0.22 },
          { kind: 'rotating_arm', x: 0, y: 0, radius: 0.56, speed: 0.68 },
        ],
      },
      {
        twist: 'ECLIPSE ABYSS',
        desc: 'Orbital event horizon and sweeping shadow arm.',
        shape: 'crucible',
        gravitySlope: { x: -0.12, y: 0.12 },
        catenoidCurvature: 0.28,
        spawnIntervalSec: 1.64,
        maxEnemies: 12,
        features: [
          { kind: 'rotating_arm', x: 0, y: 0, radius: 0.58, speed: -0.74 },
          { kind: 'frost_vent', x: -0.34, y: 0.24, radius: 0.2 },
          { kind: 'molten_vent', x: 0.34, y: -0.24, radius: 0.2 },
        ],
      },
    ];

    const preset = dailyTwists[actIdx] ?? dailyTwists[0];
    this.activeDailyTwist = preset.twist;

    return {
      id: `c${actIdx + 1}_3` as ChamberId,
      actId: act.id,
      index: actIdx * 5 + 3,
      chamberInAct: 3,
      name: `Daily · ${preset.twist}`,
      subtitle: `${dateKey} · ${preset.desc}`,
      frameShape: preset.shape,
      durationSec: 75,
      gravitySlope: preset.gravitySlope,
      catenoidCurvature: preset.catenoidCurvature,
      features: preset.features,
      enemyMix: ['capillary_spider', 'meniscus_leech', 'prism_sentinel', 'thermal_mite', 'rival_skimmer'],
      spawnIntervalSec: preset.spawnIntervalSec,
      maxEnemies: preset.maxEnemies,
      parScore: 18500,
      parChain: 6,
      essenceReward: 400,
    };
  }

  private loadChamber(chamber: ChamberDef, announceAct: boolean): void {
    this.chamber = chamber;
    this.act = getActById(chamber.actId);
    this.stats = compileReagentStats(this.activeReagents);
    this.previewThemeId = null;
    this.previewActIndex = null;
    this.relicPreviewBoss = null;
    this.bubbles = [];
    this.trappedEnemyIdsSet.clear();
    this.dragTrail = [];
    this.pendingBubbleChains = [];
    this.bubbleChainArcs = [];
    this.silkFilaments = [];
    this.silkFilamentOwners.clear();
    this.solarBeams = [];
    this.solarDeflectCooldown = 0;
    this.rivalStylus = null;
    this.duelParryCooldown = 0;
    this.broodEggs = [];
    this.broodEggSpawnTimer = 3.0;
    this.thermalRing = null;
    this.thermalCycleTimer = 2.6;
    this.thermalQuenchCooldown = 0;
    this.liveStarsEarned = 0;
    this.newlyUnlockedRelicBoss = null;
    this.defeatTip = '';
    this.gateAngle = 0;
    this.catenoidBreath = 0;
    this.vistaPulseTimer = 2.0;

    this.holes = [];
    this.enemies = [];
    this.dews = [];
    this.stitches = [];
    this.stitchMeta.clear();
    this.pulses = [];
    this.callouts = [];
    this.delayedWaves = [];
    this.microPearls = [];
    this.enemyTelegraphed.clear();
    this.bossTelegraphed = false;
    this.bossInvulnTimer = 0;
    this.bossDamageIcd = 0;
    this.bossPhaseBanner = '';
    this.bossPhaseBannerTimer = 0;
    this.dailyNewBest = false;
    if (this.mode !== 'daily') {
      this.activeDailyTwist = '';
    }
    this.twinDropTrackers = chamber.features
      .filter((f) => f.kind === 'twin_drop')
      .map((feature) => ({ feature, timer: (feature.speed ?? 4.0) * 0.65 }));

    this.simTime = 0;
    if (this.mode !== 'endless' || this.endlessWave === 1) {
      this.score = 0;
    }
    this.chain = 0;
    this.shredStreak = 0;
    this.chainDecayTimer = 0;
    this.bestChainInRun = 0;
    this.timeRemaining = chamber.durationSec;
    this.pearls = this.stats.maxPearls;
    this.pearlCharge = 0;
    this.rimShields = this.maxRimShields;
    this.rimIntegrity = 1;
    this.rimDanger = 0;
    this.rimBreachCooldown = 0;
    this.rimGraceUsed = false;
    this.zeroPopBonus = true;
    this.lastSnapPopCalloutTime = -9;
    this.shredsTotal = 0;
    this.stitchesTotal = 0;
    this.clutchWeldsTotal = 0;
    this.resonance = 0;
    this.overdriveActive = false;
    this.overdriveTimer = 0;
    this.resonanceIdleTimer = 0;
    this.zoneCascadeQueue = [];
    this.zoneCascadeStep = 0;
    this.zoneCascadeTimer = 0;
    this.packWaveCounter = 0;
    this.focalSpot = this.act.number === 1 ? { x: 0, y: 0, radius: 0.24 } : this.act.number === 5 ? { x: 0, y: 0, radius: 0.28 } : null;
    this.actMechanicTimer = 1.4;
    this.monsoonRings = [];
    this.frozenEnemies.clear();
    this.desertWindActive = false;
    this.desertWindDir = { x: 1, y: 0 };
    this.desertWindTimer = 3.2;
    this.earnedStars = 0;
    this.earnedEssences = 0;
    // Fast, engaging opening: enemies enter quickly right from Second 1 on normal chambers
    this.spawnTimer = chamber.guidedOnboarding ? 1.8 : 0.55;
    this.dewSpawnTimer = 1.9;
    this.hitstopTimer = 0;
    this.hitstopFlash = 0;
    this.shakeAmount = 0;
    this.cameraPunch = 0;
    this.cameraZoom = 0;
    this.chainBloom = 0;
    this.tiltRecoil = { x: 0, y: 0 };
    this.parallaxFocus = { x: 0, y: 0 };
    this.wakeCarveCooldown = 0;
    this.dragCarveDist = 0;
    this.moltenSpawnCooldown = 0;
    this.crescendoTriggered = false;
    this.pendingNextChamberId = null;

    // Setup Boss if present (epic 3-phase climax tuning)
    if (chamber.bossId) {
      const def = BOSSES[chamber.bossId];
      const hpScale = this.mode === 'endless' ? 1 + (this.endlessWave - 5) * 0.12 : 1;
      const maxHp = Math.round(def.maxHp * 1.35 * hpScale);
      this.boss = {
        def,
        hp: maxHp,
        maxHp,
        phaseIndex: 0,
        x: 0,
        y: 0.12,
        angle: 0,
        attackTimer: 1.9,
        hitFlash: 0,
        vulnerableTimer: 0,
        silkNodes: this.buildBossSilkNodes(def.id, 3),
        domeRadius: def.id === 'boss_lung' ? 0.16 : 0,
      };
      this.audio.playMusic(def.id === 'boss_absolute_zero' ? 'bgm_boss_final' : 'bgm_boss_standard');
      this.audio.playVo(def.voId);
    } else {
      this.boss = null;
      this.audio.playMusic(this.act.bgmId);
      if (announceAct && !this.announcedActs.has(this.act.id)) {
        this.announcedActs.add(this.act.id);
        this.audio.playVo(this.act.voId);
      }
    }

    // Setup 5-Step Stress-Free Plain-English Hands-On Coach on Act 1-1 ("First Touch")
    if (this.mode === 'campaign' && chamber.guidedOnboarding && !this.save.onboardingCompleted) {
      this.onboardingDragDist = 0;
      this.onboardingPulseTimer = 0.05;
      this.onboardingGuidePhase = 0;
      this.onboardingStepTimer = 0;
      this.onboarding = {
        active: true,
        step: 0,
        stepProgress: 0,
        promptTitle: 'STEP 1 OF 5 · OPEN A TRAP',
        promptHint: 'Drag slowly across the glowing line to open a dark trap hole.',
      };
    } else {
      this.onboarding = {
        active: false,
        step: 4,
        stepProgress: 1,
        promptTitle: '',
        promptHint: '',
      };
    }

    this.fluid.reset(chamber);
    this.renderer.applyTheme(THEMES[this.save.activeTheme]);
    this.renderer.setChamberGeometry(chamber);
    this.audio.setTension(0);
    this.setActAmbienceAudio(this.act.number);
    this.phase = 'playing';

    // Seed immediate engagement: calm lone spider on Step 0 of Tutorial, or predator pack on live chambers
    if (this.onboarding.active) {
      this.spawnEnemyAt('capillary_spider', 0.08, 0.12);
      this.spawnPulse(-0.34, -0.02, 0.24, '#ffe184', 0.9);
    } else {
      this.spawnDewAt(0.18, 0.14);
      this.spawnDewAt(-0.22, -0.16);
      if (this.boss) {
        this.spawnEnemy();
      } else {
        this.spawnPredatorPack();
      }
    }
    this.notifyUI();
  }

  private buildBossSilkNodes(bossId: string, count: number): Array<{ x: number; y: number; active: boolean }> {
    if (bossId !== 'boss_broodmother') return [];
    const nodes: Array<{ x: number; y: number; active: boolean }> = [];
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + 0.4;
      nodes.push({
        x: Math.cos(ang) * 0.48,
        y: Math.sin(ang) * 0.48,
        active: true,
      });
    }
    return nodes;
  }

  pause(): void {
    if (this.phase !== 'playing') return;
    this.audio.playSfx('sfx_ui_blade');
    this.audio.setDragHum(false, 0, 350);
    this.phase = 'paused';
    this.notifyUI();
  }

  resume(): void {
    if (this.phase !== 'paused') return;
    this.audio.playSfx('sfx_ui_blade');
    this.phase = 'playing';
    this.notifyUI();
  }

  restartChamber(): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    if (this.mode === 'endless') {
      this.startEndless();
    } else if (this.mode === 'daily') {
      this.startDaily();
    } else {
      this.loadChamber(this.chamber, false);
    }
  }

  returnToTitle(): void {
    this.audio.playSfx('sfx_ui_blade');
    this.audio.setDragHum(false, 0, 350);
    this.audio.setTension(0);
    this.setComboAudioIntensity(0, false);
    this.previewThemeId = null;
    this.previewActIndex = null;
    this.isZenMode = false;
    this.relicPreviewBoss = null;
    this.bubbles = [];
    this.trappedEnemyIdsSet.clear();
    this.dragTrail = [];
    this.pendingBubbleChains = [];
    this.bubbleChainArcs = [];
    this.silkFilaments = [];
    this.silkFilamentOwners.clear();
    this.solarBeams = [];
    this.rivalStylus = null;
    this.broodEggs = [];
    this.thermalRing = null;
    this.liveStarsEarned = 0;
    this.newlyUnlockedRelicBoss = null;
    this.boss = null;
    this.bossPhaseBanner = '';
    this.bossPhaseBannerTimer = 0;
    this.activeDailyTwist = '';
    this.dailyNewBest = false;
    this.titleAmbientPulseTimer = 1.4;
    this.resonance = 0;
    this.overdriveActive = false;
    this.overdriveTimer = 0;
    this.holes = [];
    this.enemies = [];
    this.dews = [];
    this.stitches = [];
    this.stitchMeta.clear();
    this.pulses = [];
    this.callouts = [];
    this.chamber = CHAMBERS[0];
    this.act = ACTS[0];
    this.fluid.reset(this.chamber);
    this.renderer.applyTheme(THEMES[this.save.activeTheme]);
    this.renderer.setChamberGeometry(this.chamber);
    this.phase = 'title';
    this.audio.playMusic('bgm_title');
    this.setActAmbienceAudio(1);
    this.notifyUI();
  }

  openAtlas(): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    this.audio.setDragHum(false, 0, 350);
    this.previousMenuPhase = this.phase === 'playing' || this.phase === 'paused' ? 'title' : this.phase;
    this.phase = 'atlas';
    this.notifyUI();
  }

  /**
   * Live-transforms the 3D World & Act acoustic ambience behind the frosted Chambers Atlas when browsing Worlds I-V!
   */
  previewAct(actIndex: number): void {
    const clamped = clamp(Math.round(actIndex), 1, 5);
    this.previewActIndex = clamped;
    this.vistaPulseTimer = 2.0;
    this.setActAmbienceAudio(clamped);
    const maybePreview = this.renderer as unknown as { previewAct?: (n: number) => void };
    maybePreview.previewAct?.(clamped);
    this.playSfxSpatial('sfx_ui_blade', 1.0 + (clamped - 1) * 0.05, 0.72, 0);
  }

  isChamberUnlocked(chamber: { id: ChamberId; index: number; chamberInAct: number }): boolean {
    return checkChamberUnlocked(this.save, chamber);
  }

  /**
   * ZEN OPTICAL SANDBOX: Meditative zero-enemy, zero-timer 3D bubble-sculpting & live 5-World audio toy!
   */
  startZen(actIndex = 1): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    this.isZenMode = true;
    this.zenActIndex = clamp(Math.round(actIndex), 1, 5);
    this.relicPreviewBoss = null;
    this.previewActIndex = null;
    this.mode = 'campaign';
    this.activeReagents = [];
    this.activeDailyTwist = '';
    this.bossPhaseBanner = '';
    this.bossPhaseBannerTimer = 0;

    const zenChamber = this.buildZenChamber(this.zenActIndex);
    this.chamber = zenChamber;
    this.act = getActById(zenChamber.actId);
    this.stats = compileReagentStats([]);

    this.holes = [];
    this.enemies = [];
    this.dews = [];
    this.stitches = [];
    this.stitchMeta.clear();
    this.pulses = [];
    this.callouts = [];
    this.bubbles = [];
    this.trappedEnemyIdsSet.clear();
    this.dragTrail = [];
    this.pendingBubbleChains = [];
    this.bubbleChainArcs = [];
    this.silkFilaments = [];
    this.silkFilamentOwners.clear();
    this.solarBeams = [];
    this.rivalStylus = null;
    this.vistaPulseTimer = 2.0;
    this.zenAmbientTimer = 1.9;
    this.zenAmbientBeatCount = 0;
    this.delayedWaves = [];
    this.microPearls = [];
    this.boss = null;
    this.resonance = 0;
    this.overdriveActive = false;
    this.overdriveTimer = 0;
    this.rimDanger = 0;
    this.rimIntegrity = 1;
    this.pearls = this.stats.maxPearls;
    this.onboarding = {
      active: false,
      step: 4,
      stepProgress: 1,
      promptTitle: '',
      promptHint: '',
    };

    this.fluid.reset(zenChamber);
    this.renderer.applyTheme(THEMES[this.save.activeTheme]);
    this.renderer.setChamberGeometry(zenChamber);
    this.audio.setTension(0);
    this.setComboAudioIntensity(0, false);
    this.audio.playMusic(this.act.bgmId);
    this.setActAmbienceAudio(this.zenActIndex);
    this.phase = 'playing';

    this.fluid.applyPearlWave(0, 0, 0.45, 0.65);
    this.spawnPulse(0, 0, 0.52, '#ffe699', 0.65);
    this.playTitleArpeggioAudio(0, 0);
    this.notifyUI();
  }

  private buildZenChamber(actIndex: number): ChamberDef {
    const idx = clamp(Math.round(actIndex), 1, 5) - 1;
    const act = ACTS[idx] ?? ACTS[0];
    const worldNames = [
      'Solar Conservatory',
      'Monsoon Observatory',
      'Borealis Sanctuary',
      'Vermilion Mirage',
      'Solar Eclipse',
    ];
    return {
      id: `c${idx + 1}_1` as ChamberId,
      actId: act.id,
      index: idx * 5 + 1,
      chamberInAct: 1,
      name: `Zen · ${worldNames[idx]}`,
      subtitle: 'Draw loops to sculpt floating prism bubbles. Tap to chime.',
      frameShape: 'circle',
      durationSec: 9999,
      gravitySlope: { x: 0, y: 0 },
      catenoidCurvature: idx === 3 ? 0.16 : 0,
      features: [],
      enemyMix: [],
      spawnIntervalSec: 99,
      maxEnemies: 0,
      parScore: 0,
      parChain: 1,
      essenceReward: 0,
    };
  }

  setZenAct(actIndex: number): void {
    const clamped = clamp(Math.round(actIndex), 1, 5);
    this.zenActIndex = clamped;
    if (!this.isZenMode) {
      this.startZen(clamped);
      return;
    }
    const zenChamber = this.buildZenChamber(clamped);
    this.chamber = zenChamber;
    this.act = getActById(zenChamber.actId);
    this.renderer.setChamberGeometry(zenChamber);
    this.vistaPulseTimer = 2.0;
    const maybePreview = this.renderer as unknown as { previewAct?: (n: number) => void };
    maybePreview.previewAct?.(clamped);
    this.audio.playMusic(this.act.bgmId);
    this.setActAmbienceAudio(clamped);
    this.fluid.applyPearlWave(0, 0, 0.48, 0.62);
    this.spawnPulse(0, 0, 0.56, this.act.accentHex, 0.72);
    this.playTitleArpeggioAudio(0, 0);
    this.haptic(8);
    this.notifyUI();
  }

  clearZen(): void {
    if (!this.isZenMode) return;
    for (const b of this.bubbles) {
      this.spawnPulse(b.x, b.y, b.radius + 0.18, '#ffe699', 0.55);
      this.renderer.spawnBurstParticles(b.x, b.y, '#ffd86b', 10);
    }
    this.bubbles = [];
    this.trappedEnemyIdsSet.clear();
    this.dragTrail = [];
    this.holes = [];
    this.stitches = [];
    this.stitchMeta.clear();
    this.fluid.reset(this.chamber);
    this.playTitleArpeggioAudio(0.2, 0.1);
    this.haptic(8);
    this.notifyUI();
  }

  setZenAmbient(enabled: boolean): void {
    const next = Boolean(enabled);
    if (this.zenAmbient === next) return;
    this.zenAmbient = next;
    this.zenAmbientTimer = 0.65;
    this.audio.playSfx('sfx_ui_blade', this.zenAmbient ? 1.14 : 0.94, 0.72);
    this.notifyUI();
  }

  isZenAmbient(): boolean {
    return this.zenAmbient;
  }

  /**
   * ZEN & RELIC POSTCARD SNAP: Captures a clean, HUD-free WebGL PNG postcard via NewtonRenderer (zero Canvas2D)!
   */
  snapPostcard(): string | null {
    this.playShutterAudio();
    this.haptic(8);
    const maybeCapture = this.renderer as unknown as { captureCleanPostcard?: () => string };
    const dataUrl = maybeCapture.captureCleanPostcard?.() ?? null;
    if (dataUrl && typeof document !== 'undefined') {
      try {
        const link = document.createElement('a');
        const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
        link.href = dataUrl;
        link.download = `newton-black-${stamp}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch {
        // Ignore restricted download environments
      }
    }
    return dataUrl;
  }

  /**
   * 3D BOSS RELIC GALLERY: Inspect interactive 360-spinnable 3D Boss sculptures in Atelier museum spotlight!
   */
  openRelics(bossIdx = 0): void {
    this.openAtelier();
    this.relicPreviewBoss = clamp(Math.round(bossIdx), 0, 4);
    this.relicOrbit = { yaw: 0.35, pitch: 0.12 };
    this.notifyUI();
  }

  setRelicPreview(bossIdx: number | null): void {
    const next = bossIdx === null ? null : clamp(Math.round(bossIdx), 0, 4);
    if (this.relicPreviewBoss === next) return;
    this.relicPreviewBoss = next;
    this.relicOrbit = { yaw: 0.35, pitch: 0.12 };
    this.audio.playSfx('sfx_ui_blade', next === null ? 0.96 : 1.04 + next * 0.04, 0.72);
    this.notifyUI();
  }

  orbitRelic(dx: number, dy: number): void {
    this.relicOrbit.yaw += dx * 0.012;
    this.relicOrbit.pitch = clamp(this.relicOrbit.pitch + dy * 0.009, -0.78, 0.78);
  }

  /**
   * REAL-PHONE GYROSCOPE TILT: Spring-damped DeviceOrientationEvent driving live 3D vessel gimbal & parallax!
   */
  setGyroEnabled(enabled: boolean): void {
    const next = Boolean(enabled);
    if (this.gyroEnabled === next) return;
    this.gyroEnabled = next;
    persistGyroEnabled(this.gyroEnabled);
    if (typeof window !== 'undefined') {
      window.removeEventListener('deviceorientation', this.boundOnDeviceOrientation);
      if (this.gyroEnabled) {
        window.addEventListener('deviceorientation', this.boundOnDeviceOrientation);
      } else {
        this.gyroTarget.x = 0;
        this.gyroTarget.y = 0;
      }
    }
    this.notifyUI();
  }

  getGyroEnabled(): boolean {
    return this.gyroEnabled;
  }

  isGyroEnabled(): boolean {
    return this.gyroEnabled;
  }

  private handleDeviceOrientation(e: DeviceOrientationEvent): void {
    if (!this.gyroEnabled) return;
    const gamma = typeof e.gamma === 'number' && Number.isFinite(e.gamma) ? e.gamma : 0;
    const beta = typeof e.beta === 'number' && Number.isFinite(e.beta) ? e.beta : 45;
    this.gyroTarget.x = clamp(gamma / 36, -1, 1) * 0.22;
    this.gyroTarget.y = clamp((beta - 45) / 36, -1, 1) * 0.22;
  }

  openAtelier(): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    this.audio.setDragHum(false, 0, 350);
    this.audio.setTension(0);
    this.previousMenuPhase = this.phase === 'title' || this.phase === 'atlas' ? this.phase : 'title';
    this.previewActIndex = null;
    this.isZenMode = false;
    this.relicPreviewBoss = null;
    this.bubbles = [];
    this.trappedEnemyIdsSet.clear();
    this.dragTrail = [];
    this.boss = null;
    this.holes = [];
    this.enemies = [];
    this.dews = [];
    this.stitches = [];
    this.stitchMeta.clear();
    this.pulses = [];
    this.callouts = [];
    this.chamber = CHAMBERS[0];
    this.act = ACTS[0];
    this.fluid.reset(this.chamber);
    this.renderer.setChamberGeometry(this.chamber);
    this.renderer.applyTheme(THEMES[this.previewThemeId ?? this.save.activeTheme]);
    this.phase = 'atelier';
    this.setActAmbienceAudio(1);
    this.notifyUI();
  }

  getActiveAtelierThemeId(): ThemeId {
    return this.previewThemeId ?? this.save.activeTheme;
  }

  openCodex(): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    this.previousMenuPhase = this.phase === 'paused' ? 'paused' : 'title';
    this.phase = 'codex';
    this.notifyUI();
  }

  openSettings(): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    this.previousMenuPhase = this.phase === 'paused' ? 'paused' : 'title';
    this.phase = 'settings';
    this.notifyUI();
  }

  closeOverlay(): void {
    this.audio.playSfx('sfx_ui_blade');
    this.relicPreviewBoss = null;
    if (this.previewThemeId) {
      this.previewThemeId = null;
      this.renderer.applyTheme(THEMES[this.save.activeTheme]);
    }
    if (this.previewActIndex !== null) {
      this.previewActIndex = null;
      const restoreAct = this.previousMenuPhase === 'paused' ? this.act.number : 1;
      this.setActAmbienceAudio(restoreAct);
      const maybePreview = this.renderer as unknown as { previewAct?: (n: number) => void };
      maybePreview.previewAct?.(restoreAct);
    }
    this.phase = this.previousMenuPhase === 'paused' ? 'paused' : 'title';
    this.notifyUI();
  }

  previewTheme(themeId: ThemeId): void {
    this.previewThemeId = themeId;
    this.renderer.applyTheme(THEMES[themeId]);
    this.audio.playSfx('sfx_ui_blade', 1.08, 0.75);
    this.notifyUI();
  }

  selectTheme(themeId: ThemeId): boolean {
    const def = THEMES[themeId];
    if (!def) return false;
    const unlocked = this.save.unlockedThemes.includes(themeId);
    if (!unlocked) {
      if (this.save.essences < def.unlockCost) return false;
      this.save = {
        ...this.save,
        essences: this.save.essences - def.unlockCost,
        unlockedThemes: [...this.save.unlockedThemes, themeId],
        activeTheme: themeId,
      };
    } else {
      this.save = { ...this.save, activeTheme: themeId };
    }
    this.previewThemeId = null;
    persistSaveData(this.save);
    this.renderer.applyTheme(def);
    (window as unknown as { NewtonAndroid?: { syncWallpaperTheme?: (t: string) => void } }).NewtonAndroid?.syncWallpaperTheme?.(def.id);
    this.audio.playSfx('sfx_pearl_pop', 1.15, 0.8);
    this.notifyUI();
    return true;
  }

  updateAudioSettings(partial: Partial<AudioSettings>): void {
    this.audio.unlock();
    this.save = mergeAudioSettings(this.save, partial);
    this.audio.applySettings(this.save.audio);
    this.notifyUI();
  }

  setQualityPreference(pref: 'auto' | QualityTier): void {
    this.save = setSaveQualityPreference(this.save, pref);
    this.renderer.getQualityGovernor().setPreference(pref);
    this.notifyUI();
  }

  setHapticsEnabled(enabled: boolean): void {
    this.save = { ...this.save, hapticsEnabled: enabled };
    persistSaveData(this.save);
    this.notifyUI();
  }

  skipOnboarding(): void {
    if (!this.onboarding.active) return;
    this.clearGuideStitches();
    this.onboarding = {
      active: false,
      step: 4,
      stepProgress: 1,
      promptTitle: '',
      promptHint: '',
    };
    this.save = { ...this.save, onboardingCompleted: true };
    persistSaveData(this.save);
    if (this.enemies.length === 0) {
      this.spawnEnemy();
    }
    this.notifyUI();
  }

  resetOnboarding(): void {
    this.save = { ...this.save, onboardingCompleted: false };
    persistSaveData(this.save);
    this.notifyUI();
  }

  /**
   * Immediately launches the 5-Step Plain-English Hands-On Tutorial on Act 1-1 ("First Touch").
   */
  startGuidedTutorial(): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    this.save = { ...this.save, onboardingCompleted: false };
    persistSaveData(this.save);
    this.startCampaignChamber('c1_1');
  }

  startTutorial(): void {
    this.startGuidedTutorial();
  }

  advanceFromVictory(): void {
    this.audio.playSfx('sfx_ui_blade');
    if (this.mode === 'endless') {
      this.openReagentDraft();
      return;
    }
    if (this.mode === 'daily') {
      this.returnToTitle();
      return;
    }

    const nextIndex = this.chamber.index + 1;
    if (nextIndex > CHAMBERS.length) {
      this.openAtlas();
      return;
    }

    const nextChamber = CHAMBERS[nextIndex - 1];
    this.pendingNextChamberId = nextChamber.id;
    if (nextChamber.actId === this.chamber.actId) {
      this.openReagentDraft();
    } else {
      this.activeReagents = [];
      this.loadChamber(nextChamber, true);
    }
  }

  private openReagentDraft(): void {
    const owned = new Set(this.activeReagents);
    const pool = REAGENTS.filter((r) => !owned.has(r.id));
    const source = pool.length >= 3 ? pool : REAGENTS;
    const shuffled = [...source].sort(() => this.rng() - 0.5);
    let picks = shuffled.slice(0, 3).map((r) => r.id);

    // Balatro-style Synergy-Smart weighting: if player has 1/2 of a Synergy family, ~68% chance to offer a partner!
    const partners = getSynergyPartners(this.activeReagents).filter((id) => !picks.includes(id));
    if (partners.length > 0 && this.rng() < 0.68) {
      const bonusPartner = partners[Math.floor(this.rng() * partners.length)];
      if (bonusPartner) {
        picks = [bonusPartner, picks[0], picks[1]].sort(() => this.rng() - 0.5);
      }
    }

    this.draftChoices = picks;
    this.phase = 'reagent_draft';
    this.notifyUI();
  }

  pickReagent(reagentId: ReagentId): void {
    this.audio.playSfx('sfx_pearl_pop', 1.18, 0.9);
    const prevSynergies = new Set(detectActiveSynergies(this.activeReagents).map((s) => s.id));
    if (!this.activeReagents.includes(reagentId)) {
      this.activeReagents.push(reagentId);
    }
    this.stats = compileReagentStats(this.activeReagents);
    const unlockedSynergies = detectActiveSynergies(this.activeReagents).filter((s) => !prevSynergies.has(s.id));
    this.draftChoices = [];

    if (this.mode === 'endless') {
      this.endlessWave += 1;
      const nextWave = this.buildEndlessChamber(this.endlessWave);
      this.loadChamber(nextWave, true);
    } else if (this.pendingNextChamberId) {
      const next = getChamberById(this.pendingNextChamberId);
      this.pendingNextChamberId = null;
      this.loadChamber(next, false);
    } else {
      this.phase = 'playing';
      this.notifyUI();
    }

    // Celebratory Balatro-style Specimen Synergy ignition banner on chamber entry!
    if (unlockedSynergies.length > 0) {
      const syn = unlockedSynergies[0];
      this.playOverdriveAudio();
      this.renderer.spawnBurstParticles(0, 0, '#ffd86b', 32);
      this.spawnPulse(0, 0, 0.78, '#ffd86b', 1.15);
      this.spawnCallout(0, 0.18, `${syn.name}!`, '#ffd86b', 1.15);
    }
  }

  async checkForUpdates(): Promise<UpdateCheckResult> {
    try {
      const res = await fetch('./version.json', { cache: 'no-store' });
      if (!res.ok) {
        return {
          status: 'error',
          buildId: LOCAL_BUILD_ID,
          message: `LOCAL BUILD • ${LOCAL_BUILD_ID}`,
        };
      }
      const data = (await res.json()) as { buildId?: string; version?: string };
      const remoteBuild = data.buildId ?? LOCAL_BUILD_ID;
      // Never downgrade-loop if an older cached version.json is served against a newer client build
      if (remoteBuild <= LOCAL_BUILD_ID) {
        return {
          status: 'up_to_date',
          buildId: LOCAL_BUILD_ID,
          message: `UP TO DATE • BUILD ${LOCAL_BUILD_ID}`,
        };
      }

      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      setTimeout(() => window.location.reload(), 450);
      return {
        status: 'updated',
        buildId: remoteBuild,
        message: `UPDATING TO BUILD ${remoteBuild}…`,
      };
    } catch {
      return {
        status: 'up_to_date',
        buildId: LOCAL_BUILD_ID,
        message: `UP TO DATE • BUILD ${LOCAL_BUILD_ID}`,
      };
    }
  }

  // ---------- INPUT & ONE-THUMB GESTURES ----------

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      if (this.phase === 'playing') this.pause();
      else if (this.phase === 'paused') this.resume();
      else if (this.phase === 'atlas' || this.phase === 'atelier' || this.phase === 'codex' || this.phase === 'settings') {
        this.closeOverlay();
      }
    } else if (e.key === ' ' && this.phase === 'playing') {
      e.preventDefault();
      this.fireSurfactantPearl(this.pointerPos.x, this.pointerPos.y);
    }
  }

  private handlePointerDown(e: PointerEvent): void {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    this.audio.unlock();

    if (!this.welcomeVoPlayed && this.phase === 'title') {
      this.welcomeVoPlayed = true;
      this.audio.playVo('vo_welcome');
    }

    const pos = this.renderer.screenToArena(e.clientX, e.clientY);
    if (!pos) return;

    if (this.phase === 'title' || this.phase === 'atelier') {
      this.pointerDown = true;
      this.activePointerId = e.pointerId;
      this.pointerPos = { ...pos };
      this.pointerVel = { x: 0, y: 0 };
      this.lastScreenX = e.clientX;
      this.lastScreenY = e.clientY;
      this.titleChimeDist = 0;
      if (this.phase === 'atelier' && this.relicPreviewBoss !== null) {
        return;
      }
      // Strictly gate Start/Atelier liquid ripples & crystal shards to inside the circular vessel rim!
      if (Math.hypot(pos.x, pos.y) > 0.92) {
        return;
      }
      // Live touchable Start Screen glass-harp toy: golden-prismatic ripple + 3-note crystal arpeggio!
      const prismPalette = ['#ffd86b', '#7df9ff', '#ff9fe5', '#fff0b3'];
      const color = prismPalette[Math.floor(((Math.atan2(pos.y, pos.x) + Math.PI) / (Math.PI * 2)) * prismPalette.length) % prismPalette.length];
      this.fluid.applyPearlWave(pos.x, pos.y, 0.38, 0.92);
      this.spawnPulse(pos.x, pos.y, 0.48, color, 0.85);
      this.spawnPulse(pos.x, pos.y, 0.26, '#fff4cc', 0.65);
      this.renderer.spawnBurstParticles(pos.x, pos.y, '#ffd86b', 12);
      this.playTitleArpeggioAudio(pos.x, pos.y);
      this.haptic(8);
      return;
    }

    if (this.phase !== 'playing') return;
    e.preventDefault();

    this.pointerDown = true;
    this.activePointerId = e.pointerId;
    this.pointerDownTime = performance.now();
    this.lastMoveTime = this.pointerDownTime;
    this.pointerDownPos = { ...pos };
    this.pointerPos = { ...pos };
    this.pointerVel = { x: 0, y: 0 };
    this.lastScreenX = e.clientX;
    this.lastScreenY = e.clientY;
    this.pointerTravel = 0;
    this.dragCarveDist = 0;
    this.dragDidStitch = false;
    this.dragDidCarve = false;
    this.dragTrail = [{ x: pos.x, y: pos.y }];
    this.lassoShimmerStep = 0;
    this.lassoShimmerDist = 0;
  }

  private handlePointerMove(e: PointerEvent): void {
    if (!this.pointerDown || e.pointerId !== this.activePointerId) return;
    const pos = this.renderer.screenToArena(e.clientX, e.clientY);
    if (!pos) return;

    const prev = this.pointerPos;
    const dx = pos.x - prev.x;
    const dy = pos.y - prev.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 0.001) return;

    const nowMs = performance.now();
    const moveDtSec = Math.max(0.008, (nowMs - this.lastMoveTime) / 1000);
    this.lastMoveTime = nowMs;
    const instantSpeed = dist / moveDtSec; // arena units per second
    const elapsedSinceDownMs = nowMs - this.pointerDownTime;

    this.pointerPos = { ...pos };
    this.pointerVel = { x: dx, y: dy };
    this.pointerTravel += dist;

    if (this.phase === 'title' || this.phase === 'atelier') {
      if (this.phase === 'atelier' && this.relicPreviewBoss !== null) {
        const sdx = e.clientX - this.lastScreenX;
        const sdy = e.clientY - this.lastScreenY;
        this.lastScreenX = e.clientX;
        this.lastScreenY = e.clientY;
        this.orbitRelic(sdx, sdy);
        return;
      }
      // Strictly gate Start/Atelier film ripples & shards to inside the vessel rim (zero floating sky ripples!)
      if (Math.hypot(pos.x, pos.y) > 0.92) {
        this.audio.setDragHum(false, 0, 350);
        return;
      }
      // Live golden-prismatic waves + silky pentatonic crystal-harp glissando on the sunlit Start Screen dome!
      this.fluid.applyStylusStroke(pos.x, pos.y, dx, dy, 1.4, 0.2);
      this.titleChimeDist += dist;
      if (this.titleChimeDist >= 0.13) {
        this.titleChimeDist = 0;
        this.playTitleChimeAudio(pos.x, pos.y, clamp(0.5 + dist * 6, 0.5, 0.88));
        this.spawnPulse(pos.x, pos.y, 0.24, '#ffd86b', 0.5);
        this.renderer.spawnBurstParticles(pos.x, pos.y, '#fff0b3', 4);
      }
      const localTitleNm = this.fluid.sampleThicknessNm(pos.x, pos.y);
      this.audio.setDragHum(true, clamp(dist * 14, 0.1, 0.58), localTitleNm);
      return;
    }

    if (this.phase !== 'playing') return;
    e.preventDefault();

    // Record drag polyline for 3D BUBBLE-LASSO loop detection & rising harmonic loop-trace shimmer!
    const lastTrail = this.dragTrail[this.dragTrail.length - 1];
    if (!lastTrail || Math.hypot(pos.x - lastTrail.x, pos.y - lastTrail.y) >= 0.04) {
      this.dragTrail.push({ x: pos.x, y: pos.y });
      if (this.dragTrail.length > 42) this.dragTrail.shift();
    }
    if (!this.onboarding.active && isCurvingTowardClosure(this.dragTrail)) {
      this.lassoShimmerDist += dist;
      if (this.lassoShimmerDist >= 0.11) {
        this.lassoShimmerDist = 0;
        this.playLassoShimmerAudio(clamp(this.lassoShimmerStep / 7, 0, 1), pos.x);
        this.lassoShimmerStep = Math.min(7, this.lassoShimmerStep + 1);
      }
    }

    // ZEN OPTICAL SANDBOX: Silky fluid waves + glass-harp chimes + unlimited 3D Soap Bubble sculpting!
    if (this.isZenMode) {
      if (Math.hypot(pos.x, pos.y) > 0.94) {
        this.audio.setDragHum(false, 0, 350);
        return;
      }
      this.fluid.applyStylusStroke(pos.x, pos.y, dx, dy, 1.35, 0.14);
      this.titleChimeDist += dist;
      if (this.titleChimeDist >= 0.14) {
        this.titleChimeDist = 0;
        this.playTitleChimeAudio(pos.x, pos.y, clamp(0.48 + dist * 5, 0.48, 0.85));
        this.spawnPulse(pos.x, pos.y, 0.22, this.act.accentHex, 0.48);
      }
      if (dist > 0.015 && instantSpeed > 1.35) {
        this.trySlashBubbles(prev, pos);
      }
      this.tryCloseBubbleLasso();
      const zenNm = this.fluid.sampleThicknessNm(pos.x, pos.y);
      this.audio.setDragHum(true, clamp(dist * 16, 0.12, 0.65), zenNm);
      return;
    }

    // 1. Check ONE-THUMB SLASH-TO-STITCH + Hovering Bubble AIR SUTURE + Act 2/3 Slash Interactions!
    if (dist > 0.01) {
      this.trySlashStitch(prev, pos, dist);
      this.trySlashActInteractions(prev, pos);
      if (instantSpeed > 1.35 || this.dragDidStitch) {
        this.trySlashBubbles(prev, pos);
      }
    }

    // Check 3D BUBBLE-LASSO closure when curving a loop around >= 1 enemy (also live on Tutorial Step 3!)
    const canBubbleLassoNow = !this.onboarding.active || this.onboarding.step === 3;
    if (canBubbleLassoNow && !this.dragDidStitch && this.tryCloseBubbleLasso()) {
      const localNmLoop = this.fluid.sampleThicknessNm(pos.x, pos.y);
      this.audio.setDragHum(true, clamp(dist * 18, 0.14, 0.85), localNmLoop);
      return;
    }

    // Gesture clarity: fast flicks (SLASH) or strokes that just stitched NEVER drain film or spawn holes!
    const isOnboardingDragBeat = this.onboarding.active && this.onboarding.step === 0;
    const isOnboardingBubbleBeat = this.onboarding.active && this.onboarding.step === 3;
    const isFastSlash =
      !isOnboardingDragBeat &&
      (this.dragDidStitch || isOnboardingBubbleBeat || (elapsedSinceDownMs < 240 && instantSpeed > 1.85));

    // 2. Apply Hydrophobic Stylus stroke: plow Gold/Magenta crest ahead + drain Silver->Black wake ONLY on deliberate drags
    const thermalBoost = this.stats.thermalShield && this.isNearFeatureKind(pos.x, pos.y, 'molten_vent', 1.3) ? 1.35 : 1.0;
    const onboardingDrainBoost = isOnboardingDragBeat ? 1.55 : 1.0;
    const drainPower =
      isFastSlash || this.dragDidCarve
        ? 0.0
        : this.stats.wakeDrainEfficiency * onboardingDrainBoost;
    this.fluid.applyStylusStroke(
      pos.x,
      pos.y,
      dx,
      dy,
      this.stats.crestPushPower * thermalBoost,
      drainPower
    );

    // 3. Push enemies physically with the plowed Gold/Magenta wave crest!
    const ux = dx / dist;
    const uy = dy / dist;
    const pushRange = 0.25 + this.stats.goldWaveSpeedBonus * 0.09;
    const pushStrength = (1.85 + dist * 18) * this.stats.crestPushPower * thermalBoost;

    for (const enemy of this.enemies) {
      const ex = enemy.x - pos.x;
      const ey = enemy.y - pos.y;
      const ed = Math.hypot(ex, ey);
      if (ed < pushRange) {
        const ahead = (ex * ux + ey * uy) / (ed + 0.05);
        const factor = (1 - ed / pushRange) * (ahead > -0.2 ? 1.05 : 0.48);
        const pinAmp = this.stats.pinGravityPull > 0 && this.isNearFeatureKind(enemy.x, enemy.y, 'pin', 2.2) ? 1.45 : 1.0;
        enemy.vx += ux * pushStrength * factor * pinAmp * 0.48;
        enemy.vy += uy * pushStrength * factor * pinAmp * 0.48;
      }
    }

    // Push & compress Glassblower's Lung pressure dome if dragging forcefully across it
    if (this.boss && this.boss.def.id === 'boss_lung' && this.boss.domeRadius > 0.14) {
      const bd = Math.hypot(pos.x - this.boss.x, pos.y - this.boss.y);
      if (bd < this.boss.domeRadius + 0.14) {
        this.boss.domeRadius = Math.max(0.12, this.boss.domeRadius - dist * 0.52 * this.stats.crestPushPower);
      }
    }

    // 4. Crisp Dew Magnetism when surfing Gold/Magenta crests!
    const dewRange = 0.30 + this.stats.goldWaveSpeedBonus * 0.24;
    for (let i = this.dews.length - 1; i >= 0; i--) {
      const dew = this.dews[i];
      const d = Math.hypot(dew.x - pos.x, dew.y - pos.y);
      if (d < 0.135) {
        this.collectDew(i);
      } else if (d < dewRange) {
        const dewNm = this.fluid.sampleThicknessNm(dew.x, dew.y);
        const onGoldCrest = dewNm >= 200 && dewNm <= 475 ? 1.55 : 1.0;
        const pull = (0.55 + this.stats.goldWaveSpeedBonus * 1.15) * (1 - d / dewRange) * onGoldCrest;
        dew.vx += ((pos.x - dew.x) / (d + 0.01)) * pull * 4.4;
        dew.vy += ((pos.y - dew.y) / (d + 0.01)) * pull * 4.4;
      }
    }

    // 5. Onboarding Beat 0 (DRAG TO CARVE A TRAP): Instant, guaranteed SINGLE gleaming pocket on first drag!
    if (isOnboardingDragBeat) {
      this.onboardingDragDist += dist;
      this.onboarding.stepProgress = clamp(this.onboardingDragDist / 0.26, 0, 1);
      if (Math.random() < 0.4) {
        this.renderer.spawnBurstParticles(pos.x - ux * 0.05, pos.y - uy * 0.05, '#dceeff', 3);
      }
      if (this.onboardingDragDist >= 0.26) {
        const rawX = pos.x - ux * 0.08;
        const rawY = pos.y - uy * 0.08;
        const r = Math.hypot(rawX, rawY);
        const scale = r > 0.36 ? 0.36 / r : 1;
        const pocketX = rawX * scale;
        const pocketY = rawY * scale;
        this.fluid.applyHoleVoid(pocketX, pocketY, 0.068, false);
        const carved = this.trySpawnMetastableHole(pocketX, pocketY, 0.065, 0.85);
        this.dragDidCarve = true;
        this.wakeCarveCooldown = 1.05;
        this.lastCarvePos = { x: pocketX, y: pocketY };
        if (carved) {
          this.spawnPulse(pocketX, pocketY, 0.26, '#e2f1ff', 0.85);
          this.renderer.spawnBurstParticles(pocketX, pocketY, '#ffffff', 16);
          this.spawnCallout(pocketX, pocketY + 0.1, 'TRAP OPEN!', '#e2f1ff', 1.08);
        }
        this.advanceOnboarding(1);
      }
      this.hudDirty = true;
    } else if (!this.onboarding.active) {
      // 6. Surgical Intentional Trap Carving: 1 clean trap per deliberate drag (ultra-snappy during PRISM OVERDRIVE!)
      const distFromLastCarve = Math.hypot(pos.x - this.lastCarvePos.x, pos.y - this.lastCarvePos.y);
      const minSweepDist = this.overdriveActive ? 0.36 : 0.58;
      const canCarveAgainOnLongSweep =
        this.dragDidCarve && this.wakeCarveCooldown <= 0 && distFromLastCarve >= minSweepDist;
      if (!isFastSlash && !this.dragDidStitch && (!this.dragDidCarve || canCarveAgainOnLongSweep) && this.wakeCarveCooldown <= 0) {
        this.dragCarveDist += dist;
        const wakeX = pos.x - ux * 0.085;
        const wakeY = pos.y - uy * 0.085;
        const wakeNm = this.fluid.sampleThicknessNm(wakeX, wakeY);
        const nmThreshold = (this.overdriveActive ? 165 : 128) + (this.stats.wakeDrainEfficiency - 1) * 50;
        const intentionalThreshold = (this.overdriveActive ? 0.19 : 0.28) / Math.max(0.65, this.stats.wakeDrainEfficiency);

        const deliberateGesture = elapsedSinceDownMs >= (this.overdriveActive ? 70 : 95) && this.pointerTravel >= (this.overdriveActive ? 0.17 : 0.22);
        const readyByThinness = wakeNm < nmThreshold && deliberateGesture;
        const readyBySwipe = this.dragCarveDist >= intentionalThreshold && elapsedSinceDownMs >= (this.overdriveActive ? 80 : 110);

        if ((readyByThinness || readyBySwipe) && Math.hypot(wakeX, wakeY) < 0.72) {
          this.fluid.applyHoleVoid(wakeX, wakeY, 0.062, false);
          const spawned = this.trySpawnMetastableHole(wakeX, wakeY, 0.058);
          if (spawned) {
            this.renderer.spawnBurstParticles(wakeX, wakeY, this.overdriveActive ? '#ffd86b' : '#d9eeff', 10);
            this.dragDidCarve = true;
            this.wakeCarveCooldown = this.overdriveActive ? 0.44 : 0.92;
            this.dragCarveDist = 0;
            this.lastCarvePos = { x: wakeX, y: wakeY };
          }
        }
      }
    }

    // 7. Audio Drag Hum modulated by live film thicknessNm
    const localNm = this.fluid.sampleThicknessNm(pos.x, pos.y);
    this.audio.setDragHum(true, clamp(dist * 20, 0.14, 1.0), localNm);
  }

  private handlePointerUp(e: PointerEvent): void {
    if (!this.pointerDown || e.pointerId !== this.activePointerId) return;
    this.pointerDown = false;
    this.activePointerId = null;
    this.dragTrail = [];
    this.audio.setDragHum(false, 0, 350);

    if (this.phase !== 'playing') return;

    const elapsedMs = performance.now() - this.pointerDownTime;
    const tapTravelMax = this.onboarding.active && (this.onboarding.step === 3 || this.onboarding.step === 4) ? 0.14 : 0.115;
    const tapTimeMax = this.onboarding.active && (this.onboarding.step === 3 || this.onboarding.step === 4) ? 340 : 290;
    // SHORT TAP: Check hovering 3D Soap Bubble Cage FIRST (before Blast Orb tap!)
    if (elapsedMs < tapTimeMax && this.pointerTravel < tapTravelMax && !this.dragDidStitch) {
      if (this.tryTapBubble(this.pointerDownPos.x, this.pointerDownPos.y)) {
        return;
      }
      if (this.isZenMode) {
        if (Math.hypot(this.pointerDownPos.x, this.pointerDownPos.y) > 0.94) {
          return;
        }
        // Meditative unlimited rainbow wave + Act-quantized glass-harp arpeggio in Zen Mode!
        this.fluid.applyPearlWave(this.pointerDownPos.x, this.pointerDownPos.y, 0.48, 0.92);
        this.spawnPulse(this.pointerDownPos.x, this.pointerDownPos.y, 0.56, this.act.accentHex, 0.85);
        this.spawnPulse(this.pointerDownPos.x, this.pointerDownPos.y, 0.3, '#fff4cc', 0.65);
        this.renderer.spawnBurstParticles(this.pointerDownPos.x, this.pointerDownPos.y, '#ffd86b', 16);
        this.playTitleArpeggioAudio(this.pointerDownPos.x, this.pointerDownPos.y);
        this.haptic(8);
        return;
      }
      if (this.onboarding.active && this.onboarding.step === 0) {
        this.spawnCallout(0, 0.16, 'DRAG TO OPEN TRAP!', '#ffe184', 1.02);
        this.onboardingPulseTimer = 0.05;
        return;
      }
      if (this.onboarding.active && this.onboarding.step === 1) {
        this.spawnCallout(0, 0.16, 'WATCH IT SHRED!', '#e2f1ff', 1.0);
        this.onboardingPulseTimer = 0.05;
        return;
      }
      if (this.onboarding.active && this.onboarding.step === 2) {
        this.spawnCallout(0, 0.16, 'SWIPE ACROSS HOLE!', '#ffd166', 1.02);
        this.onboardingPulseTimer = 0.05;
        return;
      }
      if (this.onboarding.active && this.onboarding.step === 3) {
        this.spawnCallout(0, 0.16, this.bubbles.length > 0 ? 'TAP THE BUBBLE!' : 'DRAW A CIRCLE!', '#7df9ff', 1.04);
        this.onboardingPulseTimer = 0.05;
        return;
      }
      this.fireSurfactantPearl(this.pointerDownPos.x, this.pointerDownPos.y);
    } else if (this.onboarding.active && this.onboarding.step === 4 && this.pointerTravel >= tapTravelMax) {
      this.spawnCallout(0, 0.16, 'TAP ONCE TO BLAST!', '#ff8fe8', 1.04);
      this.onboardingPulseTimer = 0.05;
    }
  }

  // ---------- 3D FLOATING SOAP BUBBLE-LASSO (CAGE & POP + AIR SUTURE) ----------

  private tryCloseBubbleLasso(): boolean {
    const maxBubbles = this.isZenMode ? 6 : 4;
    if (this.bubbles.length >= maxBubbles) return false;
    const isTutorialBubble = this.onboarding.active && this.onboarding.step === 3;
    const loop = detectClosedLassoLoop(
      this.dragTrail,
      isTutorialBubble ? 0.36 : 0.28,
      isTutorialBubble ? 0.032 : 0.045
    );
    if (!loop) return false;

    const trappedIds: number[] = [];
    let crushedAnyEgg = false;
    if (!this.isZenMode) {
      // Allow Bubble-Lassoing Boss 1's glowing Amber Egg Sacs for BROOD CRUSH!
      for (let ei = this.broodEggs.length - 1; ei >= 0; ei--) {
        const egg = this.broodEggs[ei];
        const inPoly = pointInPolygon(egg.x, egg.y, loop.polygon);
        const nearCenter = Math.hypot(egg.x - loop.cx, egg.y - loop.cy) <= loop.radius + 0.08;
        if (inPoly || nearCenter) {
          this.crushBroodEgg(ei);
          crushedAnyEgg = true;
        }
      }

      for (const e of this.enemies) {
        if (this.trappedEnemyIdsSet.has(e.id)) continue;
        const inPoly = pointInPolygon(e.x, e.y, loop.polygon);
        const nearCenter = Math.hypot(e.x - loop.cx, e.y - loop.cy) <= loop.radius + e.radius * 0.65;
        if (inPoly || nearCenter) {
          trappedIds.push(e.id);
        }
      }
      if (trappedIds.length === 0) {
        if (crushedAnyEgg) {
          this.dragTrail = [];
          this.dragDidCarve = true;
          this.dragDidStitch = true;
          return true;
        }
        return false;
      }
    }

    return this.spawnBubbleCage(loop.cx, loop.cy, loop.radius, trappedIds) !== null;
  }

  private spawnBubbleCage(
    x: number,
    y: number,
    radius: number,
    trappedEnemyIds: number[]
  ): SoapBubbleCage | null {
    const cx = clamp(x, -0.72, 0.72);
    const cy = clamp(y, -0.72, 0.72);
    const r = clamp(radius, 0.14, 0.38);

    for (const eid of trappedEnemyIds) {
      this.trappedEnemyIdsSet.add(eid);
    }

    const bubble: SoapBubbleCage = {
      id: this.nextEntityId++,
      x: cx,
      y: cy,
      altitude: 0.04,
      radius: r,
      age: 0,
      maxLife: this.isZenMode ? 16.0 : 5.4,
      trappedEnemyIds: [...trappedEnemyIds],
      hue: ((this.act.number - 1) * 0.19 + this.bubbles.length * 0.17) % 1,
      popping: false,
    };

    this.bubbles.push(bubble);
    this.dragTrail = [];
    this.dragDidCarve = true;
    this.dragDidStitch = true;

    this.fluid.applyWaveRipple(cx, cy, r + 0.14, 1.55);
    this.fluid.applyHealPatch(cx, cy, r + 0.12, 115);
    const maybeFluidLift = this.renderer as unknown as {
      injectBubbleLift?: (bx: number, by: number, br: number) => void;
    };
    maybeFluidLift.injectBubbleLift?.(cx, cy, r);

    this.spawnPulse(cx, cy, r + 0.22, '#7df9ff', 0.92);
    this.renderer.spawnBurstParticles(cx, cy, '#a8e8ff', 16);
    this.playBubbleInflateAudio(r, cx);
    this.haptic(12);

    if (!this.isZenMode && trappedEnemyIds.length > 0) {
      const liftLabel =
        this.onboarding.active && this.onboarding.step === 3
          ? 'BUBBLE LIFTED!'
          : `CAGED ×${trappedEnemyIds.length}!`;
      this.spawnCallout(cx, cy + 0.12, liftLabel, '#7df9ff', 1.06);
    }
    this.hudDirty = true;
    return bubble;
  }

  private tryTapBubble(x: number, y: number): boolean {
    let bestIdx = -1;
    let bestDist = Infinity;
    for (let i = 0; i < this.bubbles.length; i++) {
      const b = this.bubbles[i];
      if (!b || b.popping) continue;
      const d = Math.hypot(b.x - x, b.y - y);
      if (d <= b.radius + 0.18 && d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    if (bestIdx < 0) return false;
    this.popBubble(bestIdx, 'tap');
    return true;
  }

  private trySlashBubbles(prev: Vec2, curr: Vec2): boolean {
    let slashed = false;
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      if (!b || b.popping || b.age < 0.22 || b.altitude < 0.22) continue;
      const d = distSegmentToPoint(prev.x, prev.y, curr.x, curr.y, b.x, b.y);
      if (d <= b.radius + 0.09) {
        this.dragDidStitch = true;
        this.popBubble(i, 'slash', Math.atan2(curr.y - prev.y, curr.x - prev.x));
        slashed = true;
      }
    }
    return slashed;
  }

  private popBubble(
    index: number,
    trigger: 'tap' | 'slash' | 'expire',
    slashAngle = 0.4,
    chainStep = 0,
    accumulatedTrapped = 0
  ): void {
    const b = this.bubbles[index];
    if (!b) return;
    b.popping = true;
    this.bubbles.splice(index, 1);

    const trapped = b.trappedEnemyIds;
    for (const eid of trapped) {
      this.trappedEnemyIdsSet.delete(eid);
    }

    // BUBBLE-TO-BUBBLE DOMINO CHAIN CASCADE (`CHAIN CAGE ×N!`): Queue neighboring bubbles every 0.12s!
    if (trigger !== 'expire') {
      const neighbors = findChainBubbleNeighbors(b, this.bubbles, 0.72);
      const runningTotal = accumulatedTrapped + Math.max(1, trapped.length);
      for (let k = 0; k < neighbors.length; k++) {
        const nb = neighbors[k];
        if (this.pendingBubbleChains.some((ev) => ev.bubbleId === nb.id)) continue;
        this.pendingBubbleChains.push({
          bubbleId: nb.id,
          timer: (k + 1) * 0.12,
          originX: b.x,
          originY: b.y,
          originZ: b.altitude,
          step: chainStep + k + 1,
          trappedTotal: runningTotal,
          trigger,
        });
      }
    }

    if (this.isZenMode || trigger === 'expire') {
      this.fluid.applyPearlWave(b.x, b.y, b.radius + 0.28, 0.65);
      this.spawnPulse(b.x, b.y, b.radius + 0.34, '#7df9ff', 0.78);
      this.spawnPulse(b.x, b.y, b.radius + 0.16, '#ffd86b', 0.65);
      this.renderer.spawnBurstParticles(b.x, b.y, '#7df9ff', 18);
      this.renderer.spawnBurstParticles(b.x, b.y, '#ffd86b', 14);
      if (trigger !== 'expire') {
        if (chainStep > 0) this.playBubbleChainAudio(chainStep, 2, b.x);
        else if (trigger === 'slash') this.playAirSutureAudio(b.x);
        else this.playBubblePopAudio(2, b.x);
        this.haptic(chainStep > 0 || trigger === 'slash' ? 18 : 12);
      } else {
        this.playTitleChimeAudio(b.x, b.y, 0.65);
      }
      this.hudDirty = true;
      return;
    }

    // Combat Implosion! Shred all trapped enemies inside the floating 3D Bubble Cage!
    let count = 0;
    let mimicBonusCount = 0;
    for (const eid of trapped) {
      const idx = this.enemies.findIndex((e) => e.id === eid);
      if (idx >= 0) {
        const enemy = this.enemies[idx];
        this.enemies.splice(idx, 1);
        this.enemyTelegraphed.delete(enemy.id);
        this.frozenEnemies.delete(enemy.id);
        this.shredsTotal += 1;
        count += 1;
        if (enemy.ecologyRole === 'mimic') {
          mimicBonusCount += 1;
          this.spawnDewAt(enemy.x + 0.08, enemy.y - 0.06);
          this.spawnDewAt(enemy.x - 0.08, enemy.y + 0.06);
        }
      }
    }
    if (mimicBonusCount > 0) {
      this.earnedEssences += 45 * mimicBonusCount;
      this.score += Math.round(450 * mimicBonusCount * this.stats.shredScoreMultiplier);
    }
    const effectiveN = Math.max(1, count);
    const totalChainCaged = accumulatedTrapped + effectiveN;

    // On chained domino pops, also auto-weld any nearby tears within 0.42!
    if (chainStep > 0) {
      for (let hi = this.holes.length - 1; hi >= 0; hi--) {
        const hh = this.holes[hi];
        if (hh && Math.hypot(hh.x - b.x, hh.y - b.y) <= 0.42 + b.radius) {
          this.fluid.applyHealPatch(hh.x, hh.y, hh.radius + 0.2, this.stats.stitchHealAmount);
          this.holes.splice(hi, 1);
          this.stitchesTotal += 1;
        }
      }
    }

    // Escalate Chain cleanly & grant massive PRISM CAGE / CHAIN CAGE / AIR SUTURE bonus + Zone charge!
    this.shredStreak += effectiveN;
    const nextTier =
      this.shredStreak >= 9 ? 5 : this.shredStreak >= 6 ? 4 : this.shredStreak >= 4 ? 3 : this.shredStreak >= 2 ? 2 : 1;
    this.chain = Math.max(this.chain, nextTier);
    this.bestChainInRun = Math.max(this.bestChainInRun, this.chain);
    this.chainDecayTimer = 2.8;
    this.chainBloom = Math.min(1.0, 0.68 + effectiveN * 0.12 + chainStep * 0.1);

    const baseCoef = chainStep > 0 ? 620 * (chainStep + 1) : trigger === 'tap' ? 520 : 440;
    const overdriveMult = this.overdriveActive ? 1.5 : 1.0;
    const pts = Math.round(baseCoef * effectiveN * effectiveN * this.stats.shredScoreMultiplier * overdriveMult);
    this.score += pts;
    this.pearlCharge = Math.min(1, this.pearlCharge + 0.35 * effectiveN);
    this.checkPearlRefill();
    this.addResonance(chainStep > 0 ? 0.32 : trigger === 'tap' ? 0.36 : 0.3);

    // 52ms slow-mo hitstop + rainbow shard fountain + crystal-harp chord!
    this.hitstopTimer = Math.max(this.hitstopTimer, trigger === 'tap' ? 0.052 : 0.044);
    this.hitstopFlash = 1.0;
    this.cameraPunch = Math.max(this.cameraPunch, trigger === 'tap' ? 0.92 : 0.84);
    this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.62);
    this.fluid.applyPearlWave(b.x, b.y, b.radius + 0.38, 1.25);
    this.spawnPulse(b.x, b.y, b.radius + 0.44, '#ffd86b', 1.32);
    this.spawnPulse(b.x, b.y, b.radius + 0.28, '#7df9ff', 1.15);
    this.renderer.spawnBurstParticles(b.x, b.y, '#ffd86b', 20);
    this.renderer.spawnBurstParticles(b.x, b.y, '#7df9ff', 18);
    this.renderer.spawnBurstParticles(b.x, b.y, '#ff8fe8', 14);

    if (this.onboarding.active && this.onboarding.step === 3 && !this.isZenMode) {
      this.playBubblePopAudio(effectiveN, b.x);
      this.haptic(24);
      this.callouts = [];
      this.spawnCallout(b.x, b.y + 0.14, `BUBBLE POPPED! +${pts}`, '#ffd86b', 1.18);
      this.advanceOnboarding(4);
      return;
    }

    if (chainStep > 0) {
      this.playBubbleChainAudio(chainStep, totalChainCaged, b.x);
      this.haptic(24);
      this.spawnCallout(b.x, b.y + 0.16, `CHAIN CAGE ×${totalChainCaged}! +${pts}`, '#ff8fe8', 1.22);
    } else if (trigger === 'slash') {
      const span = Math.max(0.22, b.radius * 1.45);
      const stId = this.nextEntityId++;
      this.stitches.push({
        id: stId,
        x1: b.x - Math.cos(slashAngle) * span,
        y1: b.y - Math.sin(slashAngle) * span,
        x2: b.x + Math.cos(slashAngle) * span,
        y2: b.y + Math.sin(slashAngle) * span,
        life: 0.52,
        maxLife: 0.52,
        isTesla: false,
      });
      this.stitchMeta.set(stId, {
        cx: b.x,
        cy: b.y,
        angle: slashAngle,
        baseSpan: span,
        isGuide: false,
      });
      this.playAirSutureAudio(b.x);
      this.haptic(18);
      this.spawnCallout(b.x, b.y + 0.14, `AIR SUTURE! +${pts}`, '#7df9ff', 1.18);
    } else {
      this.playBubblePopAudio(effectiveN, b.x);
      this.haptic(24);
      this.spawnCallout(b.x, b.y + 0.14, `PRISM CAGE ×${effectiveN}! +${pts}`, '#ffd86b', 1.2);
    }
    this.hudDirty = true;
  }

  private updateBubbles(dt: number): void {
    // Tick airborne prismatic Bubble-to-Bubble chain arcs
    for (let ai = this.bubbleChainArcs.length - 1; ai >= 0; ai--) {
      const arc = this.bubbleChainArcs[ai];
      arc.life -= dt;
      if (arc.life <= 0) this.bubbleChainArcs.splice(ai, 1);
    }

    // Fire sequential 0.12s Domino Chain Cascade pops!
    for (let pi = this.pendingBubbleChains.length - 1; pi >= 0; pi--) {
      const ev = this.pendingBubbleChains[pi];
      ev.timer -= dt;
      if (ev.timer <= 0) {
        this.pendingBubbleChains.splice(pi, 1);
        const targetIdx = this.bubbles.findIndex((b) => b.id === ev.bubbleId && !b.popping);
        if (targetIdx >= 0) {
          const target = this.bubbles[targetIdx];
          this.bubbleChainArcs.push({
            x1: ev.originX,
            y1: ev.originY,
            z1: ev.originZ,
            x2: target.x,
            y2: target.y,
            z2: target.altitude,
            life: 0.48,
            maxLife: 0.48,
          });
          this.popBubble(targetIdx, ev.trigger, 0.4, ev.step, ev.trappedTotal);
        }
      }
    }

    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      if (!b) continue;
      b.age += dt;
      // Buoyant lift from liquid surface (0.0 -> 0.85m) with gentle hover bob
      const targetAlt = 0.85 + Math.sin(this.simTime * 2.6 + b.id * 1.7) * 0.04;
      b.altitude += (targetAlt - b.altitude) * Math.min(1, dt * 3.8);
      b.x *= 1 - dt * 0.05;
      b.y *= 1 - dt * 0.05;

      // Keep trapped enemies suspended safely inside the hovering 3D bubble sphere!
      const n = b.trappedEnemyIds.length;
      for (let k = 0; k < n; k++) {
        const eid = b.trappedEnemyIds[k];
        const enemy = this.enemies.find((e) => e.id === eid);
        if (!enemy) continue;
        const orbAng = this.simTime * 2.4 + (k / Math.max(1, n)) * Math.PI * 2;
        const orbR = n > 1 ? b.radius * 0.34 : 0;
        enemy.x = b.x + Math.cos(orbAng) * orbR;
        enemy.y = b.y + Math.sin(orbAng) * orbR;
        enemy.vx = 0;
        enemy.vy = 0;
        enemy.stunTimer = 0.5;
        enemy.phase += dt * 4.5;
      }

      if (b.age >= b.maxLife) {
        this.popBubble(i, 'expire');
      }
    }
  }

  // ---------- CORE MECHANICS: METASTABLE POCKETS, SLASH-STITCH & SURFACTANT PEARL ----------

  private trySpawnMetastableHole(
    x: number,
    y: number,
    radius = 0.058,
    overrideMetaSec?: number
  ): HoleEntity | null {
    if (Math.hypot(x, y) > 0.76) return null;
    const baseMaxHoles = this.chamber.index <= 5 ? 3 : 4;
    const maxActiveHoles = this.overdriveActive ? baseMaxHoles + 1 : baseMaxHoles;
    if (this.holes.length >= maxActiveHoles) return null;
    for (const h of this.holes) {
      if (Math.hypot(h.x - x, h.y - y) < h.radius + radius + 0.26) return null;
    }

    const baseDuration = overrideMetaSec ?? Math.max(0.85, this.stats.metaDurationSec * 0.78);
    const hole: HoleEntity = {
      id: this.nextEntityId++,
      x,
      y,
      radius,
      state: 'metastable',
      metaTimer: baseDuration,
      metaDuration: baseDuration,
      age: 0,
      kills: 0,
      dangerRatio: 0,
    };
    this.holes.push(hole);
    this.playSfxSpatial('sfx_meta_crackle', 1.02, 0.88, x);
    this.haptic(8);
    return hole;
  }

  private trySlashStitch(prev: Vec2, curr: Vec2, swipeDist: number): void {
    const onboardingBonus = this.onboarding.active && this.onboarding.step === 2 ? 0.09 : 0;
    const extraPad = 0.13 + this.stats.stitchRadiusBonus * 0.24 + onboardingBonus;
    for (let i = this.holes.length - 1; i >= 0; i--) {
      if (this.holes.length === 0) break;
      const h = this.holes[i];
      if (!h) continue;
      // During Beat 1 (LET IT POP), let the player watch the trap pop rather than accidentally sealing it!
      if (this.onboarding.active && this.onboarding.step === 1) continue;

      const canStitch =
        h.state === 'ruptured' ||
        h.age > 0.30 ||
        (this.onboarding.active && this.onboarding.step === 2);
      if (!canStitch) continue;

      const d = distSegmentToPoint(prev.x, prev.y, curr.x, curr.y, h.x, h.y);
      if (d <= h.radius + extraPad && swipeDist >= 0.01) {
        this.weldHoleShut(i, prev, curr);
        this.dragDidStitch = true;
        this.dragCarveDist = 0;
        if (this.holes.length === 0) break;
        i = Math.min(i, this.holes.length);
      }
    }
  }

  private weldHoleShut(index: number, p1: Vec2, p2: Vec2): void {
    const h = this.holes[index];
    if (!h) return;
    this.holes.splice(index, 1);
    this.stitchesTotal += 1;

    // Clear any onboarding Beat 2 guide slash-lines immediately on weld
    if (this.onboarding.active && this.onboarding.step === 2) {
      this.clearGuideStitches();
    }

    // Elastic-Overshoot Copper-Filament StitchArc across the hole diameter!
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    const baseSpan = Math.max(0.18, h.radius * 1.72);
    const arcId = this.nextEntityId++;
    this.stitches.push({
      id: arcId,
      x1: h.x - Math.cos(angle) * baseSpan * 1.24,
      y1: h.y - Math.sin(angle) * baseSpan * 1.24,
      x2: h.x + Math.cos(angle) * baseSpan * 1.24,
      y2: h.y + Math.sin(angle) * baseSpan * 1.24,
      life: 0.46,
      maxLife: 0.46,
      isTesla: false,
    });
    this.stitchMeta.set(arcId, {
      cx: h.x,
      cy: h.y,
      angle,
      baseSpan,
      isGuide: false,
    });

    // GREED-VS-SURVIVAL: BRINK WELD x3 (dangerRatio >= 0.48) vs CLUTCH WELD (wide/dangerous/battle-scarred tear)!
    const isBrink = h.dangerRatio >= 0.48;
    const isClutch = isBrink || h.dangerRatio >= 0.32 || h.radius >= 0.24 || (h.kills >= 1 && h.radius >= 0.19);
    const brinkRadiusMult = isBrink ? 1.35 : 1.0;
    const overdriveMult = this.overdriveActive ? 1.5 : 1.0;

    // Heal the membrane cleanly with elastic capillary snap-back wave
    this.fluid.applyHealPatch(h.x, h.y, h.radius + 0.22 * brinkRadiusMult, this.stats.stitchHealAmount);

    if (isClutch) {
      this.clutchWeldsTotal += 1;
      this.tiltRecoil.x = clamp(this.tiltRecoil.x + h.x * (isBrink ? 0.38 : 0.28), -0.4, 0.4);
      this.tiltRecoil.y = clamp(this.tiltRecoil.y + h.y * (isBrink ? 0.38 : 0.28), -0.4, 0.4);
      // Snappy 38-45ms Hades/Smash-Hit micro-freeze + blinding liquid-gold radial shockwave + brass/glass-harp chord!
      this.hitstopTimer = Math.max(this.hitstopTimer, isBrink ? 0.045 : 0.038);
      this.hitstopFlash = 1.0;
      this.cameraPunch = Math.max(this.cameraPunch, isBrink ? 0.96 : 0.88);
      this.shakeAmount = Math.min(1.0, this.shakeAmount + (isBrink ? 0.86 : 0.74));

      this.fluid.applyPearlWave(h.x, h.y, 0.62 * brinkRadiusMult, isBrink ? 1.55 : 1.35);
      this.spawnPulse(h.x, h.y, 0.74 * brinkRadiusMult, '#ffd86b', isBrink ? 1.48 : 1.35);
      this.spawnPulse(h.x, h.y, 0.48 * brinkRadiusMult, '#ffffff', 1.18);
      this.renderer.spawnBurstParticles(h.x, h.y, '#ffd86b', isBrink ? 42 : 32);
      this.renderer.spawnBurstParticles(h.x, h.y, '#ffffff', isBrink ? 20 : 14);
      this.playSfxSpatial('sfx_stitch_weld', isBrink ? 1.38 : 1.24, 1.0, h.x);
      if (isBrink) this.playBrinkAudio(h.x);
      else this.playClutchAudio(h.x);
      this.haptic(isBrink ? 24 : 18);

      // Liquid-gold shockwave blasts & stuns nearby enemies + shatters Prism Sentinel shields!
      const blastR = 0.54 * brinkRadiusMult;
      for (const enemy of this.enemies) {
        const dx = enemy.x - h.x;
        const dy = enemy.y - h.y;
        const d = Math.hypot(dx, dy);
        if (d < blastR) {
          const f = 1 - d / blastR;
          const inv = 1 / Math.max(0.01, d);
          enemy.vx += dx * inv * (2.6 * f);
          enemy.vy += dy * inv * (2.6 * f);
          enemy.stunTimer = Math.max(enemy.stunTimer, 1.25 * f);
          if (enemy.armorShield > 0) {
            enemy.armorShield = 0;
            this.renderer.spawnBurstParticles(enemy.x, enemy.y, '#63e8ff', 14);
          }
        }
      }
      // Clutch/Brink Weld Super-Wave also slams nearby Bosses for huge risk-reward damage!
      if (this.boss && Math.hypot(this.boss.x - h.x, this.boss.y - h.y) < 0.64 * brinkRadiusMult) {
        this.damageBoss(isBrink ? 190 : 135, isBrink ? 'BRINK BLAST' : 'CLUTCH BLAST');
      }
      this.addResonance(isBrink ? 0.52 : 0.38);
    } else {
      this.spawnPulse(h.x, h.y, h.radius + 0.24, '#f4b572', 0.65);
      this.renderer.spawnBurstParticles(h.x, h.y, '#ffbe6b', 18);
      this.renderer.spawnBurstParticles(h.x, h.y, '#ffffff', 8);
      this.playStitchAudio(false, h.radius, h.x);
      this.haptic(12);
      this.cameraPunch = Math.max(this.cameraPunch, 0.22);
      this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.14);
      this.addResonance(0.10);
    }

    const inSolarFocal =
      this.act.number === 1 &&
      this.focalSpot !== null &&
      Math.hypot(h.x - this.focalSpot.x, h.y - this.focalSpot.y) <= this.focalSpot.radius + h.radius * 0.65;
    const solarMult = inSolarFocal ? 2.0 : 1.0;

    const baseWeldPts = isBrink ? 1100 : isClutch ? 620 : 240;
    const pts = Math.round(baseWeldPts * this.stats.shredScoreMultiplier * overdriveMult * solarMult);
    this.score += pts;
    this.pearlCharge = Math.min(1, this.pearlCharge + (isBrink ? 0.72 : isClutch ? 0.55 : 0.24) + (inSolarFocal ? 0.3 : 0));
    this.checkPearlRefill();

    if (this.onboarding.active && this.onboarding.step === 2) {
      this.callouts = [];
      this.spawnCallout(h.x, h.y + 0.12, 'HOLE CLOSED! RING SAFE!', '#ffd86b', 1.14);
    } else if (isBrink) {
      this.spawnCallout(h.x, h.y + 0.08, `BRINK WELD ×3 +${pts}`, '#ffe680', 1.16);
    } else if (inSolarFocal) {
      this.spawnPulse(h.x, h.y, 0.52, '#ffe066', 1.1);
      this.renderer.spawnBurstParticles(h.x, h.y, '#ffe066', 20);
      this.spawnCallout(h.x, h.y + 0.08, `2× SOLAR SCORCH +${pts}`, '#ffe066', 1.14);
    } else {
      this.spawnCallout(
        h.x,
        h.y,
        isClutch ? `CLUTCH WELD +${pts}` : `SEALED +${pts}`,
        isClutch ? '#ffd86b' : '#f3b178',
        isClutch ? 1.15 : 0.95
      );
    }

    // ACT 3 (BOREALIS SANCTUARY): Sealing a tear flash-freezes nearby enemies into brittle Smash-Hit crystal ice!
    if (this.act.number === 3 && !this.onboarding.active) {
      let frozeAny = false;
      for (const enemy of this.enemies) {
        if (Math.hypot(enemy.x - h.x, enemy.y - h.y) <= h.radius + 0.44) {
          this.frozenEnemies.set(enemy.id, 3.2);
          enemy.stunTimer = Math.max(enemy.stunTimer, 3.2);
          enemy.vx *= 0.15;
          enemy.vy *= 0.15;
          this.renderer.spawnBurstParticles(enemy.x, enemy.y, '#7df9ff', 12);
          frozeAny = true;
        }
      }
      if (frozeAny) {
        this.spawnPulse(h.x, h.y, h.radius + 0.42, '#7df9ff', 0.95);
        this.spawnCallout(h.x, h.y + 0.14, 'CRYO FREEZE!', '#7df9ff', 1.05);
      }
    }

    // PRISM ZONE SYMPHONIC CASCADE: Slashing a hole during Zone chain-links ALL nearby holes & queues escalating finale!
    if (this.overdriveActive && !this.onboarding.active) {
      this.queueZoneCascade(h.x, h.y, isClutch ? 680 : 380, '#ffd86b');
      this.triggerPrismZoneChainLink(h.x, h.y);
    }

    // REAGENT: Tesla Filament chain-lightning on stitch!
    if (this.stats.stitchLightningDamage > 0) {
      this.fireTeslaStitchArcs(h.x, h.y, this.stats.stitchLightningDamage);
    }

    // REAGENT: Zero-Point Catalyst free Marangoni Pearl on large/ruptured stitch!
    if (this.stats.zeroPointSurge && (h.state === 'ruptured' || h.radius >= 0.14)) {
      this.detonatePearlWaveAt(h.x, h.y, 0.48 * this.stats.pearlRadiusScale, 1.15, '#ffe184', false);
      this.spawnCallout(h.x, h.y + 0.08, 'ZERO-POINT!', '#ffe184', 1.15);
    }

    // SIGNATURE MECHANIC: DOUBLE SUTURE VIOLIN-STRING FILAMENT SLICING (1.35x reach on BRINK WELD!)
    // If another hole or a Tension Pin lies along/near this slash, snap a taut copper-gold string that slices enemies between them!
    if (!this.onboarding.active) {
      this.tryTriggerDoubleSuture(h.x, h.y, angle, brinkRadiusMult);
    }

    // Onboarding Step 2 completion -> Step 3 (BUBBLE TRAP)
    if (this.onboarding.active && this.onboarding.step === 2) {
      this.advanceOnboarding(3);
    }
    this.hudDirty = true;
  }

  private tryTriggerDoubleSuture(ox: number, oy: number, slashAngle: number, reachMult = 1.0): void {
    // 1. Prefer linking to a second nearby hole (snapping BOTH shut into one slicing violin string!)
    let targetX: number | null = null;
    let targetY: number | null = null;
    let linkedHoleIdx = -1;
    let bestDist = 0.88 * reachMult;

    for (let i = 0; i < this.holes.length; i++) {
      const other = this.holes[i];
      if (!other) continue;
      const d = Math.hypot(other.x - ox, other.y - oy);
      if (d > 0.12 && d < bestDist) {
        bestDist = d;
        targetX = other.x;
        targetY = other.y;
        linkedHoleIdx = i;
      }
    }

    // 2. Otherwise link cleanly to a nearby Tension Pin anchor!
    if (targetX === null) {
      let pinDist = 0.78 * reachMult;
      for (const f of this.chamber.features) {
        if (f.kind !== 'pin') continue;
        const d = Math.hypot(f.x - ox, f.y - oy);
        if (d > 0.14 && d < pinDist) {
          pinDist = d;
          targetX = f.x;
          targetY = f.y;
        }
      }
    }

    if (targetX === null || targetY === null) return;

    // If linked to a second hole, weld that hole shut simultaneously!
    if (linkedHoleIdx >= 0 && this.holes[linkedHoleIdx]) {
      const h2 = this.holes[linkedHoleIdx];
      this.holes.splice(linkedHoleIdx, 1);
      this.stitchesTotal += 1;
      this.fluid.applyHealPatch(h2.x, h2.y, h2.radius + 0.18, this.stats.stitchHealAmount);
      this.renderer.spawnBurstParticles(h2.x, h2.y, '#ffd86b', 18);
    }

    // Snap a taut, gleaming copper-gold violin-string filament across the membrane!
    const midX = (ox + targetX) * 0.5;
    const midY = (oy + targetY) * 0.5;
    const len = Math.hypot(targetX - ox, targetY - oy);
    const linkAngle = Math.atan2(targetY - oy, targetX - ox) || slashAngle;
    const sutureId = this.nextEntityId++;
    this.stitches.push({
      id: sutureId,
      x1: ox,
      y1: oy,
      x2: targetX,
      y2: targetY,
      life: 0.62,
      maxLife: 0.62,
      isTesla: false,
    });
    this.stitchMeta.set(sutureId, {
      cx: midX,
      cy: midY,
      angle: linkAngle,
      baseSpan: len * 0.5,
      isGuide: false,
    });

    // Ripple 3D liquid wave along the plucked string midpoint
    this.fluid.applyWaveRipple(midX, midY, 0.24, 1.9);
    this.spawnPulse(midX, midY, 0.42, '#ffd86b', 1.1);
    this.renderer.spawnBurstParticles(midX, midY, '#ffd86b', 22);
    this.playSutureAudio(midX);
    this.hitstopTimer = Math.max(this.hitstopTimer, 0.036);
    this.hitstopFlash = Math.max(this.hitstopFlash, 0.92);
    this.cameraPunch = Math.max(this.cameraPunch, 0.76);
    this.tiltRecoil.x = clamp(this.tiltRecoil.x + midX * 0.3, -0.4, 0.4);
    this.tiltRecoil.y = clamp(this.tiltRecoil.y + midY * 0.3, -0.4, 0.4);
    this.haptic(18);

    // Slice EVERY enemy crossing the taut violin string!
    let slicedCount = 0;
    for (let ei = this.enemies.length - 1; ei >= 0; ei--) {
      const e = this.enemies[ei];
      if (!e) continue;
      const distToString = distSegmentToPoint(ox, oy, targetX, targetY, e.x, e.y);
      if (distToString <= e.radius + 0.095) {
        e.armorShield = 0;
        slicedCount += 1;
        this.shredEnemy(e, '#ffd86b', 'SUTURE');
      }
    }

    // Slice Boss if the taut filament cuts across it!
    if (this.boss && distSegmentToPoint(ox, oy, targetX, targetY, this.boss.x, this.boss.y) <= 0.24) {
      this.damageBoss(145, 'SUTURE SLICE');
    }

    const hasSutureHarmony = detectActiveSynergies(this.activeReagents).some((s) => s.id === 'suture_harmony');
    const sutureSynergyMult = hasSutureHarmony ? 1.35 : 1.0;
    const bonusPts = Math.round((420 + slicedCount * 160) * this.stats.shredScoreMultiplier * sutureSynergyMult);
    this.score += bonusPts;
    this.addResonance(0.28);
    this.spawnCallout(
      midX,
      midY + 0.08,
      hasSutureHarmony ? `SUTURE HARMONY +${bonusPts}` : `DOUBLE SUTURE +${bonusPts}`,
      '#ffd86b',
      1.15
    );
  }

  private fireTeslaStitchArcs(ox: number, oy: number, damage: number): void {
    const candidates = this.enemies
      .map((e) => ({ enemy: e, dist: Math.hypot(e.x - ox, e.y - oy) }))
      .filter((c) => c.dist < 0.68)
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 3);

    let zappedAny = false;
    for (const c of candidates) {
      zappedAny = true;
      this.stitches.push({
        id: this.nextEntityId++,
        x1: ox,
        y1: oy,
        x2: c.enemy.x,
        y2: c.enemy.y,
        life: 0.34,
        maxLife: 0.34,
        isTesla: true,
      });
      c.enemy.armorShield = 0;
      c.enemy.hp -= damage;
      c.enemy.stunTimer = Math.max(c.enemy.stunTimer, 0.8);
      this.renderer.spawnBurstParticles(c.enemy.x, c.enemy.y, '#9be8ff', 12);
      if (c.enemy.hp <= 0) {
        this.shredEnemy(c.enemy, '#9be8ff', 'TESLA');
      }
    }

    if (this.boss && Math.hypot(this.boss.x - ox, this.boss.y - oy) < 0.78) {
      zappedAny = true;
      this.stitches.push({
        id: this.nextEntityId++,
        x1: ox,
        y1: oy,
        x2: this.boss.x,
        y2: this.boss.y,
        life: 0.38,
        maxLife: 0.38,
        isTesla: true,
      });
      this.damageBoss(damage * 1.4, 'TESLA ARC');
    }

    if (zappedAny) {
      this.playSfxSpatial('sfx_tesla_arc', 1.05, 0.92, ox);
    }
  }

  private fireSurfactantPearl(x: number, y: number): void {
    if (this.pearls <= 0) {
      this.spawnCallout(x, y, 'BLAST ORB RECHARGING', '#d4b8ff', 0.82);
      return;
    }

    this.pearls -= 1;
    const isOnboardingFinale = this.onboarding.active && this.onboarding.step === 4;
    const radius = (isOnboardingFinale ? 0.62 : 0.46) * this.stats.pearlRadiusScale;
    const strength = isOnboardingFinale ? 1.3 : 1.05;
    this.detonatePearlWaveAt(x, y, radius, strength, '#ff8fe8', true);

    if (isOnboardingFinale) {
      // Layered secondary rainbow ring for unmistakable Beat 3 spectacle
      this.spawnPulse(x, y, radius * 1.15, '#63e8ff', 1.05);
      this.cameraPunch = Math.max(this.cameraPunch, 0.42);
      this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.3);
      this.playSubThumpAudio(0.7, 118);
    }

    // REAGENT: Bipolar Surfactant delayed 2nd wave
    if (this.stats.pearlDoubleWave) {
      this.delayedWaves.push({
        x,
        y,
        timer: 0.25,
        radius: radius * 1.08,
        strength: 0.92,
        colorHex: '#63e8ff',
      });
    }

    // REAGENT: Prism Split spawns bouncing micro-pearls
    if (this.stats.prismRicochetCount > 0) {
      const count = this.stats.prismRicochetCount;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + this.simTime;
        this.microPearls.push({
          x,
          y,
          vx: Math.cos(ang) * 1.15,
          vy: Math.sin(ang) * 1.15,
          bouncesLeft: 2,
          life: 1.9,
        });
      }
    }

    // Onboarding Step 4 completion -> Real Live Gameplay Begins!
    if (isOnboardingFinale) {
      this.completeOnboarding();
    }
    this.hudDirty = true;
  }

  private detonatePearlWaveAt(
    x: number,
    y: number,
    radius: number,
    strength: number,
    colorHex: string,
    playSfx: boolean
  ): void {
    this.fluid.applyPearlWave(x, y, radius, strength);
    this.spawnPulse(x, y, radius, colorHex, strength);
    this.renderer.spawnBurstParticles(x, y, colorHex, 20);
    this.renderer.spawnBurstParticles(x, y, '#8ceeff', 10);
    if (playSfx) {
      this.playSfxSpatial('sfx_pearl_pop', 1.0, 0.98, x);
      this.haptic(8);
    }

    // Blast enemies outward, crack Prism Sentinel shields, stun leeches
    for (const enemy of this.enemies) {
      const dx = enemy.x - x;
      const dy = enemy.y - y;
      const d = Math.hypot(dx, dy);
      if (d < radius + 0.12) {
        const f = 1 - d / (radius + 0.12);
        const nx = d > 0.001 ? dx / d : 1;
        const ny = d > 0.001 ? dy / d : 0;
        enemy.vx += nx * (2.25 * f * strength);
        enemy.vy += ny * (2.25 * f * strength);
        enemy.stunTimer = Math.max(enemy.stunTimer, 1.05 * f);
        if (enemy.armorShield > 0) {
          enemy.armorShield = 0;
          this.spawnCallout(enemy.x, enemy.y, 'SHIELD BROKEN!', '#63e8ff', 0.98);
          this.renderer.spawnBurstParticles(enemy.x, enemy.y, '#63e8ff', 16);
        }
      }
    }

    // Shrink nearby holes slightly to buy surgical breathing room
    for (let i = this.holes.length - 1; i >= 0; i--) {
      if (this.holes.length === 0) break;
      const h = this.holes[i];
      if (!h) continue;
      const d = Math.hypot(h.x - x, h.y - y);
      if (d < radius) {
        if (h.state === 'metastable') {
          h.metaTimer = Math.min(h.metaDuration + 0.5, h.metaTimer + 0.55);
        } else {
          h.radius = Math.max(0.05, h.radius * 0.82);
        }
      }
    }

    // Boss interactions: COUNTER-SLICE telegraph interrupt, Helios SOLAR DEFLECT, Lung dome compression!
    if (this.boss) {
      // Check Boss 2 Helios Solar Beam reflection via Pearl shockwave!
      if (this.boss.def.id === 'boss_helios' && this.solarBeams.length > 0 && this.solarDeflectCooldown <= 0) {
        for (const beam of this.solarBeams) {
          const ex = Math.cos(beam.angle) * 0.92;
          const ey = Math.sin(beam.angle) * 0.92;
          if (distSegmentToPoint(this.boss.x, this.boss.y, ex, ey, x, y) <= radius + 0.08) {
            this.triggerSolarDeflect(x, y);
            break;
          }
        }
      }
      const bd = Math.hypot(this.boss.x - x, this.boss.y - y);
      if (bd < radius + 0.22) {
        if (this.bossTelegraphed) {
          this.triggerBossCounterSlice(this.boss);
        } else if (this.boss.def.id === 'boss_helios') {
          this.boss.vulnerableTimer = 3.8;
          this.damageBoss(95, 'REFRACT CRACK');
        } else if (this.boss.def.id === 'boss_lung') {
          this.boss.domeRadius = Math.max(0.12, this.boss.domeRadius - 0.15);
          this.damageBoss(80, 'PRESSURE VENT');
        } else {
          this.damageBoss(55, 'PEARL WAVE');
        }
      }
    }
  }

  private collectDew(index: number): void {
    const dew = this.dews[index];
    this.dews.splice(index, 1);
    const overdriveMult = this.overdriveActive ? 2.0 : 1.0;
    const bonusMult = this.stats.shredScoreMultiplier * (1 + this.stats.goldWaveSpeedBonus) * overdriveMult;
    const pts = Math.round(dew.value * bonusMult);
    this.score += pts;
    this.pearlCharge = Math.min(1, this.pearlCharge + 0.38);
    this.checkPearlRefill();
    this.addResonance(0.07);

    this.fluid.applyHealPatch(dew.x, dew.y, 0.17, 105);
    this.spawnPulse(dew.x, dew.y, 0.18, '#ffe184', 0.55);
    this.renderer.spawnBurstParticles(dew.x, dew.y, '#ffe184', 14);
    this.playSfxSpatial('sfx_pearl_pop', 1.42, 0.68, dew.x);
    this.haptic(8);
    this.spawnCallout(dew.x, dew.y, `DEW +${pts}`, '#ffe184', 0.9);

    // REAGENT: Volatile Dew mini-burst
    if (this.stats.dewExplodeRadius > 0) {
      this.spawnPulse(dew.x, dew.y, this.stats.dewExplodeRadius, '#ffe66d', 0.85);
      for (const enemy of this.enemies) {
        const d = Math.hypot(enemy.x - dew.x, enemy.y - dew.y);
        if (d < this.stats.dewExplodeRadius) {
          enemy.stunTimer = Math.max(enemy.stunTimer, 1.4);
          enemy.hp -= 45;
          if (enemy.hp <= 0) this.shredEnemy(enemy, '#ffe66d', 'DEW BLAST');
        }
      }
    }
    this.hudDirty = true;
  }

  private checkPearlRefill(): void {
    while (this.pearlCharge >= 1 && this.pearls < this.stats.maxPearls) {
      this.pearlCharge -= 1;
      this.pearls += 1;
    }
    if (this.pearls >= this.stats.maxPearls) {
      this.pearlCharge = 0;
    }
  }

  // ---------- MAIN SIMULATION STEP ----------

  stepFrame(rawDt: number): void {
    const dtMs = rawDt * 1000;
    const dt = clamp(rawDt, 0.001, 0.05);
    this.renderer.getQualityGovernor().recordFrame(dtMs);

    // Smooth spring-damped real-phone Gyroscope Tilt & World Arrival Vista Bloom timer
    const gLerp = Math.min(1, dt * 6.0);
    this.gyroTilt.x += ((this.gyroEnabled ? this.gyroTarget.x : 0) - this.gyroTilt.x) * gLerp;
    this.gyroTilt.y += ((this.gyroEnabled ? this.gyroTarget.y : 0) - this.gyroTilt.y) * gLerp;
    this.vistaPulseTimer = Math.max(0, this.vistaPulseTimer - dt);

    if (this.phase === 'title' || this.phase === 'atlas' || this.phase === 'atelier' || this.phase === 'codex' || this.phase === 'settings') {
      this.simTime += dt;
      if (this.phase === 'atelier' && this.relicPreviewBoss !== null && !this.pointerDown) {
        this.relicOrbit.yaw += dt * 0.42;
      }
      // Smooth live 3D parallax sway on the Start Screen sunlit conservatory dome!
      const titlePx = this.pointerDown ? this.pointerPos.x : Math.sin(this.simTime * 0.45) * 0.18;
      const titlePy = this.pointerDown ? this.pointerPos.y : Math.cos(this.simTime * 0.35) * 0.12;
      const pLerpTitle = Math.min(1, dt * 4.5);
      this.parallaxFocus.x += (titlePx - this.parallaxFocus.x) * pLerpTitle;
      this.parallaxFocus.y += (titlePy - this.parallaxFocus.y) * pLerpTitle;
      if (!this.pointerDown) {
        if (Math.floor(this.simTime * 2) !== Math.floor((this.simTime - dt) * 2)) {
          const a = this.simTime * 0.7;
          this.fluid.applyStylusStroke(
            Math.cos(a) * 0.42,
            Math.sin(a * 0.8) * 0.36,
            -Math.sin(a) * 0.025,
            Math.cos(a * 0.8) * 0.025,
            0.42,
            0.08
          );
        }
        // Alive Start Screen: gentle harmonic shimmer pulse every ~2.6s (instantly overridden by player touch)
        this.titleAmbientPulseTimer -= dt;
        if (this.titleAmbientPulseTimer <= 0) {
          this.titleAmbientPulseTimer = 2.6 + Math.sin(this.simTime * 1.1) * 0.25;
          const ang = this.simTime * 0.82;
          const rx = Math.cos(ang) * 0.32;
          const ry = Math.sin(ang * 0.74) * 0.26;
          this.fluid.applyPearlWave(rx, ry, 0.28, 0.24);
          this.fluid.applyWaveRipple(rx, ry, 0.22, 0.55);
          this.spawnPulse(rx, ry, 0.34, '#ffe699', 0.44);
        }
      } else {
        this.titleAmbientPulseTimer = 2.4;
      }
      this.fluid.step(dt, this.chamber);
      this.updatePulses(dt);
      this.renderNow(dt);
      return;
    }

    if (this.phase !== 'playing') {
      if (this.phase === 'victory') {
        // Keep the liquid dome serenely shimmering during the Victory Celebration orbit!
        this.simTime += dt;
        this.titleAmbientPulseTimer -= dt;
        if (this.titleAmbientPulseTimer <= 0) {
          this.titleAmbientPulseTimer = 2.4;
          const ang = this.simTime * 0.9;
          const rx = Math.cos(ang) * 0.28;
          const ry = Math.sin(ang * 0.8) * 0.24;
          this.fluid.applyPearlWave(rx, ry, 0.3, 0.26);
          this.spawnPulse(rx, ry, 0.38, '#ffd86b', 0.48);
        }
        this.fluid.step(dt * 0.65, this.chamber);
      }
      this.updatePulses(dt);
      this.updateCallouts(dt);
      this.renderNow(dt);
      return;
    }

    // ZEN OPTICAL SANDBOX: Meditative fluid + floating iridescent bubbles + live audio FFT (zero enemies/timer!)
    if (this.isZenMode) {
      this.simTime += dt;
      const zPx = this.pointerDown ? this.pointerPos.x : Math.sin(this.simTime * 0.4) * 0.16;
      const zPy = this.pointerDown ? this.pointerPos.y : Math.cos(this.simTime * 0.32) * 0.12;
      const zLerp = Math.min(1, dt * 4.2);
      this.parallaxFocus.x += (zPx - this.parallaxFocus.x) * zLerp;
      this.parallaxFocus.y += (zPy - this.parallaxFocus.y) * zLerp;

      if (this.zenAmbient && !this.pointerDown) {
        this.zenAmbientTimer -= dt;
        if (this.zenAmbientTimer <= 0) {
          this.zenAmbientTimer = 2.05 + Math.sin(this.simTime * 0.9) * 0.35;
          this.zenAmbientBeatCount += 1;
          const ang = this.simTime * 0.95 + this.zenAmbientBeatCount * 1.15;
          const rx = Math.cos(ang) * 0.36;
          const ry = Math.sin(ang * 0.82) * 0.3;
          this.fluid.applyPearlWave(rx, ry, 0.34, 0.42);
          this.spawnPulse(rx, ry, 0.4, this.act.accentHex, 0.56);
          this.playTitleChimeAudio(rx, ry, 0.72);
          if (this.zenAmbientBeatCount % 3 === 0 && this.bubbles.length < 4) {
            this.spawnBubbleCage(rx * 0.8, ry * 0.8, 0.19 + (this.zenAmbientBeatCount % 3) * 0.03, []);
          }
        }
      }

      this.fluid.step(dt, this.chamber);
      this.updateBubbles(dt);
      this.updateStitches(dt);
      this.updatePulses(dt);
      this.updateCallouts(dt);
      this.audio.setTension(0);
      this.setComboAudioIntensity(0, false);
      this.hudEmitAccum += dt;
      if (this.hudDirty || this.hudEmitAccum >= 0.15) {
        this.hudEmitAccum = 0;
        this.notifyUI();
      }
      this.renderNow(dt);
      return;
    }

    // Visceral 80ms Hitstop Freeze-Frame + Micro-Camera Punch / Zoom / Rainbow Chain Bloom decay!
    this.hitstopFlash = Math.max(0, this.hitstopFlash - dt * 5.8);
    this.shakeAmount = Math.max(0, this.shakeAmount - dt * 3.6);
    this.cameraPunch = Math.max(0, this.cameraPunch - dt * 5.2);
    this.chainBloom = Math.max(0, this.chainBloom - dt * 1.9);
    // Damped 3D gimbal tilt recoil & smooth thumb/boss 3D parallax sway focus
    const recoilDecay = Math.pow(0.06, dt);
    this.tiltRecoil.x *= recoilDecay;
    this.tiltRecoil.y *= recoilDecay;
    const targetPx = this.pointerDown ? this.pointerPos.x : this.boss ? this.boss.x * 0.55 : 0;
    const targetPy = this.pointerDown ? this.pointerPos.y : this.boss ? this.boss.y * 0.55 : 0;
    const pLerp = Math.min(1, dt * 4.2);
    this.parallaxFocus.x += (targetPx - this.parallaxFocus.x) * pLerp;
    this.parallaxFocus.y += (targetPy - this.parallaxFocus.y) * pLerp;
    const targetZoom = this.overdriveActive ? 0.65 : this.boss && this.boss.hitFlash > 0.35 ? 0.45 : 0;
    this.cameraZoom += (targetZoom - this.cameraZoom) * Math.min(1, dt * 4.5);
    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - dt);
      this.renderNow(dt * 0.08);
      return;
    }

    this.simTime += dt;
    this.wakeCarveCooldown = Math.max(0, this.wakeCarveCooldown - dt);
    this.moltenSpawnCooldown = Math.max(0, this.moltenSpawnCooldown - dt);
    this.rimBreachCooldown = Math.max(0, this.rimBreachCooldown - dt);
    this.solarDeflectCooldown = Math.max(0, this.solarDeflectCooldown - dt);
    this.duelParryCooldown = Math.max(0, this.duelParryCooldown - dt);
    this.thermalQuenchCooldown = Math.max(0, this.thermalQuenchCooldown - dt);

    // Live mid-match 3-Star Par milestone tracking & ascending golden star-bell chimes!
    if (this.chamber.parScore > 0 && !this.onboarding.active) {
      const { liveStars } = computeLiveStarProgress(this.score, this.chamber.parScore);
      if (liveStars > this.liveStarsEarned) {
        this.liveStarsEarned = liveStars;
        this.playStarEarnedAudio(liveStars as 1 | 2 | 3);
        this.spawnPulse(0, 0, 0.42 + liveStars * 0.1, '#ffd86b', 0.62);
        this.hudDirty = true;
      }
    }

    // Morphing Act 3 crystal prism gates & Act 4 breathing hyperbolic Catenoid saddle!
    if (this.act.number === 3) {
      this.gateAngle += dt * (0.44 + (this.overdriveActive ? 0.34 : 0));
    }
    if (this.act.number === 4) {
      const targetBreath = 0.35 + Math.sin(this.simTime * 1.4) * 0.25 + (this.desertWindActive ? 0.4 : 0);
      this.catenoidBreath += (clamp(targetBreath, 0, 1) - this.catenoidBreath) * Math.min(1, dt * 3.5);
    } else {
      this.catenoidBreath *= Math.max(0, 1 - dt * 4);
    }
    if (this.bossPhaseBannerTimer > 0) {
      this.bossPhaseBannerTimer = Math.max(0, this.bossPhaseBannerTimer - dt);
      if (this.bossPhaseBannerTimer <= 0 && this.bossPhaseBanner) {
        this.bossPhaseBanner = '';
        this.hudDirty = true;
      }
    }

    if (this.chainDecayTimer > 0) {
      this.chainDecayTimer -= dt;
      if (this.chainDecayTimer <= 0) {
        this.chain = 0;
        this.shredStreak = 0;
        this.hudDirty = true;
      }
    }

    // Update 5.5-Second PRISM ZONE Fever Mode + Balatro-style Sequential Symphonic Cascade Climax!
    if (this.overdriveActive) {
      this.overdriveTimer -= dt;
      this.resonance = clamp(this.overdriveTimer / 5.5, 0, 1);
      if (this.overdriveTimer <= 0) {
        this.overdriveActive = false;
        this.overdriveTimer = 0;
        this.resonance = 0;
        // Begin sequential escalating Symphonic Cascade detonation (x2 -> x4 -> x8 -> x16 -> x32!!)
        if (this.zoneCascadeQueue.length > 0) {
          this.zoneCascadeStep = 0;
          this.zoneCascadeTimer = 0.02;
        }
        this.hudDirty = true;
      }
    } else if (this.resonance > 0) {
      this.resonanceIdleTimer += dt;
      if (this.resonanceIdleTimer > 3.5) {
        this.resonance = Math.max(0, this.resonance - dt * 0.022);
      }
    }

    if (this.zoneCascadeQueue.length > 0 && !this.overdriveActive) {
      this.stepZoneCascadeResolution(dt);
    }

    // Passive pearl recharge
    if (this.pearls < this.stats.maxPearls) {
      const rate = this.stats.maxPearls > 3 ? 0.14 : 0.105;
      this.pearlCharge += dt * rate;
      this.checkPearlRefill();
    }

    // Step fluid PDE
    this.fluid.step(dt, this.chamber);

    // Interactive 4-Beat Onboarding choreography & in-world animated cues
    if (this.onboarding.active) {
      this.updateOnboardingBeats(dt);
    } else {
      // 5 Act-Unique Environmental Mechanics (Solar Focal, Monsoon Rain, Borealis Cryo, Desert Wind, Eclipse Spiral)
      this.updateActMechanics(dt);
    }

    // Chamber feature hazards
    this.updateChamberFeatures(dt);

    // Delayed Bipolar Surfactant waves & Prism Split bouncing micro-pearls
    this.updateDelayedWaves(dt);
    this.updateMicroPearls(dt);

    // Spawners
    this.updateSpawners(dt);

    // Entities (0.42x dramatic Tetris-Effect bullet-time during 5.5s PRISM ZONE!)
    const enemyDt = this.overdriveActive ? dt * 0.42 : dt;
    this.updateDews(dt);
    this.updateEnemies(enemyDt);
    this.updateSilkFilaments(dt);
    this.updateBoss(enemyDt);
    this.updateBubbles(dt);
    this.updateHolesAndRims(dt);
    this.updateStitches(dt);
    this.updatePulses(dt);
    this.updateCallouts(dt);

    // Audio tension tracks rim danger / Boss frenzy; adaptive harmonic shimmer tracks Chains & Prism Overdrive!
    const bossTension = this.boss ? (this.boss.phaseIndex === 2 ? 0.72 : this.boss.phaseIndex === 1 ? 0.38 : 0.15) : 0;
    const crescendoTension = this.crescendoTriggered ? 0.32 : 0;
    this.audio.setTension(Math.max(this.rimDanger, bossTension, crescendoTension));
    this.setComboAudioIntensity(this.chain, this.overdriveActive);

    // Final 18-second Kinetic Crescendo on non-boss chambers!
    if (!this.boss && !this.onboarding.active && !this.crescendoTriggered && this.timeRemaining <= 18 && this.timeRemaining > 2) {
      this.crescendoTriggered = true;
      this.cameraPunch = Math.max(this.cameraPunch, 0.42);
      this.spawnPulse(0, 0, 0.88, '#ffd86b', 1.0);
      this.spawnCallout(0, 0.16, 'FINAL CRESCENDO!', '#ffd86b', 1.15);
      this.spawnDewAt(0, 0);
      this.spawnPredatorPack();
    }

    // Chamber timer / Victory check
    if (this.phase === 'playing') {
      if (!this.boss) {
        if (!this.onboarding.active) {
          this.timeRemaining -= dt;
        }
        if (this.timeRemaining <= 0) {
          this.triggerVictory();
        }
      } else {
        this.timeRemaining = Math.max(0, this.timeRemaining - dt);
        if (this.boss.hp <= 0) {
          this.triggerVictory();
        } else if (this.timeRemaining <= 0) {
          this.triggerDefeat('TIME EXPIRED');
        }
      }
    }

    this.hudEmitAccum += dt;
    if (this.hudDirty || this.hudEmitAccum >= 0.1) {
      this.hudEmitAccum = 0;
      this.notifyUI();
    }

    this.renderNow(dt);
  }

  private getOnboardingGuideOverlay(): OnboardingGuideOverlay | null {
    if (!this.onboarding.active || this.phase !== 'playing' || this.isZenMode) return null;
    const step = this.onboarding.step;
    if (step === 0) {
      return {
        step: 0,
        totalSteps: 5,
        kicker: 'STEP 1 OF 5 · OPEN A TRAP',
        instruction: 'Drag slowly across the glowing line to open a dark trap hole.',
        gestureType: 'drag',
        from: { x: -0.34, y: -0.02 },
        to: { x: 0.30, y: -0.02 },
      };
    }
    if (step === 1) {
      const h = this.holes[0];
      const pos = h ? { x: h.x, y: h.y } : { x: 0, y: 0 };
      return {
        step: 1,
        totalSteps: 5,
        kicker: 'STEP 2 OF 5 · SHRED THE ENEMY',
        instruction: 'Open holes are your traps! Watch it shred the enemy.',
        gestureType: 'watch',
        from: pos,
        to: pos,
        radius: h ? h.radius + 0.08 : 0.16,
      };
    }
    if (step === 2) {
      const h = this.holes[0];
      const cx = h ? h.x : 0;
      const cy = h ? h.y : -0.02;
      const span = Math.max(0.28, (h?.radius ?? 0.14) * 1.75);
      return {
        step: 2,
        totalSteps: 5,
        kicker: 'STEP 3 OF 5 · CLOSE THE HOLE',
        instruction: 'Swipe FAST across an open hole to close it BEFORE it hits the outer ring.',
        gestureType: 'swipe',
        from: { x: cx - span * 0.88, y: cy - span * 0.45 },
        to: { x: cx + span * 0.88, y: cy + span * 0.45 },
      };
    }
    if (step === 3) {
      const b = this.bubbles[0];
      if (b) {
        return {
          step: 3,
          totalSteps: 5,
          kicker: 'STEP 4 OF 5 · POP THE BUBBLE',
          instruction: 'NOW TAP THE FLOATING BUBBLE TO EXPLODE THEM!',
          gestureType: 'tap',
          from: { x: b.x, y: b.y },
          to: { x: b.x, y: b.y },
          radius: b.radius + 0.06,
        };
      }
      return {
        step: 3,
        totalSteps: 5,
        kicker: 'STEP 4 OF 5 · BUBBLE TRAP',
        instruction: 'Draw a CIRCLE around enemies to lift a 3D bubble, then TAP the bubble to pop!',
        gestureType: 'circle',
        from: { x: 0, y: 0 },
        to: { x: 0, y: 0 },
        radius: 0.34,
      };
    }
    return {
      step: 4,
      totalSteps: 5,
      kicker: 'STEP 5 OF 5 · BLAST & REPAIR',
      instruction: 'TAP anywhere to fire a Blast Orb (bottom). It pushes enemies back and repairs danger!',
      gestureType: 'tap',
      from: { x: 0, y: 0 },
      to: { x: 0, y: 0 },
      radius: 0.24,
    };
  }

  private getUrgentHolePos(): Vec2 | null {
    if (this.phase !== 'playing' || this.isZenMode || this.onboarding.active || this.act.number !== 1) {
      return null;
    }
    let worst: HoleEntity | null = null;
    for (const h of this.holes) {
      if (h.state === 'ruptured' && h.dangerRatio >= 0.44) {
        if (!worst || h.dangerRatio > worst.dangerRatio) worst = h;
      }
    }
    return worst ? { x: worst.x, y: worst.y } : null;
  }

  private getOnboardingCuePoints(): { target: Vec2 | null; pathEnd: Vec2 | null } {
    const guide = this.getOnboardingGuideOverlay();
    if (!guide) return { target: null, pathEnd: null };
    if (guide.gestureType === 'drag' || guide.gestureType === 'swipe') {
      return { target: guide.from, pathEnd: guide.to };
    }
    return { target: guide.from, pathEnd: null };
  }

  private renderNow(dt: number): void {
    const activeThemeId = this.previewThemeId ?? this.save.activeTheme;
    const cue = this.getOnboardingCuePoints();
    const frame: GameplayRenderFrameData = {
      time: this.simTime,
      chamber: this.chamber,
      theme: THEMES[activeThemeId],
      holes: this.holes,
      enemies: this.enemies,
      dews: this.dews,
      boss: this.boss,
      stitches: this.stitches,
      pulses: this.pulses,
      touchActive: this.pointerDown,
      touchPos: this.pointerPos,
      touchVel: this.pointerVel,
      rimDanger: this.rimDanger,
      hitstopFlash: this.hitstopFlash,
      shakeAmount: this.shakeAmount,
      fluid: this.fluid,
      isTitleMode: this.phase === 'title' || this.phase === 'atelier',
      cameraPunch: this.cameraPunch,
      cameraZoom: this.cameraZoom,
      chainBloom: this.chainBloom,
      hitstopActive: this.hitstopTimer > 0,
      onboardingStep: this.onboarding.active ? this.onboarding.step : 4,
      onboardingTarget: cue.target,
      onboardingPathEnd: cue.pathEnd,
      resonance: this.resonance,
      overdriveActive: this.overdriveActive,
      zoneActive: this.overdriveActive,
      feverProgress: this.resonance,
      actIndex: this.isZenMode
        ? this.zenActIndex
        : this.previewActIndex ?? (this.phase === 'title' || this.phase === 'atelier' ? 1 : this.act.number),
      combo: this.chain,
      focalSpot: this.phase === 'playing' && !this.isZenMode ? this.focalSpot : null,
      vesselTilt: {
        x: clamp(
          this.chamber.gravitySlope.x +
            this.tiltRecoil.x +
            this.gyroTilt.x +
            (this.desertWindActive ? this.desertWindDir.x * 0.28 : 0),
          -0.58,
          0.58
        ),
        y: clamp(
          this.chamber.gravitySlope.y +
            this.tiltRecoil.y +
            this.gyroTilt.y +
            (this.desertWindActive ? this.desertWindDir.y * 0.28 : 0),
          -0.58,
          0.58
        ),
      },
      parallaxTarget: {
        x: clamp(this.parallaxFocus.x + this.gyroTilt.x * 1.4, -1, 1),
        y: clamp(this.parallaxFocus.y + this.gyroTilt.y * 1.4, -1, 1),
      },
      isVictoryMode: this.phase === 'victory',
      bubbles: this.bubbles,
      lassoPreview:
        this.pointerDown && this.phase === 'playing' && isCurvingTowardClosure(this.dragTrail)
          ? this.dragTrail
          : undefined,
      lassoGlow:
        this.pointerDown && this.phase === 'playing'
          ? computeLassoPreviewBounds(this.dragTrail)
          : null,
      bubbleChainArcs: this.bubbleChainArcs.length > 0 ? this.bubbleChainArcs : undefined,
      audioBands: this.getLiveAudioBands(),
      isZenMode: this.isZenMode,
      relicPreviewBoss: this.phase === 'atelier' ? this.relicPreviewBoss : null,
      relicOrbit: { yaw: this.relicOrbit.yaw, pitch: this.relicOrbit.pitch },
      silkFilaments: this.silkFilaments.length > 0 ? this.silkFilaments : undefined,
      solarBeams: this.solarBeams.length > 0 ? this.solarBeams : undefined,
      rivalStylus: this.rivalStylus,
      gateAngle: this.act.number === 3 ? this.gateAngle : undefined,
      catenoidBreath: this.act.number === 4 ? this.catenoidBreath : undefined,
      bossPhase: this.boss ? this.boss.phaseIndex : undefined,
      bossActive: this.boss !== null,
      vistaPulse: clamp(this.vistaPulseTimer / 2.0, 0, 1),
      broodEggs: this.broodEggs.length > 0 ? this.broodEggs : undefined,
      thermalRing: this.thermalRing,
      onboardingGuide: this.getOnboardingGuideOverlay(),
      urgentHolePos: this.getUrgentHolePos(),
    };
    this.renderer.render(frame, dt);
  }

  private addResonance(amount: number): void {
    if (this.onboarding.active || this.overdriveActive) return;
    const hasPrismSynergy = detectActiveSynergies(this.activeReagents).some((s) => s.id === 'prism_synergy');
    this.resonanceIdleTimer = 0;
    this.resonance = clamp(this.resonance + amount * (hasPrismSynergy ? 1.24 : 1.0), 0, 1);
    if (this.resonance >= 1.0) {
      this.triggerOverdrive();
    }
    this.hudDirty = true;
  }

  private triggerOverdrive(): void {
    this.overdriveActive = true;
    this.overdriveTimer = 5.5;
    this.resonance = 1.0;
    this.zoneCascadeQueue = [];
    this.zoneCascadeStep = 0;
    this.hitstopTimer = Math.max(this.hitstopTimer, 0.048);
    this.hitstopFlash = 1.0;
    this.cameraPunch = 0.96;
    this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.68);

    this.fluid.applyPearlWave(0, 0, 0.92, 1.15);
    this.spawnPulse(0, 0, 0.96, '#ffd86b', 1.35);
    this.spawnPulse(0, 0, 0.68, '#ff7be8', 1.18);
    this.renderer.spawnBurstParticles(0, 0, '#ffd86b', 32);
    this.renderer.spawnBurstParticles(0, 0, '#63e8ff', 18);
    this.playOverdriveAudio();
    this.haptic(24);

    this.callouts = [];
    this.spawnCallout(0, 0.16, 'PRISM ZONE!', '#ffd86b', 1.16);
    this.hudDirty = true;
  }

  private queueZoneCascade(x: number, y: number, basePts: number, color: string): void {
    if (this.zoneCascadeQueue.length < 8) {
      this.zoneCascadeQueue.push({ x, y, basePts, color });
    }
  }

  private triggerPrismZoneChainLink(ox: number, oy: number): void {
    // Chain-link ALL nearby open/metastable holes into a gleaming golden Symphonic Cascade!
    for (let i = this.holes.length - 1; i >= 0; i--) {
      const h2 = this.holes[i];
      if (!h2) continue;
      if (Math.hypot(h2.x - ox, h2.y - oy) <= 1.35) {
        this.holes.splice(i, 1);
        this.stitchesTotal += 1;
        this.fluid.applyHealPatch(h2.x, h2.y, h2.radius + 0.22, this.stats.stitchHealAmount);
        this.stitches.push({
          id: this.nextEntityId++,
          x1: ox,
          y1: oy,
          x2: h2.x,
          y2: h2.y,
          life: 0.72,
          maxLife: 0.72,
          isTesla: false,
        });
        this.renderer.spawnBurstParticles(h2.x, h2.y, '#ffd86b', 20);
        this.queueZoneCascade(h2.x, h2.y, 480, '#ffd86b');
      }
    }
  }

  private stepZoneCascadeResolution(dt: number): void {
    this.zoneCascadeTimer -= dt;
    if (this.zoneCascadeTimer > 0) return;

    const ev = this.zoneCascadeQueue.shift();
    if (!ev) return;

    this.zoneCascadeStep += 1;
    this.zoneCascadeTimer = 0.14;
    // Escalate cleanly: x2 -> x4 -> x8 -> x16 -> x32!!
    const tier = Math.min(6, this.zoneCascadeStep + 1);
    const mult = Math.pow(2, tier - 1); // 2, 4, 8, 16, 32
    this.chain = Math.max(this.chain, tier);
    this.bestChainInRun = Math.max(this.bestChainInRun, tier);
    this.chainDecayTimer = 2.8;

    const pts = Math.round(ev.basePts * Math.min(8, mult * 0.45) * this.stats.shredScoreMultiplier);
    this.score += pts;
    this.chainBloom = Math.min(1.0, 0.55 + tier * 0.1);
    this.cameraPunch = Math.max(this.cameraPunch, 0.45 + tier * 0.1);
    this.hitstopFlash = Math.max(this.hitstopFlash, 0.85);
    this.fluid.applyPearlWave(ev.x, ev.y, 0.48, 0.95);
    this.spawnPulse(ev.x, ev.y, 0.58 + tier * 0.06, tier >= 6 ? '#ff8fe8' : '#ffd86b', 1.25);
    this.renderer.spawnBurstParticles(ev.x, ev.y, ev.color, 22 + tier * 4);
    this.playZoneCascadeAudio(this.zoneCascadeStep, ev.x);
    this.haptic(18);

    const label = tier >= 6 ? `32× PRISM +${pts}` : `${mult}× CASCADE +${pts}`;
    this.spawnCallout(ev.x, ev.y, label, tier >= 6 ? '#ff8fe8' : '#ffd86b', 1.14);
    this.hudDirty = true;
  }

  // ---------- 5 ACT-UNIQUE ENVIRONMENTAL MECHANICS ----------

  private updateActMechanics(dt: number): void {
    const actNum = this.act.number;

    if (actNum === 1) {
      // ACT 1 (SOLAR CONSERVATORY): Showcase golden Sunbeam Focal Spot near center first, then glide in figure-8!
      const glideT = Math.max(0, this.simTime - 10);
      const fx = glideT <= 0 ? Math.sin(this.simTime * 0.5) * 0.14 : Math.sin(glideT * 0.42) * 0.4;
      const fy = glideT <= 0 ? 0.04 + Math.cos(this.simTime * 0.5) * 0.08 : Math.sin(glideT * 0.84) * 0.25;
      this.focalSpot = { x: fx, y: fy, radius: 0.25 };
      this.actMechanicTimer -= dt;
      if (this.actMechanicTimer <= 0) {
        this.actMechanicTimer = 1.25;
        this.spawnPulse(fx, fy, 0.27, '#ffe066', 0.68);
      }
    } else if (actNum === 2) {
      // ACT 2 (MONSOON OBSERVATORY): Periodic Monsoon Raindrop Rings -> slash through for THUNDER CHAIN!
      this.focalSpot = null;
      this.actMechanicTimer -= dt;
      if (this.actMechanicTimer <= 0 && this.monsoonRings.length < 3) {
        this.actMechanicTimer = 2.8;
        const ang = this.rng() * Math.PI * 2;
        const r = 0.18 + this.rng() * 0.42;
        const rx = Math.cos(ang) * r;
        const ry = Math.sin(ang) * r;
        this.monsoonRings.push({ id: this.nextEntityId++, x: rx, y: ry, radius: 0.18, life: 4.0 });
        this.fluid.applyWaveRipple(rx, ry, 0.22, -1.6);
        this.spawnPulse(rx, ry, 0.28, '#63d8ff', 0.85);
        this.playSfxSpatial('sfx_pearl_pop', 1.55, 0.5, rx);
      }
      for (let i = this.monsoonRings.length - 1; i >= 0; i--) {
        const ring = this.monsoonRings[i];
        ring.life -= dt;
        if (Math.floor(ring.life * 1.4) !== Math.floor((ring.life + dt) * 1.4)) {
          this.spawnPulse(ring.x, ring.y, 0.2, '#63d8ff', 0.55);
        }
        if (ring.life <= 0) this.monsoonRings.splice(i, 1);
      }
    } else if (actNum === 3) {
      // ACT 3 (BOREALIS SANCTUARY): Tick down Cryo-Frozen enemies awaiting Smash-Hit slash shatter!
      this.focalSpot = null;
      for (const [eid, rem] of this.frozenEnemies.entries()) {
        if (rem - dt <= 0) this.frozenEnemies.delete(eid);
        else this.frozenEnemies.set(eid, rem - dt);
      }
    } else if (actNum === 4) {
      // ACT 4 (VERMILION MIRAGE): Rhythmic Desert Wind Gusts physically tilting the 3D gimbal & herding enemies!
      this.focalSpot = null;
      this.desertWindTimer -= dt;
      if (this.desertWindTimer <= 0) {
        this.desertWindActive = !this.desertWindActive;
        if (this.desertWindActive) {
          this.desertWindTimer = 2.2;
          const ang = this.rng() * Math.PI * 2;
          this.desertWindDir = { x: Math.cos(ang), y: Math.sin(ang) };
          this.spawnPulse(-this.desertWindDir.x * 0.45, -this.desertWindDir.y * 0.45, 0.62, '#ff9a62', 0.8);
          this.spawnCallout(0, 0.22, 'DESERT GUST!', '#ffad78', 1.04);
        } else {
          this.desertWindTimer = 4.6;
        }
      }
      if (this.desertWindActive) {
        for (const e of this.enemies) {
          e.vx += this.desertWindDir.x * 1.55 * dt;
          e.vy += this.desertWindDir.y * 1.55 * dt;
        }
      }
    } else if (actNum === 5) {
      // ACT 5 (SOLAR ECLIPSE): Event Horizon Orbital Spiral Pull curving enemies for DOUBLE SUTURE slices!
      this.focalSpot = { x: 0, y: 0, radius: 0.28 };
      for (const e of this.enemies) {
        const r = Math.hypot(e.x, e.y);
        if (r > 0.12 && r < 0.82) {
          const inv = 1 / r;
          // Tangential orbital swirl + subtle center pull
          e.vx += (-e.y * inv * 0.82 - e.x * inv * 0.28) * dt;
          e.vy += (e.x * inv * 0.82 - e.y * inv * 0.28) * dt;
        }
      }
    }
  }

  private trySlashActInteractions(prev: Vec2, curr: Vec2): void {
    // ACT 2: Slashing through a Monsoon Raindrop Ring unleashes a THUNDER CHAIN!
    if (this.act.number === 2 && this.monsoonRings.length > 0) {
      for (let i = this.monsoonRings.length - 1; i >= 0; i--) {
        const ring = this.monsoonRings[i];
        if (distSegmentToPoint(prev.x, prev.y, curr.x, curr.y, ring.x, ring.y) <= ring.radius + 0.08) {
          this.monsoonRings.splice(i, 1);
          this.dragDidStitch = true;
          this.fireTeslaStitchArcs(ring.x, ring.y, 75);
          this.fluid.applyPearlWave(ring.x, ring.y, 0.42, 0.95);
          this.spawnPulse(ring.x, ring.y, 0.56, '#7df9ff', 1.2);
          this.score += Math.round(350 * this.stats.shredScoreMultiplier);
          this.addResonance(0.18);
          this.haptic(12);
          this.spawnCallout(ring.x, ring.y, 'THUNDER CHAIN!', '#7df9ff', 1.12);
          this.hudDirty = true;
        }
      }
    }

    // ACT 3: Slashing across a Cryo-Frozen enemy shatters it like Smash Hit crystal glass!
    if (this.act.number === 3 && this.frozenEnemies.size > 0) {
      for (let ei = this.enemies.length - 1; ei >= 0; ei--) {
        const e = this.enemies[ei];
        if (!e || !this.frozenEnemies.has(e.id)) continue;
        if (distSegmentToPoint(prev.x, prev.y, curr.x, curr.y, e.x, e.y) <= e.radius + 0.11) {
          this.frozenEnemies.delete(e.id);
          this.dragDidStitch = true;
          e.armorShield = 0;
          this.renderer.spawnBurstParticles(e.x, e.y, '#7df9ff', 36);
          this.hitstopTimer = Math.max(this.hitstopTimer, 0.038);
          this.playCryoShatterAudio(e.x);
          this.haptic(18);
          this.shredEnemy(e, '#7df9ff', 'CRYO SHATTER');
        }
      }
    }

    // SILK WEAVER FILAMENTS: Slashing across a golden silk divider severs it with SILK SEVERED!
    if (this.silkFilaments.length > 0) {
      for (let si = this.silkFilaments.length - 1; si >= 0; si--) {
        const sf = this.silkFilaments[si];
        const midX = (sf.x1 + sf.x2) * 0.5;
        const midY = (sf.y1 + sf.y2) * 0.5;
        const nearMid = distSegmentToPoint(prev.x, prev.y, curr.x, curr.y, midX, midY) <= 0.2;
        const nearEnd1 = distSegmentToPoint(sf.x1, sf.y1, sf.x2, sf.y2, curr.x, curr.y) <= 0.11;
        if (nearMid || nearEnd1) {
          this.silkFilaments.splice(si, 1);
          const ownerId = this.silkFilamentOwners.get(sf.id);
          this.silkFilamentOwners.delete(sf.id);
          this.dragDidStitch = true;
          const pts = Math.round(420 * this.stats.shredScoreMultiplier);
          this.score += pts;
          this.addResonance(0.2);
          this.fluid.applyPearlWave(midX, midY, 0.44, 1.05);
          this.spawnPulse(midX, midY, 0.52, '#ffd86b', 1.15);
          this.renderer.spawnBurstParticles(midX, midY, '#ffd86b', 24);
          this.playSutureAudio(midX);
          this.haptic(18);
          this.spawnCallout(midX, midY + 0.08, `SILK SEVERED! +${pts}`, '#ffd86b', 1.14);
          if (ownerId !== undefined) {
            const weaver = this.enemies.find((e) => e.id === ownerId);
            if (weaver) {
              weaver.stunTimer = Math.max(weaver.stunTimer, 1.6);
              weaver.hp -= 35;
              if (weaver.hp <= 0) this.shredEnemy(weaver, '#ffd86b', 'SILK SNAP');
            }
          }
          this.hudDirty = true;
        }
      }
    }

    // BOSS 1 (BROODMOTHER): Slashing across a glowing Amber Rupture Egg Sac triggers BROOD CRUSH!
    if (this.broodEggs.length > 0) {
      for (let ei = this.broodEggs.length - 1; ei >= 0; ei--) {
        const egg = this.broodEggs[ei];
        if (distSegmentToPoint(prev.x, prev.y, curr.x, curr.y, egg.x, egg.y) <= 0.14) {
          this.dragDidStitch = true;
          this.crushBroodEgg(ei);
        }
      }
    }

    // BOSS 3 (GLASSBLOWER'S LUNG): Slashing across the expanding molten Thermal Exhale Ring triggers THERMAL QUENCH!
    if (
      this.boss &&
      this.boss.def.id === 'boss_lung' &&
      this.thermalRing &&
      !this.thermalRing.inhaling &&
      this.thermalQuenchCooldown <= 0
    ) {
      const dPrev = Math.hypot(prev.x - this.boss.x, prev.y - this.boss.y);
      const dCurr = Math.hypot(curr.x - this.boss.x, curr.y - this.boss.y);
      const r = this.thermalRing.radius;
      const crossedRing =
        Math.abs(dCurr - r) <= 0.14 || (dPrev < r && dCurr >= r) || (dPrev > r && dCurr <= r);
      if (crossedRing) {
        this.dragDidStitch = true;
        this.triggerThermalQuench(curr.x, curr.y);
      }
    }

    // BOSS 2 (HELIOS): Slashing across a rotating 3D volumetric golden Solar Beam triggers SOLAR DEFLECT!
    if (this.boss && this.boss.def.id === 'boss_helios' && this.solarBeams.length > 0 && this.solarDeflectCooldown <= 0) {
      for (const beam of this.solarBeams) {
        const bx = this.boss.x;
        const by = this.boss.y;
        const ex = bx + Math.cos(beam.angle) * 0.9;
        const ey = by + Math.sin(beam.angle) * 0.9;
        if (distSegmentToPoint(bx, by, ex, ey, curr.x, curr.y) <= 0.12) {
          this.dragDidStitch = true;
          this.triggerSolarDeflect(curr.x, curr.y);
          break;
        }
      }
    }

    // BOSS 4 (RIVAL SOVEREIGN): Slashing across the live violet Rival Stylus calligraphy trail triggers DUEL PARRY!
    if (this.boss && this.rivalStylus && this.rivalStylus.active && this.duelParryCooldown <= 0) {
      const tr = this.rivalStylus.trail;
      let hitTrail = distSegmentToPoint(prev.x, prev.y, curr.x, curr.y, this.rivalStylus.x, this.rivalStylus.y) <= 0.16;
      if (!hitTrail && tr.length >= 2) {
        for (let ti = 0; ti < tr.length - 1; ti += 2) {
          if (distSegmentToPoint(tr[ti].x, tr[ti].y, tr[ti + 1].x, tr[ti + 1].y, curr.x, curr.y) <= 0.12) {
            hitTrail = true;
            break;
          }
        }
      }
      if (hitTrail) {
        this.dragDidStitch = true;
        this.triggerDuelParry(curr.x, curr.y);
      }
    }

    // BOSS COUNTER-PLAY BONUS: Slashing straight across a Boss during its telegraphed hazard window triggers COUNTER-SLICE!
    if (this.boss && this.bossTelegraphed && !this.onboarding.active) {
      if (distSegmentToPoint(prev.x, prev.y, curr.x, curr.y, this.boss.x, this.boss.y) <= 0.24) {
        this.dragDidStitch = true;
        this.triggerBossCounterSlice(this.boss);
      }
    }
  }

  private triggerBossCounterSlice(boss: BossRuntime): void {
    this.bossTelegraphed = false;
    boss.attackTimer += 1.65;
    boss.vulnerableTimer = Math.max(boss.vulnerableTimer, 2.8);
    this.hitstopTimer = Math.max(this.hitstopTimer, 0.036);
    this.hitstopFlash = 1.0;
    this.cameraPunch = Math.max(this.cameraPunch, 0.78);
    this.score += Math.round(650 * this.stats.shredScoreMultiplier);
    this.addResonance(0.24);
    this.spawnPulse(boss.x, boss.y, 0.56, '#7df9ff', 1.25);
    this.renderer.spawnBurstParticles(boss.x, boss.y, '#7df9ff', 28);
    this.playSutureAudio(boss.x);
    this.haptic(18);
    this.damageBoss(125, 'COUNTER-SLICE', true);
    this.spawnCallout(boss.x, clamp(boss.y + 0.2, -0.45, 0.52), 'COUNTER-SLICE +650', '#7df9ff', 1.15);
    this.hudDirty = true;
  }

  private triggerSolarDeflect(x: number, y: number): void {
    const boss = this.boss;
    if (!boss) return;
    this.solarDeflectCooldown = 1.25;
    boss.vulnerableTimer = Math.max(boss.vulnerableTimer, 2.6);
    const pts = Math.round(500 * this.stats.shredScoreMultiplier);
    this.score += pts;
    this.addResonance(0.24);
    this.hitstopTimer = Math.max(this.hitstopTimer, 0.042);
    this.hitstopFlash = 1.0;
    this.cameraPunch = Math.max(this.cameraPunch, 0.8);
    this.fluid.applyPearlWave(x, y, 0.48, 1.15);
    this.spawnPulse(x, y, 0.54, '#ffe066', 1.25);
    this.renderer.spawnBurstParticles(x, y, '#ffe066', 28);
    this.playSutureAudio(x);
    this.haptic(18);
    this.damageBoss(115, 'SOLAR DEFLECT', true);
    this.spawnCallout(x, clamp(y + 0.14, -0.45, 0.52), `SOLAR DEFLECT! +${pts}`, '#ffe066', 1.18);
    this.hudDirty = true;
  }

  private triggerDuelParry(x: number, y: number): void {
    const boss = this.boss;
    if (!boss) return;
    this.duelParryCooldown = 1.4;
    boss.vulnerableTimer = Math.max(boss.vulnerableTimer, 2.8);
    if (this.rivalStylus) {
      this.rivalStylus.trail = [];
    }
    const pts = Math.round(650 * this.stats.shredScoreMultiplier);
    this.score += pts;
    this.addResonance(0.28);
    this.hitstopTimer = Math.max(this.hitstopTimer, 0.04);
    this.hitstopFlash = 1.0;
    this.cameraPunch = Math.max(this.cameraPunch, 0.86);
    this.fluid.applyPearlWave(x, y, 0.52, 1.2);
    this.spawnPulse(x, y, 0.58, '#e288ff', 1.28);
    this.renderer.spawnBurstParticles(x, y, '#e288ff', 30);
    this.renderer.spawnBurstParticles(x, y, '#ffd86b', 16);
    this.playSutureAudio(x);
    this.haptic(18);
    this.damageBoss(135, 'DUEL PARRY', true);
    this.spawnCallout(x, clamp(y + 0.16, -0.45, 0.52), `DUEL PARRY! +${pts}`, '#e288ff', 1.18);
    this.hudDirty = true;
  }

  private crushBroodEgg(eggIndex: number): void {
    const egg = this.broodEggs[eggIndex];
    if (!egg) return;
    this.broodEggs.splice(eggIndex, 1);
    const pts = Math.round(450 * this.stats.shredScoreMultiplier);
    this.score += pts;
    this.addResonance(0.18);
    this.hitstopTimer = Math.max(this.hitstopTimer, 0.036);
    this.hitstopFlash = Math.max(this.hitstopFlash, 0.92);
    this.cameraPunch = Math.max(this.cameraPunch, 0.72);
    this.fluid.applyPearlWave(egg.x, egg.y, 0.36, 0.95);
    this.spawnPulse(egg.x, egg.y, 0.44, '#ffb74d', 1.12);
    this.renderer.spawnBurstParticles(egg.x, egg.y, '#ffb74d', 24);
    this.renderer.spawnBurstParticles(egg.x, egg.y, '#ffd86b', 14);
    this.playBroodCrushAudio(egg.x);
    this.haptic(18);
    if (this.boss && this.boss.def.id === 'boss_broodmother') {
      this.boss.vulnerableTimer = Math.max(this.boss.vulnerableTimer, 2.2);
      this.damageBoss(95, 'BROOD CRUSH', true);
    }
    this.spawnCallout(egg.x, clamp(egg.y + 0.12, -0.45, 0.52), `BROOD CRUSH! +${pts}`, '#ffb74d', 1.15);
    this.hudDirty = true;
  }

  private triggerThermalQuench(x: number, y: number): void {
    const boss = this.boss;
    if (!boss) return;
    this.thermalRing = null;
    this.thermalCycleTimer = 3.2;
    this.thermalQuenchCooldown = 1.3;
    boss.vulnerableTimer = Math.max(boss.vulnerableTimer, 2.8);
    boss.domeRadius = Math.max(0.12, boss.domeRadius - 0.18);
    const pts = Math.round(550 * this.stats.shredScoreMultiplier);
    this.score += pts;
    this.addResonance(0.24);
    this.hitstopTimer = Math.max(this.hitstopTimer, 0.042);
    this.hitstopFlash = 1.0;
    this.cameraPunch = Math.max(this.cameraPunch, 0.84);
    this.fluid.applyPearlWave(x, y, 0.54, 1.2);
    this.spawnPulse(x, y, 0.62, '#7df9ff', 1.28);
    this.spawnPulse(boss.x, boss.y, 0.44, '#ffd86b', 1.05);
    this.renderer.spawnBurstParticles(x, y, '#7df9ff', 30);
    this.renderer.spawnBurstParticles(x, y, '#ffd86b', 16);
    this.playThermalQuenchAudio(x);
    this.haptic(18);
    this.damageBoss(125, 'THERMAL QUENCH', true);
    this.spawnCallout(x, clamp(y + 0.14, -0.45, 0.52), `THERMAL QUENCH! +${pts}`, '#7df9ff', 1.18);
    this.hudDirty = true;
  }

  private spawnBroodEggWave(count: number): void {
    const boss = this.boss;
    if (!boss) return;
    for (let i = 0; i < count && this.broodEggs.length < 3; i++) {
      const ang = this.simTime * 1.1 + (i / Math.max(1, count)) * Math.PI * 2 + 0.45;
      const dist = 0.38 + (i % 2) * 0.14;
      const ex = clamp(boss.x + Math.cos(ang) * dist, -0.62, 0.62);
      const ey = clamp(boss.y + Math.sin(ang) * dist, -0.62, 0.62);
      const tooClose = this.broodEggs.some((other) => Math.hypot(other.x - ex, other.y - ey) < 0.22);
      if (tooClose) continue;
      this.broodEggs.push({
        id: this.nextEntityId++,
        x: ex,
        y: ey,
        progress: 0.05,
      });
      this.spawnPulse(ex, ey, 0.2, '#ffb74d', 0.72);
    }
  }

  private updateSilkFilaments(dt: number): void {
    for (let i = this.silkFilaments.length - 1; i >= 0; i--) {
      const sf = this.silkFilaments[i];
      const ownerId = this.silkFilamentOwners.get(sf.id);
      const owner = ownerId !== undefined ? this.enemies.find((e) => e.id === ownerId) : undefined;
      if (!owner || this.trappedEnemyIdsSet.has(owner.id)) {
        this.silkFilaments.splice(i, 1);
        this.silkFilamentOwners.delete(sf.id);
        continue;
      }
      sf.x1 = owner.x;
      sf.y1 = owner.y;
      const midX = (sf.x1 + sf.x2) * 0.5;
      const midY = (sf.y1 + sf.y2) * 0.5;
      this.fluid.applyWaveRipple(midX, midY, 0.14, -0.25 * dt * 10);
    }
  }

  // ---------- 5-STEP STRESS-FREE HANDS-ON PLAIN-ENGLISH COACH ----------

  private updateOnboardingBeats(dt: number): void {
    this.onboardingPulseTimer -= dt;
    this.onboardingStepTimer += dt;
    this.onboardingGuidePhase = (this.onboardingGuidePhase + dt * 0.72) % 1;

    if (this.onboarding.step === 0) {
      // Step 1 of 5 (OPEN A TRAP): Calm lone spider near center + glowing drag path right in front of it
      if (this.enemies.length === 0) {
        this.spawnEnemyAt('capillary_spider', 0.08, 0.12);
      } else {
        const s = this.enemies[0];
        s.vx += (0.08 - s.x) * 1.4 * dt;
        s.vy += (0.12 - s.y) * 1.4 * dt;
      }
      if (!this.pointerDown) {
        const t = this.onboardingGuidePhase;
        const gx = -0.34 + t * 0.64;
        const gy = -0.02 + Math.sin(t * Math.PI) * 0.05;
        this.fluid.applyStylusStroke(gx, gy, 0.024, 0.002, 0.48, 0.05);
        if (this.onboardingPulseTimer <= 0) {
          this.onboardingPulseTimer = 0.95;
          this.spawnPulse(-0.34, -0.02, 0.24, '#ffe184', 0.85);
        }
      }
      return;
    }

    if (this.onboarding.step === 1) {
      // Step 2 of 5 (SHRED THE ENEMY): Lure the spider directly into the open trap hole (or auto-advance after 2.6s)
      let h = this.holes[0];
      if (!h) {
        h = this.trySpawnMetastableHole(-0.04, 0.02, 0.062, 0.7) ?? this.holes[0];
      }
      if (this.enemies.length === 0 && h) {
        const ang = Math.atan2(-h.y, -h.x) + 0.35;
        this.spawnEnemyAt('capillary_spider', clamp(h.x + Math.cos(ang) * 0.15, -0.6, 0.6), clamp(h.y + Math.sin(ang) * 0.15, -0.6, 0.6));
      }
      if (h) {
        this.onboarding.stepProgress =
          h.state === 'metastable'
            ? clamp(1 - h.metaTimer / Math.max(0.1, h.metaDuration), 0.1, 0.95)
            : 0.95;
        const spider = this.enemies[0];
        if (spider) {
          const dx = h.x - spider.x;
          const dy = h.y - spider.y;
          const d = Math.hypot(dx, dy) + 0.001;
          const desiredDist = h.state === 'ruptured' ? h.radius * 0.75 : 0.1;
          if (d > desiredDist) {
            spider.vx += (dx / d) * 3.5 * dt;
            spider.vy += (dy / d) * 3.5 * dt;
          }
        }
        if (this.onboardingPulseTimer <= 0) {
          this.onboardingPulseTimer = 0.7;
          this.spawnPulse(h.x, h.y, h.radius + 0.14, '#ffffff', 0.65);
        }
      }
      if (this.onboardingStepTimer >= 2.6) {
        this.spawnCallout(0, 0.14, 'BOOM! ENEMY SHREDDED!', '#ffd86b', 1.15);
        this.advanceOnboarding(2);
      }
      return;
    }

    if (this.onboarding.step === 2) {
      // Step 3 of 5 (CLOSE THE HOLE): Hold a slow-expanding pulsing hole near center with fast swipe guide!
      let h = this.holes[0];
      if (!h) {
        const spawned = this.trySpawnMetastableHole(0, -0.02, 0.09, 0.12);
        if (spawned) {
          spawned.state = 'ruptured';
          spawned.radius = 0.14;
          h = spawned;
        }
      }
      if (h && this.onboardingPulseTimer <= 0) {
        this.onboardingPulseTimer = 0.85;
        const span = Math.max(0.26, h.radius * 1.7);
        const angle = 0.48;
        const guideId = this.nextEntityId++;
        this.stitches.push({
          id: guideId,
          x1: h.x - Math.cos(angle) * span,
          y1: h.y - Math.sin(angle) * span,
          x2: h.x + Math.cos(angle) * span,
          y2: h.y + Math.sin(angle) * span,
          life: 0.68,
          maxLife: 0.68,
          isTesla: false,
        });
        this.stitchMeta.set(guideId, {
          cx: h.x,
          cy: h.y,
          angle,
          baseSpan: span,
          isGuide: true,
        });
        this.spawnPulse(h.x, h.y, h.radius + 0.16, '#ffd166', 0.78);
      }
      return;
    }

    if (this.onboarding.step === 3) {
      // Step 4 of 5 (BUBBLE TRAP): Keep 2 calm spiders side-by-side near center until circled into a 3D bubble & popped!
      if (this.bubbles.length === 0) {
        if (this.enemies.length < 2) {
          this.enemies = [];
          this.spawnEnemyAt('capillary_spider', -0.11, 0.02);
          this.spawnEnemyAt('capillary_spider', 0.11, -0.02);
        } else {
          const targets = [
            { x: -0.11, y: 0.02 },
            { x: 0.11, y: -0.02 },
          ];
          for (let i = 0; i < Math.min(2, this.enemies.length); i++) {
            const e = this.enemies[i];
            e.vx = (targets[i].x - e.x) * 2.2;
            e.vy = (targets[i].y - e.y) * 2.2;
          }
        }
        if (this.onboardingPulseTimer <= 0) {
          this.onboardingPulseTimer = 0.92;
          this.spawnPulse(0, 0, 0.36, '#ffd86b', 0.78);
        }
      } else {
        // Bubble inflated! Keep it hovering gently until the player taps it to explode them!
        const b = this.bubbles[0];
        b.age = Math.min(b.age, 1.5);
        this.onboarding.promptTitle = 'STEP 4 OF 5 · POP THE BUBBLE';
        this.onboarding.promptHint = 'NOW TAP THE FLOATING BUBBLE TO EXPLODE THEM!';
        if (this.onboardingPulseTimer <= 0) {
          this.onboardingPulseTimer = 0.75;
          this.spawnPulse(b.x, b.y, b.radius + 0.18, '#7df9ff', 0.9);
        }
      }
      return;
    }

    if (this.onboarding.step === 4) {
      // Step 5 of 5 (BLAST & REPAIR): Rhythmic TAP target pulse + 2 approaching spiders + full Blast Orbs!
      if (this.pearls < 1) this.pearls = this.stats.maxPearls;
      if (this.onboardingPulseTimer <= 0) {
        this.onboardingPulseTimer = 0.82;
        this.spawnPulse(0, 0, 0.34, '#ff8fe8', 0.9);
        this.spawnPulse(0, 0, 0.22, '#63e8ff', 0.75);
      }
    }
  }

  private clearGuideStitches(): void {
    for (let i = this.stitches.length - 1; i >= 0; i--) {
      const meta = this.stitchMeta.get(this.stitches[i].id);
      if (meta?.isGuide) {
        this.stitchMeta.delete(this.stitches[i].id);
        this.stitches.splice(i, 1);
      }
    }
  }

  private updateChamberFeatures(dt: number): void {
    for (const f of this.chamber.features) {
      if (f.kind === 'rotating_arm') {
        const ang = this.simTime * (f.speed ?? 0.6) + (f.phase ?? 0);
        const ax = Math.cos(ang) * f.radius;
        const ay = Math.sin(ang) * f.radius;
        const tx = -Math.sin(ang) * Math.sign(f.speed ?? 1);
        const ty = Math.cos(ang) * Math.sign(f.speed ?? 1);
        for (const e of this.enemies) {
          const d = distSegmentToPoint(0, 0, ax, ay, e.x, e.y);
          if (d < 0.09) {
            e.vx += tx * 1.4 * dt * 10;
            e.vy += ty * 1.4 * dt * 10;
          }
        }
      } else if (f.kind === 'molten_vent' && !this.stats.thermalShield && this.moltenSpawnCooldown <= 0) {
        const nm = this.fluid.sampleThicknessNm(f.x, f.y);
        if (nm < 22) {
          this.trySpawnMetastableHole(f.x + (this.rng() - 0.5) * 0.08, f.y + (this.rng() - 0.5) * 0.08, 0.055);
          this.moltenSpawnCooldown = 4.5;
        }
      }
    }

    for (const tracker of this.twinDropTrackers) {
      tracker.timer -= dt;
      if (tracker.timer <= 0) {
        tracker.timer = tracker.feature.speed ?? 4.0;
        const fx = tracker.feature.x + (this.rng() - 0.5) * 0.24;
        const fy = tracker.feature.y + (this.rng() - 0.5) * 0.24;
        this.fluid.applyLeechDrain(fx, fy, 0.14, 155);
        this.spawnPulse(fx, fy, 0.26, '#63d8ff', 0.8);
        this.playSfxSpatial('sfx_pearl_pop', 0.72, 0.7, fx);
        this.spawnDewAt(fx + 0.08, fy - 0.06);
        if (this.fluid.sampleThicknessNm(fx, fy) < 35) {
          this.trySpawnMetastableHole(fx, fy, 0.052);
        }
      }
    }
  }

  private updateDelayedWaves(dt: number): void {
    for (let i = this.delayedWaves.length - 1; i >= 0; i--) {
      const w = this.delayedWaves[i];
      w.timer -= dt;
      if (w.timer <= 0) {
        this.delayedWaves.splice(i, 1);
        this.detonatePearlWaveAt(w.x, w.y, w.radius, w.strength, w.colorHex, true);
      }
    }
  }

  private updateMicroPearls(dt: number): void {
    for (let i = this.microPearls.length - 1; i >= 0; i--) {
      const mp = this.microPearls[i];
      mp.life -= dt;
      mp.x += mp.vx * dt;
      mp.y += mp.vy * dt;

      const r = Math.hypot(mp.x, mp.y);
      if (r > 0.84) {
        const nx = mp.x / r;
        const ny = mp.y / r;
        const dot = mp.vx * nx + mp.vy * ny;
        mp.vx -= 2 * dot * nx;
        mp.vy -= 2 * dot * ny;
        mp.x = nx * 0.82;
        mp.y = ny * 0.82;
        mp.bouncesLeft -= 1;
        this.detonatePearlWaveAt(mp.x, mp.y, 0.22, 0.55, '#c792ff', false);
        this.playSfxSpatial('sfx_pearl_pop', 1.45, 0.45, mp.x);
      }

      for (const e of this.enemies) {
        if (Math.hypot(e.x - mp.x, e.y - mp.y) < e.radius + 0.07) {
          e.armorShield = 0;
          e.hp -= 55;
          e.stunTimer = Math.max(e.stunTimer, 0.6);
          if (e.hp <= 0) this.shredEnemy(e, '#c792ff', 'PRISM SPLIT');
          mp.life = 0;
          break;
        }
      }

      if (mp.life <= 0 || mp.bouncesLeft < 0) {
        this.microPearls.splice(i, 1);
      }
    }
  }

  private updateSpawners(dt: number): void {
    this.dewSpawnTimer -= dt;
    if (this.dewSpawnTimer <= 0 && this.dews.length < 4 && !this.onboarding.active) {
      this.dewSpawnTimer = 3.2 + this.rng() * 1.6;
      this.spawnDew();
    }

    if (this.onboarding.active) {
      return;
    }

    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0 && this.enemies.length < this.chamber.maxEnemies) {
      const sparseScale = this.enemies.length <= 1 ? 0.55 : this.crescendoTriggered ? 0.74 : 1.0;
      const roomForPack = this.chamber.maxEnemies - this.enemies.length >= 2 && !this.boss;
      if (roomForPack && (this.enemies.length <= 2 || this.crescendoTriggered || this.packWaveCounter % 2 === 0)) {
        // Escalating Kinetic Wave Gauntlet: Triads -> Pincer Rings -> Climax Swarm Convergences!
        this.spawnPredatorPack();
        this.spawnTimer = this.chamber.spawnIntervalSec * 1.12 * sparseScale;
      } else {
        this.spawnEnemy();
        this.spawnTimer = this.chamber.spawnIntervalSec * sparseScale * (0.82 + this.rng() * 0.26);
      }
      this.packWaveCounter += 1;
    }
  }

  private spawnPredatorPack(): void {
    const mix = this.chamber.enemyMix;
    const baseAng = this.rng() * Math.PI * 2;
    const available = Math.max(1, this.chamber.maxEnemies - this.enemies.length);
    const elapsedRatio = 1 - clamp(this.timeRemaining / Math.max(1, this.chamber.durationSec), 0, 1);
    const r = 0.72;

    // Seed a tempting golden Dew node near the pack's convergence point to bait 4x/8x/16x multi-shreds!
    if (this.dews.length < 4) {
      const dewR = this.crescendoTriggered ? 0.14 : 0.24;
      this.spawnDewAt(Math.cos(baseAng) * dewR, Math.sin(baseAng) * dewR);
    }

    if ((this.crescendoTriggered || elapsedRatio > 0.38) && available >= 4 && this.packWaveCounter % 2 === 1) {
      // WAVE 2 / CRESCENDO: 4-Enemy Pincer Ring converging from opposite arcs onto center!
      const kindA = mix[0] ?? 'capillary_spider';
      const kindB = mix[Math.min(mix.length - 1, 1)] ?? 'capillary_spider';
      const ringAngles = [baseAng - 0.16, baseAng + 0.16, baseAng + Math.PI - 0.16, baseAng + Math.PI + 0.16];
      ringAngles.forEach((a, idx) => {
        this.spawnEnemyAt(idx % 2 === 0 ? kindA : kindB, Math.cos(a) * r, Math.sin(a) * r);
      });
      return;
    }

    const packSize = Math.min(available, this.packWaveCounter % 3 === 0 || this.crescendoTriggered ? 3 : 2);
    if (packSize === 3) {
      // Tight Triangle Triad rushing inward together
      const leadKind = mix[0] ?? 'capillary_spider';
      const flankKind = mix[Math.min(mix.length - 1, Math.floor(this.rng() * mix.length))] ?? 'capillary_spider';
      const offsets: Array<[number, number, EnemyKind]> = [
        [0, 0.0, leadKind],
        [-0.22, 0.05, leadKind],
        [0.22, 0.05, flankKind],
      ];
      for (const [dAng, dR, kind] of offsets) {
        const a = baseAng + dAng;
        const rr = r + dR;
        this.spawnEnemyAt(kind, Math.cos(a) * rr, Math.sin(a) * rr);
      }
    } else {
      // Flanking Pincer Pair converging from adjacent arcs
      for (let i = 0; i < packSize; i++) {
        const kind = mix[Math.floor(this.rng() * mix.length)] ?? 'capillary_spider';
        const a = baseAng + (i === 0 ? -0.28 : 0.28);
        this.spawnEnemyAt(kind, Math.cos(a) * r, Math.sin(a) * r);
      }
    }
  }

  private spawnEnemy(): void {
    const mix = this.chamber.enemyMix;
    const kind = mix[Math.floor(this.rng() * mix.length)] ?? 'capillary_spider';
    const ang = this.rng() * Math.PI * 2;
    const r = 0.72 + this.rng() * 0.1;
    this.spawnEnemyAt(kind, Math.cos(ang) * r, Math.sin(ang) * r);
  }

  private spawnEnemyAt(kind: EnemyKind, x: number, y: number, forcedRole?: EcologyRole): GameplayEnemyEntity {
    const hpMap: Record<EnemyKind, number> = {
      capillary_spider: 50,
      meniscus_leech: 65,
      prism_sentinel: 80,
      rival_skimmer: 70,
      thermal_mite: 55,
    };
    const radMap: Record<EnemyKind, number> = {
      capillary_spider: 0.056,
      meniscus_leech: 0.062,
      prism_sentinel: 0.068,
      rival_skimmer: 0.06,
      thermal_mite: 0.052,
    };

    // Assign Milestone 2 Living Physics-Aware Ecology roles organically across Acts 2-5 & Endless Waves 2+!
    let ecologyRole: EcologyRole | undefined = forcedRole;
    if (!ecologyRole && !this.onboarding.active && (this.act.number >= 2 || (this.mode === 'endless' && this.endlessWave >= 2))) {
      const roll = this.rng();
      const canMimic = this.act.number >= 3 || (this.mode === 'endless' && this.endlessWave >= 3);
      if (canMimic && roll < 0.16) {
        ecologyRole = 'mimic';
      } else if (roll < 0.38 && (kind === 'capillary_spider' || kind === 'rival_skimmer')) {
        ecologyRole = 'manta';
      } else if (roll < 0.56 && (kind === 'meniscus_leech' || kind === 'prism_sentinel')) {
        ecologyRole = 'weaver';
      }
    }

    const id = this.nextEntityId++;
    const spawnX = ecologyRole === 'mimic' ? clamp(x * 0.62, -0.52, 0.52) : x;
    const spawnY = ecologyRole === 'mimic' ? clamp(y * 0.62, -0.52, 0.52) : y;
    const entity: GameplayEnemyEntity = {
      id,
      kind,
      x: spawnX,
      y: spawnY,
      vx: ecologyRole === 'mimic' ? 0 : -spawnX * 0.24,
      vy: ecologyRole === 'mimic' ? 0 : -spawnY * 0.24,
      hp: hpMap[kind],
      maxHp: hpMap[kind],
      radius: radMap[kind],
      phase: this.rng() * Math.PI * 2,
      stunTimer: 0,
      slowFactor: 1,
      armorShield: kind === 'prism_sentinel' && !ecologyRole ? 1 : 0,
      trailTimer: 0,
      ecologyRole,
      mimicRevealed: ecologyRole === 'mimic' ? false : undefined,
    };
    this.enemies.push(entity);
    // Crisp spawn entrance ring telegraph on the film
    this.spawnPulse(
      spawnX,
      spawnY,
      0.14,
      ecologyRole === 'mimic' ? '#ffe184' : ecologyRole === 'manta' ? '#63e8ff' : ecologyRole === 'weaver' ? '#63f5b8' : kind === 'prism_sentinel' ? '#63e8ff' : '#ff6b8b',
      0.45
    );
    return entity;
  }

  private spawnDew(): void {
    const ang = this.rng() * Math.PI * 2;
    const r = 0.2 + this.rng() * 0.44;
    this.spawnDewAt(Math.cos(ang) * r, Math.sin(ang) * r);
  }

  private spawnDewAt(x: number, y: number): void {
    const bands: Array<'gold' | 'magenta' | 'emerald'> = ['gold', 'magenta', 'emerald'];
    const band = bands[Math.floor(this.rng() * bands.length)];
    this.dews.push({
      id: this.nextEntityId++,
      x: clamp(x, -0.75, 0.75),
      y: clamp(y, -0.75, 0.75),
      vx: 0,
      vy: 0,
      targetBand: band,
      life: 11.5,
      maxLife: 11.5,
      value: 250,
    });
  }

  private updateDews(dt: number): void {
    for (let i = this.dews.length - 1; i >= 0; i--) {
      const dew = this.dews[i];
      dew.life -= dt;
      if (dew.life <= 0) {
        this.dews.splice(i, 1);
        continue;
      }
      // Surf eagerly along thickness gradients & Gold crests
      const grad = this.fluid.sampleGradient(dew.x, dew.y);
      const localNm = this.fluid.sampleThicknessNm(dew.x, dew.y);
      const goldSurfBoost = localNm >= 200 && localNm <= 475 ? 1.45 : 1.0;
      const speedMult = (1 + this.stats.goldWaveSpeedBonus) * goldSurfBoost;
      dew.vx = (dew.vx + grad.x * 0.00058 * speedMult) * Math.pow(0.91, dt * 60);
      dew.vy = (dew.vy + grad.y * 0.00058 * speedMult) * Math.pow(0.91, dt * 60);

      // Gentle ongoing magnetism toward active dragging stylus when riding a crest
      if (this.pointerDown) {
        const dx = this.pointerPos.x - dew.x;
        const dy = this.pointerPos.y - dew.y;
        const d = Math.hypot(dx, dy);
        if (d < 0.135) {
          this.collectDew(i);
          continue;
        }
        if (d < 0.34) {
          const pull = (1 - d / 0.34) * 2.6 * goldSurfBoost;
          dew.vx += (dx / (d + 0.01)) * pull * dt;
          dew.vy += (dy / (d + 0.01)) * pull * dt;
        }
      }

      dew.x += dew.vx * dt;
      dew.y += dew.vy * dt;

      const r = Math.hypot(dew.x, dew.y);
      if (r > 0.8) {
        dew.x = (dew.x / r) * 0.8;
        dew.y = (dew.y / r) * 0.8;
        dew.vx *= -0.5;
        dew.vy *= -0.5;
      }
    }
  }

  private updateEnemies(dt: number): void {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.hp <= 0) {
        this.enemyTelegraphed.delete(e.id);
        this.trappedEnemyIdsSet.delete(e.id);
        this.enemies.splice(i, 1);
        continue;
      }
      // Enemies lifted inside a floating 3D Soap Bubble Cage are suspended safely off the liquid!
      if (this.trappedEnemyIdsSet.has(e.id)) {
        continue;
      }

      e.phase += dt * 3.6;
      e.stunTimer = Math.max(0, e.stunTimer - dt);
      const localNm = this.fluid.sampleThicknessNm(e.x, e.y);

      const emeraldSlow = localNm > 450 ? 0.62 - this.stats.emeraldSlowBoost * 0.5 : 1.0;
      const frostSlow =
        e.kind === 'thermal_mite' && this.isNearFeatureKind(e.x, e.y, 'frost_vent', 1.15) ? 0.45 : 1.0;
      e.slowFactor = clamp(emeraldSlow * frostSlow, 0.25, 1.0);

      const inSunbeam = this.isNearFeatureKind(e.x, e.y, 'sunbeam', 1.0);
      if (inSunbeam && localNm > 260) {
        const dps = 36 + this.stats.causticBurnDps;
        e.hp -= dps * dt;
        if (e.armorShield > 0) {
          e.armorShield = 0;
          this.spawnCallout(e.x, e.y, 'CAUSTIC CRACK!', '#ffd166', 0.9);
        }
      } else if (this.stats.causticBurnDps > 0 && localNm >= 330 && localNm <= 470) {
        e.hp -= this.stats.causticBurnDps * dt;
      }

      if (e.hp <= 0) {
        this.shredEnemy(e, '#ffd166', 'CAUSTIC');
        continue;
      }

      if (this.stats.pinGravityPull > 0) {
        for (const f of this.chamber.features) {
          if (f.kind !== 'pin') continue;
          const dx = f.x - e.x;
          const dy = f.y - e.y;
          const d = Math.hypot(dx, dy);
          if (d > f.radius && d < 0.44) {
            e.vx += (dx / d) * this.stats.pinGravityPull * 1.4 * dt;
            e.vy += (dy / d) * this.stats.pinGravityPull * 1.4 * dt;
          }
        }
      }

      if (e.stunTimer <= 0) {
        this.stepEnemyBehavior(e, dt, localNm);
      }

      const damp = Math.pow(0.91, dt * 60);
      e.vx *= damp;
      e.vy *= damp;
      e.x += e.vx * dt;
      e.y += e.vy * dt;

      // Subtle 3D creature-stride capillary dimple into the living soap film
      const eSpd = Math.hypot(e.vx, e.vy);
      if (eSpd > 0.14) {
        this.fluid.applyWaveRipple(e.x, e.y, e.radius * 1.6, -Math.min(0.45, eSpd * 0.38) * dt * 14);
      }

      const r = Math.hypot(e.x, e.y);
      if (r > 0.84) {
        const nx = e.x / r;
        const ny = e.y / r;
        e.x = nx * 0.84;
        e.y = ny * 0.84;
        e.vx -= nx * 0.4;
        e.vy -= ny * 0.4;
      }
      for (const f of this.chamber.features) {
        if (f.kind !== 'pin') continue;
        const dx = e.x - f.x;
        const dy = e.y - f.y;
        const d = Math.hypot(dx, dy);
        const minDist = f.radius + e.radius;
        if (d < minDist && d > 0.001) {
          e.x = f.x + (dx / d) * minDist;
          e.y = f.y + (dy / d) * minDist;
        }
      }
    }
  }

  private stepEnemyBehavior(e: GameplayEnemyEntity, dt: number, localNm: number): void {
    const drainResist = localNm < 150 ? 1 - this.stats.silverDrainResist : 1;

    // MILESTONE 2 LIVING CREATURE ECOLOGY BEHAVIORS:
    if (e.ecologyRole === 'manta') {
      // WAVE-SURFER MANTA: Samples live capillary wave height & slope to surf & bank across swells!
      const waveH = this.fluid.sampleWaveHeight(e.x, e.y);
      const slope = this.fluid.sampleWaveSlope(e.x, e.y);
      const surfBoost = 1.0 + Math.min(1.4, Math.abs(waveH) * 1.15);
      const orbitAng = Math.atan2(e.y, e.x) + dt * 0.9 * surfBoost;
      const targetR = 0.46 + Math.sin(e.phase * 0.8) * 0.18;
      e.vx += ((Math.cos(orbitAng) * targetR - e.x) * 1.9 + slope.x * 1.45) * e.slowFactor * dt;
      e.vy += ((Math.sin(orbitAng) * targetR - e.y) * 1.9 + slope.y * 1.45) * e.slowFactor * dt;
      return;
    }

    if (e.ecologyRole === 'weaver') {
      // SILK WEAVER: Orbits rim perimeter & anchors taut golden silk divider filaments across the liquid!
      const ang = Math.atan2(e.y, e.x) + dt * 0.45 * e.slowFactor;
      const tx = Math.cos(ang) * 0.54;
      const ty = Math.sin(ang) * 0.54;
      e.vx += (tx - e.x) * 1.8 * dt;
      e.vy += (ty - e.y) * 1.8 * dt;
      e.trailTimer += dt;
      const hasFilament = Array.from(this.silkFilamentOwners.values()).includes(e.id);
      if (!hasFilament && e.trailTimer >= 1.6 && this.silkFilaments.length < 3) {
        e.trailTimer = 0;
        const anchorAng = Math.atan2(e.y, e.x) + Math.PI * (0.75 + this.rng() * 0.5);
        const sfId = this.nextEntityId++;
        this.silkFilaments.push({
          id: sfId,
          x1: e.x,
          y1: e.y,
          x2: Math.cos(anchorAng) * 0.62,
          y2: Math.sin(anchorAng) * 0.62,
          cutProgress: 0,
        });
        this.silkFilamentOwners.set(sfId, e.id);
        this.spawnPulse(e.x, e.y, 0.2, '#ffd86b', 0.65);
      }
      return;
    }

    if (e.ecologyRole === 'mimic') {
      // DEW MIMIC: Disguised as a gleaming golden Dew Orb until pointer approaches < 0.36 or a wave hits!
      if (!e.mimicRevealed) {
        const waveHit = Math.abs(this.fluid.sampleWaveHeight(e.x, e.y)) > 0.36;
        const ptrNear = this.pointerDown && Math.hypot(this.pointerPos.x - e.x, this.pointerPos.y - e.y) < 0.36;
        if (waveHit || ptrNear) {
          e.mimicRevealed = true;
          this.spawnPulse(e.x, e.y, 0.32, '#ff5d8f', 0.95);
          this.renderer.spawnBurstParticles(e.x, e.y, '#ff5d8f', 16);
          this.playSfxSpatial('sfx_meta_crackle', 1.35, 0.88, e.x);
          this.haptic(12);
          this.spawnCallout(e.x, e.y + 0.12, 'MIMIC SPRUNG!', '#ff6b8b', 1.08);
          this.hudDirty = true;
        } else {
          // Serene decoy bob like golden Dew
          e.vx += Math.cos(e.phase * 0.7) * 0.08 * dt;
          e.vy += Math.sin(e.phase * 0.7) * 0.08 * dt;
          return;
        }
      }
      // Once sprung: agile ruby lunge toward pointer or center!
      const tx = this.pointerDown ? this.pointerPos.x : 0;
      const ty = this.pointerDown ? this.pointerPos.y : 0;
      const dx = tx - e.x;
      const dy = ty - e.y;
      const d = Math.hypot(dx, dy) + 0.001;
      e.vx += (dx / d) * 0.92 * e.slowFactor * dt * 2.5;
      e.vy += (dy / d) * 0.92 * e.slowFactor * dt * 2.5;
      return;
    }

    if (e.kind === 'capillary_spider') {
      // Rush player stylus or cluster eagerly around nearest Dew node to form lucrative multi-shred packs!
      let tx = Math.sin(this.simTime * 0.95 + e.id) * 0.34;
      let ty = Math.cos(this.simTime * 0.85 + e.id) * 0.34;
      if (this.pointerDown) {
        tx = this.pointerPos.x;
        ty = this.pointerPos.y;
      } else if (this.dews.length > 0) {
        const targetDew = this.dews[e.id % this.dews.length];
        tx = targetDew.x;
        ty = targetDew.y;
      }
      const dx = tx - e.x;
      const dy = ty - e.y;
      const d = Math.hypot(dx, dy) + 0.001;
      const speed = 0.72 * e.slowFactor;
      e.vx += ((dx / d) * speed + Math.cos(e.phase * 2.1) * 0.14) * dt * 2.6;
      e.vy += ((dy / d) * speed + Math.sin(e.phase * 2.1) * 0.14) * dt * 2.6;
    } else if (e.kind === 'meniscus_leech') {
      const r = Math.hypot(e.x, e.y);
      if (r > 0.46) {
        e.vx += (-e.x / r) * 0.28 * e.slowFactor * dt * 2.3;
        e.vy += (-e.y / r) * 0.28 * e.slowFactor * dt * 2.3;
      }
      this.fluid.applyLeechDrain(e.x, e.y, 0.11, 58 * drainResist * dt);
      e.trailTimer += dt;
      // Snappy telegraph ring 0.45s before leech pops a dark hole
      if (e.trailTimer > 1.75 && localNm < 75 && !this.enemyTelegraphed.has(e.id)) {
        this.enemyTelegraphed.add(e.id);
        this.spawnPulse(e.x, e.y, 0.17, '#e642ff', 0.72);
      }
      if (e.trailTimer > 2.2 && localNm < 38) {
        e.trailTimer = 0;
        this.enemyTelegraphed.delete(e.id);
        this.trySpawnMetastableHole(e.x, e.y, 0.054);
      }
    } else if (e.kind === 'prism_sentinel') {
      const ang = Math.atan2(e.y, e.x) + dt * 0.58 * e.slowFactor;
      const targetR = 0.42 + Math.sin(e.phase * 0.7) * 0.16;
      const tx = Math.cos(ang) * targetR;
      const ty = Math.sin(ang) * targetR;
      e.vx += (tx - e.x) * 2.0 * dt;
      e.vy += (ty - e.y) * 2.0 * dt;
      this.fluid.applyLeechDrain(e.x, e.y, 0.08, 22 * drainResist * dt);
    } else if (e.kind === 'rival_skimmer') {
      const tx = Math.sin(this.simTime * 0.9 + e.id * 1.7) * 0.62;
      const ty = Math.sin(this.simTime * 1.8 + e.id * 1.1) * 0.46;
      const dx = tx - e.x;
      const dy = ty - e.y;
      const d = Math.hypot(dx, dy) + 0.001;
      e.vx += (dx / d) * 1.02 * e.slowFactor * dt * 2.7;
      e.vy += (dy / d) * 1.02 * e.slowFactor * dt * 2.7;
      this.fluid.applyLeechDrain(e.x - e.vx * 0.06, e.y - e.vy * 0.06, 0.09, 46 * drainResist * dt);
      e.trailTimer += dt;
      if (e.trailTimer > 2.7 && localNm < 80 && !this.enemyTelegraphed.has(e.id)) {
        this.enemyTelegraphed.add(e.id);
        this.spawnPulse(e.x, e.y, 0.16, '#ff52d9', 0.72);
      }
      if (e.trailTimer > 3.15 && localNm < 42) {
        e.trailTimer = 0;
        this.enemyTelegraphed.delete(e.id);
        this.trySpawnMetastableHole(e.x, e.y, 0.054);
      }
    } else if (e.kind === 'thermal_mite') {
      const nearMolten = !this.stats.thermalShield && this.isNearFeatureKind(e.x, e.y, 'molten_vent', 1.3);
      const boost = nearMolten ? 1.6 : 1.05;
      const ang = e.phase * 1.45 + Math.sin(this.simTime * 2.1 + e.id);
      e.vx += Math.cos(ang) * 0.8 * e.slowFactor * boost * dt * 2.5;
      e.vy += Math.sin(ang) * 0.8 * e.slowFactor * boost * dt * 2.5;
      if (!this.stats.thermalShield) {
        this.fluid.applyLeechDrain(e.x, e.y, 0.085, 38 * drainResist * dt);
      }
    }
  }

  private shredEnemy(enemy: GameplayEnemyEntity, colorHex: string, tag?: string): void {
    const idx = this.enemies.indexOf(enemy);
    if (idx !== -1) this.enemies.splice(idx, 1);
    this.enemyTelegraphed.delete(enemy.id);
    this.trappedEnemyIdsSet.delete(enemy.id);

    // Reward popping/shredding a sprung Dew Mimic with 2x Bonus Essence + Dew Burst!
    if (enemy.ecologyRole === 'mimic') {
      this.earnedEssences += 45;
      this.spawnDewAt(enemy.x + 0.08, enemy.y - 0.06);
      this.spawnDewAt(enemy.x - 0.08, enemy.y + 0.06);
    }

    this.shredsTotal += 1;
    this.shredStreak = Math.min(16, this.shredStreak + 1);
    // Tightened god-tier chain escalation: 2x @ 2, 4x @ 4, 8x @ 6, 16x TRANSCEND @ 9+ (or 7+ in Overdrive)
    const transcendReq = this.overdriveActive ? 7 : 9;
    this.chain =
      this.shredStreak >= transcendReq
        ? 5
        : this.shredStreak >= 6
          ? 4
          : this.shredStreak >= 4
            ? 3
            : this.shredStreak >= 2
              ? 2
              : 1;
    this.chainDecayTimer = this.overdriveActive ? 2.9 : 2.55;
    this.bestChainInRun = Math.max(this.bestChainInRun, this.chain);

    // Calibrated Chamber par-band scoring: solid Chamber 1 hits ~6k-14k, god-tier 16x/32x cascades soar higher!
    const inSolarFocal =
      this.act.number === 1 &&
      this.focalSpot !== null &&
      Math.hypot(enemy.x - this.focalSpot.x, enemy.y - this.focalSpot.y) <= this.focalSpot.radius + 0.08;
    const tierBasePts = [0, 260, 480, 920, 1750, 3200, 4800][this.chain] ?? 260;
    const overdriveMult = this.overdriveActive ? 1.5 : 1.0;
    const solarMult = inSolarFocal ? 2.0 : 1.0;
    const pts = Math.round(tierBasePts * this.stats.shredScoreMultiplier * overdriveMult * solarMult);
    this.score += pts;
    this.pearlCharge += this.stats.shredPearlRefill + (inSolarFocal ? 0.28 : 0);
    this.checkPearlRefill();
    this.addResonance(0.18 + Math.min(0.18, this.chain * 0.045));
    if (this.overdriveActive) {
      this.queueZoneCascade(enemy.x, enemy.y, tierBasePts, colorHex);
    }

    // Dramatic screen-edge rainbow prism bloom on 4x+ chains!
    if (this.chain >= 3) {
      this.chainBloom = Math.min(1.0, this.chain >= 5 ? 1.0 : this.chain === 4 ? 0.85 : 0.58);
      this.spawnPulse(enemy.x, enemy.y, 0.52 + this.chain * 0.06, this.chain >= 5 ? '#ff7be8' : '#ffd86b', 1.15);
      if (this.chain >= 4) {
        this.spawnPulse(0, 0, 0.92, '#63e8ff', 0.85);
      }
    }

    // PRISM OVERDRIVE Chain-Reaction Resonance Sparks: nudge nearby enemies right into active traps!
    if (this.overdriveActive) {
      this.spawnPulse(enemy.x, enemy.y, 0.38, '#ffd86b', 0.95);
      this.renderer.spawnBurstParticles(enemy.x, enemy.y, '#ffd86b', 14);
      const nearestHole = this.holes[0];
      for (const other of this.enemies) {
        const d = Math.hypot(other.x - enemy.x, other.y - enemy.y);
        if (d > 0.01 && d < 0.48) {
          const tx = nearestHole ? nearestHole.x - other.x : enemy.x - other.x;
          const ty = nearestHole ? nearestHole.y - other.y : enemy.y - other.y;
          const td = Math.max(0.02, Math.hypot(tx, ty));
          other.vx += (tx / td) * 1.45;
          other.vy += (ty / td) * 1.45;
        }
      }
    }

    const isOnboardingShred = this.onboarding.active && this.onboarding.step === 1;
    const isChainImpact = this.chain >= 2 || isOnboardingShred;

    // 80ms slow-mo hitstop freeze-frame + micro-camera punch on 2x/4x/8x chain shreds & Beat 1!
    if (this.chain >= 4) {
      this.hitstopTimer = 0.088;
      this.cameraPunch = 1.0;
      this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.82);
    } else if (this.chain === 3) {
      this.hitstopTimer = 0.082;
      this.cameraPunch = Math.max(this.cameraPunch, 0.8);
      this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.62);
    } else if (isChainImpact) {
      this.hitstopTimer = 0.08;
      this.cameraPunch = Math.max(this.cameraPunch, 0.64);
      this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.48);
    } else {
      this.hitstopTimer = 0.048;
      this.cameraPunch = Math.max(this.cameraPunch, 0.36);
      this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.34);
    }
    this.hitstopFlash = isChainImpact ? 1.0 : 0.88;

    // Layered 3D crystal shatter burst (metallic mercury + chromatic flare shards)
    const shardCount = 22 + Math.min(18, this.chain * 4);
    this.renderer.spawnBurstParticles(enemy.x, enemy.y, colorHex, shardCount);
    this.renderer.spawnBurstParticles(enemy.x, enemy.y, this.chain >= 3 ? '#ffd166' : '#a8e8ff', 10);
    this.spawnPulse(enemy.x, enemy.y, isChainImpact ? 0.28 : 0.18, this.chain >= 3 ? '#ffd166' : '#e8f6ff', isChainImpact ? 0.9 : 0.55);

    // Pentatonic ascending glass-harp resonance + cathedral reverb + sub-bass punch!
    const audioChain = isOnboardingShred ? Math.max(2, this.chain) : this.chain;
    this.playComboAudio(audioChain, enemy.x);
    this.haptic(isChainImpact ? 18 : 12);

    const multLabel =
      this.chain >= 5
        ? '16× TRANSCEND'
        : this.chain === 4
          ? '8× SOVEREIGN'
          : this.chain === 3
            ? '4× CASCADE'
            : this.chain === 2
              ? '2× CHAIN'
              : (tag ?? 'SHRED');
    // Onboarding Step 1 completion -> Step 2 (CLOSE THE HOLE)
    if (isOnboardingShred) {
      this.callouts = [];
      this.spawnCallout(enemy.x, clamp(enemy.y + 0.12, -0.45, 0.52), 'BOOM! ENEMY SHREDDED!', '#ffd86b', 1.15);
      this.advanceOnboarding(2);
    } else {
      this.spawnCallout(
        enemy.x,
        enemy.y,
        `${multLabel} +${pts}`,
        this.chain >= 3 ? '#ffd166' : '#ffffff',
        0.98 + Math.min(0.48, this.chain * 0.11)
      );
    }
    this.hudDirty = true;
  }

  // ---------- ALL 5 MULTI-PHASE 3D BOSSES ----------

  private updateBoss(dt: number): void {
    const boss = this.boss;
    if (!boss) return;

    boss.hitFlash = Math.max(0, boss.hitFlash - dt * 4.5);
    boss.vulnerableTimer = Math.max(0, boss.vulnerableTimer - dt);
    this.bossInvulnTimer = Math.max(0, this.bossInvulnTimer - dt);
    this.bossDamageIcd = Math.max(0, this.bossDamageIcd - dt);
    boss.angle += dt * (0.55 + boss.phaseIndex * 0.28);
    // Physical 3D boss capillary hover indentation beneath the floating sculpture
    this.fluid.applyWaveRipple(boss.x, boss.y, 0.18, -0.32 * dt * 12);

    // Check 3-Phase transitions (100% -> 66% -> 33%)
    const hpRatio = boss.hp / boss.maxHp;
    const targetPhase: 0 | 1 | 2 = hpRatio <= 0.33 ? 2 : hpRatio <= 0.66 ? 1 : 0;
    if (targetPhase > boss.phaseIndex) {
      boss.phaseIndex = targetPhase;
      // 1.4s Phase-Break Invulnerability + Dramatic Counter-Shockwave so every Boss phase breathes!
      this.bossInvulnTimer = 1.4;
      this.bossDamageIcd = 0.75;
      boss.attackTimer = 1.35;
      this.bossTelegraphed = false;
      this.score += Math.round(1200 * this.stats.shredScoreMultiplier);

      // Counter-Shockwave clears overlapping tears on top of the boss & ripples the entire film!
      this.fluid.applyPearlWave(boss.x, boss.y, 0.72, 1.25);
      for (let hi = this.holes.length - 1; hi >= 0; hi--) {
        const hh = this.holes[hi];
        if (Math.hypot(hh.x - boss.x, hh.y - boss.y) < 0.48) {
          this.fluid.applyHealPatch(hh.x, hh.y, hh.radius + 0.16, 175);
          this.holes.splice(hi, 1);
        }
      }

      // Snappy 52ms Boss Phase Break micro-freeze + Camera Punch + Sub-Bass Cathedral Detonation!
      this.hitstopTimer = 0.052;
      this.hitstopFlash = 1.0;
      this.cameraPunch = 1.0;
      this.cameraZoom = 1.0;
      this.shakeAmount = 0.96;
      this.spawnPulse(boss.x, boss.y, 0.86, '#ff5d8f', 1.3);
      this.spawnPulse(boss.x, boss.y, 0.56, '#ffd86b', 1.05);
      this.renderer.spawnBurstParticles(boss.x, boss.y, '#ff5d8f', 36);
      this.renderer.spawnBurstParticles(boss.x, boss.y, '#ffd166', 20);
      this.playSfxSpatial('sfx_boss_hit', 0.76, 1.05, boss.x);
      this.playSubThumpAudio(1.0, 82);
      this.haptic(24);
      // Clear noisy minor callouts so Boss Phase Break reads with unmistakable clarity
      this.callouts = [];
      const romanPhase = targetPhase === 1 ? 'II' : 'III';
      const nextPhaseDef = boss.def.phases[targetPhase];
      const isEclipseFracture = boss.def.id === 'boss_absolute_zero' && targetPhase === 2;
      this.bossPhaseBanner = isEclipseFracture
        ? 'PHASE III · ECLIPSE FRACTURE'
        : `PHASE ${romanPhase} · ${nextPhaseDef.label.toUpperCase()}`;
      this.bossPhaseBannerTimer = 2.6;
      if (isEclipseFracture) {
        this.playOverdriveAudio();
        this.spawnCallout(boss.x, clamp(boss.y + 0.24, -0.45, 0.52), 'ECLIPSE FRACTURE!', '#ffd86b', 1.2);
      } else {
        this.spawnCallout(boss.x, clamp(boss.y + 0.24, -0.45, 0.52), `PHASE ${romanPhase} BREAK!`, '#ff8fab', 1.16);
      }
      if (boss.def.id === 'boss_broodmother') {
        boss.silkNodes = this.buildBossSilkNodes(boss.def.id, 3 + targetPhase);
      }
      this.hudDirty = true;
    }

    const phaseDef = boss.def.phases[boss.phaseIndex];

    // Boss movement & continuous signature physics
    if (boss.def.id === 'boss_broodmother') {
      this.solarBeams = [];
      this.rivalStylus = null;
      this.thermalRing = null;
      boss.x = Math.cos(boss.angle * 0.55) * 0.18;
      boss.y = Math.sin(boss.angle * 0.75) * 0.16;
      for (const node of boss.silkNodes) {
        if (!node.active) continue;
        this.fluid.applyLeechDrain(node.x, node.y, 0.1, (26 + boss.phaseIndex * 10) * dt);
      }

      // BOSS 1 SET-PIECE: Amber Rupture Egg Sacs that hatch into Striders after 4.2s unless crushed!
      this.broodEggSpawnTimer -= dt;
      if (this.broodEggSpawnTimer <= 0 && this.broodEggs.length < 3) {
        this.broodEggSpawnTimer = Math.max(3.6, 5.2 - boss.phaseIndex * 0.65);
        this.spawnBroodEggWave(boss.phaseIndex >= 2 ? 3 : 2);
      }
      for (let ei = this.broodEggs.length - 1; ei >= 0; ei--) {
        const egg = this.broodEggs[ei];
        egg.progress += dt / 4.2;
        this.fluid.applyWaveRipple(egg.x, egg.y, 0.14, -0.35 * dt * 10);
        if (egg.progress >= 1.0) {
          this.broodEggs.splice(ei, 1);
          this.spawnPulse(egg.x, egg.y, 0.26, '#ffb74d', 0.85);
          this.renderer.spawnBurstParticles(egg.x, egg.y, '#ffb74d', 14);
          if (this.enemies.length < this.chamber.maxEnemies) {
            this.spawnEnemyAt('capillary_spider', egg.x, egg.y);
          }
        }
      }
    } else if (boss.def.id === 'boss_helios') {
      this.broodEggs = [];
      this.thermalRing = null;
      boss.x = Math.cos(boss.angle * 0.85) * 0.36;
      boss.y = Math.sin(boss.angle * 0.85) * 0.36;
      // Rotating 3D volumetric golden Solar Beams radiating from Helios's central prism!
      const beamCount = 1 + boss.phaseIndex;
      this.solarBeams = [];
      for (let bi = 0; bi < beamCount; bi++) {
        const bAng = boss.angle * 0.92 + (bi / beamCount) * Math.PI * 2;
        this.solarBeams.push({
          angle: bAng,
          width: 0.08 + boss.phaseIndex * 0.015,
          intensity: 0.8 + boss.phaseIndex * 0.1,
        });
        const bx = clamp(boss.x + Math.cos(bAng) * 0.45, -0.78, 0.78);
        const by = clamp(boss.y + Math.sin(bAng) * 0.45, -0.78, 0.78);
        this.fluid.applyLeechDrain(bx, by, 0.1, (26 + boss.phaseIndex * 10) * dt);
      }
      this.rivalStylus = null;
    } else if (boss.def.id === 'boss_lung') {
      this.solarBeams = [];
      this.rivalStylus = null;
      this.broodEggs = [];
      boss.x = Math.sin(boss.angle * 0.4) * 0.08;
      boss.y = Math.cos(boss.angle * 0.4) * 0.08;
      boss.domeRadius = Math.min(0.56, boss.domeRadius + dt * (0.042 + boss.phaseIndex * 0.018));
      this.fluid.applyLeechDrain(boss.x, boss.y, boss.domeRadius * 0.9, 28 * dt);

      // BOSS 3 SET-PIECE: Rhythmic Inhale -> Expanding Molten Thermal Exhale Ring (slash for THERMAL QUENCH!)
      const maybeThermal = this.renderer as unknown as {
        injectThermalPulse?: (r: number, inhaling: boolean) => void;
      };
      if (!this.thermalRing) {
        this.thermalCycleTimer -= dt;
        if (this.thermalCycleTimer <= 0) {
          this.thermalRing = { radius: 0.72, intensity: 0.72, inhaling: true };
        }
      } else if (this.thermalRing.inhaling) {
        this.thermalRing.radius -= dt * 0.52;
        this.thermalRing.intensity = clamp(0.65 + (0.72 - this.thermalRing.radius) * 0.6, 0.65, 1.0);
        maybeThermal.injectThermalPulse?.(this.thermalRing.radius, true);
        if (this.thermalRing.radius <= 0.16) {
          this.thermalRing.inhaling = false;
          this.thermalRing.radius = 0.16;
          this.thermalRing.intensity = 1.0;
          this.fluid.applyPearlWave(boss.x, boss.y, 0.46, 0.88);
          this.spawnPulse(boss.x, boss.y, 0.52, '#ff8a4c', 1.05);
          this.playSfxSpatial('sfx_rupture_pop', 0.88, 0.85, boss.x);
        }
      } else {
        this.thermalRing.radius += dt * (0.44 + boss.phaseIndex * 0.08);
        this.thermalRing.intensity = clamp(1.0 - (this.thermalRing.radius - 0.16) * 0.7, 0.3, 1.0);
        maybeThermal.injectThermalPulse?.(this.thermalRing.radius, false);
        if (this.thermalRing.radius >= 0.88) {
          this.thermalRing = null;
          this.thermalCycleTimer = Math.max(2.3, 3.4 - boss.phaseIndex * 0.45);
        }
      }
    } else if (boss.def.id === 'boss_sovereign') {
      this.solarBeams = [];
      this.broodEggs = [];
      this.thermalRing = null;
      const targetX = this.pointerDown ? -this.pointerPos.x * 0.72 : Math.cos(boss.angle) * 0.44;
      const targetY = this.pointerDown ? -this.pointerPos.y * 0.72 : Math.sin(boss.angle * 1.2) * 0.42;
      const prevX = boss.x;
      const prevY = boss.y;
      boss.x += (targetX - boss.x) * Math.min(1, dt * (2.6 + boss.phaseIndex * 0.8));
      boss.y += (targetY - boss.y) * Math.min(1, dt * (2.6 + boss.phaseIndex * 0.8));
      const rvx = (boss.x - prevX) / Math.max(0.005, dt);
      const rvy = (boss.y - prevY) / Math.max(0.005, dt);
      this.fluid.applyStylusStroke(boss.x, boss.y, boss.x - prevX, boss.y - prevY, 0.55, 0.85 + boss.phaseIndex * 0.2);

      // Live 3D Spectral Rival Stylus sweeping calligraphic violet trails across the Catenoid!
      if (!this.rivalStylus) {
        this.rivalStylus = { x: boss.x, y: boss.y, vx: rvx, vy: rvy, active: true, trail: [] };
      } else {
        this.rivalStylus.x = boss.x;
        this.rivalStylus.y = boss.y;
        this.rivalStylus.vx = rvx;
        this.rivalStylus.vy = rvy;
        this.rivalStylus.active = true;
      }
      const lastPt = this.rivalStylus.trail[this.rivalStylus.trail.length - 1];
      if (!lastPt || Math.hypot(boss.x - lastPt.x, boss.y - lastPt.y) >= 0.045) {
        this.rivalStylus.trail.push({ x: boss.x, y: boss.y });
        if (this.rivalStylus.trail.length > 20) this.rivalStylus.trail.shift();
      }
    } else if (boss.def.id === 'boss_absolute_zero') {
      this.solarBeams = [];
      this.rivalStylus = null;
      boss.x = Math.sin(boss.angle * 0.5) * 0.14;
      boss.y = Math.cos(boss.angle * 0.65) * 0.14;
      // Deep warped gravitational well plunging DOWN into the 3D liquid membrane!
      this.fluid.applyWaveRipple(boss.x, boss.y, 0.34, -0.78 * dt * 14);
      const ringAng = boss.angle * 2.1;
      this.fluid.applyLeechDrain(Math.cos(ringAng) * 0.45, Math.sin(ringAng) * 0.45, 0.15, (42 + boss.phaseIndex * 14) * dt);
    }

    // Periodic phase-escalating Boss attacks with crisp 0.75s COUNTER-SLICE telegraph window
    boss.attackTimer -= dt;
    if (boss.attackTimer <= 0.75 && !this.bossTelegraphed) {
      this.bossTelegraphed = true;
      this.spawnPulse(boss.x, boss.y, 0.36, '#ff8fab', 0.88);
    }
    if (boss.attackTimer <= 0) {
      boss.attackTimer = phaseDef.attackIntervalSec;
      this.bossTelegraphed = false;
      this.executeBossPattern(boss, phaseDef.pattern);
    }
  }

  private executeBossPattern(
    boss: BossRuntime,
    pattern: 'silk_drain' | 'prism_sweep' | 'pressure_dome' | 'mirror_wake' | 'zero_collapse'
  ): void {
    if (pattern === 'silk_drain') {
      for (const node of boss.silkNodes) {
        if (!node.active) node.active = true;
      }
      const n = boss.silkNodes[Math.floor(this.rng() * Math.max(1, boss.silkNodes.length))];
      if (n) {
        this.trySpawnMetastableHole(n.x, n.y, 0.055);
        this.spawnPulse(n.x, n.y, 0.24, '#e89b5a', 0.7);
      }
      if (this.enemies.length < this.chamber.maxEnemies) {
        this.spawnEnemyAt('capillary_spider', boss.x + 0.12, boss.y);
      }
    } else if (pattern === 'prism_sweep') {
      const rays = 2 + boss.phaseIndex;
      for (let i = 0; i < rays; i++) {
        const ang = boss.angle + (i / rays) * Math.PI * 2;
        const rx = Math.cos(ang) * 0.45;
        const ry = Math.sin(ang) * 0.45;
        this.spawnPulse(rx, ry, 0.26, '#ffd166', 0.85);
        this.fluid.applyLeechDrain(rx, ry, 0.14, 145);
        if (i === 0) this.trySpawnMetastableHole(rx, ry, 0.055);
      }
    } else if (pattern === 'pressure_dome') {
      const ringCount = 2 + boss.phaseIndex;
      for (let i = 0; i < ringCount; i++) {
        const ang = boss.angle + (i / ringCount) * Math.PI * 2;
        const px = boss.x + Math.cos(ang) * Math.max(0.24, boss.domeRadius);
        const py = boss.y + Math.sin(ang) * Math.max(0.24, boss.domeRadius);
        this.trySpawnMetastableHole(clamp(px, -0.66, 0.66), clamp(py, -0.66, 0.66), 0.055);
      }
      this.spawnPulse(boss.x, boss.y, boss.domeRadius + 0.18, '#ff7b4a', 1.0);
    } else if (pattern === 'mirror_wake') {
      this.trySpawnMetastableHole(clamp(boss.x, -0.66, 0.66), clamp(boss.y, -0.66, 0.66), 0.058);
      if (this.enemies.length < this.chamber.maxEnemies) {
        this.spawnEnemyAt('rival_skimmer', -boss.x * 0.6, -boss.y * 0.6);
      }
    } else if (pattern === 'zero_collapse') {
      const count = 2 + boss.phaseIndex;
      for (let i = 0; i < count; i++) {
        const ang = boss.angle * 1.5 + (i / count) * Math.PI * 2;
        this.trySpawnMetastableHole(Math.cos(ang) * 0.46, Math.sin(ang) * 0.46, 0.058);
      }
      this.spawnPulse(0, 0, 0.78, '#b88cff', 1.05);
      this.playSfxSpatial('sfx_meta_crackle', 0.82, 0.95, 0);
    }
  }

  private damageBoss(rawDamage: number, label: string, bypassIcd = false): void {
    const boss = this.boss;
    if (!boss || this.bossInvulnTimer > 0 || (!bypassIcd && this.bossDamageIcd > 0)) return;
    const vulnMult = boss.vulnerableTimer > 0 ? 1.55 : 1.0;
    const maxSingleHit = Math.round(boss.maxHp * 0.22);
    const dmg = Math.min(maxSingleHit, Math.round(rawDamage * (1 + this.stats.bossDamageBonus) * vulnMult));
    boss.hp = Math.max(0, boss.hp - dmg);
    boss.hitFlash = 1.0;
    this.bossDamageIcd = 0.75;
    this.score += Math.round(dmg * 3.4 * this.stats.shredScoreMultiplier);
    this.addResonance(0.26);
    this.hitstopTimer = Math.max(this.hitstopTimer, 0.06);
    this.hitstopFlash = Math.max(this.hitstopFlash, 0.9);
    this.cameraPunch = Math.max(this.cameraPunch, 0.62);
    this.tiltRecoil.x = clamp(this.tiltRecoil.x + boss.x * 0.32, -0.4, 0.4);
    this.tiltRecoil.y = clamp(this.tiltRecoil.y + boss.y * 0.32, -0.4, 0.4);
    this.fluid.applyWaveRipple(boss.x, boss.y, 0.28, -1.85);
    this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.48);
    this.renderer.spawnBurstParticles(boss.x, boss.y, '#ffd166', 26);
    this.playSfxSpatial('sfx_boss_hit', 1.0, 0.98, boss.x);
    this.haptic(18);
    this.spawnCallout(boss.x, boss.y + 0.1, `${label} -${dmg}`, '#ffd166', 1.12);
    this.hudDirty = true;
  }

  // ---------- NEWTON BLACK HOLES, TAYLOR-CULICK RIM SUCTION & SHRED CORONA ----------

  private updateHolesAndRims(dt: number): void {
    let maxDanger = 0;
    const boundaryRadius = this.getEffectiveBoundaryRadius();

    for (let i = this.holes.length - 1; i >= 0; i--) {
      if (this.holes.length === 0) break;
      const h = this.holes[i];
      if (!h) continue;
      h.age += dt;

      if (h.state === 'metastable') {
        h.metaTimer -= dt;
        h.radius = 0.056 + (1 - clamp(h.metaTimer / Math.max(0.1, h.metaDuration), 0, 1)) * 0.028;
        this.fluid.applyHoleVoid(h.x, h.y, h.radius, false);

        // Subtle magnetic capillary pre-suction right before Snap-Pop so luring feels razor-satisfying!
        if (h.metaTimer < 0.48) {
          const prePullR = h.radius + 0.22;
          for (const e of this.enemies) {
            const dx = h.x - e.x;
            const dy = h.y - e.y;
            const d = Math.hypot(dx, dy);
            if (d > 0.02 && d < prePullR) {
              const t = 1 - d / prePullR;
              e.vx += (dx / d) * (1.85 * t) * dt;
              e.vy += (dy / d) * (1.85 * t) * dt;
            }
          }
        }

        if (h.metaTimer <= 0) {
          h.state = 'ruptured';
          h.radius = 0.098;
          this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.28);
          this.cameraPunch = Math.max(this.cameraPunch, 0.28);
          this.renderer.spawnBurstParticles(h.x, h.y, '#ffffff', 18);
          this.spawnPulse(h.x, h.y, 0.22, '#e8f6ff', 0.72);
          this.playSfxSpatial('sfx_rupture_pop', 1.0, 0.96, h.x);
          this.haptic(8);
          // Throttle duplicate SNAP-POP! callouts & keep onboarding + boss combat clean
          if (!this.onboarding.active && this.simTime - this.lastSnapPopCalloutTime >= 0.65 && (!this.boss || this.callouts.length < 2)) {
            this.lastSnapPopCalloutTime = this.simTime;
            this.spawnCallout(h.x, h.y, 'SNAP-POP!', '#ffffff', 1.02);
          } else if (this.onboarding.active && this.simTime - this.lastSnapPopCalloutTime >= 0.9) {
            this.lastSnapPopCalloutTime = this.simTime;
            this.spawnCallout(h.x, h.y, 'TRAP POP!', '#ffffff', 1.02);
          }
        }
      } else {
        // Expanding white-hot Taylor-Culick rim!
        let envScale = 1.0;
        if (this.isNearFeatureKind(h.x, h.y, 'frost_vent', 1.15)) envScale *= 0.56;
        if (!this.stats.thermalShield && this.isNearFeatureKind(h.x, h.y, 'molten_vent', 1.15)) envScale *= 1.38;
        // Gently slow hole expansion during Onboarding Beat 2 so new players clearly see & slash across it!
        if (this.onboarding.active && this.onboarding.step === 2) {
          envScale *= 0.24;
        }

        h.radius += 0.145 * this.stats.tearExpandScale * envScale * dt;
        this.fluid.applyHoleVoid(h.x, h.y, h.radius, true);

        // Enemy Rim-Suction Pull + Capillary Tension Jitter before violent 3D shard shatter!
        const shredRadius = h.radius + 0.088 + this.stats.rimShredRadiusBonus * 0.14;
        const suctionRadius = shredRadius + 0.17;
        for (let ei = this.enemies.length - 1; ei >= 0; ei--) {
          if (this.enemies.length === 0) break;
          const e = this.enemies[ei];
          if (!e || this.trappedEnemyIdsSet.has(e.id)) continue;
          const dx = h.x - e.x;
          const dy = h.y - e.y;
          const d = Math.hypot(dx, dy);

          if (d <= shredRadius + e.radius) {
            if (e.armorShield > 0) {
              e.armorShield = 0;
              e.stunTimer = 0.7;
              e.vx += (-dx / (d + 0.01)) * 1.45;
              e.vy += (-dy / (d + 0.01)) * 1.45;
              this.spawnCallout(e.x, e.y, 'ARMOR BROKEN!', '#63e8ff', 0.98);
              this.renderer.spawnBurstParticles(e.x, e.y, '#63e8ff', 16);
              this.playSfxSpatial('sfx_rupture_pop', 1.32, 0.75, e.x);
            } else {
              h.kills += 1;
              this.shredEnemy(e, '#ffffff');
              if (this.holes[i] !== h) break;
            }
          } else if (d <= suctionRadius + e.radius) {
            // Visible rim-suction tug + high-frequency capillary tension jitter right before shatter!
            const pullT = clamp(1 - (d - (shredRadius + e.radius)) / 0.17, 0, 1);
            const invD = 1 / Math.max(0.01, d);
            const pullAccel = (2.8 + pullT * 4.8) * dt;
            e.vx += dx * invD * pullAccel;
            e.vy += dy * invD * pullAccel;
            const jitter = Math.sin(this.simTime * 54 + e.id * 7.3) * 0.011 * pullT;
            e.x += -dy * invD * jitter;
            e.y += dx * invD * jitter;
          }
        }

        // Boss core shatter when Taylor-Culick rim hits the Boss or its silk nodes!
        if (this.boss) {
          const bossDist = Math.hypot(this.boss.x - h.x, this.boss.y - h.y);
          const bossHitRadius = this.boss.def.id === 'boss_lung' ? Math.max(0.2, this.boss.domeRadius) : 0.18;
          if (bossDist <= shredRadius + bossHitRadius) {
            const dmg = 175 + this.chain * 32;
            if (this.boss.def.id === 'boss_lung') {
              this.boss.domeRadius = 0.14;
            }
            this.damageBoss(dmg, 'RIM SHATTER');
            this.fluid.applyHealPatch(h.x, h.y, h.radius + 0.16, 180);
            this.holes.splice(i, 1);
            continue;
          }
          for (const node of this.boss.silkNodes) {
            if (node.active && Math.hypot(node.x - h.x, node.y - h.y) <= shredRadius + 0.06) {
              node.active = false;
              this.renderer.spawnBurstParticles(node.x, node.y, '#ff5d8f', 20);
              this.playSfxSpatial('sfx_stitch_weld', 1.32, 0.9, node.x);
              this.damageBoss(95, 'VEIN SEVERED');
            }
          }
        }
      }

      // Compute proximity to outer rim
      const outerReach = Math.hypot(h.x, h.y) + h.radius;
      const edgeDist = boundaryRadius - outerReach;
      h.dangerRatio = clamp(1 - edgeDist / 0.28, 0, 1);
      maxDanger = Math.max(maxDanger, h.dangerRatio);

      if (edgeDist <= 0) {
        if (this.onboarding.active) {
          h.x *= 0.55;
          h.y *= 0.55;
          h.radius = Math.min(h.radius, 0.18);
          this.spawnCallout(h.x, h.y, 'SWIPE TO CLOSE!', '#ffd166', 1.02);
        } else if (this.stats.rimGraceShield && !this.rimGraceUsed) {
          this.rimGraceUsed = true;
          this.rimBreachCooldown = 0.95;
          h.x *= 0.55;
          h.y *= 0.55;
          h.radius = 0.12;
          this.fluid.applyPearlWave(h.x, h.y, 0.52, 1.25);
          this.spawnPulse(h.x, h.y, 0.6, '#ffd782', 1.2);
          this.playStitchAudio(true, 0.2, h.x);
          this.shakeAmount = 0.9;
          this.cameraPunch = 0.72;
          this.spawnCallout(h.x, h.y, 'RIM SAFEGUARD!', '#ffd782', 1.12);
          this.hudDirty = true;
        } else if (this.rimBreachCooldown > 0) {
          // Brief grace window after a shield rebound so simultaneous holes never double-drain
          this.fluid.applyHealPatch(h.x, h.y, h.radius + 0.18, 175);
          this.holes.splice(i, 1);
          continue;
        } else if (this.rimShields > 1) {
          // 3 Meniscus Integrity Shields: first 2 rim touches trigger dramatic slow-mo rebound saves!
          this.rimShields -= 1;
          this.rimIntegrity = this.rimShields / this.maxRimShields;
          this.zeroPopBonus = false;
          this.rimBreachCooldown = 0.95;

          // Dissolve the breaching tear & pulse a protective radial Marangoni heal wave across the ring
          this.fluid.applyHealPatch(h.x, h.y, h.radius + 0.24, 210);
          this.fluid.applyPearlWave(0, 0, 0.85, 0.9);
          this.holes.splice(i, 1);
          for (const other of this.holes) {
            other.x *= 0.65;
            other.y *= 0.65;
            other.radius = Math.min(other.radius, 0.14);
          }

          this.hitstopTimer = 0.105;
          this.hitstopFlash = 1.0;
          this.cameraPunch = 0.92;
          this.shakeAmount = 0.88;
          this.spawnPulse(0, 0, 0.92, '#ff7b89', 1.25);
          this.spawnPulse(0, 0, 0.58, '#ffd166', 0.95);
          this.renderer.spawnBurstParticles(h.x * 0.85, h.y * 0.85, '#ff8fab', 30);
          this.playSfxSpatial('sfx_rim_shatter', 1.22, 0.88, h.x);
          this.playStitchAudio(true, 0.25, 0);
          this.playSubThumpAudio(0.95, 78);
          this.haptic(24);
          this.callouts = [];
          this.spawnCallout(
            0,
            0.14,
            this.rimShields === 1
              ? 'HOLE HIT RING! (1 LIFE LEFT)'
              : `HOLE HIT RING! (${this.rimShields} LIVES LEFT)`,
            this.rimShields === 1 ? '#ff6b8b' : '#ffd166',
            1.15
          );
          this.hudDirty = true;
          continue;
        } else {
          this.rimShields = 0;
          this.rimIntegrity = 0;
          this.triggerDefeat('RIM RUPTURED');
          return;
        }
      }
    }

    this.rimDanger = maxDanger;
    if (this.rimDanger > 0.56) {
      this.playSfxSpatial('sfx_rim_warning', 0.95 + this.rimDanger * 0.28, 0.78, 0);
    }
  }

  private getEffectiveBoundaryRadius(): number {
    switch (this.chamber.frameShape) {
      case 'hex':
        return 0.91;
      case 'split':
      case 'crucible':
        return 0.92;
      default:
        return 0.95;
    }
  }

  private updateStitches(dt: number): void {
    for (let i = this.stitches.length - 1; i >= 0; i--) {
      const st = this.stitches[i];
      st.life -= dt;
      if (st.life <= 0) {
        this.stitchMeta.delete(st.id);
        this.stitches.splice(i, 1);
        continue;
      }

      // Elastic damped-spring overshoot recoil on welded filaments (and sweep animation on Beat 2 guide!)
      const meta = this.stitchMeta.get(st.id);
      if (meta) {
        const age = st.maxLife - st.life;
        if (meta.isGuide) {
          // Animated sweeping slash-line across the active hole
          const sweep = clamp(age / (st.maxLife * 0.55), 0, 1);
          const ca = Math.cos(meta.angle);
          const sa = Math.sin(meta.angle);
          st.x1 = meta.cx - ca * meta.baseSpan;
          st.y1 = meta.cy - sa * meta.baseSpan;
          st.x2 = meta.cx + ca * meta.baseSpan * (sweep * 2 - 1);
          st.y2 = meta.cy + sa * meta.baseSpan * (sweep * 2 - 1);
        } else {
          // Elastic copper filament snaps inward with spring overshoot & harmonic twang!
          const ratio = clamp(st.life / Math.max(0.05, st.maxLife), 0, 1);
          const elastic = 1.0 + Math.exp(-age * 10.5) * Math.cos(age * 30.0) * 0.34 - (1 - ratio) * 0.26;
          const curSpan = Math.max(0.08, meta.baseSpan * elastic);
          const ca = Math.cos(meta.angle);
          const sa = Math.sin(meta.angle);
          st.x1 = meta.cx - ca * curSpan;
          st.y1 = meta.cy - sa * curSpan;
          st.x2 = meta.cx + ca * curSpan;
          st.y2 = meta.cy + sa * curSpan;
        }
      }
    }
  }

  private updatePulses(dt: number): void {
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const p = this.pulses[i];
      p.life -= dt * 2.1;
      p.radius = p.maxRadius * (1 - clamp(p.life, 0, 1));
      if (p.life <= 0) this.pulses.splice(i, 1);
    }
  }

  private updateCallouts(dt: number): void {
    for (let i = this.callouts.length - 1; i >= 0; i--) {
      const c = this.callouts[i];
      c.life -= dt;
      c.y += dt * 0.11;
      if (c.life <= 0) this.callouts.splice(i, 1);
    }
  }

  private spawnPulse(x: number, y: number, maxRadius: number, colorHex: string, strength: number): void {
    this.pulses.push({
      id: this.nextEntityId++,
      x,
      y,
      radius: 0.02,
      maxRadius,
      life: 1.0,
      strength,
      colorHex,
    });
  }

  private spawnCallout(x: number, y: number, text: string, color: string, scale = 1.0): void {
    const isHeroBanner =
      text.includes('OVERDRIVE') ||
      text.includes('PRISM ZONE') ||
      text.includes('PRISM CAGE') ||
      text.includes('CHAIN CAGE') ||
      text.includes('AIR SUTURE') ||
      text.includes('SILK SEVERED') ||
      text.includes('MIMIC SPRUNG') ||
      text.includes('SOLAR DEFLECT') ||
      text.includes('DUEL PARRY') ||
      text.includes('BROOD CRUSH') ||
      text.includes('THERMAL QUENCH') ||
      text.includes('ECLIPSE FRACTURE') ||
      text.includes('BRINK WELD') ||
      text.includes('COUNTER-SLICE') ||
      text.includes('SYNERGY') ||
      text.includes('SOLAR OVERLOAD') ||
      text.includes('SUTURE HARMONY') ||
      text.includes('GRAVITY WELL') ||
      text.includes('AEGIS ALCHEMY') ||
      text.includes('32×') ||
      text.includes('PHASE') ||
      text.includes('CRESCENDO') ||
      text.includes('CLUTCH WELD') ||
      text.includes('DOUBLE SUTURE') ||
      text.includes('SOLAR SCORCH') ||
      text.includes('THUNDER CHAIN') ||
      text.includes('16×');

    // Hero banners clear noisy minor callouts; ascending chain callouts replace the immediately preceding chain label!
    if (isHeroBanner) {
      this.callouts = this.callouts.filter((c) => c.text.includes('OVERDRIVE') || c.text.includes('PHASE'));
    } else if (/^(2×|4×|8×|16×)/.test(text)) {
      this.callouts = this.callouts.filter((c) => !/^(2×|4×|8×|SHRED)/.test(c.text));
    }

    // Keep max 3 crisp non-overlapping callouts on screen at once
    while (this.callouts.length >= 3) this.callouts.shift();

    const cx = clamp(x, -0.52, 0.52);
    let cy = clamp(y, -0.58, 0.58);

    // Wide vertical Y-slot de-overlap so simultaneous callouts NEVER touch even by 1px!
    for (let attempt = 0; attempt < 5; attempt++) {
      const collides = this.callouts.some(
        (existing) => Math.abs(existing.x - cx) < 0.68 && Math.abs(existing.y - cy) < 0.25
      );
      if (!collides) break;
      cy = cy < 0.36 ? cy + 0.26 : cy - 0.26;
    }

    this.callouts.push({
      id: this.nextEntityId++,
      x: cx,
      y: clamp(cy, -0.62, 0.62),
      text,
      color,
      scale: clamp(scale, 0.85, 1.15),
      life: isHeroBanner ? 1.15 : 0.92,
      maxLife: isHeroBanner ? 1.15 : 0.92,
    });
  }

  private advanceOnboarding(nextStep: 1 | 2 | 3 | 4): void {
    this.onboardingPulseTimer = 0.05;
    this.onboardingStepTimer = 0;
    if (nextStep === 1) {
      this.onboarding = {
        active: true,
        step: 1,
        stepProgress: 0.1,
        promptTitle: 'STEP 2 OF 5 · SHRED THE ENEMY',
        promptHint: 'Open holes are your traps! Watch it shred the enemy.',
      };
      const h = this.holes[0] ?? this.trySpawnMetastableHole(-0.04, 0.02, 0.062, 0.7);
      if (h) {
        h.metaTimer = Math.min(h.metaTimer, 0.7);
        if (this.enemies.length === 0) {
          const sx = clamp(h.x + 0.15, -0.55, 0.55);
          const sy = clamp(h.y + 0.05, -0.55, 0.55);
          this.spawnEnemyAt('capillary_spider', sx, sy);
        }
      }
      this.playOnboardingAudio(0);
    } else if (nextStep === 2) {
      this.onboarding = {
        active: true,
        step: 2,
        stepProgress: 0,
        promptTitle: 'STEP 3 OF 5 · CLOSE THE HOLE',
        promptHint: 'Swipe FAST across an open hole to close it BEFORE it hits the outer ring.',
      };
      if (this.holes.length === 0) {
        const h = this.trySpawnMetastableHole(0.0, -0.02, 0.12, 0.08);
        if (h) {
          h.state = 'ruptured';
          h.radius = 0.14;
        }
      } else {
        const h = this.holes[0];
        h.state = 'ruptured';
        h.radius = clamp(h.radius, 0.13, 0.22);
        h.x = clamp(h.x, -0.35, 0.35);
        h.y = clamp(h.y, -0.35, 0.35);
      }
      this.playOnboardingAudio(1);
    } else if (nextStep === 3) {
      this.clearGuideStitches();
      for (const h of this.holes) {
        this.fluid.applyHealPatch(h.x, h.y, h.radius + 0.14, 160);
      }
      this.holes = [];
      this.enemies = [];
      this.bubbles = [];
      this.trappedEnemyIdsSet.clear();
      this.onboarding = {
        active: true,
        step: 3,
        stepProgress: 0,
        promptTitle: 'STEP 4 OF 5 · BUBBLE TRAP',
        promptHint: 'Draw a CIRCLE around enemies to lift a 3D bubble, then TAP the bubble to pop!',
      };
      this.spawnEnemyAt('capillary_spider', -0.11, 0.02);
      this.spawnEnemyAt('capillary_spider', 0.11, -0.02);
      this.playOnboardingAudio(2);
    } else {
      this.clearGuideStitches();
      for (const h of this.holes) {
        this.fluid.applyHealPatch(h.x, h.y, h.radius + 0.14, 160);
      }
      this.holes = [];
      this.bubbles = [];
      this.trappedEnemyIdsSet.clear();
      this.enemies = [];
      this.onboarding = {
        active: true,
        step: 4,
        stepProgress: 0,
        promptTitle: 'STEP 5 OF 5 · BLAST & REPAIR',
        promptHint: 'TAP anywhere to fire a Blast Orb (bottom). It pushes enemies back and repairs danger!',
      };
      this.pearls = this.stats.maxPearls;
      this.spawnEnemyAt('capillary_spider', -0.24, 0.12);
      this.spawnEnemyAt('capillary_spider', 0.24, -0.10);
      this.playOnboardingAudio(2);
    }
    this.notifyUI();
  }

  private completeOnboarding(): void {
    this.clearGuideStitches();
    this.onboarding = {
      active: false,
      step: 4,
      stepProgress: 1,
      promptTitle: '',
      promptHint: '',
    };
    this.save = { ...this.save, onboardingCompleted: true };
    persistSaveData(this.save);
    this.score += 500;
    this.spawnTimer = 1.6;
    this.spawnPredatorPack();
    this.callouts = [];
    this.spawnCallout(0, 0.14, 'READY! SURVIVE UNTIL 0:00!', '#ffd166', 1.12);
    this.playOnboardingAudio(3);
    this.notifyUI();
  }

  private isNearFeatureKind(x: number, y: number, kind: HazardFeature['kind'], radiusMult: number): boolean {
    for (const f of this.chamber.features) {
      if (f.kind !== kind) continue;
      if (Math.hypot(x - f.x, y - f.y) <= f.radius * radiusMult) return true;
    }
    return false;
  }

  // ---------- VICTORY & DEFEAT CEREMONIES ----------

  private triggerVictory(): void {
    // SEAMLESS ENDLESS WAVE FLOW: WAVE N CLEAR -> instant 3-specimen Reagent pick -> WAVE N+1 (zero dead-end modal!)
    if (this.mode === 'endless') {
      this.audio.setDragHum(false, 0, 350);
      this.audio.setTension(0);
      this.setComboAudioIntensity(0, false);
      this.playOverdriveAudio();
      this.renderer.spawnBurstParticles(0, 0, '#ffd86b', 42);
      this.haptic(24);
      this.earnedEssences = this.chamber.essenceReward;
      this.save = {
        ...this.save,
        essences: this.save.essences + this.earnedEssences,
        endlessBestScore: Math.max(this.save.endlessBestScore, Math.round(this.score)),
        endlessBestWave: Math.max(this.save.endlessBestWave, this.endlessWave),
      };
      persistSaveData(this.save);
      this.openReagentDraft();
      return;
    }

    this.audio.setDragHum(false, 0, 350);
    this.audio.setTension(0);
    this.setComboAudioIntensity(0, false);
    this.audio.playMusic('bgm_victory');
    this.audio.playVo('vo_victory');
    this.renderer.spawnBurstParticles(0, 0, '#ffd166', 45);
    this.haptic(24);

    // Boss Vanquished Mastery Bonus + 3D Boss Relic Unlock Celebration flag!
    if (this.boss && this.boss.hp <= 0) {
      const clearBonus =
        Math.round(this.chamber.parScore * 0.35) +
        this.rimShields * 600 +
        this.clutchWeldsTotal * 500;
      this.score += clearBonus;
      const bossOrder = [
        'boss_broodmother',
        'boss_helios',
        'boss_lung',
        'boss_sovereign',
        'boss_absolute_zero',
      ];
      const idx = bossOrder.indexOf(this.boss.def.id);
      this.newlyUnlockedRelicBoss = idx >= 0 ? idx : null;
      if (this.newlyUnlockedRelicBoss !== null) {
        this.playRelicUnlockAudio();
      }
    } else {
      this.newlyUnlockedRelicBoss = null;
    }

    let stars = computeChamberStars(
      Math.round(this.score),
      this.bestChainInRun,
      this.zeroPopBonus,
      this.chamber.parScore,
      this.chamber.parChain
    );
    // Clean Boss clear with strong score & shields intact earns at least 2 Stars (3 Stars on par + mastery)
    if (this.boss && this.boss.hp <= 0) {
      if (stars < 2 && this.score >= this.chamber.parScore * 0.72) stars = 2;
      if (this.score >= this.chamber.parScore && (this.zeroPopBonus || this.bestChainInRun >= 2 || this.clutchWeldsTotal >= 1)) {
        stars = 3;
      }
    } else {
      // Require real aggressive mastery (Shreds + Chains/Clutch Welds) for 3 Stars on survival chambers!
      const minShredsFor3 = Math.max(4, this.chamber.parChain * 2);
      if (stars === 3 && (this.shredsTotal < minShredsFor3 || (this.bestChainInRun < 2 && this.clutchWeldsTotal < 2))) {
        stars = 2;
      }
      if (stars >= 2 && this.shredsTotal < 2) {
        stars = 1;
      }
    }
    this.earnedStars = stars;
    this.earnedEssences = this.chamber.essenceReward + stars * 40 + (this.zeroPopBonus ? 50 : 0);

    const nextSave: SaveData = {
      ...this.save,
      essences: this.save.essences + this.earnedEssences,
      chambers: { ...this.save.chambers },
      dailyRecords: { ...this.save.dailyRecords },
    };

    if (this.mode === 'campaign') {
      const prev = nextSave.chambers[this.chamber.id];
      nextSave.chambers[this.chamber.id] = {
        cleared: true,
        stars: Math.max(prev?.stars ?? 0, stars) as 0 | 1 | 2 | 3,
        bestScore: Math.max(prev?.bestScore ?? 0, Math.round(this.score)),
        bestChain: Math.max(prev?.bestChain ?? 0, this.bestChainInRun),
      };
      nextSave.highestUnlockedIndex = Math.min(
        CHAMBERS.length,
        Math.max(nextSave.highestUnlockedIndex, this.chamber.index + 1)
      );
    } else if (this.mode === 'daily') {
      const res = recordDailyScore(nextSave, this.activeDailyKey, this.score);
      this.dailyNewBest = res.isNewBest;
      this.save = res.save;
      this.phase = 'victory';
      this.notifyUI();
      return;
    }

    this.save = nextSave;
    persistSaveData(this.save);
    this.phase = 'victory';
    this.notifyUI();
  }

  private triggerDefeat(reason: string): void {
    this.audio.setDragHum(false, 0, 350);
    this.audio.setTension(0);
    this.setComboAudioIntensity(0, false);
    this.audio.playSfx('sfx_rim_shatter', 1.0, 1.0);
    this.renderer.spawnBurstParticles(0, 0, '#ff5d8f', 42);
    this.shakeAmount = 1.0;
    this.cameraPunch = 0.85;
    this.rimIntegrity = 0;
    this.zeroPopBonus = false;
    this.haptic(24);
    this.defeatTip =
      reason === 'TIME EXPIRED'
        ? 'Time ran out before the Boss fell! Open dark trap holes under the Boss, or swipe through glowing attacks to deal huge bonus damage.'
        : 'An open hole hit the outer ring 3 times. Swipe fast across glowing holes to close them before they reach the edge!';
    this.spawnCallout(0, 0.08, reason, '#ff6b8b', 1.3);

    if (this.mode === 'endless') {
      this.save = {
        ...this.save,
        endlessBestScore: Math.max(this.save.endlessBestScore, Math.round(this.score)),
        endlessBestWave: Math.max(this.save.endlessBestWave, this.endlessWave),
      };
      persistSaveData(this.save);
    } else if (this.mode === 'daily') {
      const res = recordDailyScore(this.save, this.activeDailyKey, this.score);
      this.dailyNewBest = res.isNewBest;
      this.save = res.save;
    }

    this.phase = 'defeat';
    this.notifyUI();
  }

  private haptic(pattern: number | number[]): void {
    if (!this.save.hapticsEnabled) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch {
      // Ignore unsupported vibration APIs
    }
  }

  private installDiagnosticHandle(): void {
    const win = window as unknown as {
      __NEWTON_BLACK__?: Record<string, unknown>;
    };
    win.__NEWTON_BLACK__ = {
      getHud: () => this.getHud(),
      getSave: () => this.getSave(),
      resetOnboarding: () => this.resetOnboarding(),
      startChamber: (id: ChamberId) => this.startCampaignChamber(id),
      openPhase: (target: GamePhase) => {
        if (target === 'title') this.returnToTitle();
        else if (target === 'atlas') this.openAtlas();
        else if (target === 'atelier') this.openAtelier();
        else if (target === 'codex') this.openCodex();
        else if (target === 'settings') this.openSettings();
        else if (target === 'reagent_draft') this.openReagentDraft();
        else if (target === 'victory') this.triggerVictory();
        else if (target === 'defeat') this.triggerDefeat('DIAGNOSTIC TEST');
        else if (target === 'playing') this.continueCampaign();
        else if (target === 'paused') {
          this.phase = 'paused';
          this.notifyUI();
        }
      },
      triggerDemoBurst: () => {
        this.fluid.applyPearlWave(0, 0, 0.55, 1.25);
        this.spawnPulse(0, 0, 0.62, '#ffd166', 1.15);
        this.renderer.spawnBurstParticles(0, 0, '#ffd166', 32);
        this.trySpawnMetastableHole(0.18, -0.1, 0.075);
      },
      startZen: (actIdx = 1) => this.startZen(actIdx),
      setZenAct: (actIdx: number) => this.setZenAct(actIdx),
      clearZen: () => this.clearZen(),
      openRelics: () => this.openRelics(),
      setRelicPreview: (idx: number | null) => this.setRelicPreview(idx),
      orbitRelic: (dx: number, dy: number) => this.orbitRelic(dx, dy),
      setGyroEnabled: (enabled: boolean) => this.setGyroEnabled(enabled),
      spawnDemoBubble: (x = 0.06, y = 0.04, radius = 0.24) => {
        const trapped = this.isZenMode
          ? []
          : this.enemies.filter((e) => !this.trappedEnemyIdsSet.has(e.id)).slice(0, 2).map((e) => e.id);
        return this.spawnBubbleCage(x, y, radius, trapped);
      },
      getAudioBands: () => this.getLiveAudioBands(),
      setZenAmbient: (enabled: boolean) => this.setZenAmbient(enabled),
      snapPostcard: () => this.snapPostcard(),
      triggerBubbleChainDemo: () => {
        const e1 = this.spawnEnemyAt('capillary_spider', -0.26, 0.08);
        const e2 = this.spawnEnemyAt('capillary_spider', 0.12, 0.14);
        const e3 = this.spawnEnemyAt('capillary_spider', 0.34, -0.14);
        const b1 = this.spawnBubbleCage(-0.26, 0.08, 0.22, [e1.id]);
        const b2 = this.spawnBubbleCage(0.12, 0.14, 0.22, [e2.id]);
        const b3 = this.spawnBubbleCage(0.34, -0.14, 0.22, [e3.id]);
        if (b1 && b2 && b3) {
          b1.altitude = 0.85;
          b2.altitude = 0.85;
          b3.altitude = 0.85;
          const idx = this.bubbles.findIndex((x) => x.id === b1.id);
          if (idx >= 0) this.popBubble(idx, 'tap');
        }
        return { queuedChains: this.pendingBubbleChains.length, activeBubbles: this.bubbles.length };
      },
      spawnEcologyShowcase: () => {
        const manta = this.spawnEnemyAt('capillary_spider', -0.34, 0.22, 'manta');
        const weaver = this.spawnEnemyAt('meniscus_leech', 0.42, 0.24, 'weaver');
        const mimic = this.spawnEnemyAt('thermal_mite', 0.08, -0.32, 'mimic');
        const sfId = this.nextEntityId++;
        this.silkFilaments.push({
          id: sfId,
          x1: weaver.x,
          y1: weaver.y,
          x2: -0.44,
          y2: -0.26,
          cutProgress: 0,
        });
        this.silkFilamentOwners.set(sfId, weaver.id);
        this.hudDirty = true;
        return { mantaId: manta.id, weaverId: weaver.id, mimicId: mimic.id, silkFilaments: this.silkFilaments.length };
      },
      setBossPhase: (phaseIndex: 0 | 1 | 2) => {
        if (!this.boss) return null;
        const target = clamp(Math.round(phaseIndex), 0, 2) as 0 | 1 | 2;
        if (target === 0) {
          this.boss.hp = this.boss.maxHp;
          this.boss.phaseIndex = 0;
        } else if (target === 1) {
          this.boss.hp = Math.round(this.boss.maxHp * 0.62);
          this.boss.phaseIndex = 0;
        } else {
          this.boss.hp = Math.round(this.boss.maxHp * 0.28);
          this.boss.phaseIndex = 1;
        }
        this.updateBoss(0.016);
        this.hudDirty = true;
        return { phase: this.boss.phaseIndex, bossId: this.boss.def.id };
      },
      triggerBoss1Eggs: () => {
        this.broodEggs = [
          { id: this.nextEntityId++, x: -0.36, y: 0.24, progress: 0.42 },
          { id: this.nextEntityId++, x: 0.38, y: 0.18, progress: 0.65 },
          { id: this.nextEntityId++, x: 0.04, y: -0.38, progress: 0.28 },
        ];
        this.hudDirty = true;
        return { broodEggs: this.broodEggs.length };
      },
      triggerBoss3Thermal: () => {
        this.thermalRing = { radius: 0.48, intensity: 1.0, inhaling: false };
        this.hudDirty = true;
        return this.thermalRing;
      },
      setVictoryRelicBoss: (bossIdx = 0) => {
        this.newlyUnlockedRelicBoss = clamp(Math.round(bossIdx), 0, 4);
        this.earnedStars = 3;
        this.phase = 'victory';
        this.notifyUI();
        return this.newlyUnlockedRelicBoss;
      },
      startGuidedTutorial: () => this.startGuidedTutorial(),
      setOnboardingStep: (step: 0 | 1 | 2 | 3 | 4) => {
        if (this.phase !== 'playing' || !this.onboarding.active) {
          this.startGuidedTutorial();
        }
        if (step === 0) {
          this.onboarding = {
            active: true,
            step: 0,
            stepProgress: 0,
            promptTitle: 'STEP 1 OF 5 · OPEN A TRAP',
            promptHint: 'Drag slowly across the glowing line to open a dark trap hole.',
          };
          this.holes = [];
          this.bubbles = [];
          this.trappedEnemyIdsSet.clear();
          this.enemies = [];
          this.spawnEnemyAt('capillary_spider', 0.08, 0.12);
          this.notifyUI();
        } else {
          this.advanceOnboarding(step);
        }
        return this.getOnboardingGuideOverlay();
      },
      getPerformance: () => {
        const gov = this.renderer.getQualityGovernor();
        return {
          fps: gov.fps,
          tier: gov.tier,
          dprCap: gov.dprCap,
          bloomEnabled: gov.bloomEnabled,
          meshSegments: gov.meshSegments,
        };
      },
    };
  }
}
