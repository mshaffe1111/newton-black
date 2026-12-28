import { ACTS, BOSSES, CHAMBERS, REAGENTS, THEMES, getReagentById } from '../contracts/catalog';
import type { ActId, ChamberId, GamePhase, HudSnapshot, QualityTier, ReagentId, ThemeId } from '../contracts/types';
import type { GameController } from '../game/GameController';
import { detectActiveSynergies } from '../sim/reagentMath';
import {
  APERTURE_PLAY_RING_SVG,
  CREST_SVG_NEWTON_BLACK,
  GESTURE_SVG_DRAG,
  GESTURE_SVG_LOOP,
  GESTURE_SVG_PEARL,
  GESTURE_SVG_STITCH,
  ICON_CHECK,
  ICON_PLAY_CHEVRON,
  ICON_PRISM_ESSENCE,
  MICRO_SVG_DRAG,
  MICRO_SVG_LOOP,
  MICRO_SVG_POP,
  MICRO_SVG_SLASH,
  MICRO_SVG_TAP,
  STAR_BURST_SVG,
  THEME_SHORT_LABELS,
  renderBossSvg,
  renderFrameShapeSvg,
  renderReagentSvg,
} from './alchemicalSvg';

const ICON_SOUND_ON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>`;
const ICON_SOUND_OFF = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`;
const ICON_SETTINGS = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c0 .66.39 1.26 1 1.51.2.09.42.14.65.14H21a2 2 0 1 1 0 4h-.09c-.66 0-1.26.39-1.51 1z"/></svg>`;
const ICON_GUIDE = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path d="M9.4 9.3a2.8 2.8 0 0 1 5.2 1.3c0 1.9-2.6 2.4-2.6 4.2"/><circle cx="12" cy="17.8" r="0.8" fill="currentColor"/></svg>`;
const ICON_UPDATE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 0 1-15.4 6.3"/><path d="M3 12a9 9 0 0 1 15.4-6.3"/><polyline points="17 2 19 6 15 6"/><polyline points="7 22 5 18 9 18"/></svg>`;
const ICON_PAUSE = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>`;
const ICON_CAMERA_SNAP = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2.1l1.2-2h4.4l1.2 2h2.1A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.4"/><circle cx="17.2" cy="9.2" r="0.7" fill="currentColor" stroke="none"/></svg>`;
const ICON_MINI_STAR = `<svg class="hud-mini-star-svg" viewBox="0 0 16 16" aria-hidden="true"><polygon points="8,1.3 9.9,5.5 14.5,6.1 11.1,9.2 12,13.8 8,11.5 4,13.8 4.9,9.2 1.5,6.1 6.1,5.5"/></svg>`;

interface OnboardingGuideOverlay {
  step: number;
  totalSteps: number;
  kicker: string;
  instruction: string;
  gestureType: 'drag' | 'watch' | 'swipe' | 'circle' | 'tap';
  from: { x: number; y: number };
  to: { x: number; y: number };
  radius?: number;
}

type ExtendedController = GameController & {
  startZen?: (actIndex?: number) => void;
  setZenAct?: (actIndex: number) => void;
  clearZen?: () => void;
  setZenAmbient?: (enabled: boolean) => void;
  isZenAmbient?: () => boolean;
  snapPostcard?: () => void;
  openRelics?: (bossIdx?: number) => void;
  setRelicPreview?: (bossIdx: number | null) => void;
  orbitRelic?: (dx: number, dy: number) => void;
  setGyroEnabled?: (enabled: boolean) => void;
  isGyroEnabled?: () => boolean;
  startTutorial?: () => void;
};

type ExtendedHudSnapshot = HudSnapshot & {
  actIndex?: number;
  rimShields?: number;
  maxRimShields?: number;
  resonance?: number;
  feverProgress?: number;
  overdriveActive?: boolean;
  zoneActive?: boolean;
  cascadeMultiplier?: number;
  multiplier?: number;
  clutchWelds?: number;
  clutchWeldsTotal?: number;
  chainBloom?: number;
  activeSynergies?: string[];
  bossPhaseBanner?: string;
  dailyTwistLabel?: string;
  dailyBestScore?: number;
  dailyNewBest?: boolean;
  isZenMode?: boolean;
  zenAmbient?: boolean;
  relicPreviewBoss?: number | null;
  gyroEnabled?: boolean;
  enemiesAlive?: number;
  bubbles?: unknown[];
  liveStars?: number;
  nextStarScore?: number;
  newlyUnlockedRelicBoss?: number | null;
  onboardingGuide?: OnboardingGuideOverlay | null;
  defeatTip?: string;
};

interface BossRelicMeta {
  index: number;
  bossId: keyof typeof BOSSES;
  chamberId: ChamberId;
  shortLabel: string;
  actRoman: string;
  lore: string;
}

const BOSS_RELICS: BossRelicMeta[] = [
  {
    index: 0,
    bossId: 'boss_broodmother',
    chamberId: 'c1_5',
    shortLabel: 'Brood',
    actRoman: 'I',
    lore: 'Forged from spun Venetian mercury and crimson cabochon glass. Its silk needles drink thin film until only silence remains.',
  },
  {
    index: 1,
    bossId: 'boss_helios',
    chamberId: 'c2_5',
    shortLabel: 'Helios',
    actRoman: 'II',
    lore: 'An orbiting brass astrolabe tuned to monsoon lightning. Each lens ring bends stormlight into twin caustic blades.',
  },
  {
    index: 2,
    bossId: 'boss_lung',
    chamberId: 'c3_5',
    shortLabel: 'Lung',
    actRoman: 'III',
    lore: 'A dual-chamber kiln turbine rescued from the arctic glassworks. One breath freezes the meniscus, the next boils it dry.',
  },
  {
    index: 3,
    bossId: 'boss_sovereign',
    chamberId: 'c4_5',
    shortLabel: 'Rival',
    actRoman: 'IV',
    lore: 'Twin mirror-obsidian blades balanced on a hyperbolic saddle. It copies every stylus curve and dares you to out-carve it.',
  },
  {
    index: 4,
    bossId: 'boss_absolute_zero',
    chamberId: 'c5_5',
    shortLabel: 'Zero',
    actRoman: 'V',
    lore: 'The final limit of destructive interference at zero nanometers. A velvet void ringed by relativistic white-gold fire.',
  },
];

interface OnboardingStepSpec {
  badge: string;
  headline: string;
  hint: string;
  icon: string;
}

const ONBOARDING_STEPS: Record<0 | 1 | 2 | 3 | 4, OnboardingStepSpec> = {
  0: {
    badge: 'STEP 1 OF 5 · OPEN A TRAP',
    headline: 'OPEN A TRAP',
    hint: 'Drag slowly across the glowing line to open a dark trap hole.',
    icon: MICRO_SVG_DRAG,
  },
  1: {
    badge: 'STEP 2 OF 5 · SHRED THE ENEMY',
    headline: 'SHRED THE ENEMY',
    hint: 'Open holes are your traps! Watch it shred the enemy.',
    icon: MICRO_SVG_POP,
  },
  2: {
    badge: 'STEP 3 OF 5 · CLOSE THE HOLE',
    headline: 'CLOSE THE HOLE',
    hint: 'Swipe FAST across an open hole to close it BEFORE it hits the outer ring.',
    icon: MICRO_SVG_SLASH,
  },
  3: {
    badge: 'STEP 4 OF 5 · BUBBLE TRAP',
    headline: 'BUBBLE TRAP',
    hint: 'Draw a CIRCLE around enemies to lift a 3D bubble, then TAP the bubble to pop!',
    icon: MICRO_SVG_LOOP,
  },
  4: {
    badge: 'STEP 5 OF 5 · BLAST & REPAIR',
    headline: 'BLAST & REPAIR',
    hint: 'TAP anywhere to fire a Blast Orb (bottom). It pushes enemies back and repairs danger!',
    icon: MICRO_SVG_TAP,
  },
};

function iconForGestureType(kind: OnboardingGuideOverlay['gestureType']): string {
  switch (kind) {
    case 'drag':
      return MICRO_SVG_DRAG;
    case 'watch':
      return MICRO_SVG_POP;
    case 'swipe':
      return MICRO_SVG_SLASH;
    case 'circle':
      return MICRO_SVG_LOOP;
    case 'tap':
      return MICRO_SVG_TAP;
  }
}

interface ActWorldTheme {
  roman: string;
  worldName: string;
  shortName: string;
  mechanicBadge: string;
  shortMechanic: string;
  subtitle: string;
  swatchGradient: string;
  accent: string;
}

const ACT_WORLD_THEMES: Record<ActId, ActWorldTheme> = {
  act_1_copper: {
    roman: 'I',
    worldName: 'Solar Conservatory',
    shortName: 'SOLAR',
    mechanicBadge: 'SUNBEAM FOCAL SPOT',
    shortMechanic: 'Trap inside sunbeams for 2× scorch',
    subtitle: 'Sunlit Venetian glass cathedral. Trap inside sunbeams for 2× scorch.',
    swatchGradient: 'linear-gradient(135deg, #2d95b0 0%, #f4cd7e 100%)',
    accent: '#f5cf80',
  },
  act_2_prismatic: {
    roman: 'II',
    worldName: 'Monsoon Observatory',
    shortName: 'MONSOON',
    mechanicBadge: 'THUNDER RAIN RINGS',
    shortMechanic: 'Slash rain rings for thunder arcs',
    subtitle: 'Indigo twilight rain courtyard. Slash rain rings to trigger thunder waves.',
    swatchGradient: 'linear-gradient(135deg, #25418e 0%, #eb8a48 100%)',
    accent: '#82b6ff',
  },
  act_3_cryoglass: {
    roman: 'III',
    worldName: 'Borealis Sanctuary',
    shortName: 'BOREALIS',
    mechanicBadge: 'CRYO-FREEZE SHATTER',
    shortMechanic: 'Seal holes to freeze, slash to shatter',
    subtitle: 'Glacial crystal ice cathedral. Seal holes to freeze foes, then shatter them.',
    swatchGradient: 'linear-gradient(135deg, #1d5799 0%, #44f0ce 100%)',
    accent: '#52f0d4',
  },
  act_4_catenoid: {
    roman: 'IV',
    worldName: 'Vermilion Mirage',
    shortName: 'MIRAGE',
    mechanicBadge: 'DESERT GIMBAL WINDS',
    shortMechanic: 'Ride wind-tilted saddles into chains',
    subtitle: 'Sunset sandstone aqueducts. Ride wind-tilted saddles into multi-shreds.',
    swatchGradient: 'linear-gradient(135deg, #d95d54 0%, #f7bc88 100%)',
    accent: '#ff96a8',
  },
  act_5_obsidian: {
    roman: 'V',
    worldName: 'Solar Eclipse',
    shortName: 'ECLIPSE',
    mechanicBadge: 'EVENT HORIZON SPIRAL',
    shortMechanic: 'Curve orbital swarms into Double Closes',
    subtitle: 'Obsidian corona singularity. Curve orbital swarms into Double Closes.',
    swatchGradient: 'linear-gradient(135deg, #14192b 0%, #f8edd6 100%)',
    accent: '#f4e8ce',
  },
};

const ACT_IDS_BY_NUMBER: Record<number, ActId> = {
  1: 'act_1_copper',
  2: 'act_2_prismatic',
  3: 'act_3_cryoglass',
  4: 'act_4_catenoid',
  5: 'act_5_obsidian',
};

const DAILY_TWIST_FALLBACKS: Record<number, string> = {
  1: 'SOLAR BLITZ',
  2: 'MONSOON TEMPEST',
  3: 'BOREALIS GLASS',
  4: 'MIRAGE GALE',
  5: 'ECLIPSE ABYSS',
};

function getWorldThemeForHud(hud: ExtendedHudSnapshot): ActWorldTheme {
  const actNum = hud.actIndex ?? hud.act.number;
  const actId = ACT_IDS_BY_NUMBER[actNum] ?? hud.act.id;
  return ACT_WORLD_THEMES[actId] ?? ACT_WORLD_THEMES.act_1_copper;
}

function findUnlockedSynergyLabel(candidate: ReagentId, owned: ReagentId[]): string | null {
  if (owned.length === 0) return null;
  const before = new Set(detectActiveSynergies(owned).map((s) => s.id));
  const after = detectActiveSynergies([...owned, candidate]);
  const newlyUnlocked = after.find((s) => !before.has(s.id));
  if (!newlyUnlocked) return null;
  return newlyUnlocked.name.split(' ')[0];
}

const THEME_CRAFT_TAGLINES: Record<ThemeId, string> = {
  theme_copper_atelier: 'Brushed copper bezel over dark obsidian slate.',
  theme_murano_glass: 'Cobalt blown-glass rim with bright oceanic refraction.',
  theme_kyoto_kintsugi: 'Black lacquer bezel inlaid with warm gold seams.',
  theme_obsidian_observatory: 'Blackened platinum housing with cool silver reflections.',
};

const REAGENT_SPECIMEN_COPY: Record<ReagentId, { badge: string; copy: string }> = {
  reagent_cryo_glycerin: { badge: '−35% EXPAND', copy: 'Holes expand slower, giving wider trap and close windows.' },
  reagent_tesla_filament: { badge: 'ARC CLOSE', copy: 'Closing a hole discharges a chain arc into nearby foes.' },
  reagent_bipolar_surfactant: { badge: 'DOUBLE WAVE', copy: 'Every Blast Orb tap fires a second rebound shockwave.' },
  reagent_mercury_crests: { badge: '2× FORCE', copy: 'Dragged Gold waves slam enemies back with double force.' },
  reagent_solar_caustic: { badge: 'CREST BURN', copy: 'Thick Gold and Magenta ridges scorch enemies crossing them.' },
  reagent_prism_split: { badge: '3× RICOCHET', copy: 'Blast waves launch 3 bouncing mini-orbs off thick crests.' },
  reagent_magnetic_pins: { badge: 'PULL PINS', copy: 'Chamber pins pull nearby enemies inward toward your traps.' },
  reagent_harmonic_echo: { badge: '+50% CHAIN', copy: 'Chain shred multipliers climb 50% faster per kill.' },
  reagent_silver_armor: { badge: '−40% DRAIN', copy: 'Thin silver areas resist enemy draining by 40%.' },
  reagent_void_siphon: { badge: '+45% ORB', copy: 'Every shredded enemy refills nearly half a Blast Orb.' },
  reagent_copper_resonance: { badge: '+45% SWIPE', copy: 'Hole-closing swipes connect from 45% wider sweep angles.' },
  reagent_capillary_surge: { badge: '+0.6S LURE', copy: 'Extends violet pre-pop warning for cleaner enemy lures.' },
  reagent_volatile_dew: { badge: 'STUN BLAST', copy: 'Sweeping Gold Drops triggers a shock burst that stuns nearby foes.' },
  reagent_obsidian_edge: { badge: '+35% CARVE', copy: 'Drags open dark trap pockets 35% faster.' },
  reagent_amber_viscosity: { badge: '−35% SPEED', copy: 'Thick emerald liquid slows chasing enemies 35% harder.' },
  reagent_needle_stitch: { badge: 'DEEP REPAIR', copy: 'Closing a hole floods the zone with thick safe liquid.' },
  reagent_refraction_lens: { badge: '+35% WAVE', copy: 'Blast shockwaves expand 35% wider across the chamber.' },
  reagent_pearl_cascade: { badge: '+1 ORB', copy: 'Adds +1 maximum Blast Orb slot and faster shred recharge.' },
  reagent_meniscus_shield: { badge: '+1 LIFE SHIELD', copy: 'Saves you from one extra hole hitting the outer ring.' },
  reagent_quantum_rim: { badge: '+40% SHRED', copy: 'Expanding hole edges shred enemies in a 40% wider ring.' },
  reagent_thermal_balance: { badge: 'VENT SHIELD', copy: 'Negates molten drain and boosts wave power near vents.' },
  reagent_gilded_wake: { badge: 'DROP MAGNET', copy: 'Gold crests pull Gold Drops into your path for +35% score.' },
  reagent_catenoid_flux: { badge: '+45% BOSS', copy: 'Trap pops deal 45% more shatter damage to Boss cores.' },
  reagent_zero_point: { badge: 'FREE WAVE', copy: 'Closing a large hole fires a free shockwave and arc.' },
};

function plainEnglishGuideText(text: string): string {
  return text
    .replace(/\bBipolar Surfactant\b/gi, 'Double Shockwave')
    .replace(/\bSurfactant Pearl\b/gi, 'Blast Orb')
    .replace(/\bSurfactant\b/gi, 'Shockwave')
    .replace(/\bPearl Reservoir\b/gi, 'Extra Blast Orb')
    .replace(/\bPearl\b/gi, 'Blast Orb')
    .replace(/\bGilded Suture\b/gi, 'Golden Repair')
    .replace(/\bDouble Sutures\b/gi, 'Double Closes')
    .replace(/\bSuture\b/gi, 'Close')
    .replace(/\bRim Rebound\b/gi, 'Life Shield')
    .replace(/\bMeniscus Safeguard\b/gi, 'Ring Safeguard')
    .replace(/\bFrenzied Meniscus Feed\b/gi, 'Frenzied Feeding')
    .replace(/\bMeniscus\b/gi, 'Liquid Edge')
    .replace(/\bThe Capillary Broodmother\b/gi, 'The Broodmother')
    .replace(/\bCapillary Webbing\b/gi, 'Silk Webbing')
    .replace(/\bCapillary Surge\b/gi, 'Longer Warning')
    .replace(/\bCapillary\b/gi, 'Surface');
}

const TIER_SHORT_LABELS: Record<'auto' | QualityTier, string> = {
  auto: 'AUTO',
  ultra: 'ULTRA',
  high: 'HIGH',
  medium: 'MED',
  low: 'LOW',
};

const PRIORITY_CALLOUT_RE = /PHASE|BREAK|OVERDRIVE|PRISM ZONE|ZONE|CHAIN CAGE|PRISM CAGE|AIR SUTURE|CAGE|SILK SEVERED|MIMIC SPRUNG|SOLAR DEFLECT|DUEL PARRY|ECLIPSE FRACTURE|BROOD CRUSH|THERMAL QUENCH|HOLE HIT RING|LIVES LEFT|TRAP OPEN|TRAP POP|ENEMY SHREDDED|HOLE CLOSED|BUBBLE LIFTED|BUBBLE POPPED|READY!|SYNERGY|OVERLOAD|HARMONY|GRAVITY WELL|AEGIS ALCHEMY|CLUTCH|BRINK|COUNTER-SLICE|SUTURE|SCORCH|THUNDER|CRYO|SHATTER|SYMPHONIC|CRESCENDO|TRANSCEND|SOVEREIGN|32×|×32|SHIELD|SAVED|SURGE/i;

function getCalloutBannerTone(text: string): string {
  if (/ECLIPSE FRACTURE/i.test(text)) return 'eclipse';
  if (/DUEL PARRY/i.test(text)) return 'duel';
  if (/SOLAR DEFLECT|SCORCH/i.test(text)) return 'solar';
  if (/BROOD CRUSH/i.test(text)) return 'brood';
  if (/THERMAL QUENCH/i.test(text)) return 'thermal';
  if (/MIMIC SPRUNG/i.test(text)) return 'mimic';
  if (/SILK SEVERED/i.test(text)) return 'silk';
  if (/CHAIN CAGE|PRISM CAGE|AIR SUTURE|CAGE/i.test(text)) return 'prism';
  return 'default';
}

const LASSO_HINT_STORAGE_KEY = 'newton-black:lasso-hint-seen';

function formatClock(sec: number): string {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export class UIManager {
  private root: HTMLElement;
  private controller: GameController;
  private screenContainer: HTMLDivElement;
  private calloutContainer: HTMLDivElement;
  private calloutPool: HTMLDivElement[] = [];

  private renderedPhase: GamePhase | null = null;
  private renderedZenMode = false;
  private lastEntryVeilKey = '';
  private lastBossPhaseKey = '';
  private bossPhaseBannerUntil = 0;
  private selectedAtlasAct: ActId = 'act_1_copper';
  private atelierTab: 'themes' | 'relics' = 'themes';
  private selectedRelicIndex = 0;
  private relicSpun = false;
  private zenTouched = false;
  private zenAmbient = true;
  private lassoHintDismissed = false;
  private lassoHintStartedAt = 0;
  private updateStatusText = '';
  private checkingUpdates = false;
  private titleTouched = false;
  private titleTouchCleanup: (() => void) | null = null;
  private relicDragCleanup: (() => void) | null = null;
  private unsubscribe: (() => void) | null = null;

  // Cached live HUD DOM references for smooth 60fps in-place updates
  private hudRefs: {
    shell: HTMLElement | null;
    vignette: HTMLElement | null;
    prismBloom: HTMLElement | null;
    veilSlot: HTMLElement | null;
    bossPhaseSlot: HTMLElement | null;
    chamberLabel: HTMLElement | null;
    scoreValue: HTMLElement | null;
    chainBadge: HTMLElement | null;
    liveStars: HTMLElement | null;
    reagentStrip: HTMLElement | null;
    timerReadout: HTMLElement | null;
    resonanceFill: HTMLElement | null;
    zoneBadge: HTMLElement | null;
    rimPips: HTMLElement | null;
    bossWrap: HTMLElement | null;
    bossName: HTMLElement | null;
    bossHpText: HTMLElement | null;
    bossFill: HTMLElement | null;
    bossPhase: HTMLElement | null;
    onboardingBanner: HTMLElement | null;
    onboardingIcon: HTMLElement | null;
    onboardingStep: HTMLElement | null;
    onboardingDots: HTMLElement | null;
    onboardingTitle: HTMLElement | null;
    onboardingHint: HTMLElement | null;
    onboardingProgress: HTMLElement | null;
    lassoWhisper: HTMLElement | null;
    pearlRow: HTMLElement | null;
    pearlCue: HTMLElement | null;
    muteBtn: HTMLElement | null;
  } = {
    shell: null,
    vignette: null,
    prismBloom: null,
    veilSlot: null,
    bossPhaseSlot: null,
    chamberLabel: null,
    scoreValue: null,
    chainBadge: null,
    liveStars: null,
    reagentStrip: null,
    timerReadout: null,
    resonanceFill: null,
    zoneBadge: null,
    rimPips: null,
    bossWrap: null,
    bossName: null,
    bossHpText: null,
    bossFill: null,
    bossPhase: null,
    onboardingBanner: null,
    onboardingIcon: null,
    onboardingStep: null,
    onboardingDots: null,
    onboardingTitle: null,
    onboardingHint: null,
    onboardingProgress: null,
    lassoWhisper: null,
    pearlRow: null,
    pearlCue: null,
    muteBtn: null,
  };

  constructor(root: HTMLElement, controller: GameController) {
    this.root = root;
    this.controller = controller;
    try {
      this.lassoHintDismissed = window.localStorage.getItem(LASSO_HINT_STORAGE_KEY) === '1';
    } catch {
      this.lassoHintDismissed = false;
    }
    this.root.innerHTML = '';

    this.screenContainer = document.createElement('div');
    this.screenContainer.style.cssText = 'position:absolute;inset:0;pointer-events:none;';

    this.calloutContainer = document.createElement('div');
    this.calloutContainer.className = 'callout-layer';

    this.root.appendChild(this.screenContainer);
    this.root.appendChild(this.calloutContainer);

    for (let i = 0; i < 16; i++) {
      const el = document.createElement('div');
      el.className = 'world-callout';
      el.style.display = 'none';
      this.calloutContainer.appendChild(el);
      this.calloutPool.push(el);
    }

    this.unsubscribe = this.controller.onHudChange(() => this.sync());
    this.sync();
  }

  sync(): void {
    const hud = this.controller.getHud() as ExtendedHudSnapshot;
    const isZen = Boolean(hud.isZenMode);
    if (hud.phase === 'playing' && this.renderedPhase === 'playing' && isZen === this.renderedZenMode) {
      this.updateLiveHud(hud);
      return;
    }

    if (this.titleTouchCleanup) {
      this.titleTouchCleanup();
      this.titleTouchCleanup = null;
    }
    if (this.relicDragCleanup) {
      this.relicDragCleanup();
      this.relicDragCleanup = null;
    }

    if (hud.phase === 'title' || hud.phase === 'victory' || hud.phase === 'defeat' || hud.phase === 'reagent_draft') {
      this.lastEntryVeilKey = '';
      this.lastBossPhaseKey = '';
      this.bossPhaseBannerUntil = 0;
    }

    this.renderedPhase = hud.phase;
    this.renderedZenMode = isZen;
    switch (hud.phase) {
      case 'title':
        this.renderTitleScreen(hud);
        break;
      case 'playing':
        if (isZen) {
          this.renderZenHud(hud);
        } else {
          this.renderPlayingHud(hud);
          this.updateLiveHud(hud);
        }
        break;
      case 'atlas':
        this.renderAtlas(hud);
        break;
      case 'reagent_draft':
        this.renderReagentDraft(hud);
        break;
      case 'codex':
        this.renderCodex();
        break;
      case 'atelier':
        this.renderAtelier(hud);
        break;
      case 'settings':
        this.renderSettings(hud);
        break;
      case 'paused':
        this.renderPause(hud);
        break;
      case 'victory':
        this.renderVictory(hud);
        break;
      case 'defeat':
        this.renderDefeat(hud);
        break;
    }
  }

  updateCalloutsOverlay(): void {
    const hud = this.controller.getHud();
    if (hud.phase !== 'playing') {
      for (const el of this.calloutPool) {
        if (el.style.display !== 'none') el.style.display = 'none';
      }
      return;
    }

    const callouts = this.controller.getCallouts();
    const renderer = this.controller.getRenderer();
    const placed: Array<{ x: number; y: number }> = [];
    const maxY = window.innerHeight - 94;
    const nowMs = performance.now();
    const cinemaActive = nowMs < this.bossPhaseBannerUntil;
    let cinemaClearY = 92;
    if (cinemaActive && this.hudRefs.bossPhaseSlot) {
      const cinemaEl = this.hudRefs.bossPhaseSlot.querySelector('.boss-phase-cinema-banner') as HTMLElement | null;
      if (cinemaEl) {
        const rect = cinemaEl.getBoundingClientRect();
        if (rect.height > 0) {
          cinemaClearY = Math.min(maxY - 24, Math.round(rect.bottom + 34));
        }
      }
    }

    for (let i = 0; i < this.calloutPool.length; i++) {
      const el = this.calloutPool[i];
      const item = callouts[i];
      if (!item) {
        if (el.style.display !== 'none') el.style.display = 'none';
        continue;
      }
      // Suppress redundant "PHASE II/III BREAK!" callout while the Boss Phase Cinema Banner is onscreen
      if (cinemaActive && /^PHASE\s+(II|III|2|3)\b/i.test(item.text)) {
        if (el.style.display !== 'none') el.style.display = 'none';
        continue;
      }
      const screen = renderer.arenaToScreen(item.x, item.y);
      const isBanner = PRIORITY_CALLOUT_RE.test(item.text);
      const fadeRatio = isBanner ? 0.14 : 0.42;
      const alpha = Math.min(1, item.life / Math.max(0.18, item.maxLife * fadeRatio));
      const scale = Math.min(1.1, item.scale);

      el.className = isBanner ? 'world-callout world-callout-banner' : 'world-callout';
      if (isBanner) {
        if (this.hudRefs.veilSlot && this.hudRefs.veilSlot.childElementCount > 0) {
          this.hudRefs.veilSlot.innerHTML = '';
        }
        const tone = getCalloutBannerTone(item.text);
        el.dataset.tone = tone;
        if (tone === 'prism' && !this.lassoHintDismissed) {
          this.markLassoHintSeen();
        }
      } else if (el.dataset.tone) {
        delete el.dataset.tone;
      }
      el.style.display = 'block';
      if (el.textContent !== item.text) {
        el.textContent = item.text;
      }

      // Hero banners always center cleanly; regular callouts clamp by real measured width
      const measuredHalfW = Math.max(58, (el.offsetWidth * scale) * 0.5 + 14);
      const clampedX = isBanner
        ? window.innerWidth * 0.5
        : Math.max(measuredHalfW, Math.min(window.innerWidth - measuredHalfW, screen.x));
      const minY = isBanner && cinemaActive ? cinemaClearY : 92;
      let clampedY = Math.max(minY, Math.min(maxY, screen.y));

      const minGapY = isBanner ? 50 : 40;
      for (let tries = 0; tries < 6; tries++) {
        const collides = placed.some((p) => Math.abs(p.x - clampedX) < 185 && Math.abs(p.y - clampedY) < minGapY);
        if (!collides) break;
        const dir = tries % 2 === 0 ? -1 : 1;
        const step = Math.floor(tries / 2) + 1;
        clampedY = Math.max(minY, Math.min(maxY, clampedY + dir * step * minGapY));
      }
      placed.push({ x: clampedX, y: clampedY });

      el.style.color = isBanner ? '#fffaf0' : item.color;
      el.style.borderColor = isBanner && el.dataset.tone === 'default' ? item.color : '';
      el.style.opacity = alpha.toFixed(2);
      el.style.transform = `translate3d(${Math.round(clampedX)}px, ${Math.round(clampedY)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(2)})`;
    }
  }

  private markLassoHintSeen(): void {
    this.lassoHintDismissed = true;
    this.lassoHintStartedAt = 0;
    if (this.hudRefs.lassoWhisper) {
      this.hudRefs.lassoWhisper.style.display = 'none';
      this.hudRefs.lassoWhisper.classList.remove('fading');
    }
    try {
      window.localStorage.setItem(LASSO_HINT_STORAGE_KEY, '1');
    } catch {
      // ignore private storage restrictions
    }
  }

  // ---------- 1. EDITORIAL MONUMENTAL START SCREEN (ZERO SAAS WIDGETS) ----------

  private renderTitleScreen(hud: ExtendedHudSnapshot): void {
    const save = this.controller.getSave();
    const hasProgress = save.highestUnlockedIndex > 1 || Object.keys(save.chambers).length > 0;
    const targetChamber = CHAMBERS[Math.min(CHAMBERS.length - 1, Math.max(0, save.highestUnlockedIndex - 1))];
    const targetAct = ACTS.find((a) => a.id === targetChamber.actId) ?? ACTS[0];
    const primaryLabel = hasProgress ? 'RESUME' : 'PLAY';
    const progressCaption = hasProgress
      ? `ACT ${targetAct.number}-${targetChamber.chamberInAct} · ${targetChamber.name.toUpperCase()}`
      : 'TOUCH THE FILM';

    const essenceHtml =
      save.essences > 0
        ? `<div class="title-essence-whisper" aria-label="Essence Balance">${ICON_PRISM_ESSENCE}<span class="tabular-num">${save.essences.toLocaleString()}</span></div>`
        : `<div class="title-essence-spacer" aria-hidden="true"></div>`;

    this.screenContainer.innerHTML = `
      <div class="title-stage">
        <div class="title-top-scrim" aria-hidden="true"></div>
        <div class="title-bottom-scrim" aria-hidden="true"></div>
        <div class="title-top-utilities">
          ${essenceHtml}
          <div class="utility-row">
            <button class="glyph-btn" data-action="codex" title="Field Guide" aria-label="Field Guide">${ICON_GUIDE}</button>
            <button class="glyph-btn" data-action="check-updates" title="Check for Updates" aria-label="Check for Updates">${ICON_UPDATE}</button>
            <button class="glyph-btn" data-action="toggle-mute" title="${hud.soundMuted ? 'Unmute Audio' : 'Mute Audio'}" aria-label="Toggle Sound">
              ${hud.soundMuted ? ICON_SOUND_OFF : ICON_SOUND_ON}
            </button>
            <button class="glyph-btn" data-action="settings" title="Settings" aria-label="Settings">${ICON_SETTINGS}</button>
          </div>
        </div>

        <div class="title-emblem-block">
          <h1 class="hero-wordmark">
            <span class="wordmark-light">NEWTON</span>
            <span class="wordmark-bold">BLACK</span>
          </h1>
          <div class="title-reticle">${CREST_SVG_NEWTON_BLACK}</div>
          <div class="title-verb-micro-row" aria-label="Controls: Drag to open a trap, Swipe to close a hole, Circle to bubble-trap enemies, Tap to blast and repair">
            <span class="verb-micro-item">${MICRO_SVG_DRAG}<span>DRAG = TRAP</span></span>
            <span class="verb-sep" aria-hidden="true">·</span>
            <span class="verb-micro-item">${MICRO_SVG_SLASH}<span>SWIPE = CLOSE</span></span>
            <span class="verb-sep" aria-hidden="true">·</span>
            <span class="verb-micro-item">${MICRO_SVG_LOOP}<span>CIRCLE = BUBBLE</span></span>
            <span class="verb-sep" aria-hidden="true">·</span>
            <span class="verb-micro-item">${MICRO_SVG_TAP}<span>TAP = BLAST</span></span>
          </div>
        </div>

        <div class="title-command-dock">
          <div class="title-touch-whisper ${!hasProgress && this.titleTouched ? 'touched' : ''}" data-role="touch-whisper">
            ${escapeHtml(progressCaption)}
          </div>

          <button class="aperture-seal-btn" data-action="continue" aria-label="${escapeHtml(primaryLabel)}">
            ${APERTURE_PLAY_RING_SVG}
            <span class="aperture-seal-core">
              ${ICON_PLAY_CHEVRON}
              <span class="aperture-seal-label">${escapeHtml(primaryLabel)}</span>
            </span>
          </button>

          <nav class="title-editorial-nav" aria-label="Game Modes">
            <button class="editorial-nav-link" data-action="atlas">CHAMBERS</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="endless">ENDLESS</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="daily">DAILY</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="zen">ZEN</button>
            <span class="editorial-nav-dot" aria-hidden="true">·</span>
            <button class="editorial-nav-link" data-action="atelier">ATELIER</button>
          </nav>

          <div class="update-whisper" data-role="update-whisper">${escapeHtml(this.updateStatusText)}</div>
        </div>
      </div>
    `;

    // Respond subtly when player swirls or taps the live 3D dome on Start Screen
    const webglMount = document.getElementById('webgl-mount');
    if (webglMount) {
      const onDomeTouch = () => {
        this.titleTouched = true;
        const whisper = this.screenContainer.querySelector('[data-role="touch-whisper"]');
        if (whisper) whisper.classList.add('touched');
      };
      webglMount.addEventListener('pointerdown', onDomeTouch, { passive: true });
      this.titleTouchCleanup = () => webglMount.removeEventListener('pointerdown', onDomeTouch);
    }

    this.bindAction('continue', () => this.controller.continueCampaign());
    this.bindAction('atlas', () => this.controller.openAtlas());
    this.bindAction('endless', () => this.controller.startEndless());
    this.bindAction('daily', () => this.controller.startDaily());
    this.bindAction('zen', () => {
      const extCtrl = this.controller as ExtendedController;
      if (extCtrl.startZen) extCtrl.startZen(1);
      else this.controller.continueCampaign();
    });
    this.bindAction('atelier', () => {
      this.atelierTab = 'themes';
      this.controller.openAtelier();
    });
    this.bindAction('codex', () => this.controller.openCodex());
    this.bindAction('settings', () => this.controller.openSettings());
    this.bindAction('toggle-mute', () => {
      const muted = !this.controller.getSave().audio.muted;
      this.controller.updateAudioSettings({ muted });
      this.renderTitleScreen(this.controller.getHud() as ExtendedHudSnapshot);
    });
    this.bindAction('check-updates', () => {
      void this.runUpdateCheck();
    });
  }

  private async runUpdateCheck(): Promise<void> {
    if (this.checkingUpdates) return;
    this.checkingUpdates = true;
    this.updateStatusText = 'Checking build manifest…';
    const whisper = this.screenContainer.querySelector('[data-role="update-whisper"]');
    if (whisper) whisper.textContent = this.updateStatusText;

    const result = await this.controller.checkForUpdates();
    this.updateStatusText = result.message;
    this.checkingUpdates = false;
    const whisperAfter = this.screenContainer.querySelector('[data-role="update-whisper"]');
    if (whisperAfter) whisperAfter.textContent = this.updateStatusText;
  }

  // ---------- 2. PRECISION GAMEPLAY HUD ----------

  private buildEntryVeilMarkup(hud: ExtendedHudSnapshot): string {
    const actNum = hud.actIndex ?? hud.act.number;
    const world = getWorldThemeForHud(hud);
    const twistName = hud.dailyTwistLabel ?? DAILY_TWIST_FALLBACKS[actNum] ?? world.mechanicBadge;
    const veilKicker =
      hud.mode === 'endless'
        ? `WAVE ${hud.endlessWave} · ACT ${world.roman}`
        : hud.mode === 'daily'
          ? `DAILY · ${twistName.toUpperCase()}`
          : `ACT ${world.roman} · ${hud.chamber.name.toUpperCase()}`;
    const veilSub =
      hud.mode === 'daily'
        ? `${world.mechanicBadge} · ${twistName.toUpperCase()}`
        : world.mechanicBadge;

    return `
      <div class="world-entry-veil" style="--world-grad:${world.swatchGradient};--world-accent:${world.accent}" aria-hidden="true">
        <div class="veil-kicker">${escapeHtml(veilKicker)}</div>
        <div class="veil-title">${escapeHtml(world.worldName.toUpperCase())}</div>
        <div class="veil-rule"></div>
        <div class="veil-mechanic">${escapeHtml(veilSub)}</div>
      </div>
    `;
  }

  private renderPlayingHud(hud: ExtendedHudSnapshot): void {
    const actNum = hud.actIndex ?? hud.act.number;
    const isOnboarding = Boolean(hud.onboardingGuide || hud.onboarding?.active);
    const veilKey = `${hud.mode}|${actNum}|${hud.chamber.id}|${hud.endlessWave}`;
    const showEntryVeil = !isOnboarding && veilKey !== this.lastEntryVeilKey;
    if (showEntryVeil || isOnboarding) {
      this.lastEntryVeilKey = veilKey;
    }

    this.screenContainer.innerHTML = `
      <div class="rim-danger-vignette" data-ref="vignette"></div>
      <div class="prism-bloom-vignette" data-ref="prismBloom"></div>
      <div class="veil-slot" data-ref="veilSlot">${showEntryVeil ? this.buildEntryVeilMarkup(hud) : ''}</div>
      <div class="boss-phase-slot" data-ref="bossPhaseSlot"></div>
      <div class="hud-shell" data-ref="shell" data-act="${actNum}">
        <div class="hud-top-scrim" aria-hidden="true"></div>

        <div class="hud-top-zone">
          <div class="hud-top">
            <div class="hud-score-cluster">
              <div class="hud-chamber-label" data-ref="chamberLabel"></div>
              <div class="hud-score-row">
                <div class="hud-score-value tabular-num" data-ref="scoreValue">0</div>
                <div class="hud-chain-badge tabular-num" data-ref="chainBadge" style="display:none"></div>
              </div>
              <div class="hud-live-stars" data-ref="liveStars" style="display:none" aria-label="Live Chamber Mastery Stars"></div>
            </div>

            <div class="hud-center-cluster">
              <div class="hud-timer-readout tabular-num" data-ref="timerReadout">
                <span data-role="timerText">1:05</span>
                <span class="hud-resonance-track" aria-hidden="true">
                  <span class="hud-resonance-fill" data-ref="resonanceFill" style="width:0%"></span>
                </span>
              </div>
              <div class="hud-zone-badge" data-ref="zoneBadge" style="display:none">PRISM ZONE</div>
              <div class="hud-rim-pips" data-ref="rimPips" aria-label="Lives Remaining">
                <span class="rim-pip lit"></span>
                <span class="rim-pip lit"></span>
                <span class="rim-pip lit"></span>
                <span class="rim-lives-label tabular-num">3 LIVES</span>
              </div>
            </div>

            <div class="hud-right-utilities">
              <button class="glyph-btn hud-util-btn" data-action="hud-mute" data-ref="muteBtn" aria-label="Toggle Mute">
                ${hud.soundMuted ? ICON_SOUND_OFF : ICON_SOUND_ON}
              </button>
              <button class="glyph-btn hud-util-btn" data-action="hud-pause" aria-label="Pause">${ICON_PAUSE}</button>
            </div>
          </div>

          <div class="onboarding-header" data-ref="onboardingBanner" style="display:none">
            <div class="onboarding-icon-well" data-ref="onboardingIcon"></div>
            <div class="onboarding-copy">
              <div class="onboarding-headline-row">
                <span class="onboarding-kicker" data-ref="onboardingTitle"></span>
                <span class="onboarding-dots" data-ref="onboardingDots" aria-hidden="true"></span>
              </div>
              <p class="onboarding-hint" data-ref="onboardingHint"></p>
            </div>
            <button class="onboarding-skip" data-action="skip-onboarding" aria-label="Skip Tutorial">SKIP</button>
            <div class="onboarding-progress-track" aria-hidden="true">
              <div class="onboarding-progress-fill" data-ref="onboardingProgress" style="width:0%"></div>
            </div>
          </div>

          <div class="hud-boss-bar-wrap" data-ref="bossWrap" style="display:none">
            <div class="hud-boss-head">
              <div class="hud-boss-name" data-ref="bossName"></div>
              <div class="hud-boss-hp tabular-num" data-ref="bossHpText"></div>
            </div>
            <div class="hud-boss-track">
              <div class="hud-boss-fill" data-ref="bossFill" style="width:100%"></div>
              <span class="hud-boss-tick" style="left:33.3%"></span>
              <span class="hud-boss-tick" style="left:66.6%"></span>
            </div>
            <div class="hud-boss-phase" data-ref="bossPhase"></div>
          </div>

          <div class="hud-reagent-strip" data-ref="reagentStrip"></div>
        </div>

        <div class="hud-bottom">
          <div class="hud-lasso-whisper" data-ref="lassoWhisper" style="display:none" aria-hidden="true">
            <span class="hud-lasso-icon">${MICRO_SVG_LOOP}</span>
            <span class="hud-lasso-text">DRAW A CIRCLE AROUND ENEMIES TO BUBBLE-TRAP THEM</span>
          </div>
          <div class="hud-pearl-dock">
            <div class="pearl-tray">
              <div class="pearl-orbs-row" data-ref="pearlRow"></div>
              <span class="hud-pearl-cue" data-ref="pearlCue">TAP · BLAST &amp; REPAIR</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const q = (ref: string) => this.screenContainer.querySelector(`[data-ref="${ref}"]`) as HTMLElement | null;
    this.hudRefs = {
      shell: q('shell'),
      vignette: q('vignette'),
      prismBloom: q('prismBloom'),
      veilSlot: q('veilSlot'),
      bossPhaseSlot: q('bossPhaseSlot'),
      chamberLabel: q('chamberLabel'),
      scoreValue: q('scoreValue'),
      chainBadge: q('chainBadge'),
      liveStars: q('liveStars'),
      reagentStrip: q('reagentStrip'),
      timerReadout: this.screenContainer.querySelector('[data-role="timerText"]') as HTMLElement | null,
      resonanceFill: q('resonanceFill'),
      zoneBadge: q('zoneBadge'),
      rimPips: q('rimPips'),
      bossWrap: q('bossWrap'),
      bossName: q('bossName'),
      bossHpText: q('bossHpText'),
      bossFill: q('bossFill'),
      bossPhase: q('bossPhase'),
      onboardingBanner: q('onboardingBanner'),
      onboardingIcon: q('onboardingIcon'),
      onboardingStep: q('onboardingStep'),
      onboardingDots: q('onboardingDots'),
      onboardingTitle: q('onboardingTitle'),
      onboardingHint: q('onboardingHint'),
      onboardingProgress: q('onboardingProgress'),
      lassoWhisper: q('lassoWhisper'),
      pearlRow: q('pearlRow'),
      pearlCue: q('pearlCue'),
      muteBtn: q('muteBtn'),
    };

    this.bindAction('hud-pause', () => this.controller.pause());
    this.bindAction('skip-onboarding', () => this.controller.skipOnboarding());
    this.bindAction('hud-mute', () => {
      const muted = !this.controller.getSave().audio.muted;
      this.controller.updateAudioSettings({ muted });
      if (this.hudRefs.muteBtn) {
        this.hudRefs.muteBtn.innerHTML = muted ? ICON_SOUND_OFF : ICON_SOUND_ON;
      }
    });
  }

  // ---------- 2B. ZEN OPTICAL SANDBOX FLOATING BAR ----------

  private renderZenHud(hud: ExtendedHudSnapshot): void {
    const activeActNum = hud.actIndex ?? hud.act.number;
    const world = getWorldThemeForHud(hud);
    const extCtrl = this.controller as ExtendedController;
    const ctrlAmbient = hud.zenAmbient ?? extCtrl.isZenAmbient?.();
    if (typeof ctrlAmbient === 'boolean') {
      this.zenAmbient = ctrlAmbient;
    }

    const worldButtonsHtml = ACTS.map((a) => {
      const w = ACT_WORLD_THEMES[a.id];
      const isSelected = a.number === activeActNum;
      return `
        <button
          class="zen-world-btn ${isSelected ? 'active' : ''}"
          style="--act-accent:${w.accent};--world-grad:${w.swatchGradient}"
          data-zen-act="${a.number}"
          aria-label="World ${w.roman}: ${w.worldName}"
        >
          <span class="zen-world-swatch" aria-hidden="true"></span>
          <span>${w.roman}</span>
        </button>
      `;
    }).join('');

    this.screenContainer.innerHTML = `
      <div class="zen-stage" data-act="${activeActNum}">
        <div class="zen-topbar">
          <div class="zen-title-cluster">
            <span class="zen-kicker">ZEN SANDBOX</span>
            <span class="zen-world-name">${escapeHtml(world.worldName)}</span>
          </div>
          <div class="utility-row">
            <button class="glyph-btn" data-action="zen-snap" title="Save 3D Postcard" aria-label="Save 3D Postcard">${ICON_CAMERA_SNAP}</button>
            <button class="glyph-btn" data-action="zen-mute" data-ref="muteBtn" aria-label="Toggle Mute">
              ${hud.soundMuted ? ICON_SOUND_OFF : ICON_SOUND_ON}
            </button>
            <button class="pill-btn pill-secondary pill-compact" data-action="zen-exit">EXIT</button>
          </div>
        </div>

        <div class="zen-bottom-dock">
          <div class="zen-whisper ${this.zenTouched ? 'touched' : ''}" data-role="zen-whisper">
            LOOP TO BLOW · TAP TO POP · SWIRL FOR HARP
          </div>
          <div class="zen-control-bar">
            <div class="zen-world-strip" role="tablist" aria-label="Zen Worlds">${worldButtonsHtml}</div>
            <div class="zen-control-actions">
              <button
                class="pill-btn pill-secondary zen-chimes-btn ${this.zenAmbient ? 'active' : ''}"
                data-action="zen-ambient"
                data-role="zen-ambient"
                aria-pressed="${this.zenAmbient ? 'true' : 'false'}"
                aria-label="Toggle Ambient Glass Harp Chimes"
              >
                <span class="zen-chimes-dot" aria-hidden="true"></span>
                <span>CHIMES</span>
              </button>
              <button class="pill-btn pill-secondary zen-clear-btn" data-action="zen-clear">CLEAR</button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.hudRefs.muteBtn = this.screenContainer.querySelector('[data-ref="muteBtn"]') as HTMLElement | null;

    const webglMount = document.getElementById('webgl-mount');
    if (webglMount) {
      const onZenTouch = () => {
        this.zenTouched = true;
        const w = this.screenContainer.querySelector('[data-role="zen-whisper"]');
        if (w) w.classList.add('touched');
      };
      webglMount.addEventListener('pointerdown', onZenTouch, { passive: true });
      this.titleTouchCleanup = () => webglMount.removeEventListener('pointerdown', onZenTouch);
    }

    this.screenContainer.querySelectorAll<HTMLElement>('[data-zen-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.zenAct);
        if (n >= 1 && n <= 5) {
          extCtrl.setZenAct?.(n);
          this.renderZenHud(this.controller.getHud() as ExtendedHudSnapshot);
        }
      });
    });

    this.bindAction('zen-ambient', () => {
      this.zenAmbient = !this.zenAmbient;
      extCtrl.setZenAmbient?.(this.zenAmbient);
      const btn = this.screenContainer.querySelector('[data-role="zen-ambient"]') as HTMLElement | null;
      if (btn) {
        btn.classList.toggle('active', this.zenAmbient);
        btn.setAttribute('aria-pressed', this.zenAmbient ? 'true' : 'false');
      }
    });
    this.bindAction('zen-snap', () => this.triggerSnapPostcard());
    this.bindAction('zen-clear', () => extCtrl.clearZen?.());
    this.bindAction('zen-exit', () => this.controller.returnToTitle());
    this.bindAction('zen-mute', () => {
      const muted = !this.controller.getSave().audio.muted;
      this.controller.updateAudioSettings({ muted });
      if (this.hudRefs.muteBtn) {
        this.hudRefs.muteBtn.innerHTML = muted ? ICON_SOUND_OFF : ICON_SOUND_ON;
      }
    });
  }

  private updateLiveHud(hud: ExtendedHudSnapshot): void {
    if (hud.isZenMode) {
      const activeActNum = hud.actIndex ?? hud.act.number;
      const stage = this.screenContainer.querySelector('.zen-stage') as HTMLElement | null;
      if (stage && stage.dataset.act !== String(activeActNum)) {
        this.renderZenHud(hud);
      }
      return;
    }

    const r = this.hudRefs;
    const isZoneActive = Boolean(hud.zoneActive ?? hud.overdriveActive);
    const feverVal =
      typeof hud.feverProgress === 'number'
        ? hud.feverProgress
        : typeof hud.resonance === 'number'
          ? hud.resonance
          : 0;

    if (r.shell) {
      r.shell.dataset.act = String(hud.actIndex ?? hud.act.number);
      r.shell.classList.toggle('overdrive-active', isZoneActive);
    }
    if (r.vignette) {
      r.vignette.style.opacity = hud.rimDanger > 0.25 ? ((hud.rimDanger - 0.25) / 0.75).toFixed(2) : '0';
    }
    if (r.prismBloom) {
      const bloom = typeof hud.chainBloom === 'number' ? Math.max(0, Math.min(1, hud.chainBloom)) : 0;
      const overdriveFloor = isZoneActive ? 0.38 : 0;
      r.prismBloom.style.opacity = Math.max(bloom, overdriveFloor).toFixed(2);
    }
    const actNum = hud.actIndex ?? hud.act.number;
    const isOnboarding = Boolean(hud.onboardingGuide || hud.onboarding?.active);
    if (r.veilSlot) {
      const veilKey = `${hud.mode}|${actNum}|${hud.chamber.id}|${hud.endlessWave}`;
      if (isOnboarding) {
        this.lastEntryVeilKey = veilKey;
        if (r.veilSlot.childElementCount > 0) {
          r.veilSlot.innerHTML = '';
        }
      } else if (veilKey !== this.lastEntryVeilKey) {
        this.lastEntryVeilKey = veilKey;
        r.veilSlot.innerHTML = this.buildEntryVeilMarkup(hud);
      }
    }
    if (r.chamberLabel) {
      const world = getWorldThemeForHud(hud);
      const twistName = hud.dailyTwistLabel ?? DAILY_TWIST_FALLBACKS[actNum] ?? world.shortName;
      const labelKey = `${hud.mode}|${actNum}|${hud.chamber.chamberInAct}|${hud.chamber.name}|${hud.endlessWave}|${twistName}`;
      if (r.chamberLabel.dataset.key !== labelKey) {
        r.chamberLabel.dataset.key = labelKey;
        if (hud.mode === 'endless') {
          r.chamberLabel.innerHTML = `WAVE ${hud.endlessWave}<span class="hud-chamber-sub"> · ${escapeHtml(world.worldName)}</span>`;
        } else if (hud.mode === 'daily') {
          r.chamberLabel.innerHTML = `DAILY<span class="hud-chamber-sub"> · ${escapeHtml(twistName)}</span>`;
        } else {
          r.chamberLabel.innerHTML = `ACT ${actNum}-${hud.chamber.chamberInAct}<span class="hud-chamber-sub"> · ${escapeHtml(hud.chamber.name)}</span>`;
        }
      }
    }
    if (r.scoreValue) {
      r.scoreValue.textContent = hud.score.toLocaleString();
    }
    if (r.chainBadge) {
      const explicitMult = hud.cascadeMultiplier ?? hud.multiplier;
      const mult =
        typeof explicitMult === 'number' && explicitMult >= 2
          ? Math.min(32, Math.round(explicitMult))
          : hud.chain >= 2
            ? Math.pow(2, Math.min(5, hud.chain - 1))
            : 1;
      if (mult >= 2) {
        const multKey = String(mult);
        r.chainBadge.style.display = 'inline-flex';
        if (r.chainBadge.dataset.mult !== multKey) {
          r.chainBadge.dataset.mult = multKey;
          r.chainBadge.textContent = `×${mult}`;
          r.chainBadge.classList.toggle('transcend', mult >= 8);
          r.chainBadge.classList.toggle('mythic', mult >= 16);
          r.chainBadge.classList.remove('pop');
          void r.chainBadge.offsetWidth;
          r.chainBadge.classList.add('pop');
        }
      } else {
        r.chainBadge.dataset.mult = '1';
        r.chainBadge.style.display = 'none';
      }
    }
    if (r.liveStars) {
      if (hud.mode === 'campaign') {
        const par = Math.max(1, hud.chamber.parScore);
        const fallbackStars =
          hud.score >= par * 1.55 ? 3 : hud.score >= par ? 2 : hud.score >= par * 0.55 ? 1 : 0;
        const starsNow = Math.max(0, Math.min(3, hud.liveStars ?? fallbackStars));
        const prevStars = Number(r.liveStars.dataset.stars ?? '-1');
        r.liveStars.style.display = 'inline-flex';
        if (prevStars !== starsNow) {
          r.liveStars.dataset.stars = String(starsNow);
          let html = '';
          for (let s = 1; s <= 3; s++) {
            const isEarned = starsNow >= s;
            const justIgnited = prevStars >= 0 && s > prevStars && isEarned;
            html += `<span class="hud-live-star ${isEarned ? 'earned' : ''} ${justIgnited ? 'ignite' : ''}">${ICON_MINI_STAR}</span>`;
          }
          r.liveStars.innerHTML = html;
        }
      } else {
        r.liveStars.style.display = 'none';
        r.liveStars.dataset.stars = '-1';
      }
    }
    if (r.reagentStrip) {
      const synergies =
        hud.activeSynergies && hud.activeSynergies.length > 0
          ? hud.activeSynergies
          : detectActiveSynergies(hud.activeReagents).map((s) => s.name);
      const wantedKey = `${hud.activeReagents.join(',')}|${synergies.join(',')}`;
      if (r.reagentStrip.dataset.key !== wantedKey) {
        r.reagentStrip.dataset.key = wantedKey;
        const synergyHtml = synergies
          .map(
            (name) =>
              `<span class="hud-synergy-pip" title="Active Synergy">${ICON_PRISM_ESSENCE}<span>${escapeHtml(name)}</span></span>`
          )
          .join('');
        const reagentHtml = hud.activeReagents
          .map((id) => {
            const def = getReagentById(id);
            return `<span class="hud-reagent-chip" style="--chip-accent:${def.accentHex}">${renderReagentSvg(def.id, 14, 'hud-reagent-svg')}<span class="hud-reagent-chip-name">${escapeHtml(def.name)}</span></span>`;
          })
          .join('');
        r.reagentStrip.innerHTML = `${synergyHtml}${reagentHtml}`;
      }
    }
    if (r.timerReadout) {
      r.timerReadout.textContent = formatClock(hud.timeRemaining);
    }
    if (r.resonanceFill) {
      const res = Math.max(0, Math.min(1, feverVal));
      r.resonanceFill.style.width = `${Math.round((isZoneActive ? 1 : res) * 100)}%`;
    }
    if (r.zoneBadge) {
      r.zoneBadge.style.display = isZoneActive ? 'inline-flex' : 'none';
    }
    if (r.rimPips) {
      const maxPips = Math.max(1, hud.maxRimShields ?? 3);
      const litPips =
        typeof hud.rimShields === 'number'
          ? Math.max(0, Math.min(maxPips, hud.rimShields))
          : Math.max(0, Math.min(maxPips, Math.round(hud.rimIntegrity * maxPips)));
      const rimKey = `${litPips}/${maxPips}`;
      if (r.rimPips.dataset.key !== rimKey) {
        r.rimPips.dataset.key = rimKey;
        r.rimPips.classList.toggle('critical', litPips <= 1);
        let pipsHtml = '';
        for (let i = 0; i < maxPips; i++) {
          pipsHtml += `<span class="rim-pip ${i < litPips ? 'lit' : 'spent'}"></span>`;
        }
        const livesText = litPips === 1 ? '1 LIFE' : `${litPips} LIVES`;
        pipsHtml += `<span class="rim-lives-label tabular-num">${livesText}</span>`;
        r.rimPips.innerHTML = pipsHtml;
      }
    }
    if (r.bossWrap && r.bossName && r.bossHpText && r.bossFill && r.bossPhase) {
      if (hud.boss) {
        r.bossWrap.style.display = 'flex';
        r.bossName.textContent = hud.boss.name;
        const pct = Math.max(0, Math.min(100, (hud.boss.hp / Math.max(1, hud.boss.maxHp)) * 100));
        r.bossHpText.textContent = `${Math.ceil(pct)}%`;
        r.bossFill.style.width = `${pct.toFixed(1)}%`;
        r.bossPhase.textContent = `PHASE ${hud.boss.phase}/3 · ${hud.boss.phaseLabel}`;

        if (r.bossPhaseSlot) {
          const phaseKey = hud.bossPhaseBanner
            ? `banner|${hud.bossPhaseBanner}`
            : hud.boss.phase >= 2
              ? `phase|${hud.boss.name}|${hud.boss.phase}`
              : '';
          if (phaseKey && phaseKey !== this.lastBossPhaseKey) {
            this.lastBossPhaseKey = phaseKey;
            this.bossPhaseBannerUntil = performance.now() + 2600;
            const romanPhase = hud.boss.phase === 3 ? 'III' : 'II';
            const headline = hud.bossPhaseBanner ?? `PHASE ${romanPhase} · ${hud.boss.phaseLabel.toUpperCase()}`;
            r.bossPhaseSlot.innerHTML = `
              <div class="boss-phase-cinema-banner" aria-hidden="true">
                <span class="boss-phase-kicker">${escapeHtml(hud.boss.name.toUpperCase())}</span>
                <span class="boss-phase-headline">${escapeHtml(headline)}</span>
              </div>
            `;
          }
        }
      } else {
        r.bossWrap.style.display = 'none';
        if (this.lastBossPhaseKey) {
          this.lastBossPhaseKey = '';
          this.bossPhaseBannerUntil = 0;
          if (r.bossPhaseSlot) r.bossPhaseSlot.innerHTML = '';
        }
      }
    }
    if (r.onboardingBanner && r.onboardingIcon && r.onboardingTitle && r.onboardingHint) {
      const guide = hud.onboardingGuide ?? null;
      const showGuide = Boolean(guide) || (hud.onboarding.active && hud.onboarding.step < 5);
      if (showGuide) {
        r.onboardingBanner.style.display = 'grid';
        const stepIdx = guide ? guide.step : Math.max(0, Math.min(4, hud.onboarding.step));
        const totalSteps = guide ? Math.max(1, guide.totalSteps) : 5;
        const fallbackSpec = ONBOARDING_STEPS[Math.max(0, Math.min(4, stepIdx)) as 0 | 1 | 2 | 3 | 4];
        const kickerText = guide ? guide.kicker : fallbackSpec.badge;
        const instructionText = guide ? guide.instruction : fallbackSpec.hint;
        const iconHtml = guide ? iconForGestureType(guide.gestureType) : fallbackSpec.icon;
        const stepKey = `${stepIdx}|${totalSteps}|${guide?.gestureType ?? 'fallback'}|${kickerText}|${instructionText}`;
        if (r.onboardingBanner.dataset.step !== stepKey) {
          r.onboardingBanner.dataset.step = stepKey;
          r.onboardingIcon.innerHTML = iconHtml;
          r.onboardingTitle.textContent = kickerText;
          r.onboardingHint.textContent = instructionText;
          if (r.onboardingDots) {
            let dotsHtml = '';
            for (let d = 0; d < totalSteps; d++) {
              const cls = d < stepIdx ? 'done' : d === stepIdx ? 'active' : '';
              dotsHtml += `<span class="onboarding-dot ${cls}"></span>`;
            }
            r.onboardingDots.innerHTML = dotsHtml;
          }
        }
        if (r.onboardingProgress) {
          const pct = Math.max(0, Math.min(100, Math.round(((stepIdx + hud.onboarding.stepProgress) / totalSteps) * 100)));
          r.onboardingProgress.style.width = `${pct}%`;
        }
      } else {
        r.onboardingBanner.style.display = 'none';
      }
    }
    if (r.lassoWhisper) {
      if (hud.bubbles && hud.bubbles.length > 0 && !this.lassoHintDismissed) {
        this.markLassoHintSeen();
      } else if (!this.lassoHintDismissed && !hud.onboarding.active && !hud.isZenMode) {
        const elapsed = Math.max(0, hud.chamber.durationSec - hud.timeRemaining);
        const clusterReady = (hud.enemiesAlive ?? 0) >= 3;
        const chamberReady = hud.mode !== 'campaign' || hud.chamber.index >= 2;
        if (this.lassoHintStartedAt === 0 && elapsed >= 3.2 && (chamberReady || clusterReady)) {
          this.lassoHintStartedAt = performance.now();
          r.lassoWhisper.classList.remove('fading');
          r.lassoWhisper.style.display = 'inline-flex';
        } else if (this.lassoHintStartedAt > 0) {
          const shownMs = performance.now() - this.lassoHintStartedAt;
          if (shownMs >= 6800) {
            this.markLassoHintSeen();
          } else if (shownMs >= 6000) {
            r.lassoWhisper.classList.add('fading');
          }
        }
      } else if (r.lassoWhisper.style.display !== 'none') {
        r.lassoWhisper.style.display = 'none';
      }
    }
    if (r.pearlRow) {
      const pearlKey = `${hud.pearls}/${hud.maxPearls}/${Math.round(hud.pearlCharge * 20)}`;
      if (r.pearlRow.dataset.key !== pearlKey) {
        r.pearlRow.dataset.key = pearlKey;
        let html = '';
        for (let i = 0; i < hud.maxPearls; i++) {
          if (i < hud.pearls) {
            html += `<div class="pearl-socket ready"><div class="pearl-orb ready"></div></div>`;
          } else if (i === hud.pearls) {
            const pct = Math.round(hud.pearlCharge * 100);
            html += `<div class="pearl-socket charging"><div class="pearl-orb"><div class="pearl-orb-charge" style="height:${pct}%"></div></div></div>`;
          } else {
            html += `<div class="pearl-socket"><div class="pearl-orb empty"></div></div>`;
          }
        }
        r.pearlRow.innerHTML = html;
        if (r.pearlCue) {
          r.pearlCue.textContent = hud.pearls > 0 ? 'TAP · BLAST & REPAIR' : 'RECHARGING';
          r.pearlCue.classList.toggle('ready', hud.pearls > 0);
        }
      }
    }
  }

  // ---------- 3. CHAMBER ATLAS (5 ACTS × 25 CHAMBERS) ----------

  private renderAtlas(hud: ExtendedHudSnapshot): void {
    const save = this.controller.getSave();
    const totalStars = Object.values(save.chambers).reduce((acc, c) => acc + (c?.stars ?? 0), 0);
    const activeAct = ACTS.find((a) => a.id === this.selectedAtlasAct) ?? ACTS[0];
    const actChambers = CHAMBERS.filter((c) => c.actId === activeAct.id);
    const dailyKey = this.controller.getDailyDateKey();
    const dailyBest = save.dailyRecords[dailyKey] ?? 0;

    const activeWorld = ACT_WORLD_THEMES[activeAct.id];
    // Live-transform the 3D world + acoustic ambience behind the translucent glass!
    this.controller.previewAct(activeAct.number);

    const actTabsHtml = ACTS.map((a) => {
      const isSelected = a.id === activeAct.id;
      const world = ACT_WORLD_THEMES[a.id];
      const actStars = CHAMBERS.filter((c) => c.actId === a.id).reduce(
        (sum, c) => sum + (save.chambers[c.id]?.stars ?? 0),
        0
      );
      const starClass = actStars >= 15 ? 'complete' : actStars > 0 ? 'has-stars' : '';
      return `
        <button class="act-tab ${isSelected ? 'active' : ''}" style="--act-accent:${world.accent};--world-grad:${world.swatchGradient}" data-act="${a.id}" aria-label="Act ${a.number}: ${world.worldName}, ${actStars} of 15 stars">
          <span class="act-tab-swatch" aria-hidden="true"></span>
          <span class="act-tab-label"><span class="act-tab-roman">${world.roman}</span><span class="act-tab-world"> · ${world.shortName}</span></span>
          <span class="act-tab-stars tabular-num ${starClass}" aria-hidden="true">★ ${actStars}/15</span>
        </button>
      `;
    }).join('');

    const chambersHtml = actChambers
      .map((ch) => {
        const rec = save.chambers[ch.id];
        const unlocked = this.controller.isChamberUnlocked(ch);
        const stars = rec?.stars ?? 0;
        const starIcons = [1, 2, 3]
          .map((n) => `<span class="${stars >= n ? 'lit' : ''}">★</span>`)
          .join('');
        const bossDef = ch.bossId ? BOSSES[ch.bossId] : null;
        return `
          <button
            class="chamber-plate ${bossDef ? 'boss-plate' : ''} ${unlocked ? '' : 'locked'}"
            style="--act-accent:${bossDef ? '#ff6f94' : activeAct.accentHex}"
            data-chamber="${ch.id}"
            ${unlocked ? '' : 'disabled'}
          >
            <div class="chamber-sigil-well ${bossDef ? 'boss' : ''}">
              ${renderFrameShapeSvg(ch.frameShape, Boolean(bossDef))}
            </div>
            <div class="chamber-plate-body">
              <div class="chamber-plate-top">
                <span class="chamber-index">${bossDef ? `BOSS · ${ch.index}` : `CH ${ch.index} · ${ch.frameShape.toUpperCase()}`}</span>
                <span class="star-row">${starIcons}</span>
              </div>
              <div class="chamber-name">${escapeHtml(ch.name)}</div>
              <div class="chamber-desc">${escapeHtml(ch.subtitle.replace(/\s*—\s*([a-z])?/g, (_, c: string | undefined) => (c ? `. ${c.toUpperCase()}` : '. ')))}</div>
              <div class="chamber-meta">
                <span class="tabular-num">${rec?.bestScore ? `BEST ${rec.bestScore.toLocaleString()}` : `PAR ${ch.parScore.toLocaleString()}`}</span>
                <span class="chamber-essence tabular-num">${unlocked ? `+${ch.essenceReward} ESSENCE` : 'LOCKED'}</span>
              </div>
            </div>
          </button>
        `;
      })
      .join('');

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop atlas-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker tabular-num">FIVE WORLDS · ★ ${totalStars} / 75</span>
              <h2 class="overlay-title">ACT ${activeWorld.roman} · ${escapeHtml(activeWorld.worldName)}</h2>
            </div>
            <button class="pill-btn pill-secondary pill-compact" data-action="close">BACK</button>
          </div>

          <div class="act-tab-row" role="tablist" aria-label="Campaign Worlds">${actTabsHtml}</div>

          <div class="act-banner" style="--act-accent:${activeWorld.accent};--world-grad:${activeWorld.swatchGradient}">
            <span class="act-banner-sub">${escapeHtml(activeWorld.subtitle)}</span>
            <div class="act-banner-meta">
              <span class="act-banner-twist">${escapeHtml(activeWorld.mechanicBadge)}</span>
              <button class="act-zen-pill" data-action="atlas-zen" aria-label="Explore ${escapeHtml(activeWorld.worldName)} in Zen Sandbox">ZEN</button>
            </div>
          </div>

          <div class="overlay-scroll">
            <div class="chamber-grid">${chambersHtml}</div>

            <div class="atlas-mode-row">
              <button class="aperture-play-btn aperture-compact" data-action="atlas-endless">
                <span class="aperture-play-sheen" aria-hidden="true"></span>
                <span class="aperture-play-label">ENDLESS ${save.endlessBestWave > 0 ? `· WAVE ${save.endlessBestWave}` : ''}</span>
              </button>
              <button class="pill-btn pill-secondary pill-compact" data-action="atlas-daily">
                DAILY · ${dailyKey} ${dailyBest > 0 ? `(BEST ${dailyBest.toLocaleString()})` : ''}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindAction('close', () => this.controller.closeOverlay());
    this.bindAction('atlas-endless', () => this.controller.startEndless());
    this.bindAction('atlas-daily', () => this.controller.startDaily());
    this.bindAction('atlas-zen', () => {
      const extCtrl = this.controller as ExtendedController;
      if (extCtrl.startZen) extCtrl.startZen(activeAct.number);
    });

    this.screenContainer.querySelectorAll<HTMLElement>('[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const actId = btn.dataset.act as ActId;
        if (actId) {
          this.selectedAtlasAct = actId;
          this.renderAtlas(hud);
        }
      });
    });

    this.screenContainer.querySelectorAll<HTMLElement>('[data-chamber]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.chamber as ChamberId;
        if (id) this.controller.startCampaignChamber(id);
      });
    });
  }

  // ---------- 4. BESPOKE OPTICAL SPECIMEN REAGENT DRAFT ----------

  private renderReagentDraft(hud: ExtendedHudSnapshot): void {
    const cardsHtml = hud.draftChoices
      .map((id) => {
        const def = getReagentById(id);
        const specimen = REAGENT_SPECIMEN_COPY[def.id];
        const rarityLabel = def.rarity.toUpperCase();
        const heroBadge = specimen?.badge ?? def.tag.toUpperCase();
        const crispCopy = specimen?.copy ?? def.summary;
        const synergyGroup = findUnlockedSynergyLabel(def.id, hud.activeReagents);
        const showRarity = !synergyGroup && heroBadge.toUpperCase() !== rarityLabel;
        return `
          <button class="specimen-plate rarity-${def.rarity} ${synergyGroup ? 'has-synergy' : ''}" style="--accent:${def.accentHex}" data-reagent="${def.id}">
            ${synergyGroup ? '<span class="specimen-synergy-sheen" aria-hidden="true"></span>' : ''}
            <span class="specimen-corner tl" aria-hidden="true"></span>
            <span class="specimen-corner br" aria-hidden="true"></span>
            <div class="specimen-lens">
              ${renderReagentSvg(def.id, 30)}
            </div>
            <div class="specimen-body">
              <div class="specimen-badge-row">
                <span class="specimen-hero-badge"><span class="specimen-dot" aria-hidden="true"></span>${escapeHtml(heroBadge)}</span>
                ${synergyGroup ? `<span class="specimen-synergy-tag">SYNERGY · ${synergyGroup}</span>` : ''}
                ${showRarity ? `<span class="specimen-rarity">${rarityLabel}</span>` : ''}
              </div>
              <div class="specimen-name">${escapeHtml(def.name)}</div>
              <div class="specimen-copy">${escapeHtml(crispCopy)}</div>
            </div>
          </button>
        `;
      })
      .join('');

    const draftKicker =
      hud.mode === 'endless'
        ? `WAVE ${hud.endlessWave} CLEARED · PICK ONE`
        : 'OPTICAL SPECIMENS · PICK ONE';

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop draft-backdrop">
        <div class="overlay-sheet draft-sheet">
          <div class="draft-header">
            <span class="overlay-kicker">${draftKicker}</span>
            <h2 class="draft-title">CHOOSE A REAGENT</h2>
          </div>
          <div class="overlay-scroll">
            <div class="specimen-stack">${cardsHtml}</div>
          </div>
        </div>
      </div>
    `;

    this.screenContainer.querySelectorAll<HTMLElement>('[data-reagent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.reagent as HudSnapshot['draftChoices'][number];
        if (id) this.controller.pickReagent(id);
      });
    });
  }

  // ---------- 5. VISUAL FIELD GUIDE (CODEX) ----------

  private renderCodex(): void {
    const bossesHtml = Object.values(BOSSES)
      .map(
        (b) => `
          <div class="codex-entry codex-boss-entry" style="--accent:#ff6f94">
            <div class="codex-sigil-badge boss">${renderBossSvg(b.id, 24)}</div>
            <div class="codex-entry-body">
              <div class="codex-entry-head">
                <span>${escapeHtml(plainEnglishGuideText(b.name))}</span>
                <span class="codex-entry-tag tabular-num">${b.maxHp} HP</span>
              </div>
              <div class="codex-entry-desc">${b.phases.map((p) => escapeHtml(plainEnglishGuideText(p.label))).join(' → ')}</div>
            </div>
          </div>
        `
      )
      .join('');

    const reagentsHtml = REAGENTS.map((r) => {
      const specimen = REAGENT_SPECIMEN_COPY[r.id];
      return `
        <div class="codex-entry" style="--accent:${r.accentHex}">
          <div class="codex-sigil-badge">${renderReagentSvg(r.id, 22)}</div>
          <div class="codex-entry-body">
            <div class="codex-entry-head">
              <span>${escapeHtml(plainEnglishGuideText(r.name))}</span>
              <span class="codex-entry-tag" style="color:${r.accentHex}">${escapeHtml(plainEnglishGuideText(specimen?.badge ?? r.tag))}</span>
            </div>
            <div class="codex-entry-desc">${escapeHtml(plainEnglishGuideText(specimen?.copy ?? r.summary))}</div>
          </div>
        </div>
      `;
    }).join('');

    const worldsHtml = ACTS.map((a) => {
      const w = ACT_WORLD_THEMES[a.id];
      return `
        <div class="codex-world-card" style="--act-accent:${w.accent};--world-grad:${w.swatchGradient}">
          <span class="codex-world-swatch" aria-hidden="true"></span>
          <div class="codex-world-body">
            <div class="codex-world-head">
              <span class="codex-world-name">ACT ${w.roman} · ${escapeHtml(w.worldName)}</span>
              <span class="codex-world-badge">${escapeHtml(w.mechanicBadge)}</span>
            </div>
            <div class="codex-world-desc">${escapeHtml(w.shortMechanic)}</div>
          </div>
        </div>
      `;
    }).join('');

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker">PLAIN-ENGLISH GUIDE</span>
              <h2 class="overlay-title">HOW TO PLAY</h2>
            </div>
            <button class="pill-btn pill-secondary pill-compact" data-action="close">CLOSE</button>
          </div>

          <div class="overlay-scroll">
            <div class="codex-tutorial-banner">
              <div class="codex-tutorial-copy">
                <strong>LEARN BY PLAYING (60 SECONDS)</strong>
                <span>Practice all 4 moves step-by-step on a calm board where you cannot lose.</span>
              </div>
              <button class="aperture-play-btn aperture-compact" data-action="start-tutorial">
                <span class="aperture-play-sheen" aria-hidden="true"></span>
                <span class="aperture-play-label">PLAY GUIDED TUTORIAL</span>
              </button>
            </div>

            <div class="codex-rules-grid">
              <div class="codex-rule-card rule-win">
                <span class="codex-rule-kicker">HOW TO WIN</span>
                <p>Defeat enemies and survive until the top timer reaches <strong>0:00</strong> (or knock out the Boss on Chamber 5).</p>
              </div>
              <div class="codex-rule-card rule-lose">
                <span class="codex-rule-kicker">HOW YOU LOSE</span>
                <p>You have <strong>3 Lives</strong> (the 3 bars under the timer). If an open hole grows and touches the outer ring, you lose 1 Life. Swipe holes shut fast!</p>
              </div>
            </div>

            <h3 class="codex-section-heading">YOUR 4 MOVES</h3>
            <div class="gesture-grid">
              <div class="gesture-panel">
                <div class="gesture-diagram-open">${GESTURE_SVG_DRAG}</div>
                <div class="gesture-head-row">${MICRO_SVG_DRAG}<h3>01 · DRAG = OPEN A TRAP</h3></div>
                <p>Drag slowly across the liquid to open a dark trap hole. Enemies that touch the hole get shredded for points.</p>
              </div>

              <div class="gesture-panel">
                <div class="gesture-diagram-open">${GESTURE_SVG_STITCH}</div>
                <div class="gesture-head-row">${MICRO_SVG_SLASH}<h3>02 · SWIPE = CLOSE A HOLE</h3></div>
                <p>Swipe fast straight across an open hole to seal it shut before it grows into the outer ring and costs a Life.</p>
              </div>

              <div class="gesture-panel">
                <div class="gesture-diagram-open">${GESTURE_SVG_LOOP}</div>
                <div class="gesture-head-row">${MICRO_SVG_LOOP}<h3>03 · CIRCLE = BUBBLE TRAP</h3></div>
                <p>Draw a circle around enemies to lift them in a floating 3D bubble. Tap the bubble to pop them all at once!</p>
              </div>

              <div class="gesture-panel">
                <div class="gesture-diagram-open">${GESTURE_SVG_PEARL}</div>
                <div class="gesture-head-row">${MICRO_SVG_TAP}<h3>04 · TAP = BLAST &amp; REPAIR</h3></div>
                <p>Tap anywhere to spend a glowing bottom orb. It blasts enemies away and repairs dangerous thin spots.</p>
              </div>
            </div>

            <h3 class="codex-section-heading">WHAT YOU SEE ON SCREEN</h3>
            <div class="spectrum-bar-wrap">
              <div class="spectrum-bar" aria-label="Liquid Colors Guide"></div>
              <div class="spectrum-legend">
                <div class="spectrum-item" style="--swatch:#7d68b8">
                  <strong>DARK HOLE (TRAP)</strong>
                  Shreds enemies that hit its edge. Swipe fast across it to close before it reaches the ring.
                </div>
                <div class="spectrum-item" style="--swatch:#b59dff">
                  <strong>VIOLET FLASH (ABOUT TO OPEN)</strong>
                  Warns that a dark trap hole is about to pop open here. Lure enemies near it!
                </div>
                <div class="spectrum-item" style="--swatch:#7be8ff">
                  <strong>GLOWING ORBS (BOTTOM)</strong>
                  Your Blast &amp; Repair charges. Tap anywhere to fire a shockwave; shredding foes refills them.
                </div>
                <div class="spectrum-item" style="--swatch:#f5d07a">
                  <strong>GOLD DROPS (BONUS)</strong>
                  Drag through floating gold drops for extra points and faster Blast Orb recharge.
                </div>
              </div>
            </div>

            <h3 class="codex-section-heading">FIVE WORLDS</h3>
            <div class="codex-world-grid">${worldsHtml}</div>

            <h3 class="codex-section-heading">FIVE BOSS ENCOUNTERS</h3>
            <div class="codex-list-grid">${bossesHtml}</div>

            <h3 class="codex-section-heading">24 UPGRADES</h3>
            <div class="codex-list-grid">${reagentsHtml}</div>
          </div>
        </div>
      </div>
    `;

    this.bindAction('close', () => this.controller.closeOverlay());
    this.bindAction('start-tutorial', () => {
      const extCtrl = this.controller as ExtendedController;
      if (extCtrl.startTutorial) {
        extCtrl.startTutorial();
      } else {
        this.controller.resetOnboarding();
        this.controller.startCampaignChamber('c1_1');
      }
    });
  }

  // ---------- 6. LIVE 3D ATELIER (THEMES | 360° BOSS RELIC GALLERY) ----------

  private renderAtelier(hudArg?: ExtendedHudSnapshot): void {
    if (this.relicDragCleanup) {
      this.relicDragCleanup();
      this.relicDragCleanup = null;
    }

    const hud = hudArg ?? (this.controller.getHud() as ExtendedHudSnapshot);
    const save = this.controller.getSave();
    const extCtrl = this.controller as ExtendedController;

    if (typeof hud.relicPreviewBoss === 'number') {
      this.atelierTab = 'relics';
      this.selectedRelicIndex = Math.max(0, Math.min(BOSS_RELICS.length - 1, hud.relicPreviewBoss));
    } else if (hud.relicPreviewBoss === null) {
      this.atelierTab = 'themes';
    }

    const isRelics = this.atelierTab === 'relics';

    const activeThemeId = this.controller.getActiveAtelierThemeId();
    const activeTheme = THEMES[activeThemeId];
    const unlocked = save.unlockedThemes.includes(activeTheme.id);
    const equipped = save.activeTheme === activeTheme.id;
    const canAfford = save.essences >= activeTheme.unlockCost;

    const ctaLabel = equipped
      ? 'EQUIPPED'
      : unlocked
        ? 'EQUIP'
        : canAfford
          ? `UNLOCK · ${activeTheme.unlockCost}`
          : `NEEDS ${activeTheme.unlockCost}`;

    const swatchTabsHtml = Object.values(THEMES)
      .map((theme) => {
        const isSelected = theme.id === activeTheme.id;
        const isEquipped = save.activeTheme === theme.id;
        const isUnlocked = save.unlockedThemes.includes(theme.id);
        const statusMark = isEquipped
          ? `<span class="swatch-badge equipped" aria-label="Equipped">${ICON_CHECK}</span>`
          : !isUnlocked
            ? `<span class="swatch-badge locked" aria-label="Locked"><svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.2"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>`
            : '';
        return `
          <button
            class="atelier-swatch-tab ${isSelected ? 'selected' : ''} ${isEquipped ? 'equipped' : ''}"
            style="--swatch-color:${theme.bezelColor};--swatch-glow:${theme.rimLightColor}"
            data-theme-preview="${theme.id}"
          >
            <span class="atelier-swatch-orb swatch-${theme.id}">
              ${statusMark}
            </span>
            <span class="atelier-swatch-label">${THEME_SHORT_LABELS[theme.id]}</span>
          </button>
        `;
      })
      .join('');

    const activeRelic = BOSS_RELICS[Math.max(0, Math.min(BOSS_RELICS.length - 1, this.selectedRelicIndex))];
    const activeBossDef = BOSSES[activeRelic.bossId];
    const relicVanquished = Boolean(save.chambers[activeRelic.chamberId]?.cleared);
    const vanquishedRelicsCount = BOSS_RELICS.filter((r) => Boolean(save.chambers[r.chamberId]?.cleared)).length;

    const relicTabsHtml = BOSS_RELICS.map((r) => {
      const isSelected = r.index === activeRelic.index;
      const cleared = Boolean(save.chambers[r.chamberId]?.cleared);
      return `
        <button
          class="atelier-swatch-tab relic-tab ${isSelected ? 'selected' : ''} ${cleared ? 'equipped' : ''}"
          data-relic-index="${r.index}"
          aria-label="${escapeHtml(BOSSES[r.bossId].name)}"
        >
          <span class="relic-tab-icon">${renderBossSvg(r.bossId, 22)}</span>
          <span class="atelier-swatch-label">${r.shortLabel}</span>
        </button>
      `;
    }).join('');

    const dockHtml = isRelics
      ? `
        <div class="atelier-bottom-dock relic-dock">
          <div class="relic-swatch-strip" role="tablist" aria-label="Boss Relic Sculptures">
            ${relicTabsHtml}
          </div>
          <div class="atelier-active-bar relic-lore-bar">
            <div class="atelier-active-info">
              <div class="relic-name-row">
                <span class="atelier-active-name">${escapeHtml(activeBossDef.name)}</span>
                <span class="relic-status-tag ${relicVanquished ? 'cleared' : ''}">${relicVanquished ? 'VANQUISHED' : `ACT ${activeRelic.actRoman} BOSS`}</span>
              </div>
              <div class="atelier-active-tagline relic-lore-text">${escapeHtml(activeRelic.lore)}</div>
            </div>
          </div>
        </div>
      `
      : `
        <div class="atelier-bottom-dock" style="--bezel:${activeTheme.bezelColor}">
          <div class="atelier-swatch-strip" role="tablist" aria-label="Optical Frame Themes">
            ${swatchTabsHtml}
          </div>
          <div class="atelier-active-bar">
            <div class="atelier-active-info">
              <div class="atelier-active-name">${escapeHtml(activeTheme.name)}</div>
              <div class="atelier-active-tagline">${escapeHtml(THEME_CRAFT_TAGLINES[activeTheme.id] ?? activeTheme.tagline)}</div>
            </div>
            <button
              class="${equipped || (!unlocked && !canAfford) ? 'pill-btn pill-secondary atelier-cta-btn' : 'aperture-play-btn aperture-compact atelier-cta-btn'}"
              data-theme-select="${activeTheme.id}"
              ${equipped || (!unlocked && !canAfford) ? 'disabled' : ''}
            >
              ${equipped || (!unlocked && !canAfford) ? ctaLabel : `<span class="aperture-play-sheen" aria-hidden="true"></span><span class="aperture-play-label">${ctaLabel}</span>`}
            </button>
          </div>
        </div>
      `;

    this.screenContainer.innerHTML = `
      <div class="atelier-stage">
        <div class="atelier-topbar">
          <div class="atelier-top-left">
            <div class="atelier-mode-switch" role="tablist" aria-label="Atelier Mode">
              <button class="atelier-mode-tab ${!isRelics ? 'active' : ''}" data-atelier-tab="themes">THEMES</button>
              <button class="atelier-mode-tab ${isRelics ? 'active' : ''}" data-atelier-tab="relics">RELICS</button>
            </div>
            ${!isRelics ? `<span class="atelier-essence tabular-num">${ICON_PRISM_ESSENCE}${save.essences.toLocaleString()}</span>` : ''}
          </div>
          <div class="utility-row">
            ${isRelics ? `<button class="glyph-btn" data-action="relic-snap" title="Save 3D Relic Postcard" aria-label="Save 3D Relic Postcard">${ICON_CAMERA_SNAP}</button>` : ''}
            ${!isRelics && (window as unknown as { NewtonAndroid?: { openLiveWallpaperPicker?: () => void } }).NewtonAndroid?.openLiveWallpaperPicker ? '<button class="pill-btn hero-primary pill-compact" data-action="android-wallpaper">WALLPAPER</button>' : ''}
            <button class="pill-btn pill-secondary pill-compact" data-action="close">DONE</button>
          </div>
        </div>

        <div class="atelier-showcase-window ${isRelics ? 'relic-orbit-zone' : ''}" data-role="relic-orbit-zone" aria-label="${isRelics ? 'Drag to rotate 3D Boss Relic' : ''}">
          ${isRelics ? `<span class="atelier-relic-counter tabular-num" aria-label="Boss Relics Collected">${vanquishedRelicsCount} / ${BOSS_RELICS.length} RELICS</span>` : ''}
          ${isRelics ? `<span class="relic-orbit-whisper ${this.relicSpun ? 'is-spun' : ''}" data-role="relic-orbit-whisper">DRAG TO ORBIT 3D RELIC</span>` : ''}
        </div>

        ${dockHtml}
      </div>
    `;

    this.bindAction('relic-snap', () => this.triggerSnapPostcard());
    this.bindAction('close', () => {
      this.atelierTab = 'themes';
      this.relicSpun = false;
      this.controller.closeOverlay();
      extCtrl.setRelicPreview?.(null);
    });
    this.bindAction('android-wallpaper', () => {
      const bridge = (window as unknown as { NewtonAndroid?: { openLiveWallpaperPicker?: () => void; syncWallpaperTheme?: (t: string) => void } }).NewtonAndroid;
      bridge?.syncWallpaperTheme?.(activeTheme.id);
      bridge?.openLiveWallpaperPicker?.();
    });

    this.screenContainer.querySelectorAll<HTMLElement>('[data-atelier-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.atelierTab as 'themes' | 'relics';
        if (nextTab && nextTab !== this.atelierTab) {
          this.atelierTab = nextTab;
          if (nextTab === 'relics') {
            extCtrl.setRelicPreview?.(this.selectedRelicIndex);
          } else {
            extCtrl.setRelicPreview?.(null);
          }
          this.renderAtelier();
        }
      });
    });

    if (isRelics) {
      this.screenContainer.querySelectorAll<HTMLElement>('[data-relic-index]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.relicIndex);
          if (!Number.isNaN(idx)) {
            this.selectedRelicIndex = idx;
            extCtrl.setRelicPreview?.(idx);
            this.renderAtelier();
          }
        });
      });

      const orbitZone = this.screenContainer.querySelector('[data-role="relic-orbit-zone"]') as HTMLElement | null;
      if (orbitZone) {
        let dragging = false;
        let lastX = 0;
        let lastY = 0;
        let draggedDist = 0;
        const onDown = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
          lastY = e.clientY;
          orbitZone.setPointerCapture?.(e.pointerId);
        };
        const onMove = (e: PointerEvent) => {
          if (!dragging) return;
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          draggedDist += Math.hypot(dx, dy);
          if (!this.relicSpun && draggedDist > 12) {
            this.relicSpun = true;
            const whisper = this.screenContainer.querySelector('[data-role="relic-orbit-whisper"]');
            if (whisper) whisper.classList.add('is-spun');
          }
          extCtrl.orbitRelic?.(dx, dy);
        };
        const onUp = () => {
          dragging = false;
        };
        orbitZone.addEventListener('pointerdown', onDown);
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
        this.relicDragCleanup = () => {
          orbitZone.removeEventListener('pointerdown', onDown);
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
        };
      }
    } else {
      this.screenContainer.querySelectorAll<HTMLElement>('[data-theme-preview]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.themePreview as ThemeId;
          if (id) {
            this.controller.previewTheme(id);
          }
        });
      });

      this.screenContainer.querySelectorAll<HTMLElement>('[data-theme-select]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.themeSelect as ThemeId;
          if (id) {
            this.controller.selectTheme(id);
            this.renderAtelier();
          }
        });
      });
    }
  }

  // ---------- 7. SETTINGS (SINGLE-ROW 5-COLUMN QUALITY BAR) ----------

  private renderSettings(hud: ExtendedHudSnapshot): void {
    const save = this.controller.getSave();
    const extCtrl = this.controller as ExtendedController;
    const gyroEnabled = Boolean(
      hud.gyroEnabled ??
        extCtrl.isGyroEnabled?.() ??
        (save as unknown as { gyroEnabled?: boolean }).gyroEnabled
    );
    const tiers: Array<'auto' | QualityTier> = ['auto', 'ultra', 'high', 'medium', 'low'];
    const tierButtons = tiers
      .map(
        (t) =>
          `<button class="tier-btn ${save.qualityPreference === t ? 'active' : ''}" data-tier="${t}">${TIER_SHORT_LABELS[t]}</button>`
      )
      .join('');

    const qualityLabel =
      save.qualityPreference === 'auto'
        ? `AUTO (${hud.qualityTier.toUpperCase()})`
        : save.qualityPreference.toUpperCase();

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop settings-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker tabular-num">SYSTEM · ${hud.fps} FPS · ${qualityLabel}</span>
              <h2 class="overlay-title">SETTINGS</h2>
            </div>
            <button class="pill-btn pill-secondary pill-compact" data-action="close">CLOSE</button>
          </div>

          <div class="overlay-scroll">
            <div class="settings-grid">
              <div class="settings-section">
                <h3>AUDIO MIX</h3>
                ${this.renderSlider('masterVolume', 'Master Volume', save.audio.masterVolume)}
                ${this.renderSlider('musicVolume', 'Music', save.audio.musicVolume)}
                ${this.renderSlider('sfxVolume', 'Sound Effects', save.audio.sfxVolume)}
                ${this.renderSlider('voVolume', 'Voiceover', save.audio.voVolume)}
                <div class="settings-actions-row">
                  <button class="pill-btn pill-secondary pill-compact" data-action="settings-mute">
                    ${save.audio.muted ? 'UNMUTE AUDIO' : 'MUTE AUDIO'}
                  </button>
                </div>
              </div>

              <div class="settings-section">
                <h3>DISPLAY &amp; CONTROLS</h3>
                <p class="settings-note">
                  Auto targets 60 FPS and adapts dynamically across devices.
                </p>
                <div class="tier-segmented" role="radiogroup" aria-label="Graphics Quality">${tierButtons}</div>

                <div class="settings-actions-row">
                  <button class="pill-btn pill-secondary pill-compact" data-action="toggle-haptics">
                    HAPTICS · ${save.hapticsEnabled ? 'ON' : 'OFF'}
                  </button>
                  <button class="pill-btn pill-secondary pill-compact" data-action="toggle-gyro">
                    GYRO TILT · ${gyroEnabled ? 'ON' : 'OFF'}
                  </button>
                  <button class="pill-btn pill-secondary pill-compact" data-action="reset-tutorial">
                    ${save.onboardingCompleted ? 'REPLAY TUTORIAL' : 'TUTORIAL READY'}
                  </button>
                </div>

                <div class="settings-update-block">
                  <button class="pill-btn pill-secondary pill-compact" data-action="settings-updates">CHECK FOR UPDATES</button>
                  <div class="update-whisper settings-whisper" data-role="update-whisper">${escapeHtml(this.updateStatusText)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindAction('close', () => this.controller.closeOverlay());
    this.bindAction('settings-mute', () => {
      this.controller.updateAudioSettings({ muted: !this.controller.getSave().audio.muted });
      this.renderSettings(this.controller.getHud() as ExtendedHudSnapshot);
    });
    this.bindAction('toggle-haptics', () => {
      this.controller.setHapticsEnabled(!this.controller.getSave().hapticsEnabled);
      this.renderSettings(this.controller.getHud() as ExtendedHudSnapshot);
    });
    this.bindAction('toggle-gyro', () => {
      void this.toggleGyroSetting(gyroEnabled);
    });
    this.bindAction('reset-tutorial', () => {
      this.controller.resetOnboarding();
      this.renderSettings(this.controller.getHud() as ExtendedHudSnapshot);
    });
    this.bindAction('settings-updates', () => {
      void this.runUpdateCheck();
    });

    this.screenContainer.querySelectorAll<HTMLInputElement>('input[data-audio-key]').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.dataset.audioKey as 'masterVolume' | 'musicVolume' | 'sfxVolume' | 'voVolume';
        const val = parseFloat(input.value);
        const label = input.parentElement?.querySelector('[data-val]');
        if (label) label.textContent = `${Math.round(val * 100)}%`;
        this.controller.updateAudioSettings({ [key]: val });
      });
    });

    this.screenContainer.querySelectorAll<HTMLElement>('[data-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tier = btn.dataset.tier as 'auto' | QualityTier;
        if (tier) {
          this.controller.setQualityPreference(tier);
          this.renderSettings(this.controller.getHud() as ExtendedHudSnapshot);
        }
      });
    });
  }

  private async toggleGyroSetting(currentlyEnabled: boolean): Promise<void> {
    const extCtrl = this.controller as ExtendedController;
    const target = !currentlyEnabled;
    if (target) {
      try {
        const doe = (window as unknown as {
          DeviceOrientationEvent?: { requestPermission?: () => Promise<string> };
        }).DeviceOrientationEvent;
        if (doe && typeof doe.requestPermission === 'function') {
          const perm = await doe.requestPermission();
          if (perm !== 'granted') {
            extCtrl.setGyroEnabled?.(false);
            this.renderSettings(this.controller.getHud() as ExtendedHudSnapshot);
            return;
          }
        }
      } catch {
        // Ignore iOS permission rejection or unsupported browsers gracefully
      }
    }
    extCtrl.setGyroEnabled?.(target);
    this.renderSettings(this.controller.getHud() as ExtendedHudSnapshot);
  }

  private renderSlider(key: string, label: string, value: number): string {
    return `
      <label class="slider-row">
        <span class="slider-row-head">
          <span>${label}</span>
          <span class="tabular-num" data-val>${Math.round(value * 100)}%</span>
        </span>
        <input type="range" min="0" max="1" step="0.05" value="${value.toFixed(2)}" data-audio-key="${key}" />
      </label>
    `;
  }

  // ---------- 8. EDITORIAL FLOATING CEREMONIES (PAUSE / VICTORY / DEFEAT) ----------

  private renderPause(hud: ExtendedHudSnapshot): void {
    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop ceremony-backdrop">
        <div class="ceremony-stage">
          <div class="ceremony-kicker">ACT ${hud.act.number}-${hud.chamber.chamberInAct} · ${escapeHtml(hud.chamber.name)}</div>
          <h2 class="ceremony-display-title">PAUSED</h2>
          <div class="ceremony-rule" aria-hidden="true"></div>
          <div class="ceremony-actions ceremony-stack">
            <button class="aperture-play-btn" data-action="resume">
              <span class="aperture-play-sheen" aria-hidden="true"></span>
              <span class="aperture-play-label">RESUME</span>
            </button>
            <nav class="title-editorial-nav pause-editorial-nav" aria-label="Pause Actions">
              <button class="editorial-nav-link" data-action="restart">RESTART</button>
              <span class="editorial-nav-dot" aria-hidden="true">·</span>
              <button class="editorial-nav-link" data-action="codex">GUIDE</button>
              <span class="editorial-nav-dot" aria-hidden="true">·</span>
              <button class="editorial-nav-link" data-action="settings">SETTINGS</button>
              <span class="editorial-nav-dot" aria-hidden="true">·</span>
              <button class="editorial-nav-link" data-action="title">TITLE</button>
            </nav>
          </div>
        </div>
      </div>
    `;

    this.bindAction('resume', () => this.controller.resume());
    this.bindAction('restart', () => this.controller.restartChamber());
    this.bindAction('codex', () => this.controller.openCodex());
    this.bindAction('settings', () => this.controller.openSettings());
    this.bindAction('title', () => this.controller.returnToTitle());
  }

  private renderVictory(hud: ExtendedHudSnapshot): void {
    const world = getWorldThemeForHud(hud);
    const actNum = hud.actIndex ?? hud.act.number;
    const twistName = hud.dailyTwistLabel ?? DAILY_TWIST_FALLBACKS[actNum] ?? world.shortName;
    const starsHtml = [1, 2, 3]
      .map((n) => `<span class="ceremony-star-slot ${hud.earnedStars >= n ? 'earned' : ''}">${STAR_BURST_SVG}</span>`)
      .join('');

    const isCampaignFinale = hud.mode === 'campaign' && hud.chamber.index >= CHAMBERS.length;
    const nextLabel =
      hud.mode === 'endless'
        ? 'NEXT WAVE'
        : hud.mode === 'daily'
          ? 'DONE'
          : !isCampaignFinale
            ? hud.chamber.chamberInAct < 5
              ? 'DRAFT REAGENT'
              : 'NEXT WORLD'
            : 'PLAY ENDLESS';

    const thirdAction =
      hud.mode === 'endless'
        ? `<button class="pill-btn pill-secondary" data-action="title">TITLE</button>`
        : `<button class="pill-btn pill-secondary" data-action="atlas">CHAMBERS</button>`;

    const maxChainLabel =
      hud.bestChainInRun > 0 ? `×${Math.pow(2, Math.min(5, hud.bestChainInRun - 1))}` : '×1';
    const clutchVal = hud.clutchWelds ?? hud.clutchWeldsTotal;
    const hasClutch = typeof clutchVal === 'number';
    const fourthLabel = hasClutch ? 'CLUTCH' : 'SHREDS';
    const fourthVal = hasClutch ? `${clutchVal}` : `${hud.shredsTotal}`;

    const synergies =
      hud.activeSynergies && hud.activeSynergies.length > 0
        ? hud.activeSynergies
        : detectActiveSynergies(hud.activeReagents).map((s) => s.name);
    const synergyRibbonHtml =
      synergies.length > 0
        ? `<div class="ceremony-synergy-row">${synergies
            .map((name) => `<span class="hud-synergy-pip">${ICON_PRISM_ESSENCE}<span>${escapeHtml(name)}</span></span>`)
            .join('')}</div>`
        : '';

    const kickerText =
      hud.mode === 'daily'
        ? hud.dailyNewBest
          ? `DAILY · ${twistName} · NEW BEST`
          : hud.dailyBestScore
            ? `DAILY · ${twistName} · BEST ${hud.dailyBestScore.toLocaleString()}`
            : `DAILY · ${twistName} · ${world.worldName}`
        : `${world.worldName} · ${hud.chamber.name}`;

    const unlockedRelicIdx =
      typeof hud.newlyUnlockedRelicBoss === 'number' &&
      hud.newlyUnlockedRelicBoss >= 0 &&
      hud.newlyUnlockedRelicBoss < BOSS_RELICS.length
        ? hud.newlyUnlockedRelicBoss
        : null;
    const unlockedRelicMeta = unlockedRelicIdx !== null ? BOSS_RELICS[unlockedRelicIdx] : null;
    const unlockedRelicBoss = unlockedRelicMeta ? BOSSES[unlockedRelicMeta.bossId] : null;
    const relicUnlockHtml =
      unlockedRelicMeta && unlockedRelicBoss
        ? `
          <div class="victory-relic-banner">
            <span class="victory-relic-icon">${renderBossSvg(unlockedRelicMeta.bossId, 24)}</span>
            <div class="victory-relic-copy">
              <span class="victory-relic-kicker">RELIC UNLOCKED</span>
              <span class="victory-relic-name">${escapeHtml(unlockedRelicBoss.name)}</span>
            </div>
            <button class="pill-btn pill-secondary pill-compact victory-relic-btn" data-action="inspect-relic">INSPECT IN 3D</button>
          </div>
        `
        : '';

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop victory-backdrop">
        <div class="ceremony-stage" style="--world-grad:${world.swatchGradient};--world-accent:${world.accent}">
          <div class="ceremony-kicker">${escapeHtml(kickerText)}</div>
          <h2 class="ceremony-display-title">${isCampaignFinale ? 'CAMPAIGN COMPLETE' : 'CHAMBER CLEARED'}</h2>
          <div class="ceremony-world-rule" aria-hidden="true"></div>
          <div class="ceremony-stars" aria-label="${hud.earnedStars} of 3 Mastery Stars">${starsHtml}</div>

          <div class="editorial-stat-ribbon" role="list" aria-label="Run Highlights">
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${hud.score.toLocaleString()}</span>
              <span class="ribbon-stat-label">SCORE</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val ribbon-accent tabular-num">+${hud.earnedEssences.toLocaleString()}</span>
              <span class="ribbon-stat-label">ESSENCE</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${maxChainLabel}</span>
              <span class="ribbon-stat-label">CHAIN</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${fourthVal}</span>
              <span class="ribbon-stat-label">${fourthLabel}</span>
            </div>
          </div>

          ${relicUnlockHtml}
          ${synergyRibbonHtml}

          <div class="ceremony-actions">
            <button class="aperture-play-btn" data-action="victory-next">
              <span class="aperture-play-sheen" aria-hidden="true"></span>
              <span class="aperture-play-label">${nextLabel}</span>
            </button>
            <div class="ceremony-sub-actions">
              <button class="pill-btn pill-secondary" data-action="restart">REPLAY</button>
              ${thirdAction}
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindAction('victory-next', () => {
      if (isCampaignFinale) this.controller.startEndless();
      else this.controller.advanceFromVictory();
    });
    if (unlockedRelicIdx !== null) {
      this.bindAction('inspect-relic', () => {
        const extCtrl = this.controller as ExtendedController;
        this.atelierTab = 'relics';
        this.selectedRelicIndex = unlockedRelicIdx;
        if (extCtrl.openRelics) {
          extCtrl.openRelics(unlockedRelicIdx);
        } else {
          this.controller.openAtelier();
          extCtrl.setRelicPreview?.(unlockedRelicIdx);
        }
      });
    }
    this.bindAction('restart', () => this.controller.restartChamber());
    this.bindAction('atlas', () => this.controller.openAtlas());
    this.bindAction('title', () => this.controller.returnToTitle());
  }

  private renderDefeat(hud: ExtendedHudSnapshot): void {
    const world = getWorldThemeForHud(hud);
    const maxChainLabel =
      hud.bestChainInRun > 0 ? `×${Math.pow(2, Math.min(5, hud.bestChainInRun - 1))}` : '×1';
    const synergies =
      hud.activeSynergies && hud.activeSynergies.length > 0
        ? hud.activeSynergies
        : detectActiveSynergies(hud.activeReagents).map((s) => s.name);
    const synergyRibbonHtml =
      synergies.length > 0
        ? `<div class="ceremony-synergy-row">${synergies
            .map((name) => `<span class="hud-synergy-pip">${ICON_PRISM_ESSENCE}<span>${escapeHtml(name)}</span></span>`)
            .join('')}</div>`
        : '';

    const defeatTipText =
      hud.defeatTip?.trim() ||
      'An open hole hit the outer ring 3 times. Swipe fast across glowing holes to close them before they reach the edge!';

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop ceremony-backdrop defeat-backdrop">
        <div class="ceremony-stage ceremony-defeat" style="--world-grad:${world.swatchGradient}">
          <div class="ceremony-kicker defeat-kicker">${escapeHtml(`${world.worldName} · ${hud.chamber.name}`)}</div>
          <h2 class="ceremony-display-title defeat-title">OUT OF LIVES</h2>

          <div class="defeat-tip-card" role="note" aria-label="Tip for next try">
            <span class="defeat-tip-kicker">WHY YOU LOST · TIP</span>
            <p class="defeat-tip-text">${escapeHtml(defeatTipText)}</p>
          </div>

          <div class="editorial-stat-ribbon" role="list" aria-label="Run Highlights">
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${hud.score.toLocaleString()}</span>
              <span class="ribbon-stat-label">SCORE</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${maxChainLabel}</span>
              <span class="ribbon-stat-label">CHAIN</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${hud.shredsTotal}</span>
              <span class="ribbon-stat-label">SHREDS</span>
            </div>
            <div class="ribbon-stat" role="listitem">
              <span class="ribbon-stat-val tabular-num">${hud.stitchesTotal}</span>
              <span class="ribbon-stat-label">CLOSED</span>
            </div>
          </div>

          ${synergyRibbonHtml}

          <div class="ceremony-actions">
            <button class="aperture-play-btn" data-action="retry">
              <span class="aperture-play-sheen" aria-hidden="true"></span>
              <span class="aperture-play-label">TRY AGAIN</span>
            </button>
            <div class="ceremony-sub-actions">
              <button class="pill-btn pill-secondary" data-action="codex">HOW TO PLAY</button>
              <button class="pill-btn pill-secondary" data-action="atlas">CHAMBERS</button>
              <button class="pill-btn pill-secondary" data-action="title">TITLE</button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindAction('retry', () => this.controller.restartChamber());
    this.bindAction('codex', () => this.controller.openCodex());
    this.bindAction('atlas', () => this.controller.openAtlas());
    this.bindAction('title', () => this.controller.returnToTitle());
  }

  private triggerSnapPostcard(): void {
    const extCtrl = this.controller as ExtendedController;
    extCtrl.snapPostcard?.();

    const flash = document.createElement('div');
    flash.className = 'optical-shutter-flash';
    flash.setAttribute('aria-hidden', 'true');
    this.root.appendChild(flash);
    window.setTimeout(() => flash.remove(), 220);

    this.root.querySelectorAll('.postcard-toast').forEach((el) => el.remove());
    const toast = document.createElement('div');
    toast.className = 'postcard-toast';
    toast.textContent = 'POSTCARD SAVED';
    this.root.appendChild(toast);
    window.setTimeout(() => toast.remove(), 1750);
  }

  private bindAction(action: string, handler: () => void): void {
    const el = this.screenContainer.querySelector(`[data-action="${action}"]`);
    if (el) el.addEventListener('click', handler);
  }

  dispose(): void {
    if (this.titleTouchCleanup) {
      this.titleTouchCleanup();
      this.titleTouchCleanup = null;
    }
    if (this.relicDragCleanup) {
      this.relicDragCleanup();
      this.relicDragCleanup = null;
    }
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
    }
  }
}
