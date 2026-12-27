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
import { SoapFilmField } from '../sim/fluidField';
import {
  compileReagentStats,
  computeChamberStars,
  computeShredPoints,
  type CompiledPhysicsStats,
} from '../sim/reagentMath';
import {
  loadSaveData,
  mergeAudioSettings,
  persistSaveData,
  setSaveQualityPreference,
} from '../sim/saveStore';

const LOCAL_BUILD_ID = 'nb-20261227-001';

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

  private holes: HoleEntity[] = [];
  private enemies: EnemyEntity[] = [];
  private dews: DewEntity[] = [];
  private boss: BossRuntime | null = null;
  private stitches: StitchArc[] = [];
  private pulses: ShockwavePulse[] = [];
  private callouts: FloatingCallout[] = [];
  private delayedWaves: DelayedPearlWave[] = [];
  private microPearls: MicroPearlProjectile[] = [];
  private twinDropTrackers: TwinDropTracker[] = [];

  private nextEntityId = 1;
  private simTime = 0;
  private score = 0;
  private chain = 0;
  private chainDecayTimer = 0;
  private bestChainInRun = 0;
  private timeRemaining = 65;
  private pearls = 3;
  private pearlCharge = 0;
  private rimIntegrity = 1;
  private rimDanger = 0;
  private rimGraceUsed = false;
  private zeroPopBonus = true;
  private shredsTotal = 0;
  private stitchesTotal = 0;
  private earnedStars: 0 | 1 | 2 | 3 = 0;
  private earnedEssences = 0;

  private spawnTimer = 1.6;
  private dewSpawnTimer = 2.8;
  private hitstopTimer = 0;
  private hitstopFlash = 0;
  private shakeAmount = 0;
  private wakeCarveCooldown = 0;
  private moltenSpawnCooldown = 0;

  // Endless & Daily state
  private endlessWave = 1;
  private rng: () => number = Math.random;
  private activeDailyKey = getTodayDateKey();
  private pendingNextChamberId: ChamberId | null = null;

  // Guided Onboarding ("First Touch" on c1_1)
  private onboarding: OnboardingState = {
    active: false,
    step: 4,
    stepProgress: 0,
    promptTitle: '',
    promptHint: '',
  };
  private onboardingDragDist = 0;

  // One-thumb pointer state
  private pointerDown = false;
  private activePointerId: number | null = null;
  private pointerDownTime = 0;
  private pointerDownPos: Vec2 = { x: 0, y: 0 };
  private pointerPos: Vec2 = { x: 0, y: 0 };
  private pointerVel: Vec2 = { x: 0, y: 0 };
  private pointerTravel = 0;
  private dragDidStitch = false;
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

    this.installDiagnosticHandle();
    this.audio.playMusic('bgm_title');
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

  getCallouts(): FloatingCallout[] {
    return this.callouts;
  }

  getHud(): HudSnapshot {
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
    const shapes: FrameShape[] = ['circle', 'hex', 'crown', 'split', 'catenoid', 'crucible'];
    const shape = shapes[(wave - 1) % shapes.length];
    const actIdx = Math.min(ACTS.length - 1, Math.floor((wave - 1) / 2));
    const act = ACTS[actIdx];
    const isBossWave = wave % 5 === 0;
    const bossIds = Object.keys(BOSSES) as Array<keyof typeof BOSSES>;
    const bossId = isBossWave ? bossIds[(Math.floor(wave / 5) - 1) % bossIds.length] : undefined;

    const features: HazardFeature[] = [];
    if (wave >= 2) {
      features.push({ kind: 'pin', x: -0.36, y: 0.22, radius: 0.08 });
      features.push({ kind: 'pin', x: 0.36, y: -0.22, radius: 0.08 });
    }
    if (wave >= 3) {
      features.push({ kind: 'sunbeam', x: 0, y: 0.14, radius: 0.22 });
    }
    if (wave >= 4) {
      features.push({ kind: 'frost_vent', x: -0.38, y: -0.26, radius: 0.2 });
      features.push({ kind: 'molten_vent', x: 0.38, y: 0.26, radius: 0.19 });
    }
    if (wave >= 6) {
      features.push({ kind: 'rotating_arm', x: 0, y: 0, radius: 0.58, speed: 0.65 + wave * 0.04 });
    }

    const enemyMix: EnemyKind[] =
      wave === 1
        ? ['capillary_spider', 'meniscus_leech']
        : wave <= 3
          ? ['capillary_spider', 'meniscus_leech', 'prism_sentinel']
          : ['capillary_spider', 'meniscus_leech', 'prism_sentinel', 'thermal_mite', 'rival_skimmer'];

    return {
      id: `c${Math.min(5, actIdx + 1)}_1` as ChamberId,
      actId: act.id,
      index: Math.min(25, wave),
      chamberInAct: ((wave - 1) % 5) + 1,
      name: isBossWave ? `Ascension Wave ${wave} — Sovereign Trial` : `Ascension Wave ${wave}`,
      subtitle: 'Survive escalating optical hazards and draft endless synergies.',
      frameShape: shape,
      durationSec: isBossWave ? 160 : 52 + Math.min(28, wave * 2),
      gravitySlope: wave >= 3 ? { x: Math.sin(wave) * 0.18, y: -0.16 } : { x: 0, y: 0 },
      catenoidCurvature: Math.min(0.5, wave * 0.05),
      features,
      enemyMix,
      spawnIntervalSec: Math.max(1.25, 2.7 - wave * 0.12),
      maxEnemies: Math.min(16, 6 + wave),
      parScore: 5500 + wave * 2800,
      parChain: Math.min(8, 3 + Math.floor(wave / 2)),
      bossId,
      essenceReward: 140 + wave * 45,
    };
  }

  private buildDailyChamber(dateKey: string): ChamberDef {
    const shapes: FrameShape[] = ['hex', 'crown', 'split', 'catenoid', 'crucible'];
    const shape = shapes[Math.floor(this.rng() * shapes.length)];
    const actIdx = Math.floor(this.rng() * ACTS.length);
    const act = ACTS[actIdx];

    const features: HazardFeature[] = [
      { kind: 'sunbeam', x: (this.rng() - 0.5) * 0.45, y: (this.rng() - 0.5) * 0.35, radius: 0.23 },
      { kind: 'frost_vent', x: -0.35, y: 0.25, radius: 0.21 },
      { kind: 'molten_vent', x: 0.35, y: -0.25, radius: 0.2 },
    ];
    if (this.rng() > 0.45) {
      features.push({
        kind: 'rotating_arm',
        x: 0,
        y: 0,
        radius: 0.58,
        speed: this.rng() > 0.5 ? 0.72 : -0.72,
      });
    } else {
      features.push({ kind: 'twin_drop', x: 0, y: 0.08, radius: 0.18, speed: 3.8 });
    }

    return {
      id: 'c3_3',
      actId: act.id,
      index: 15,
      chamberInAct: 3,
      name: `Daily Crucible • ${dateKey}`,
      subtitle: 'Deterministic seeded chamber — one shared optical trial for all alchemists.',
      frameShape: shape,
      durationSec: 75,
      gravitySlope: { x: (this.rng() - 0.5) * 0.24, y: (this.rng() - 0.5) * 0.24 },
      catenoidCurvature: 0.15 + this.rng() * 0.28,
      features,
      enemyMix: ['capillary_spider', 'meniscus_leech', 'prism_sentinel', 'thermal_mite', 'rival_skimmer'],
      spawnIntervalSec: 1.9,
      maxEnemies: 11,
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

    this.holes = [];
    this.enemies = [];
    this.dews = [];
    this.stitches = [];
    this.pulses = [];
    this.callouts = [];
    this.delayedWaves = [];
    this.microPearls = [];
    this.twinDropTrackers = chamber.features
      .filter((f) => f.kind === 'twin_drop')
      .map((feature) => ({ feature, timer: (feature.speed ?? 4.0) * 0.65 }));

    this.simTime = 0;
    if (this.mode !== 'endless' || this.endlessWave === 1) {
      this.score = 0;
    }
    this.chain = 0;
    this.chainDecayTimer = 0;
    this.bestChainInRun = 0;
    this.timeRemaining = chamber.durationSec;
    this.pearls = this.stats.maxPearls;
    this.pearlCharge = 0;
    this.rimIntegrity = 1;
    this.rimDanger = 0;
    this.rimGraceUsed = false;
    this.zeroPopBonus = true;
    this.shredsTotal = 0;
    this.stitchesTotal = 0;
    this.earnedStars = 0;
    this.earnedEssences = 0;
    this.spawnTimer = chamber.guidedOnboarding ? 2.6 : 1.1;
    this.dewSpawnTimer = 2.4;
    this.hitstopTimer = 0;
    this.hitstopFlash = 0;
    this.shakeAmount = 0;
    this.wakeCarveCooldown = 0;
    this.moltenSpawnCooldown = 0;
    this.pendingNextChamberId = null;

    // Setup Boss if present
    if (chamber.bossId) {
      const def = BOSSES[chamber.bossId];
      const hpScale = this.mode === 'endless' ? 1 + (this.endlessWave - 5) * 0.12 : 1;
      const maxHp = Math.round(def.maxHp * hpScale);
      this.boss = {
        def,
        hp: maxHp,
        maxHp,
        phaseIndex: 0,
        x: 0,
        y: 0.12,
        angle: 0,
        attackTimer: 2.2,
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

    // Setup 4-Beat "First Touch" Guided Awakening on c1_1
    if (this.mode === 'campaign' && chamber.guidedOnboarding && !this.save.onboardingCompleted) {
      this.onboardingDragDist = 0;
      this.onboarding = {
        active: true,
        step: 0,
        stepProgress: 0,
        promptTitle: '1/4 • DRAG TO CARVE',
        promptHint: 'Slide one thumb across the film to plow a Gold wave & thin a dark wake.',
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
    this.phase = 'playing';

    // Seed initial welcoming dew + 1 starter enemy (gentle during onboarding)
    this.spawnDew();
    if (!this.onboarding.active) {
      this.spawnEnemy();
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
    this.previewThemeId = null;
    this.boss = null;
    this.holes = [];
    this.enemies = [];
    this.dews = [];
    this.stitches = [];
    this.pulses = [];
    this.callouts = [];
    this.chamber = CHAMBERS[0];
    this.act = ACTS[0];
    this.fluid.reset(this.chamber);
    this.renderer.applyTheme(THEMES[this.save.activeTheme]);
    this.renderer.setChamberGeometry(this.chamber);
    this.phase = 'title';
    this.audio.playMusic('bgm_title');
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

  openAtelier(): void {
    this.audio.unlock();
    this.audio.playSfx('sfx_ui_blade');
    this.audio.setDragHum(false, 0, 350);
    this.audio.setTension(0);
    this.previousMenuPhase = this.phase === 'title' || this.phase === 'atlas' ? this.phase : 'title';
    // Reset showcase chamber cleanly to c1_1 (pristine circular ring) so Atelier never shows a mid-boss frame
    this.boss = null;
    this.holes = [];
    this.enemies = [];
    this.dews = [];
    this.stitches = [];
    this.pulses = [];
    this.callouts = [];
    this.chamber = CHAMBERS[0];
    this.act = ACTS[0];
    this.fluid.reset(this.chamber);
    this.renderer.setChamberGeometry(this.chamber);
    this.renderer.applyTheme(THEMES[this.previewThemeId ?? this.save.activeTheme]);
    this.phase = 'atelier';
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
    if (this.previewThemeId) {
      this.previewThemeId = null;
      this.renderer.applyTheme(THEMES[this.save.activeTheme]);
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
    this.onboarding = {
      active: false,
      step: 4,
      stepProgress: 1,
      promptTitle: '',
      promptHint: '',
    };
    this.save = { ...this.save, onboardingCompleted: true };
    persistSaveData(this.save);
    this.notifyUI();
  }

  resetOnboarding(): void {
    this.save = { ...this.save, onboardingCompleted: false };
    persistSaveData(this.save);
    this.notifyUI();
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
    // Offer 5-Second Alchemical Reagent Draft when continuing within an Act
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
    this.draftChoices = shuffled.slice(0, 3).map((r) => r.id);
    this.phase = 'reagent_draft';
    this.notifyUI();
  }

  pickReagent(reagentId: ReagentId): void {
    this.audio.playSfx('sfx_pearl_pop', 1.18, 0.9);
    if (!this.activeReagents.includes(reagentId)) {
      this.activeReagents.push(reagentId);
    }
    this.stats = compileReagentStats(this.activeReagents);
    this.draftChoices = [];

    if (this.mode === 'endless') {
      this.endlessWave += 1;
      const nextWave = this.buildEndlessChamber(this.endlessWave);
      this.loadChamber(nextWave, false);
      return;
    }

    if (this.pendingNextChamberId) {
      const next = getChamberById(this.pendingNextChamberId);
      this.pendingNextChamberId = null;
      this.loadChamber(next, false);
    } else {
      this.phase = 'playing';
      this.notifyUI();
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
      if (remoteBuild === LOCAL_BUILD_ID) {
        return {
          status: 'up_to_date',
          buildId: LOCAL_BUILD_ID,
          message: `UP TO DATE • BUILD ${LOCAL_BUILD_ID}`,
        };
      }

      // Flush stale Service Worker + CacheStorage while preserving 100% of localStorage save data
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
      // Interactive live 3D membrane ripple on Start Screen / Atelier!
      this.pointerDown = true;
      this.activePointerId = e.pointerId;
      this.pointerPos = { ...pos };
      this.pointerVel = { x: 0, y: 0 };
      this.fluid.applyPearlWave(pos.x, pos.y, 0.24, 0.45);
      this.spawnPulse(pos.x, pos.y, 0.28, '#ffd166', 0.45);
      return;
    }

    if (this.phase !== 'playing') return;
    e.preventDefault();

    this.pointerDown = true;
    this.activePointerId = e.pointerId;
    this.pointerDownTime = performance.now();
    this.pointerDownPos = { ...pos };
    this.pointerPos = { ...pos };
    this.pointerVel = { x: 0, y: 0 };
    this.pointerTravel = 0;
    this.dragDidStitch = false;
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

    this.pointerPos = { ...pos };
    this.pointerVel = { x: dx, y: dy };
    this.pointerTravel += dist;

    if (this.phase === 'title' || this.phase === 'atelier') {
      this.fluid.applyStylusStroke(pos.x, pos.y, dx, dy, 0.9, 0.25);
      return;
    }

    if (this.phase !== 'playing') return;
    e.preventDefault();

    // 1. Check ONE-THUMB SLASH-TO-STITCH across any open or metastable Newton Black hole
    if (dist > 0.012) {
      this.trySlashStitch(prev, pos, dist);
    }

    // 2. Apply Hydrophobic Stylus stroke: plow Gold/Magenta crest ahead + drain Silver->Black wake behind
    const thermalBoost = this.stats.thermalShield && this.isNearFeatureKind(pos.x, pos.y, 'molten_vent', 1.3) ? 1.35 : 1.0;
    this.fluid.applyStylusStroke(
      pos.x,
      pos.y,
      dx,
      dy,
      this.stats.crestPushPower * thermalBoost,
      this.stats.wakeDrainEfficiency
    );

    // 3. Push enemies physically with the plowed Gold/Magenta wave crest!
    const ux = dx / dist;
    const uy = dy / dist;
    const pushRange = 0.23 + this.stats.goldWaveSpeedBonus * 0.08;
    const pushStrength = (1.65 + dist * 16) * this.stats.crestPushPower * thermalBoost;

    for (const enemy of this.enemies) {
      const ex = enemy.x - pos.x;
      const ey = enemy.y - pos.y;
      const ed = Math.hypot(ex, ey);
      if (ed < pushRange) {
        const ahead = (ex * ux + ey * uy) / (ed + 0.05);
        const factor = (1 - ed / pushRange) * (ahead > -0.2 ? 1.0 : 0.45);
        const pinAmp = this.stats.pinGravityPull > 0 && this.isNearFeatureKind(enemy.x, enemy.y, 'pin', 2.2) ? 1.45 : 1.0;
        enemy.vx += ux * pushStrength * factor * pinAmp * 0.45;
        enemy.vy += uy * pushStrength * factor * pinAmp * 0.45;
      }
    }

    // Also push & rupture Glassblower's Lung pressure dome if dragging forcefully across it
    if (this.boss && this.boss.def.id === 'boss_lung' && this.boss.domeRadius > 0.14) {
      const bd = Math.hypot(pos.x - this.boss.x, pos.y - this.boss.y);
      if (bd < this.boss.domeRadius + 0.14) {
        this.boss.domeRadius = Math.max(0.12, this.boss.domeRadius - dist * 0.48 * this.stats.crestPushPower);
      }
    }

    // 4. Surf Resonance Dew along plowed Gold crests
    const dewRange = 0.2 + this.stats.goldWaveSpeedBonus * 0.22;
    for (let i = this.dews.length - 1; i >= 0; i--) {
      const dew = this.dews[i];
      const d = Math.hypot(dew.x - pos.x, dew.y - pos.y);
      if (d < 0.115) {
        this.collectDew(i);
      } else if (d < dewRange) {
        const pull = (0.35 + this.stats.goldWaveSpeedBonus * 1.1) * (1 - d / dewRange);
        dew.vx += ((pos.x - dew.x) / (d + 0.01)) * pull * 3.2;
        dew.vy += ((pos.y - dew.y) / (d + 0.01)) * pull * 3.2;
      }
    }

    // 5. Intentional Trap-Wake Carving: behind the dragging thumb, if film drains to Silver/Black, spawn crackling Metastable pocket!
    if (this.wakeCarveCooldown <= 0 && !this.dragDidStitch && this.pointerTravel > 0.14) {
      const wakeX = pos.x - ux * 0.09;
      const wakeY = pos.y - uy * 0.09;
      const wakeNm = this.fluid.sampleThicknessNm(wakeX, wakeY);
      const threshold = 48 + (this.stats.wakeDrainEfficiency - 1) * 32;
      if (wakeNm < threshold && Math.hypot(wakeX, wakeY) < 0.74) {
        this.trySpawnMetastableHole(wakeX, wakeY, 0.055);
        this.wakeCarveCooldown = 0.42;
      }
    }

    // 6. Audio Drag Hum modulated by live film thicknessNm
    const localNm = this.fluid.sampleThicknessNm(pos.x, pos.y);
    this.audio.setDragHum(true, clamp(dist * 18, 0.1, 1.0), localNm);

    // 7. Onboarding Step 0 progress
    if (this.onboarding.active && this.onboarding.step === 0) {
      this.onboardingDragDist += dist;
      this.onboarding.stepProgress = clamp(this.onboardingDragDist / 0.55, 0, 1);
      if (this.onboardingDragDist >= 0.55) {
        this.advanceOnboarding(1);
      }
      this.hudDirty = true;
    }
  }

  private handlePointerUp(e: PointerEvent): void {
    if (!this.pointerDown || e.pointerId !== this.activePointerId) return;
    this.pointerDown = false;
    this.activePointerId = null;
    this.audio.setDragHum(false, 0, 350);

    if (this.phase !== 'playing') return;

    const elapsedMs = performance.now() - this.pointerDownTime;
    // SHORT TAP -> Detonate Surfactant Pearl!
    if (elapsedMs < 230 && this.pointerTravel < 0.095 && !this.dragDidStitch) {
      this.fireSurfactantPearl(this.pointerDownPos.x, this.pointerDownPos.y);
    }
  }

  // ---------- CORE MECHANICS: METASTABLE POCKETS, SLASH-STITCH & SURFACTANT PEARL ----------

  private trySpawnMetastableHole(x: number, y: number, radius = 0.055): HoleEntity | null {
    if (Math.hypot(x, y) > 0.78) return null;
    if (this.holes.length >= 6) return null;
    for (const h of this.holes) {
      if (Math.hypot(h.x - x, h.y - y) < h.radius + radius + 0.16) return null;
    }

    const hole: HoleEntity = {
      id: this.nextEntityId++,
      x,
      y,
      radius,
      state: 'metastable',
      metaTimer: this.stats.metaDurationSec,
      metaDuration: this.stats.metaDurationSec,
      age: 0,
      kills: 0,
      dangerRatio: 0,
    };
    this.holes.push(hole);
    this.audio.playSfx('sfx_meta_crackle', 1.0, 0.85);
    this.haptic(14);
    return hole;
  }

  private trySlashStitch(prev: Vec2, curr: Vec2, swipeDist: number): void {
    const extraPad = 0.12 + this.stats.stitchRadiusBonus * 0.24;
    for (let i = this.holes.length - 1; i >= 0; i--) {
      const h = this.holes[i];
      // Require hole to be either ruptured or near popping (or during onboarding step 2)
      const canStitch =
        h.state === 'ruptured' ||
        h.age > 0.35 ||
        (this.onboarding.active && this.onboarding.step === 2);
      if (!canStitch) continue;

      const d = distSegmentToPoint(prev.x, prev.y, curr.x, curr.y, h.x, h.y);
      if (d <= h.radius + extraPad && swipeDist >= 0.012) {
        this.weldHoleShut(i, prev, curr);
        this.dragDidStitch = true;
      }
    }
  }

  private weldHoleShut(index: number, p1: Vec2, p2: Vec2): void {
    const h = this.holes[index];
    this.holes.splice(index, 1);
    this.stitchesTotal += 1;

    // Blazing Copper-Filament StitchArc across the hole diameter
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    const span = Math.max(0.14, h.radius * 1.45);
    this.stitches.push({
      id: this.nextEntityId++,
      x1: h.x - Math.cos(angle) * span,
      y1: h.y - Math.sin(angle) * span,
      x2: h.x + Math.cos(angle) * span,
      y2: h.y + Math.sin(angle) * span,
      life: 0.42,
      maxLife: 0.42,
      isTesla: false,
    });

    // Heal the membrane cleanly
    this.fluid.applyHealPatch(h.x, h.y, h.radius + 0.18, this.stats.stitchHealAmount);
    this.renderer.spawnBurstParticles(h.x, h.y, '#ffbe6b', 16);
    this.audio.playSfx('sfx_stitch_weld', 1.0 + Math.min(0.25, h.radius), 0.95);
    this.haptic(22);

    const isClutch = h.dangerRatio > 0.55;
    const pts = Math.round((isClutch ? 650 : 280) * this.stats.shredScoreMultiplier);
    this.score += pts;
    this.pearlCharge = Math.min(1, this.pearlCharge + (isClutch ? 0.45 : 0.2));
    this.checkPearlRefill();

    this.spawnCallout(
      h.x,
      h.y,
      isClutch ? `CLUTCH WELD +${pts}` : `STITCH +${pts}`,
      isClutch ? '#ffd166' : '#f3b178',
      isClutch ? 1.15 : 0.92
    );

    // REAGENT: Tesla Filament chain-lightning on stitch!
    if (this.stats.stitchLightningDamage > 0) {
      this.fireTeslaStitchArcs(h.x, h.y, this.stats.stitchLightningDamage);
    }

    // REAGENT: Zero-Point Catalyst free Marangoni Pearl on large/ruptured stitch!
    if (this.stats.zeroPointSurge && (h.state === 'ruptured' || h.radius >= 0.14)) {
      this.detonatePearlWaveAt(h.x, h.y, 0.48 * this.stats.pearlRadiusScale, 1.15, '#ffe184', false);
      this.spawnCallout(h.x, h.y + 0.08, 'ZERO-POINT SURGE!', '#ffe184', 1.2);
    }

    // Onboarding Step 2 completion
    if (this.onboarding.active && this.onboarding.step === 2) {
      this.advanceOnboarding(3);
    }
    this.hudDirty = true;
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
      this.renderer.spawnBurstParticles(c.enemy.x, c.enemy.y, '#9be8ff', 10);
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
      this.audio.playSfx('sfx_tesla_arc', 1.05, 0.92);
    }
  }

  private fireSurfactantPearl(x: number, y: number): void {
    if (this.pearls <= 0) {
      this.spawnCallout(x, y, 'RECHARGING PEARL', '#d4b8ff', 0.8);
      return;
    }

    this.pearls -= 1;
    const radius = 0.44 * this.stats.pearlRadiusScale;
    this.detonatePearlWaveAt(x, y, radius, 1.0, '#ff8fe8', true);

    // REAGENT: Bipolar Surfactant delayed 2nd wave
    if (this.stats.pearlDoubleWave) {
      this.delayedWaves.push({
        x,
        y,
        timer: 0.26,
        radius: radius * 1.08,
        strength: 0.9,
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

    // Onboarding Step 3 completion -> Done!
    if (this.onboarding.active && this.onboarding.step === 3) {
      this.advanceOnboarding(4);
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
    this.renderer.spawnBurstParticles(x, y, colorHex, 18);
    if (playSfx) {
      this.audio.playSfx('sfx_pearl_pop', 1.0, 0.95);
      this.haptic(18);
    }

    // Push enemies, crack Prism Sentinel shields, stun leeches
    for (const enemy of this.enemies) {
      const dx = enemy.x - x;
      const dy = enemy.y - y;
      const d = Math.hypot(dx, dy);
      if (d < radius + 0.08) {
        const f = 1 - d / (radius + 0.08);
        const nx = d > 0.001 ? dx / d : 1;
        const ny = d > 0.001 ? dy / d : 0;
        enemy.vx += nx * (1.85 * f * strength);
        enemy.vy += ny * (1.85 * f * strength);
        enemy.stunTimer = Math.max(enemy.stunTimer, 0.9 * f);
        if (enemy.armorShield > 0) {
          enemy.armorShield = 0;
          this.spawnCallout(enemy.x, enemy.y, 'SHIELD CRACKED!', '#63e8ff', 0.95);
          this.renderer.spawnBurstParticles(enemy.x, enemy.y, '#63e8ff', 14);
        }
      }
    }

    // Shrink nearby holes slightly to buy surgical breathing room
    for (let i = this.holes.length - 1; i >= 0; i--) {
      const h = this.holes[i];
      const d = Math.hypot(h.x - x, h.y - y);
      if (d < radius) {
        if (h.state === 'metastable') {
          h.metaTimer = Math.min(h.metaDuration + 0.5, h.metaTimer + 0.55);
        } else {
          h.radius = Math.max(0.05, h.radius * 0.84);
        }
      }
    }

    // Boss interactions: crack Helios prism aperture, compress Lung pressure dome, stagger bosses
    if (this.boss) {
      const bd = Math.hypot(this.boss.x - x, this.boss.y - y);
      if (bd < radius + 0.22) {
        if (this.boss.def.id === 'boss_helios') {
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
    const bonusMult = this.stats.shredScoreMultiplier * (1 + this.stats.goldWaveSpeedBonus);
    const pts = Math.round(dew.value * bonusMult);
    this.score += pts;
    this.pearlCharge = Math.min(1, this.pearlCharge + 0.35);
    this.checkPearlRefill();

    this.fluid.applyHealPatch(dew.x, dew.y, 0.16, 95);
    this.renderer.spawnBurstParticles(dew.x, dew.y, '#ffe184', 12);
    this.audio.playSfx('sfx_pearl_pop', 1.38, 0.65);
    this.spawnCallout(dew.x, dew.y, `DEW +${pts}`, '#ffe184', 0.88);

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

    if (this.phase === 'title' || this.phase === 'atlas' || this.phase === 'atelier' || this.phase === 'codex' || this.phase === 'settings') {
      this.simTime += dt;
      // Gentle living optical swirl on the Start Screen 3D membrane
      if (!this.pointerDown && Math.floor(this.simTime * 2) !== Math.floor((this.simTime - dt) * 2)) {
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
      this.fluid.step(dt, this.chamber);
      this.updatePulses(dt);
      this.renderNow(dt);
      return;
    }

    if (this.phase !== 'playing') {
      this.updatePulses(dt);
      this.updateCallouts(dt);
      this.renderNow(dt);
      return;
    }

    // Hitstop freeze-frame (electric 50ms pop/shred punch!)
    this.hitstopFlash = Math.max(0, this.hitstopFlash - dt * 6.5);
    this.shakeAmount = Math.max(0, this.shakeAmount - dt * 3.8);
    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - dt);
      this.renderNow(dt * 0.15);
      return;
    }

    this.simTime += dt;
    this.wakeCarveCooldown = Math.max(0, this.wakeCarveCooldown - dt);
    this.moltenSpawnCooldown = Math.max(0, this.moltenSpawnCooldown - dt);

    if (this.chainDecayTimer > 0) {
      this.chainDecayTimer -= dt;
      if (this.chainDecayTimer <= 0) {
        this.chain = 0;
        this.hudDirty = true;
      }
    }

    // Passive pearl recharge (faster with Pearl Reservoir bonus)
    if (this.pearls < this.stats.maxPearls) {
      const rate = this.stats.maxPearls > 3 ? 0.135 : 0.095;
      this.pearlCharge += dt * rate;
      this.checkPearlRefill();
    }

    // Step fluid PDE
    this.fluid.step(dt, this.chamber);

    // Chamber feature hazards (sunbeams, twin drops, molten spontaneous pockets)
    this.updateChamberFeatures(dt);

    // Delayed Bipolar Surfactant waves & Prism Split bouncing micro-pearls
    this.updateDelayedWaves(dt);
    this.updateMicroPearls(dt);

    // Spawners
    this.updateSpawners(dt);

    // Entities
    this.updateDews(dt);
    this.updateEnemies(dt);
    this.updateBoss(dt);
    this.updateHolesAndRims(dt);
    this.updateStitches(dt);
    this.updatePulses(dt);
    this.updateCallouts(dt);

    // Audio tension tracks max rim danger or Boss Phase 3 frenzy
    const bossTension = this.boss ? (this.boss.phaseIndex === 2 ? 0.72 : this.boss.phaseIndex === 1 ? 0.38 : 0.15) : 0;
    this.audio.setTension(Math.max(this.rimDanger, bossTension));

    // Chamber timer / Victory check
    if (this.phase === 'playing') {
      if (!this.boss) {
        // Hold timer gently during active First Touch onboarding so new players never feel rushed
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

  private renderNow(dt: number): void {
    const activeThemeId = this.previewThemeId ?? this.save.activeTheme;
    const frame: RenderFrameData = {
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
    };
    this.renderer.render(frame, dt);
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

    // Twin-Plane Droplets plunging from upper ring
    for (const tracker of this.twinDropTrackers) {
      tracker.timer -= dt;
      if (tracker.timer <= 0) {
        tracker.timer = tracker.feature.speed ?? 4.0;
        const fx = tracker.feature.x + (this.rng() - 0.5) * 0.24;
        const fy = tracker.feature.y + (this.rng() - 0.5) * 0.24;
        this.fluid.applyLeechDrain(fx, fy, 0.14, 155);
        this.spawnPulse(fx, fy, 0.26, '#63d8ff', 0.8);
        this.audio.playSfx('sfx_pearl_pop', 0.72, 0.7);
        this.spawnDewAt(fx + 0.08, fy - 0.06);
        if (this.fluid.sampleThicknessNm(fx, fy) < 35) {
          this.trySpawnMetastableHole(fx, fy, 0.05);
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
        this.audio.playSfx('sfx_pearl_pop', 1.45, 0.45);
      }

      // Hit enemies on contact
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
    if (this.dewSpawnTimer <= 0 && this.dews.length < 3) {
      this.dewSpawnTimer = 4.2 + this.rng() * 2.2;
      this.spawnDew();
    }

    // Guided onboarding keeps enemy density gentle & readable
    if (this.onboarding.active) {
      if (this.onboarding.step === 1 && this.enemies.length === 0) {
        this.spawnEnemyAt('capillary_spider', 0.22, 0.16);
      }
      return;
    }

    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0 && this.enemies.length < this.chamber.maxEnemies) {
      this.spawnTimer = this.chamber.spawnIntervalSec * (0.85 + this.rng() * 0.3);
      this.spawnEnemy();
    }
  }

  private spawnEnemy(): void {
    const mix = this.chamber.enemyMix;
    const kind = mix[Math.floor(this.rng() * mix.length)] ?? 'capillary_spider';
    const ang = this.rng() * Math.PI * 2;
    const r = 0.72 + this.rng() * 0.1;
    this.spawnEnemyAt(kind, Math.cos(ang) * r, Math.sin(ang) * r);
  }

  private spawnEnemyAt(kind: EnemyKind, x: number, y: number): void {
    const hpMap: Record<EnemyKind, number> = {
      capillary_spider: 50,
      meniscus_leech: 65,
      prism_sentinel: 80,
      rival_skimmer: 70,
      thermal_mite: 55,
    };
    const radMap: Record<EnemyKind, number> = {
      capillary_spider: 0.052,
      meniscus_leech: 0.058,
      prism_sentinel: 0.064,
      rival_skimmer: 0.056,
      thermal_mite: 0.048,
    };

    this.enemies.push({
      id: this.nextEntityId++,
      kind,
      x,
      y,
      vx: -x * 0.15,
      vy: -y * 0.15,
      hp: hpMap[kind],
      maxHp: hpMap[kind],
      radius: radMap[kind],
      phase: this.rng() * Math.PI * 2,
      stunTimer: 0,
      slowFactor: 1,
      armorShield: kind === 'prism_sentinel' ? 1 : 0,
      trailTimer: 0,
    });
  }

  private spawnDew(): void {
    const ang = this.rng() * Math.PI * 2;
    const r = 0.22 + this.rng() * 0.44;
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
      life: 11,
      maxLife: 11,
      value: 240,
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
      // Surf gently along thickness gradient
      const grad = this.fluid.sampleGradient(dew.x, dew.y);
      const speedMult = 1 + this.stats.goldWaveSpeedBonus;
      dew.vx = (dew.vx + grad.x * 0.00045 * speedMult) * Math.pow(0.92, dt * 60);
      dew.vy = (dew.vy + grad.y * 0.00045 * speedMult) * Math.pow(0.92, dt * 60);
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
        this.enemies.splice(i, 1);
        continue;
      }

      e.phase += dt * 3.2;
      e.stunTimer = Math.max(0, e.stunTimer - dt);
      const localNm = this.fluid.sampleThicknessNm(e.x, e.y);

      // Thick Emerald (>450nm) slows predators; Amber Viscosity strengthens the bog!
      const emeraldSlow = localNm > 450 ? 0.62 - this.stats.emeraldSlowBoost * 0.5 : 1.0;
      const frostSlow =
        e.kind === 'thermal_mite' && this.isNearFeatureKind(e.x, e.y, 'frost_vent', 1.15) ? 0.45 : 1.0;
      e.slowFactor = clamp(emeraldSlow * frostSlow, 0.25, 1.0);

      // Sunbeam caustic scorching & Solar Caustic Lens reagent burning on thick Gold/Magenta ridges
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

      // Magnetic Copper Pins pull predators inward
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

      // Integrate velocity with viscous damping
      const damp = Math.pow(0.91, dt * 60);
      e.vx *= damp;
      e.vy *= damp;
      e.x += e.vx * dt;
      e.y += e.vy * dt;

      // Keep inside copper frame & bounce off pins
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

  private stepEnemyBehavior(e: EnemyEntity, dt: number, localNm: number): void {
    const drainResist = localNm < 150 ? 1 - this.stats.silverDrainResist : 1;

    if (e.kind === 'capillary_spider') {
      // Skitter toward player stylus or center, weaving gracefully
      const tx = this.pointerDown ? this.pointerPos.x : Math.sin(this.simTime * 0.9 + e.id) * 0.35;
      const ty = this.pointerDown ? this.pointerPos.y : Math.cos(this.simTime * 0.8 + e.id) * 0.35;
      const dx = tx - e.x;
      const dy = ty - e.y;
      const d = Math.hypot(dx, dy) + 0.001;
      const speed = 0.62 * e.slowFactor;
      e.vx += ((dx / d) * speed + Math.cos(e.phase * 2) * 0.14) * dt * 2.4;
      e.vy += ((dy / d) * speed + Math.sin(e.phase * 2) * 0.14) * dt * 2.4;
    } else if (e.kind === 'meniscus_leech') {
      // Drift slowly toward mid-ring, anchor, and drain thickness toward Newton Black!
      const r = Math.hypot(e.x, e.y);
      if (r > 0.48) {
        e.vx += (-e.x / r) * 0.25 * e.slowFactor * dt * 2.2;
        e.vy += (-e.y / r) * 0.25 * e.slowFactor * dt * 2.2;
      }
      this.fluid.applyLeechDrain(e.x, e.y, 0.11, 56 * drainResist * dt);
      e.trailTimer += dt;
      if (e.trailTimer > 2.2 && localNm < 34) {
        e.trailTimer = 0;
        this.trySpawnMetastableHole(e.x, e.y, 0.052);
      }
    } else if (e.kind === 'prism_sentinel') {
      // Orbit smoothly at mid-radius, deflecting weak pushes while shielded
      const ang = Math.atan2(e.y, e.x) + dt * 0.55 * e.slowFactor;
      const targetR = 0.42 + Math.sin(e.phase * 0.7) * 0.16;
      const tx = Math.cos(ang) * targetR;
      const ty = Math.sin(ang) * targetR;
      e.vx += (tx - e.x) * 1.9 * dt;
      e.vy += (ty - e.y) * 1.9 * dt;
      this.fluid.applyLeechDrain(e.x, e.y, 0.08, 22 * drainResist * dt);
    } else if (e.kind === 'rival_skimmer') {
      // Sweeps fast figure-8 arcs and carves its own dangerous thin wakes!
      const tx = Math.sin(this.simTime * 0.85 + e.id * 1.7) * 0.62;
      const ty = Math.sin(this.simTime * 1.7 + e.id * 1.1) * 0.46;
      const dx = tx - e.x;
      const dy = ty - e.y;
      const d = Math.hypot(dx, dy) + 0.001;
      e.vx += (dx / d) * 0.95 * e.slowFactor * dt * 2.6;
      e.vy += (dy / d) * 0.95 * e.slowFactor * dt * 2.6;
      this.fluid.applyLeechDrain(e.x - e.vx * 0.06, e.y - e.vy * 0.06, 0.09, 44 * drainResist * dt);
      e.trailTimer += dt;
      if (e.trailTimer > 3.2 && localNm < 38) {
        e.trailTimer = 0;
        this.trySpawnMetastableHole(e.x, e.y, 0.052);
      }
    } else if (e.kind === 'thermal_mite') {
      // Erratic high-energy ember mite; supercharged near molten vents
      const nearMolten = !this.stats.thermalShield && this.isNearFeatureKind(e.x, e.y, 'molten_vent', 1.3);
      const boost = nearMolten ? 1.55 : 1.0;
      const ang = e.phase * 1.4 + Math.sin(this.simTime * 2 + e.id);
      e.vx += Math.cos(ang) * 0.75 * e.slowFactor * boost * dt * 2.4;
      e.vy += Math.sin(ang) * 0.75 * e.slowFactor * boost * dt * 2.4;
      if (!this.stats.thermalShield) {
        this.fluid.applyLeechDrain(e.x, e.y, 0.085, 38 * drainResist * dt);
      }
    }
  }

  private shredEnemy(enemy: EnemyEntity, colorHex: string, tag?: string): void {
    const idx = this.enemies.indexOf(enemy);
    if (idx !== -1) this.enemies.splice(idx, 1);

    this.shredsTotal += 1;
    this.chain = Math.min(8, this.chain + 1);
    this.chainDecayTimer = 3.2;
    this.bestChainInRun = Math.max(this.bestChainInRun, this.chain);

    const pts = computeShredPoints(this.chain, this.stats.shredScoreMultiplier);
    this.score += pts;
    this.pearlCharge += this.stats.shredPearlRefill;
    this.checkPearlRefill();

    // Tight Nintendo/Supergiant 50ms hitstop + micro-shake + 3D burst particles!
    this.hitstopTimer = 0.05;
    this.hitstopFlash = 0.95;
    this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.34);
    this.renderer.spawnBurstParticles(enemy.x, enemy.y, colorHex, 20);
    this.audio.playSfx('sfx_shred_combo', 0.96 + this.chain * 0.075, 0.95);
    this.haptic(26);

    const multLabel = this.chain >= 4 ? '8× SOVEREIGN' : this.chain === 3 ? '4× CASCADE' : this.chain === 2 ? '2× CHAIN' : (tag ?? 'SHRED');
    this.spawnCallout(enemy.x, enemy.y, `${multLabel} +${pts}`, this.chain >= 3 ? '#ffd166' : '#ffffff', 0.95 + Math.min(0.45, this.chain * 0.1));

    // Onboarding Step 1 completion -> Step 2 (Slash to Stitch)
    if (this.onboarding.active && this.onboarding.step === 1) {
      this.advanceOnboarding(2);
    }
    this.hudDirty = true;
  }

  // ---------- ALL 5 MULTI-PHASE 3D BOSSES ----------

  private updateBoss(dt: number): void {
    const boss = this.boss;
    if (!boss) return;

    boss.hitFlash = Math.max(0, boss.hitFlash - dt * 4.5);
    boss.vulnerableTimer = Math.max(0, boss.vulnerableTimer - dt);
    boss.angle += dt * (0.55 + boss.phaseIndex * 0.28);

    // Check 3-Phase transitions (100% -> 66% -> 33%)
    const hpRatio = boss.hp / boss.maxHp;
    const targetPhase: 0 | 1 | 2 = hpRatio <= 0.33 ? 2 : hpRatio <= 0.66 ? 1 : 0;
    if (targetPhase > boss.phaseIndex) {
      boss.phaseIndex = targetPhase;
      const pDef = boss.def.phases[targetPhase];
      this.shakeAmount = 0.85;
      this.spawnPulse(boss.x, boss.y, 0.72, '#ff5d8f', 1.15);
      this.renderer.spawnBurstParticles(boss.x, boss.y, '#ff5d8f', 30);
      this.audio.playSfx('sfx_boss_hit', 0.78, 1.0);
      this.spawnCallout(boss.x, boss.y + 0.12, `PHASE ${targetPhase + 1}: ${pDef.label.toUpperCase()}`, '#ff8fab', 1.3);
      if (boss.def.id === 'boss_broodmother') {
        boss.silkNodes = this.buildBossSilkNodes(boss.def.id, 3 + targetPhase);
      }
      this.hudDirty = true;
    }

    const phaseDef = boss.def.phases[boss.phaseIndex];

    // Boss movement & continuous signature physics
    if (boss.def.id === 'boss_broodmother') {
      boss.x = Math.cos(boss.angle * 0.55) * 0.18;
      boss.y = Math.sin(boss.angle * 0.75) * 0.16;
      for (const node of boss.silkNodes) {
        if (!node.active) continue;
        this.fluid.applyLeechDrain(node.x, node.y, 0.1, (26 + boss.phaseIndex * 10) * dt);
      }
    } else if (boss.def.id === 'boss_helios') {
      boss.x = Math.cos(boss.angle * 0.85) * 0.36;
      boss.y = Math.sin(boss.angle * 0.85) * 0.36;
      // Solar mirror sweep beam drains film along rotating axis
      const bx = Math.cos(boss.angle * 1.4) * 0.52;
      const by = Math.sin(boss.angle * 1.4) * 0.52;
      this.fluid.applyLeechDrain(bx, by, 0.11, (34 + boss.phaseIndex * 12) * dt);
    } else if (boss.def.id === 'boss_lung') {
      boss.x = Math.sin(boss.angle * 0.4) * 0.08;
      boss.y = Math.cos(boss.angle * 0.4) * 0.08;
      boss.domeRadius = Math.min(0.56, boss.domeRadius + dt * (0.042 + boss.phaseIndex * 0.018));
      this.fluid.applyLeechDrain(boss.x, boss.y, boss.domeRadius * 0.9, 28 * dt);
    } else if (boss.def.id === 'boss_sovereign') {
      // Counter-stylus mirror duelist orbits opposite the player!
      const targetX = this.pointerDown ? -this.pointerPos.x * 0.72 : Math.cos(boss.angle) * 0.44;
      const targetY = this.pointerDown ? -this.pointerPos.y * 0.72 : Math.sin(boss.angle * 1.2) * 0.42;
      const prevX = boss.x;
      const prevY = boss.y;
      boss.x += (targetX - boss.x) * Math.min(1, dt * (2.6 + boss.phaseIndex * 0.8));
      boss.y += (targetY - boss.y) * Math.min(1, dt * (2.6 + boss.phaseIndex * 0.8));
      this.fluid.applyStylusStroke(boss.x, boss.y, boss.x - prevX, boss.y - prevY, 0.55, 0.85 + boss.phaseIndex * 0.2);
    } else if (boss.def.id === 'boss_absolute_zero') {
      boss.x = Math.sin(boss.angle * 0.5) * 0.14;
      boss.y = Math.cos(boss.angle * 0.65) * 0.14;
      // Cathedral-wide gentle sub-20nm draw
      const ringAng = boss.angle * 2.1;
      this.fluid.applyLeechDrain(Math.cos(ringAng) * 0.45, Math.sin(ringAng) * 0.45, 0.15, (42 + boss.phaseIndex * 14) * dt);
    }

    // Periodic phase-escalating Boss attacks
    boss.attackTimer -= dt;
    if (boss.attackTimer <= 0) {
      boss.attackTimer = phaseDef.attackIntervalSec;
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
      // If pressure dome grew huge, erupts a radial ring of metastable blisters!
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
      this.audio.playSfx('sfx_meta_crackle', 0.82, 0.95);
    }
  }

  private damageBoss(rawDamage: number, label: string): void {
    const boss = this.boss;
    if (!boss) return;
    const vulnMult = boss.vulnerableTimer > 0 ? 1.55 : 1.0;
    const dmg = Math.round(rawDamage * (1 + this.stats.bossDamageBonus) * vulnMult);
    boss.hp = Math.max(0, boss.hp - dmg);
    boss.hitFlash = 1.0;
    this.score += Math.round(dmg * 1.8 * this.stats.shredScoreMultiplier);
    this.hitstopTimer = 0.045;
    this.hitstopFlash = 0.85;
    this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.42);
    this.renderer.spawnBurstParticles(boss.x, boss.y, '#ffd166', 24);
    this.audio.playSfx('sfx_boss_hit', 1.0, 0.98);
    this.haptic(35);
    this.spawnCallout(boss.x, boss.y + 0.1, `${label} -${dmg}`, '#ffd166', 1.15);
    this.hudDirty = true;
  }

  // ---------- NEWTON BLACK HOLES, TAYLOR-CULICK SHRED RIMS & RIM DANGER ----------

  private updateHolesAndRims(dt: number): void {
    let maxDanger = 0;
    const boundaryRadius = this.getEffectiveBoundaryRadius();

    for (let i = this.holes.length - 1; i >= 0; i--) {
      const h = this.holes[i];
      h.age += dt;

      if (h.state === 'metastable') {
        h.metaTimer -= dt;
        // Subtle crackling growth during metastable flash
        h.radius = 0.055 + (1 - clamp(h.metaTimer / Math.max(0.1, h.metaDuration), 0, 1)) * 0.025;
        this.fluid.applyHoleVoid(h.x, h.y, h.radius, false);

        if (h.metaTimer <= 0) {
          h.state = 'ruptured';
          h.radius = 0.095;
          this.shakeAmount = Math.min(1.0, this.shakeAmount + 0.25);
          this.renderer.spawnBurstParticles(h.x, h.y, '#ffffff', 16);
          this.audio.playSfx('sfx_rupture_pop', 1.0, 0.95);
          this.haptic(20);
          this.spawnCallout(h.x, h.y, 'SNAP-POP!', '#ffffff', 1.05);
        }
      } else {
        // Expanding white-hot Taylor-Culick rim!
        let envScale = 1.0;
        if (this.isNearFeatureKind(h.x, h.y, 'frost_vent', 1.15)) envScale *= 0.56;
        if (!this.stats.thermalShield && this.isNearFeatureKind(h.x, h.y, 'molten_vent', 1.15)) envScale *= 1.38;

        h.radius += 0.2 * this.stats.tearExpandScale * envScale * dt;
        this.fluid.applyHoleVoid(h.x, h.y, h.radius, true);

        // Shred enemies caught on the expanding rim corona!
        const shredRadius = h.radius + 0.085 + this.stats.rimShredRadiusBonus * 0.14;
        for (let ei = this.enemies.length - 1; ei >= 0; ei--) {
          const e = this.enemies[ei];
          const d = Math.hypot(e.x - h.x, e.y - h.y);
          if (d <= shredRadius + e.radius) {
            if (e.armorShield > 0) {
              e.armorShield = 0;
              e.stunTimer = 0.7;
              e.vx += ((e.x - h.x) / (d + 0.01)) * 1.4;
              e.vy += ((e.y - h.y) / (d + 0.01)) * 1.4;
              this.spawnCallout(e.x, e.y, 'ARMOR SHATTERED!', '#63e8ff', 0.95);
              this.renderer.spawnBurstParticles(e.x, e.y, '#63e8ff', 14);
            } else {
              h.kills += 1;
              this.shredEnemy(e, '#ffffff');
            }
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
            // Bounce / seal hole after slamming Boss core so it feels like a clean impact!
            this.fluid.applyHealPatch(h.x, h.y, h.radius + 0.16, 180);
            this.holes.splice(i, 1);
            continue;
          }
          // Sever Broodmother silk nodes
          for (const node of this.boss.silkNodes) {
            if (node.active && Math.hypot(node.x - h.x, node.y - h.y) <= shredRadius + 0.06) {
              node.active = false;
              this.damageBoss(90, 'VEIN SEVERED');
            }
          }
        }
      }

      // Compute proximity to outer copper rim
      const outerReach = Math.hypot(h.x, h.y) + h.radius;
      const edgeDist = boundaryRadius - outerReach;
      h.dangerRatio = clamp(1 - edgeDist / 0.28, 0, 1);
      maxDanger = Math.max(maxDanger, h.dangerRatio);

      if (edgeDist <= 0) {
        if (this.onboarding.active) {
          // Never kill a brand-new player during the 4-beat First Touch tutorial — bounce inward gently
          h.x *= 0.65;
          h.y *= 0.65;
          h.radius = Math.min(h.radius, 0.2);
          this.spawnCallout(h.x, h.y, 'SWIPE TO STITCH!', '#ffd166', 1.0);
        } else if (this.stats.rimGraceShield && !this.rimGraceUsed) {
          // REAGENT: Meniscus Safeguard bounces 1 fatal rim touch inward!
          this.rimGraceUsed = true;
          h.x *= 0.55;
          h.y *= 0.55;
          h.radius = 0.12;
          this.fluid.applyPearlWave(h.x, h.y, 0.52, 1.25);
          this.spawnPulse(h.x, h.y, 0.6, '#ffd782', 1.2);
          this.audio.playSfx('sfx_stitch_weld', 0.85, 1.0);
          this.shakeAmount = 0.9;
          this.spawnCallout(h.x, h.y, 'MENISCUS SAFEGUARD!', '#ffd782', 1.35);
          this.hudDirty = true;
        } else {
          this.triggerDefeat('COPPER RIM RUPTURED');
          return;
        }
      }
    }

    this.rimDanger = maxDanger;
    if (this.rimDanger > 0.58) {
      this.audio.playSfx('sfx_rim_warning', 0.95 + this.rimDanger * 0.25, 0.75);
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
      this.stitches[i].life -= dt;
      if (this.stitches[i].life <= 0) this.stitches.splice(i, 1);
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
    if (this.callouts.length > 14) this.callouts.shift();
    this.callouts.push({
      id: this.nextEntityId++,
      x: clamp(x, -0.78, 0.78),
      y: clamp(y, -0.78, 0.78),
      text,
      color,
      scale,
      life: 1.05,
      maxLife: 1.05,
    });
  }

  private advanceOnboarding(nextStep: 1 | 2 | 3 | 4): void {
    if (nextStep === 1) {
      this.onboarding = {
        active: true,
        step: 1,
        stepProgress: 0,
        promptTitle: '2/4 • LURE & POP',
        promptHint: 'Carve a dark pocket near a spider — its white-hot Snap-Pop shreds anything on the rim!',
      };
      this.spawnEnemyAt('capillary_spider', 0.16, 0.14);
      this.trySpawnMetastableHole(-0.08, 0.04, 0.055);
    } else if (nextStep === 2) {
      this.onboarding = {
        active: true,
        step: 2,
        stepProgress: 0,
        promptTitle: '3/4 • SLASH TO STITCH',
        promptHint: 'Swipe swiftly right across an open black tear to weld it shut in copper.',
      };
      if (this.holes.length === 0) {
        const h = this.trySpawnMetastableHole(0.0, -0.05, 0.075);
        if (h) h.metaTimer = 0.35;
      }
    } else if (nextStep === 3) {
      this.onboarding = {
        active: true,
        step: 3,
        stepProgress: 0,
        promptTitle: '4/4 • TAP FOR PEARL',
        promptHint: 'Short-tap anywhere to burst a rainbow Marangoni Pearl and heal thin film.',
      };
      this.pearls = Math.max(1, this.pearls);
    } else {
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
      this.spawnCallout(0, 0.12, 'AWAKENING COMPLETE +500', '#ffd166', 1.25);
    }
    this.audio.playSfx('sfx_ui_blade', 1.25, 0.85);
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
    this.audio.setDragHum(false, 0, 350);
    this.audio.setTension(0);
    this.audio.playMusic('bgm_victory');
    this.audio.playVo('vo_victory');
    this.renderer.spawnBurstParticles(0, 0, '#ffd166', 45);
    this.haptic(40);

    const stars = computeChamberStars(
      Math.round(this.score),
      this.bestChainInRun,
      this.zeroPopBonus,
      this.chamber.parScore,
      this.chamber.parChain
    );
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
    } else if (this.mode === 'endless') {
      nextSave.endlessBestScore = Math.max(nextSave.endlessBestScore, Math.round(this.score));
      nextSave.endlessBestWave = Math.max(nextSave.endlessBestWave, this.endlessWave);
    } else if (this.mode === 'daily') {
      const prevDaily = nextSave.dailyRecords[this.activeDailyKey] ?? 0;
      nextSave.dailyRecords[this.activeDailyKey] = Math.max(prevDaily, Math.round(this.score));
    }

    this.save = nextSave;
    persistSaveData(this.save);
    this.phase = 'victory';
    this.notifyUI();
  }

  private triggerDefeat(reason: string): void {
    this.audio.setDragHum(false, 0, 350);
    this.audio.setTension(0);
    this.audio.playSfx('sfx_rim_shatter', 1.0, 1.0);
    this.renderer.spawnBurstParticles(0, 0, '#ff5d8f', 42);
    this.shakeAmount = 1.0;
    this.rimIntegrity = 0;
    this.zeroPopBonus = false;
    this.haptic(60);
    this.spawnCallout(0, 0.08, reason, '#ff6b8b', 1.3);

    if (this.mode === 'endless') {
      this.save = {
        ...this.save,
        endlessBestScore: Math.max(this.save.endlessBestScore, Math.round(this.score)),
        endlessBestWave: Math.max(this.save.endlessBestWave, this.endlessWave),
      };
      persistSaveData(this.save);
    }

    this.phase = 'defeat';
    this.notifyUI();
  }

  private haptic(ms: number): void {
    if (!this.save.hapticsEnabled) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(ms);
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
