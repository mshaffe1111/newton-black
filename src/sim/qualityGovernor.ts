import type { IQualityGovernor } from '../contracts/interfaces';
import type { QualityTier } from '../contracts/types';

interface TierProfile {
  dprCap: number;
  bloomEnabled: boolean;
  meshSegments: number;
  simScale: number;
}

const PROFILES: Record<QualityTier, TierProfile> = {
  ultra: { dprCap: 1.5, bloomEnabled: true, meshSegments: 80, simScale: 1.0 },
  high: { dprCap: 1.25, bloomEnabled: true, meshSegments: 68, simScale: 1.0 },
  medium: { dprCap: 1.1, bloomEnabled: true, meshSegments: 56, simScale: 0.85 },
  low: { dprCap: 1.0, bloomEnabled: false, meshSegments: 44, simScale: 0.7 },
};

const TIER_ORDER: QualityTier[] = ['low', 'medium', 'high', 'ultra'];

export class QualityGovernor implements IQualityGovernor {
  private preference: 'auto' | QualityTier = 'auto';
  private activeTier: QualityTier = 'high';
  private emaFps = 60;
  private lowStreakSec = 0;
  private highStreakSec = 0;

  constructor(initialPref: 'auto' | QualityTier = 'auto') {
    this.preference = initialPref;
    if (initialPref !== 'auto') {
      this.activeTier = initialPref;
    } else {
      const mobileHint =
        typeof navigator !== 'undefined' &&
        /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
      const wideDesktopHint =
        typeof window !== 'undefined' && window.innerWidth >= 1200;
      // Start desktop >=1200px & mobile at 'high' for instant locked 60 FPS
      this.activeTier = mobileHint || wideDesktopHint ? 'high' : 'ultra';
    }
  }

  get tier(): QualityTier {
    return this.activeTier;
  }
  get fps(): number {
    return Math.round(this.emaFps);
  }
  get dprCap(): number {
    const base = PROFILES[this.activeTier].dprCap;
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1600) {
        return Math.min(base, 1.0);
      }
      if (window.innerWidth >= 1200) {
        return Math.min(base, 1.25);
      }
    }
    return base;
  }
  get bloomEnabled(): boolean {
    return PROFILES[this.activeTier].bloomEnabled;
  }
  get meshSegments(): number {
    return PROFILES[this.activeTier].meshSegments;
  }
  get simScale(): number {
    return PROFILES[this.activeTier].simScale;
  }

  setPreference(pref: 'auto' | QualityTier): void {
    this.preference = pref;
    this.lowStreakSec = 0;
    this.highStreakSec = 0;
    if (pref !== 'auto') {
      this.activeTier = pref;
    } else {
      // Immediately re-evaluate active tier from live FPS so LOW -> AUTO snaps straight to ULTRA/HIGH
      if (this.emaFps >= 54) {
        this.activeTier = 'ultra';
      } else if (this.emaFps >= 45) {
        this.activeTier = 'high';
      } else if (this.emaFps >= 34) {
        this.activeTier = 'medium';
      } else {
        this.activeTier = 'low';
      }
    }
  }

  recordFrame(dtMs: number): void {
    if (dtMs <= 0 || dtMs > 250) return;
    const instFps = 1000 / dtMs;
    this.emaFps = this.emaFps * 0.92 + instFps * 0.08;

    if (this.preference !== 'auto') return;

    const dtSec = dtMs / 1000;
    if (this.emaFps < 48) {
      this.lowStreakSec += dtSec;
      this.highStreakSec = 0;
      if (this.lowStreakSec > 1.8) {
        const idx = TIER_ORDER.indexOf(this.activeTier);
        if (idx > 0) this.activeTier = TIER_ORDER[idx - 1];
        this.lowStreakSec = 0;
      }
    } else if (this.emaFps > 57) {
      this.highStreakSec += dtSec;
      this.lowStreakSec = 0;
      if (this.highStreakSec > 5.0) {
        const idx = TIER_ORDER.indexOf(this.activeTier);
        if (idx < TIER_ORDER.length - 1) this.activeTier = TIER_ORDER[idx + 1];
        this.highStreakSec = 0;
      }
    } else {
      this.lowStreakSec = Math.max(0, this.lowStreakSec - dtSec * 0.5);
      this.highStreakSec = Math.max(0, this.highStreakSec - dtSec * 0.5);
    }
  }
}
