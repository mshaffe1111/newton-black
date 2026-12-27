import type {
  AudioSettings,
  AudioTrackId,
  BossRuntime,
  ChamberDef,
  ChamberId,
  DewEntity,
  EnemyEntity,
  FloatingCallout,
  GameMode,
  HoleEntity,
  HudSnapshot,
  QualityTier,
  ReagentId,
  SaveData,
  SfxId,
  ShockwavePulse,
  StitchArc,
  ThemeDef,
  ThemeId,
  Vec2,
  VoId,
} from './types';

export interface IQualityGovernor {
  readonly tier: QualityTier;
  readonly fps: number;
  readonly dprCap: number;
  readonly bloomEnabled: boolean;
  readonly meshSegments: number;
  readonly simScale: number;
  setPreference(pref: 'auto' | QualityTier): void;
  recordFrame(dtMs: number): void;
}

export interface IFluidField {
  readonly simWidth: number;
  readonly simHeight: number;
  reset(chamber: ChamberDef): void;
  applyStylusStroke(
    x: number,
    y: number,
    dx: number,
    dy: number,
    crestPower: number,
    drainPower: number
  ): void;
  applyPearlWave(x: number, y: number, radius: number, strength: number): void;
  applyHoleVoid(x: number, y: number, radius: number, open: boolean): void;
  applyHealPatch(x: number, y: number, radius: number, amount: number): void;
  applyLeechDrain(x: number, y: number, radius: number, amount: number): void;
  step(dt: number, chamber: ChamberDef): void;
  sampleThicknessNm(x: number, y: number): number;
  sampleGradient(x: number, y: number): Vec2;
  getThicknessData(): Float32Array;
  getVelocityData(): Float32Array;
}

export interface RenderFrameData {
  time: number;
  chamber: ChamberDef;
  theme: ThemeDef;
  holes: HoleEntity[];
  enemies: EnemyEntity[];
  dews: DewEntity[];
  boss: BossRuntime | null;
  stitches: StitchArc[];
  pulses: ShockwavePulse[];
  touchActive: boolean;
  touchPos: Vec2;
  touchVel: Vec2;
  rimDanger: number;
  hitstopFlash: number;
  shakeAmount: number;
  fluid: IFluidField;
  isTitleMode: boolean;
}

export interface IRendererEngine {
  init(container: HTMLElement): Promise<void>;
  resize(width: number, height: number): void;
  applyTheme(theme: ThemeDef): void;
  setChamberGeometry(chamber: ChamberDef): void;
  screenToArena(clientX: number, clientY: number): Vec2 | null;
  arenaToScreen(x: number, y: number): Vec2;
  spawnBurstParticles(x: number, y: number, colorHex: string, count: number): void;
  render(data: RenderFrameData, dt: number): void;
  getQualityGovernor(): IQualityGovernor;
  dispose(): void;
}

export interface IAudioEngine {
  unlock(): void;
  applySettings(settings: AudioSettings): void;
  playMusic(trackId: AudioTrackId): void;
  setTension(tension01: number): void;
  playSfx(sfxId: SfxId, pitchScale?: number, gainScale?: number): void;
  playVo(voId: VoId): void;
  setDragHum(active: boolean, speed01: number, thicknessNm: number): void;
  dispose(): void;
}

export interface IGameController {
  start(): Promise<void>;
  getSave(): SaveData;
  getHud(): HudSnapshot;
  getCallouts(): FloatingCallout[];
  startCampaignChamber(chamberId: ChamberId): void;
  startEndless(): void;
  startDaily(): void;
  continueCampaign(): void;
  pause(): void;
  resume(): void;
  restartChamber(): void;
  returnToTitle(): void;
  openAtlas(): void;
  openAtelier(): void;
  openCodex(): void;
  openSettings(): void;
  pickReagent(reagentId: ReagentId): void;
  selectTheme(themeId: ThemeId): boolean;
  updateAudioSettings(partial: Partial<AudioSettings>): void;
  setQualityPreference(pref: 'auto' | QualityTier): void;
  setHapticsEnabled(enabled: boolean): void;
  getMode(): GameMode;
}
