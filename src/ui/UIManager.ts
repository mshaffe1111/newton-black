import { ACTS, BOSSES, CHAMBERS, REAGENTS, THEMES, getReagentById } from '../contracts/catalog';
import type { ActId, ChamberId, GamePhase, HudSnapshot, QualityTier, ThemeId } from '../contracts/types';
import type { GameController } from '../game/GameController';
import {
  GESTURE_SVG_DRAG,
  GESTURE_SVG_PEARL,
  GESTURE_SVG_STITCH,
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
const ICON_PAUSE = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`;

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
  private selectedAtlasAct: ActId = 'act_1_copper';
  private updateStatusText = '';
  private checkingUpdates = false;
  private unsubscribe: (() => void) | null = null;

  // Cached live HUD DOM references for smooth 60fps in-place updates
  private hudRefs: {
    vignette: HTMLElement | null;
    chamberLabel: HTMLElement | null;
    scoreValue: HTMLElement | null;
    chainBadge: HTMLElement | null;
    reagentStrip: HTMLElement | null;
    timerReadout: HTMLElement | null;
    bossWrap: HTMLElement | null;
    bossName: HTMLElement | null;
    bossHpText: HTMLElement | null;
    bossFill: HTMLElement | null;
    bossPhase: HTMLElement | null;
    onboardingPill: HTMLElement | null;
    onboardingTitle: HTMLElement | null;
    onboardingHint: HTMLElement | null;
    pearlRow: HTMLElement | null;
    muteBtn: HTMLElement | null;
  } = {
    vignette: null,
    chamberLabel: null,
    scoreValue: null,
    chainBadge: null,
    reagentStrip: null,
    timerReadout: null,
    bossWrap: null,
    bossName: null,
    bossHpText: null,
    bossFill: null,
    bossPhase: null,
    onboardingPill: null,
    onboardingTitle: null,
    onboardingHint: null,
    pearlRow: null,
    muteBtn: null,
  };

  constructor(root: HTMLElement, controller: GameController) {
    this.root = root;
    this.controller = controller;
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
    const hud = this.controller.getHud();
    if (hud.phase === 'playing' && this.renderedPhase === 'playing') {
      this.updateLiveHud(hud);
      return;
    }

    this.renderedPhase = hud.phase;
    switch (hud.phase) {
      case 'title':
        this.renderTitleScreen(hud);
        break;
      case 'playing':
        this.renderPlayingHud(hud);
        this.updateLiveHud(hud);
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
        this.renderAtelier();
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
    for (let i = 0; i < this.calloutPool.length; i++) {
      const el = this.calloutPool[i];
      const item = callouts[i];
      if (!item) {
        if (el.style.display !== 'none') el.style.display = 'none';
        continue;
      }
      const screen = renderer.arenaToScreen(item.x, item.y);
      const alpha = Math.min(1, item.life / Math.max(0.25, item.maxLife * 0.45));
      el.style.display = 'block';
      el.textContent = item.text;
      el.style.color = item.color;
      el.style.borderColor = item.color;
      el.style.opacity = alpha.toFixed(2);
      el.style.transform = `translate3d(${Math.round(screen.x)}px, ${Math.round(screen.y)}px, 0) translate(-50%, -50%) scale(${item.scale.toFixed(2)})`;
    }
  }

  // ---------- 1. HERO NON-BOXY START SCREEN ----------

  private renderTitleScreen(hud: HudSnapshot): void {
    const save = this.controller.getSave();
    const hasProgress = save.highestUnlockedIndex > 1 || Object.keys(save.chambers).length > 0;
    const targetChamber = CHAMBERS[Math.min(CHAMBERS.length - 1, Math.max(0, save.highestUnlockedIndex - 1))];
    const primaryLabel = hasProgress
      ? `CONTINUE • ${targetChamber.name.toUpperCase()}`
      : 'BEGIN AWAKENING';

    this.screenContainer.innerHTML = `
      <div class="title-stage">
        <div class="title-top-scrim" aria-hidden="true"></div>
        <div class="title-top-utilities">
          <div class="title-essence-whisper" aria-label="Alchemical Essence">
            <span class="essence-star">✦</span>
            <span>${save.essences.toLocaleString()} ESSENCE</span>
          </div>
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
          <img
            class="title-crest"
            src="./art/crest_newton_black.png"
            alt="Newton Black Optical Crest"
            onerror="this.classList.add('hidden')"
          />
          <h1 class="hero-wordmark">
            <span class="hero-wordmark-halo" aria-hidden="true">NEWTON BLACK</span>
            <span class="hero-wordmark-fill">NEWTON BLACK</span>
          </h1>
          <p class="hero-tagline">THIN-FILM ALCHEMY<br />TOUCH THE LIVING MEMBRANE</p>
        </div>

        <div class="title-command-dock">
          <button class="blade-btn hero-primary" data-action="continue">${escapeHtml(primaryLabel)}</button>
          <div class="title-secondary-blades">
            <button class="blade-btn blade-secondary" data-action="atlas">ATLAS (25)</button>
            <button class="blade-btn blade-secondary" data-action="endless">ENDLESS</button>
            <button class="blade-btn blade-secondary" data-action="daily">DAILY TRIAL</button>
            <button class="blade-btn blade-secondary" data-action="atelier">ATELIER</button>
          </div>
          <div class="update-whisper" data-role="update-whisper">${escapeHtml(this.updateStatusText)}</div>
        </div>
      </div>
    `;

    this.bindAction('continue', () => this.controller.continueCampaign());
    this.bindAction('atlas', () => this.controller.openAtlas());
    this.bindAction('endless', () => this.controller.startEndless());
    this.bindAction('daily', () => this.controller.startDaily());
    this.bindAction('atelier', () => this.controller.openAtelier());
    this.bindAction('codex', () => this.controller.openCodex());
    this.bindAction('settings', () => this.controller.openSettings());
    this.bindAction('toggle-mute', () => {
      const muted = !this.controller.getSave().audio.muted;
      this.controller.updateAudioSettings({ muted });
      this.renderTitleScreen(this.controller.getHud());
    });
    this.bindAction('check-updates', () => {
      void this.runUpdateCheck();
    });
  }

  private async runUpdateCheck(): Promise<void> {
    if (this.checkingUpdates) return;
    this.checkingUpdates = true;
    this.updateStatusText = 'CHECKING BUILD MANIFEST…';
    const whisper = this.screenContainer.querySelector('[data-role="update-whisper"]');
    if (whisper) whisper.textContent = this.updateStatusText;

    const result = await this.controller.checkForUpdates();
    this.updateStatusText = result.message;
    this.checkingUpdates = false;
    const whisperAfter = this.screenContainer.querySelector('[data-role="update-whisper"]');
    if (whisperAfter) whisperAfter.textContent = this.updateStatusText;
  }

  // ---------- 2. DIEGETIC GAMEPLAY HUD (2-ZONE NON-COLLIDING TOP BAR) ----------

  private renderPlayingHud(hud: HudSnapshot): void {
    this.screenContainer.innerHTML = `
      <div class="rim-danger-vignette" data-ref="vignette"></div>
      <div class="hud-shell">
        <div class="hud-top-scrim" aria-hidden="true"></div>

        <div class="hud-top-zone">
          <!-- ROW 1: Strict 1fr auto 1fr inside 100vw, zero overflow on 390px -->
          <div class="hud-top">
            <div class="hud-score-cluster">
              <div class="hud-chamber-label" data-ref="chamberLabel"></div>
              <div class="hud-score-row">
                <span class="hud-score-glyph" aria-hidden="true">✦</span>
                <div class="hud-score-value" data-ref="scoreValue">0</div>
                <div class="hud-chain-badge" data-ref="chainBadge" style="display:none"></div>
              </div>
            </div>

            <div class="hud-center-cluster">
              <div class="hud-timer-readout" data-ref="timerReadout">1:05</div>
            </div>

            <div class="hud-right-utilities">
              <button class="glyph-btn hud-util-btn" data-action="hud-mute" data-ref="muteBtn" aria-label="Toggle Mute">
                ${hud.soundMuted ? ICON_SOUND_OFF : ICON_SOUND_ON}
              </button>
              <button class="glyph-btn hud-util-btn" data-action="hud-pause" aria-label="Pause">${ICON_PAUSE}</button>
            </div>
          </div>

          <!-- ROW 2: Sculpted Boss Bar ONLY when boss active, centered cleanly below Row 1 -->
          <div class="hud-boss-bar-wrap" data-ref="bossWrap" style="display:none">
            <div class="hud-boss-head">
              <div class="hud-boss-name" data-ref="bossName"></div>
              <div class="hud-boss-hp" data-ref="bossHpText"></div>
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
          <div class="onboarding-pill" data-ref="onboardingPill" style="display:none">
            <div class="onboarding-head">
              <span class="onboarding-title" data-ref="onboardingTitle"></span>
              <button class="onboarding-skip" data-action="skip-onboarding">Skip Guide</button>
            </div>
            <p class="onboarding-hint" data-ref="onboardingHint"></p>
          </div>

          <div class="hud-pearl-dock">
            <div class="pearl-tray">
              <div class="pearl-orbs-row" data-ref="pearlRow"></div>
            </div>
            <div class="hud-pearl-caption">PEARL</div>
          </div>
        </div>
      </div>
    `;

    const q = (ref: string) => this.screenContainer.querySelector(`[data-ref="${ref}"]`) as HTMLElement | null;
    this.hudRefs = {
      vignette: q('vignette'),
      chamberLabel: q('chamberLabel'),
      scoreValue: q('scoreValue'),
      chainBadge: q('chainBadge'),
      reagentStrip: q('reagentStrip'),
      timerReadout: q('timerReadout'),
      bossWrap: q('bossWrap'),
      bossName: q('bossName'),
      bossHpText: q('bossHpText'),
      bossFill: q('bossFill'),
      bossPhase: q('bossPhase'),
      onboardingPill: q('onboardingPill'),
      onboardingTitle: q('onboardingTitle'),
      onboardingHint: q('onboardingHint'),
      pearlRow: q('pearlRow'),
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

  private updateLiveHud(hud: HudSnapshot): void {
    const r = this.hudRefs;
    if (r.vignette) {
      r.vignette.style.opacity = hud.rimDanger > 0.25 ? ((hud.rimDanger - 0.25) / 0.75).toFixed(2) : '0';
    }
    if (r.chamberLabel) {
      const labelKey = `${hud.mode}|${hud.act.number}|${hud.chamber.chamberInAct}|${hud.chamber.name}|${hud.endlessWave}`;
      if (r.chamberLabel.dataset.key !== labelKey) {
        r.chamberLabel.dataset.key = labelKey;
        if (hud.mode === 'endless') {
          r.chamberLabel.innerHTML = `WAVE ${hud.endlessWave}`;
        } else if (hud.mode === 'daily') {
          r.chamberLabel.innerHTML = `DAILY<span class="hud-chamber-sub"> • ${escapeHtml(hud.chamber.name)}</span>`;
        } else {
          r.chamberLabel.innerHTML = `ACT ${hud.act.number}-${hud.chamber.chamberInAct}<span class="hud-chamber-sub"> • ${escapeHtml(hud.chamber.name)}</span>`;
        }
      }
    }
    if (r.scoreValue) {
      r.scoreValue.textContent = hud.score.toLocaleString();
    }
    if (r.chainBadge) {
      if (hud.chain >= 2) {
        const mult = Math.pow(2, Math.min(3, hud.chain - 1));
        r.chainBadge.style.display = 'inline-flex';
        r.chainBadge.textContent = `${mult}×`;
      } else {
        r.chainBadge.style.display = 'none';
      }
    }
    if (r.reagentStrip) {
      const wantedKey = hud.activeReagents.join(',');
      if (r.reagentStrip.dataset.key !== wantedKey) {
        r.reagentStrip.dataset.key = wantedKey;
        r.reagentStrip.innerHTML = hud.activeReagents
          .map((id) => {
            const def = getReagentById(id);
            return `<span class="hud-reagent-chip" style="border-left-color:${def.accentHex};color:${def.accentHex}">${renderReagentSvg(def.id, 15, 'hud-reagent-svg')}<span class="hud-reagent-chip-name">${escapeHtml(def.name)}</span></span>`;
          })
          .join('');
      }
    }
    if (r.timerReadout) {
      r.timerReadout.textContent = formatClock(hud.timeRemaining);
    }
    if (r.bossWrap && r.bossName && r.bossHpText && r.bossFill && r.bossPhase) {
      if (hud.boss) {
        r.bossWrap.style.display = 'flex';
        r.bossName.textContent = hud.boss.name;
        const pct = Math.max(0, Math.min(100, (hud.boss.hp / Math.max(1, hud.boss.maxHp)) * 100));
        r.bossHpText.textContent = `${Math.ceil(pct)}%`;
        r.bossFill.style.width = `${pct.toFixed(1)}%`;
        r.bossPhase.textContent = `PHASE ${hud.boss.phase}/3 • ${hud.boss.phaseLabel}`;
      } else {
        r.bossWrap.style.display = 'none';
      }
    }
    if (r.onboardingPill && r.onboardingTitle && r.onboardingHint) {
      if (hud.onboarding.active) {
        r.onboardingPill.style.display = 'block';
        r.onboardingTitle.textContent = hud.onboarding.promptTitle;
        r.onboardingHint.textContent = hud.onboarding.promptHint;
      } else {
        r.onboardingPill.style.display = 'none';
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
      }
    }
  }

  // ---------- 3. BRASS CHAMBER ATLAS (5 ACTS × 25 CHAMBERS) ----------

  private renderAtlas(hud: HudSnapshot): void {
    const save = this.controller.getSave();
    const totalStars = Object.values(save.chambers).reduce((acc, c) => acc + (c?.stars ?? 0), 0);
    const activeAct = ACTS.find((a) => a.id === this.selectedAtlasAct) ?? ACTS[0];
    const actChambers = CHAMBERS.filter((c) => c.actId === activeAct.id);
    const dailyKey = this.controller.getDailyDateKey();
    const dailyBest = save.dailyRecords[dailyKey] ?? 0;

    const actTabsHtml = ACTS.map((a) => {
      const isSelected = a.id === activeAct.id;
      return `<button class="act-tab ${isSelected ? 'active' : ''}" style="--act-accent:${a.accentHex}" data-act="${a.id}">ACT ${a.number}</button>`;
    }).join('');

    const chambersHtml = actChambers
      .map((ch) => {
        const rec = save.chambers[ch.id];
        const unlocked = ch.index <= save.highestUnlockedIndex;
        const stars = rec?.stars ?? 0;
        const starIcons = [1, 2, 3]
          .map((n) => `<span class="${stars >= n ? 'lit' : ''}">★</span>`)
          .join('');
        const bossDef = ch.bossId ? BOSSES[ch.bossId] : null;
        return `
          <button
            class="chamber-plate ${bossDef ? 'boss-plate' : ''} ${unlocked ? '' : 'locked'}"
            style="--act-accent:${bossDef ? '#ff7096' : activeAct.accentHex}"
            data-chamber="${ch.id}"
            ${unlocked ? '' : 'disabled'}
          >
            <div class="chamber-sigil-well ${bossDef ? 'boss' : ''}">
              ${renderFrameShapeSvg(ch.frameShape, Boolean(bossDef))}
            </div>
            <div class="chamber-plate-body">
              <div class="chamber-plate-top">
                <span class="chamber-index">${bossDef ? `BOSS • ${ch.index}` : `CH ${ch.index} • ${ch.frameShape.toUpperCase()}`}</span>
                <span class="star-row">${starIcons}</span>
              </div>
              <div class="chamber-name">${escapeHtml(ch.name)}</div>
              <div class="chamber-desc">${escapeHtml(ch.subtitle)}</div>
              <div class="chamber-meta">
                <span>${rec?.bestScore ? `BEST ${rec.bestScore.toLocaleString()}` : `PAR ${ch.parScore.toLocaleString()}`}</span>
                <span class="chamber-essence">${unlocked ? `+${ch.essenceReward} ✦` : 'LOCKED'}</span>
              </div>
            </div>
          </button>
        `;
      })
      .join('');

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker">CHAMBER ATLAS • ★ ${totalStars} / 75</span>
              <h2 class="overlay-title">ACT ${activeAct.number} • ${escapeHtml(activeAct.name)}</h2>
            </div>
            <button class="blade-btn blade-secondary blade-compact" data-action="close">BACK</button>
          </div>

          <div class="act-tab-row" role="tablist" aria-label="Campaign Acts">${actTabsHtml}</div>

          <div class="act-banner" style="--act-accent:${activeAct.accentHex}">
            <span class="act-banner-sub">${escapeHtml(activeAct.subtitle)}</span>
            <span class="act-banner-twist">${escapeHtml(activeAct.twistLabel)}</span>
          </div>

          <div class="overlay-scroll">
            <div class="chamber-grid">${chambersHtml}</div>

            <div class="atlas-mode-row">
              <button class="blade-btn" data-action="atlas-endless">
                ENDLESS ASCENSION ${save.endlessBestWave > 0 ? `(WAVE ${save.endlessBestWave})` : ''}
              </button>
              <button class="blade-btn blade-secondary" data-action="atlas-daily">
                DAILY SEED • ${dailyKey} ${dailyBest > 0 ? `(BEST ${dailyBest.toLocaleString()})` : ''}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindAction('close', () => this.controller.closeOverlay());
    this.bindAction('atlas-endless', () => this.controller.startEndless());
    this.bindAction('atlas-daily', () => this.controller.startDaily());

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

  // ---------- 4. 5-SECOND ALCHEMICAL REAGENT DRAFT ----------

  private renderReagentDraft(hud: HudSnapshot): void {
    const cardsHtml = hud.draftChoices
      .map((id) => {
        const def = getReagentById(id);
        return `
          <button class="reagent-card rarity-${def.rarity}" style="--accent:${def.accentHex}" data-reagent="${def.id}">
            <div class="reagent-filigree" aria-hidden="true"></div>
            <div class="reagent-card-top">
              <div class="reagent-medallion">
                <div class="reagent-medallion-ring">
                  ${renderReagentSvg(def.id, 34)}
                </div>
              </div>
              <div class="reagent-head-meta">
                <span class="reagent-rarity-badge">${def.rarity.toUpperCase()}</span>
                <span class="reagent-tag">${escapeHtml(def.tag)}</span>
              </div>
            </div>
            <div class="reagent-name">${escapeHtml(def.name)}</div>
            <div class="reagent-summary">${escapeHtml(def.summary)}</div>
            <div class="reagent-cta-strip">
              <span>TAP TO INFUSE</span>
              <span class="reagent-cta-arrow">✦</span>
            </div>
          </button>
        `;
      })
      .join('');

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="overlay-sheet draft-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker">ALCHEMICAL REAGENT DRAFT</span>
              <h2 class="overlay-title">INFUSE ONE OPTICAL LAW</h2>
            </div>
          </div>
          <div class="overlay-scroll">
            <div class="draft-grid">${cardsHtml}</div>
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
          <div class="codex-entry codex-boss-entry" style="--accent:#ff7096">
            <div class="codex-sigil-badge boss">${renderBossSvg(b.id, 24)}</div>
            <div class="codex-entry-body">
              <div class="codex-entry-head">
                <span>${escapeHtml(b.name)}</span>
                <span class="codex-entry-tag">${b.maxHp} HP</span>
              </div>
              <div class="codex-entry-desc">${escapeHtml(b.title)} — ${b.phases.map((p) => p.label).join(' → ')}</div>
            </div>
          </div>
        `
      )
      .join('');

    const reagentsHtml = REAGENTS.map(
      (r) => `
        <div class="codex-entry" style="--accent:${r.accentHex}">
          <div class="codex-sigil-badge">${renderReagentSvg(r.id, 22)}</div>
          <div class="codex-entry-body">
            <div class="codex-entry-head">
              <span>${escapeHtml(r.name)}</span>
              <span class="codex-entry-tag" style="color:${r.accentHex}">${escapeHtml(r.tag)}</span>
            </div>
            <div class="codex-entry-desc">${escapeHtml(r.summary)}</div>
          </div>
        </div>
      `
    ).join('');

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker">VISUAL FIELD GUIDE</span>
              <h2 class="overlay-title">COLOR IS PHYSICS</h2>
            </div>
            <button class="blade-btn blade-secondary blade-compact" data-action="close">CLOSE</button>
          </div>

          <div class="overlay-scroll">
            <div class="spectrum-bar-wrap">
              <div class="spectrum-bar" aria-label="Optical Film Thickness Spectrum"></div>
              <div class="spectrum-legend">
                <div class="spectrum-item" style="--swatch:#5d4685">
                  <strong>&lt; 20nm • NEWTON BLACK</strong>
                  Lethal void! Expanding rim shreds enemies — never let it touch the copper ring.
                </div>
                <div class="spectrum-item" style="--swatch:#b97aff">
                  <strong>1.8s • METASTABLE FLASH</strong>
                  Crackling violet warning right before Snap-Pop — lure foes in or slash shut early.
                </div>
                <div class="spectrum-item" style="--swatch:#e2ecff">
                  <strong>20–180nm • SILVER</strong>
                  Critical warning film. One more wake pass sparks a Metastable Black pocket.
                </div>
                <div class="spectrum-item" style="--swatch:#f6b84c">
                  <strong>180–340nm • GOLD</strong>
                  High-tension slingshot crest. Plows predators &amp; surfs Resonance Dew.
                </div>
                <div class="spectrum-item" style="--swatch:#f25fd5">
                  <strong>340–460nm • MAGENTA</strong>
                  Focuses overhead Sunbeam Caustics &amp; ricochets Prism Split shockwaves.
                </div>
                <div class="spectrum-item" style="--swatch:#2be3a4">
                  <strong>460+ nm • EMERALD</strong>
                  Thick viscous refuge. Slows chasing predators &amp; cushions the copper rim.
                </div>
              </div>
            </div>

            <div class="gesture-grid">
              <div class="gesture-panel">
                <div class="gesture-diagram-frame">${GESTURE_SVG_DRAG}</div>
                <h3>1. DRAG TO CARVE</h3>
                <p>Glide one thumb to plow a Gold wave ahead (pushing enemies) while draining a Newton Black trap behind.</p>
              </div>

              <div class="gesture-panel">
                <div class="gesture-diagram-frame">${GESTURE_SVG_STITCH}</div>
                <h3>2. SLASH TO STITCH</h3>
                <p>Swipe swiftly right across any open black hole to weld it shut in copper before it reaches the ring.</p>
              </div>

              <div class="gesture-panel">
                <div class="gesture-diagram-frame">${GESTURE_SVG_PEARL}</div>
                <h3>3. TAP FOR PEARL</h3>
                <p>Short-tap anywhere to burst a rainbow Marangoni Pearl: heals thin film, pushes enemies &amp; cracks Prism Shields.</p>
              </div>
            </div>

            <h3 class="codex-section-heading">FIVE CATHEDRAL BOSSES</h3>
            <div class="codex-list-grid">${bossesHtml}</div>

            <h3 class="codex-section-heading">24 ALCHEMICAL REAGENTS</h3>
            <div class="codex-list-grid">${reagentsHtml}</div>
          </div>
        </div>
      </div>
    `;

    this.bindAction('close', () => this.controller.closeOverlay());
  }

  // ---------- 6. ATELIER THEMES GALLERY (UNOBSTRUCTED LIVE 3D SHOWCASE!) ----------

  private renderAtelier(): void {
    const save = this.controller.getSave();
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
          ? `UNLOCK • ${activeTheme.unlockCost} ✦`
          : `NEEDS ${activeTheme.unlockCost} ✦`;

    const swatchTabsHtml = Object.values(THEMES)
      .map((theme) => {
        const isSelected = theme.id === activeTheme.id;
        const isEquipped = save.activeTheme === theme.id;
        const isUnlocked = save.unlockedThemes.includes(theme.id);
        const statusMark = isEquipped
          ? '<span class="swatch-badge equipped" aria-label="Equipped">✦</span>'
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

    this.screenContainer.innerHTML = `
      <div class="atelier-stage">
        <div class="atelier-topbar">
          <div class="atelier-top-left">
            <h2 class="atelier-title">ATELIER</h2>
            <span class="atelier-essence">✦ ${save.essences.toLocaleString()}</span>
          </div>
          <div class="utility-row">
            ${(window as unknown as { NewtonAndroid?: { openLiveWallpaperPicker?: () => void } }).NewtonAndroid?.openLiveWallpaperPicker ? '<button class="blade-btn blade-compact" data-action="android-wallpaper">SET WALLPAPER</button>' : ''}
            <button class="blade-btn blade-secondary blade-compact" data-action="close">DONE</button>
          </div>
        </div>

        <!-- Open ~65% transparent showcase window: touch/ripple the live 3D ring unobstructed! -->
        <div class="atelier-showcase-window" aria-hidden="true"></div>

        <div class="atelier-bottom-dock" style="--bezel:${activeTheme.bezelColor}">
          <div class="atelier-swatch-strip" role="tablist" aria-label="Atelier Frame Materials">
            ${swatchTabsHtml}
          </div>
          <div class="atelier-active-bar">
            <div class="atelier-active-info">
              <div class="atelier-active-name">${escapeHtml(activeTheme.name)}</div>
              <div class="atelier-active-tagline">${escapeHtml(activeTheme.tagline)}</div>
            </div>
            <button
              class="blade-btn atelier-cta-btn ${equipped ? 'blade-secondary' : ''}"
              data-theme-select="${activeTheme.id}"
              ${equipped || (!unlocked && !canAfford) ? 'disabled' : ''}
            >
              ${ctaLabel}
            </button>
          </div>
        </div>
      </div>
    `;

    this.bindAction('close', () => this.controller.closeOverlay());
    this.bindAction('android-wallpaper', () => {
      const bridge = (window as unknown as { NewtonAndroid?: { openLiveWallpaperPicker?: () => void; syncWallpaperTheme?: (t: string) => void } }).NewtonAndroid;
      bridge?.syncWallpaperTheme?.(activeTheme.id);
      bridge?.openLiveWallpaperPicker?.();
    });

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

  // ---------- 7. SETTINGS ----------

  private renderSettings(hud: HudSnapshot): void {
    const save = this.controller.getSave();
    const tiers: Array<'auto' | QualityTier> = ['auto', 'ultra', 'high', 'medium', 'low'];
    const tierButtons = tiers
      .map(
        (t) =>
          `<button class="tier-btn ${save.qualityPreference === t ? 'active' : ''}" data-tier="${t}">${t.toUpperCase()}</button>`
      )
      .join('');

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="overlay-sheet">
          <div class="overlay-header">
            <div class="overlay-title-group">
              <span class="overlay-kicker">ATELIER CALIBRATION • ${hud.fps} FPS (${hud.qualityTier.toUpperCase()})</span>
              <h2 class="overlay-title">SETTINGS</h2>
            </div>
            <button class="blade-btn blade-secondary blade-compact" data-action="close">CLOSE</button>
          </div>

          <div class="overlay-scroll">
            <div class="settings-grid">
              <div class="settings-group">
                <h3>AUDIO MIX</h3>
                ${this.renderSlider('masterVolume', 'Master Volume', save.audio.masterVolume)}
                ${this.renderSlider('musicVolume', 'Music Score', save.audio.musicVolume)}
                ${this.renderSlider('sfxVolume', 'Optical Foley SFX', save.audio.sfxVolume)}
                ${this.renderSlider('voVolume', 'Voice Narration', save.audio.voVolume)}
                <div>
                  <button class="blade-btn blade-secondary" data-action="settings-mute">
                    ${save.audio.muted ? 'UNMUTE ALL AUDIO' : 'MUTE ALL AUDIO'}
                  </button>
                </div>
              </div>

              <div class="settings-group">
                <h3>GRAPHICS &amp; FEEL</h3>
                <div style="font-size:13.5px;color:var(--text-muted)">
                  Auto Governor targets 60 FPS with a 30 FPS mobile safety floor.
                </div>
                <div class="tier-row">${tierButtons}</div>

                <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:6px">
                  <button class="blade-btn blade-secondary" data-action="toggle-haptics">
                    HAPTICS: ${save.hapticsEnabled ? 'ON' : 'OFF'}
                  </button>
                  <button class="blade-btn blade-secondary" data-action="reset-tutorial">
                    ${save.onboardingCompleted ? 'REPLAY FIRST TOUCH' : 'FIRST TOUCH ARMED'}
                  </button>
                </div>

                <div style="margin-top:8px;display:flex;flex-direction:column;gap:6px">
                  <button class="blade-btn blade-secondary" data-action="settings-updates">CHECK FOR UPDATES</button>
                  <div class="update-whisper" style="text-align:left" data-role="update-whisper">${escapeHtml(this.updateStatusText)}</div>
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
      this.renderSettings(this.controller.getHud());
    });
    this.bindAction('toggle-haptics', () => {
      this.controller.setHapticsEnabled(!this.controller.getSave().hapticsEnabled);
      this.renderSettings(this.controller.getHud());
    });
    this.bindAction('reset-tutorial', () => {
      this.controller.resetOnboarding();
      this.renderSettings(this.controller.getHud());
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
          this.renderSettings(this.controller.getHud());
        }
      });
    });
  }

  private renderSlider(key: string, label: string, value: number): string {
    return `
      <label class="slider-row">
        <span class="slider-row-head">
          <span>${label}</span>
          <span data-val>${Math.round(value * 100)}%</span>
        </span>
        <input type="range" min="0" max="1" step="0.05" value="${value.toFixed(2)}" data-audio-key="${key}" />
      </label>
    `;
  }

  // ---------- 8. PAUSE, VICTORY CEREMONY & DEFEAT ----------

  private renderPause(hud: HudSnapshot): void {
    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="ceremony-panel">
          <div class="overlay-kicker">ACT ${hud.act.number}-${hud.chamber.chamberInAct} • ${escapeHtml(hud.chamber.name)}</div>
          <h2 class="overlay-title">MEMBRANE SUSPENDED</h2>
          <div class="ceremony-actions">
            <button class="blade-btn hero-primary" data-action="resume">RESUME</button>
            <button class="blade-btn blade-secondary" data-action="restart">RESTART</button>
            <button class="blade-btn blade-secondary" data-action="codex">FIELD GUIDE</button>
            <button class="blade-btn blade-secondary" data-action="settings">SETTINGS</button>
            <button class="blade-btn blade-secondary" data-action="title">TITLE</button>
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

  private renderVictory(hud: HudSnapshot): void {
    const starsHtml = [1, 2, 3]
      .map((n) => `<span class="star ${hud.earnedStars >= n ? 'earned' : ''}">★</span>`)
      .join('');

    const isCampaignFinale = hud.mode === 'campaign' && hud.chamber.index >= CHAMBERS.length;
    const nextLabel =
      hud.mode === 'endless'
        ? 'DRAFT REAGENT • NEXT WAVE'
        : hud.mode === 'daily'
          ? 'RETURN TO TITLE'
          : !isCampaignFinale
            ? hud.chamber.chamberInAct < 5
              ? 'DRAFT REAGENT & CONTINUE'
              : 'ENTER NEXT ACT'
            : 'ENTER ENDLESS';

    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop victory-backdrop">
        <div class="ceremony-panel">
          <div class="overlay-kicker">${escapeHtml(hud.chamber.name)} • HARMONY PRESERVED</div>
          <h2 class="overlay-title">${isCampaignFinale ? 'CATHEDRAL MASTERED' : 'CHAMBER MASTERED'}</h2>
          <div class="ceremony-stars" aria-label="${hud.earnedStars} of 3 Mastery Stars">${starsHtml}</div>
          <div class="ceremony-stats">
            <div class="ceremony-stat">
              <div class="ceremony-stat-label">SCORE</div>
              <div class="ceremony-stat-val">${hud.score.toLocaleString()}</div>
            </div>
            <div class="ceremony-stat">
              <div class="ceremony-stat-label">ESSENCE EARNED</div>
              <div class="ceremony-stat-val" style="color:var(--gold-bright)">+${hud.earnedEssences} ✦</div>
            </div>
            <div class="ceremony-stat">
              <div class="ceremony-stat-label">BEST CHAIN</div>
              <div class="ceremony-stat-val">${hud.bestChainInRun > 0 ? `${Math.pow(2, Math.min(3, hud.bestChainInRun - 1))}×` : '1×'}</div>
            </div>
            <div class="ceremony-stat">
              <div class="ceremony-stat-label">SHREDS / STITCHES</div>
              <div class="ceremony-stat-val">${hud.shredsTotal} / ${hud.stitchesTotal}</div>
            </div>
          </div>
          <div class="ceremony-actions">
            <button class="blade-btn hero-primary" data-action="victory-next">${nextLabel}</button>
            <button class="blade-btn blade-secondary" data-action="restart">REPLAY</button>
            <button class="blade-btn blade-secondary" data-action="atlas">ATLAS</button>
          </div>
        </div>
      </div>
    `;

    this.bindAction('victory-next', () => {
      if (isCampaignFinale) this.controller.startEndless();
      else this.controller.advanceFromVictory();
    });
    this.bindAction('restart', () => this.controller.restartChamber());
    this.bindAction('atlas', () => this.controller.openAtlas());
  }

  private renderDefeat(hud: HudSnapshot): void {
    this.screenContainer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="ceremony-panel" style="border-top-color:#ff4d79">
          <div class="overlay-kicker" style="color:#ff8fab">${escapeHtml(hud.chamber.name)}</div>
          <h2 class="overlay-title" style="color:#ffcad8">MEMBRANE SHATTERED</h2>
          <div class="ceremony-stats">
            <div class="ceremony-stat">
              <div class="ceremony-stat-label">FINAL SCORE</div>
              <div class="ceremony-stat-val">${hud.score.toLocaleString()}</div>
            </div>
            <div class="ceremony-stat">
              <div class="ceremony-stat-label">SHREDS / STITCHES</div>
              <div class="ceremony-stat-val">${hud.shredsTotal} / ${hud.stitchesTotal}</div>
            </div>
          </div>
          <div class="ceremony-actions">
            <button class="blade-btn hero-primary" data-action="retry">RETRY INSTANTLY</button>
            <button class="blade-btn blade-secondary" data-action="atlas">ATLAS</button>
            <button class="blade-btn blade-secondary" data-action="title">TITLE</button>
          </div>
        </div>
      </div>
    `;

    this.bindAction('retry', () => this.controller.restartChamber());
    this.bindAction('atlas', () => this.controller.openAtlas());
    this.bindAction('title', () => this.controller.returnToTitle());
  }

  private bindAction(action: string, handler: () => void): void {
    const el = this.screenContainer.querySelector(`[data-action="${action}"]`);
    if (el) el.addEventListener('click', handler);
  }

  dispose(): void {
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
    }
  }
}
