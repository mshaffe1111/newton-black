import { describe, expect, it } from 'vitest';
import { ACTS, BOSSES, CHAMBERS, REAGENTS, THEMES } from '../contracts/catalog';
import { SoapFilmField } from './fluidField';
import { BASE_PHYSICS_STATS, compileReagentStats, computeChamberStars, computeShredPoints } from './reagentMath';

describe('Gate 1 — Bullpen Catalog Integrity & Economy Math', () => {
  it('enforces exact 5 Acts, 25 Chambers, 5 Bosses, 24 Reagents, 4 Themes with 100% referential integrity', () => {
    expect(ACTS).toHaveLength(5);
    expect(CHAMBERS).toHaveLength(25);
    expect(Object.keys(BOSSES)).toHaveLength(5);
    expect(REAGENTS).toHaveLength(24);
    expect(Object.keys(THEMES)).toHaveLength(4);

    const chamberIds = new Set(CHAMBERS.map((c) => c.id));
    expect(chamberIds.size).toBe(25);

    for (const act of ACTS) {
      expect(act.chamberIds).toHaveLength(5);
      for (const cid of act.chamberIds) {
        expect(chamberIds.has(cid)).toBe(true);
      }
      expect(BOSSES[act.bossId]).toBeDefined();
      const finale = CHAMBERS.find((c) => c.id === act.chamberIds[4]);
      expect(finale?.bossId).toBe(act.bossId);
    }
  });

  it('proves zero dead/placebo reagents — every single reagent measurably alters live physics stats', () => {
    for (const r of REAGENTS) {
      const compiled = compileReagentStats([r.id]);
      expect(compiled).not.toEqual(BASE_PHYSICS_STATS);
    }
  });

  it('prevents passive coasting from hitting 3-star par while rewarding aggressive Newton Black cascades', () => {
    const c1 = CHAMBERS[1]; // Twin-Pin Bridge
    // Passive player who only collects occasional ambient dew without shredding enemies
    const passiveScore = 6 * 200; // 1200 pts
    expect(computeChamberStars(passiveScore, 0, true, c1.parScore, c1.parChain)).toBe(1);

    // Aggressive trap-pop-stitch player chaining 2x -> 4x -> 8x shreds
    let activeScore = 0;
    activeScore += computeShredPoints(1, 1.0); // 350
    activeScore += computeShredPoints(2, 1.0); // 700
    activeScore += computeShredPoints(3, 1.0); // 1400
    activeScore += computeShredPoints(4, 1.0); // 2800
    activeScore += 4 * 500; // 4 heroic stitches
    expect(activeScore).toBeGreaterThanOrEqual(c1.parScore);
    expect(computeChamberStars(activeScore, 4, true, c1.parScore, c1.parChain)).toBe(3);
  });

  it('verifies real SoapFilmField physics: stylus drag creates thick crest ahead and drains Newton Black wake behind', () => {
    const field = new SoapFilmField(64, 64);
    field.reset(CHAMBERS[0]);
    const before = field.sampleThicknessNm(0, 0);
    expect(before).toBeGreaterThan(120);

    // Drag upward from (0,-0.1) to (0,0.1) several ticks
    for (let i = 0; i < 6; i++) {
      field.applyStylusStroke(0, -0.05 + i * 0.02, 0, 0.08, 1.0, 1.3);
      field.step(0.016, CHAMBERS[0]);
    }

    const aheadNm = field.sampleThicknessNm(0, 0.14);
    const wakeNm = field.sampleThicknessNm(0, -0.05);
    expect(aheadNm).toBeGreaterThan(wakeNm + 80);

    // Tap Surfactant Pearl heals thin spot
    field.applyPearlWave(0, -0.05, 0.35, 1.0);
    const healedNm = field.sampleThicknessNm(0, -0.05);
    expect(healedNm).toBeGreaterThan(wakeNm + 90);
  });
});
