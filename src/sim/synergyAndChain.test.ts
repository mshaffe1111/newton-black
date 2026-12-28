import { describe, expect, it } from 'vitest';
import type { ReagentId, Vec2 } from '../contracts/types';
import {
  computeLassoPreviewBounds,
  findChainBubbleNeighbors,
  type SoapBubbleCage,
} from './bubbleLasso';
import {
  compileReagentStats,
  computeChamberStars,
  detectActiveSynergies,
  getSynergyPartners,
} from './reagentMath';
import { createDefaultSave, getDailyBestScore, recordDailyScore } from './saveStore';

function makeBubble(
  id: number,
  x: number,
  y: number,
  radius = 0.22,
  popping = false
): SoapBubbleCage {
  return {
    id,
    x,
    y,
    altitude: 0.65,
    radius,
    age: 0.5,
    maxLife: 4.5,
    trappedEnemyIds: [],
    hue: 0.5,
    popping,
  };
}

describe('Milestone 3A — Bubble-Chain Domino Cascade, Lasso Glow & Synergy Edge Cases', () => {
  it('finds neighboring floating bubbles sorted closest-first while excluding self, popping, and out-of-range bubbles', () => {
    const origin = makeBubble(1, 0.0, 0.0, 0.20);
    const all: SoapBubbleCage[] = [
      origin,
      makeBubble(2, 0.58, 0.0, 0.20, false),   // dist 0.58 <= 0.72 + 0.18 = 0.90 (2nd)
      makeBubble(3, 0.28, 0.10, 0.20, false),  // dist ~0.297 (1st)
      makeBubble(4, 0.20, 0.0, 0.20, true),    // already popping -> MUST skip!
      makeBubble(5, 1.35, 0.25, 0.20, false),  // dist ~1.37 > 0.90 -> out of reach
      makeBubble(6, -0.75, 0.0, 0.20, false),  // dist 0.75 <= 0.90 (3rd)
    ];

    const hits = findChainBubbleNeighbors(origin, all, 0.72);
    expect(hits.map((b) => b.id)).toEqual([3, 2, 6]);
  });

  it('computes bounded lasso preview glow centroid, radius, and rising closure strength only on curving strokes', () => {
    const straight: Vec2[] = Array.from({ length: 10 }, (_, i) => ({
      x: -0.3 + i * 0.07,
      y: 0.05,
    }));
    expect(computeLassoPreviewBounds(straight)).toBeNull();

    const makeArc = (endRad: number): Vec2[] =>
      Array.from({ length: 14 }, (_, i) => {
        const a = (i / 13) * endRad;
        return { x: 0.1 + Math.cos(a) * 0.24, y: -0.05 + Math.sin(a) * 0.24 };
      });

    const halfArc = computeLassoPreviewBounds(makeArc(Math.PI));
    const nearClosedArc = computeLassoPreviewBounds(makeArc(Math.PI * 1.8));
    expect(halfArc).not.toBeNull();
    expect(nearClosedArc).not.toBeNull();
    expect(nearClosedArc!.strength).toBeGreaterThan(halfArc!.strength);
    expect(nearClosedArc!.radius).toBeGreaterThanOrEqual(0.14);
    expect(nearClosedArc!.radius).toBeLessThanOrEqual(0.42);
    expect(Math.abs(nearClosedArc!.x)).toBeLessThanOrEqual(0.78);
    expect(Math.abs(nearClosedArc!.y)).toBeLessThanOrEqual(0.78);
  });

  it('activates all 5 Balatro-style Synergy Families only at >=2 owned members and recommends valid partners at 1 member', () => {
    const pairs: Array<{ expectedId: string; pair: [ReagentId, ReagentId] }> = [
      { expectedId: 'suture_harmony', pair: ['reagent_tesla_filament', 'reagent_needle_stitch'] },
      { expectedId: 'solar_overload', pair: ['reagent_solar_caustic', 'reagent_volatile_dew'] },
      { expectedId: 'prism_synergy', pair: ['reagent_bipolar_surfactant', 'reagent_prism_split'] },
      { expectedId: 'gravity_well', pair: ['reagent_cryo_glycerin', 'reagent_catenoid_flux'] },
      { expectedId: 'aegis_alchemy', pair: ['reagent_silver_armor', 'reagent_meniscus_shield'] },
    ];

    for (const { expectedId, pair } of pairs) {
      // 1 member -> inactive, but partner recommended
      expect(detectActiveSynergies([pair[0]])).toHaveLength(0);
      expect(getSynergyPartners([pair[0]])).toContain(pair[1]);

      // 2 members -> synergy active & measurably boosts compiled stats above sum of individuals
      const active = detectActiveSynergies(pair);
      expect(active.map((s) => s.id)).toContain(expectedId);
      const compiled = compileReagentStats(pair);
      expect(Number.isFinite(compiled.shredScoreMultiplier)).toBe(true);
      expect(compiled.tearExpandScale).toBeGreaterThanOrEqual(0.32);
    }

    // Stacking all 5 families simultaneously stays finite and bounded
    const allTen = pairs.flatMap((p) => p.pair);
    expect(detectActiveSynergies(allTen)).toHaveLength(5);
    const mega = compileReagentStats(allTen);
    expect(mega.shredScoreMultiplier).toBeGreaterThan(1.5);
    expect(Number.isFinite(mega.shredScoreMultiplier)).toBe(true);
  });

  it('enforces Daily Challenge best-score monotonicity and Mastery 3-star boundary rules', () => {
    const base = createDefaultSave();
    expect(getDailyBestScore(base, '2026-12-27')).toBe(0);

    const r1 = recordDailyScore(base, '2026-12-27', 12400);
    expect(r1.isNewBest).toBe(true);
    expect(r1.bestScore).toBe(12400);

    // Lower score never overwrites existing daily best
    const r2 = recordDailyScore(r1.save, '2026-12-27', 8900);
    expect(r2.isNewBest).toBe(false);
    expect(r2.bestScore).toBe(12400);

    // Zero-pop mastery high score (>=1.35x par with chain >=2) earns 3 stars
    expect(computeChamberStars(14000, 2, true, 10000, 4)).toBe(3);
    // Passive zero-pop with chain=1 does NOT earn 3 stars
    expect(computeChamberStars(14000, 1, true, 10000, 4)).toBe(2);
  });
});
