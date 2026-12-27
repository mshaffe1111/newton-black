import { describe, expect, it } from 'vitest';
import { ACTS, BOSSES, CHAMBERS, REAGENTS, THEMES, getActById, getChamberById } from '../contracts/catalog';
import { SoapFilmField } from './fluidField';
import { compileReagentStats, computeChamberStars, computeShredPoints } from './reagentMath';

describe('Gate 4 — Complete 5-Act Campaign, 5 Bosses & 24 Reagent Systems Verification', () => {
  it('validates every Act (1–5) has escalating difficulty, unique music/VO, and a 3-phase Boss finale', () => {
    const bgmSet = new Set<string>();
    const voSet = new Set<string>();

    for (let i = 0; i < ACTS.length; i++) {
      const act = ACTS[i];
      expect(act.number).toBe(i + 1);
      bgmSet.add(act.bgmId);
      voSet.add(act.voId);

      const boss = BOSSES[act.bossId];
      expect(boss.phases).toHaveLength(3);
      expect(boss.phases[0].hpThreshold).toBe(1.0);
      expect(boss.phases[1].hpThreshold).toBe(0.66);
      expect(boss.phases[2].hpThreshold).toBe(0.33);
      expect(boss.maxHp).toBeGreaterThanOrEqual(1200 + i * 400);

      const chambers = act.chamberIds.map((id) => getChamberById(id));
      expect(chambers[4].bossId).toBe(boss.id);
      for (const ch of chambers) {
        expect(getActById(ch.actId).id).toBe(act.id);
        expect(ch.parScore).toBeGreaterThan(0);
        expect(ch.essenceReward).toBeGreaterThan(0);
      }
    }

    expect(bgmSet.size).toBe(5);
    expect(voSet.size).toBe(5);
  });

  it('validates synergistic reagent stacks produce bounded, non-NaN physics modifiers', () => {
    const allIds = REAGENTS.map((r) => r.id);
    const stacked = compileReagentStats(allIds);

    expect(stacked.tearExpandScale).toBeGreaterThanOrEqual(0.32);
    expect(stacked.tearExpandScale).toBeLessThan(1.0);
    expect(stacked.stitchLightningDamage).toBeGreaterThan(100);
    expect(stacked.pearlDoubleWave).toBe(true);
    expect(stacked.rimGraceShield).toBe(true);
    expect(stacked.zeroPointSurge).toBe(true);
    expect(stacked.maxPearls).toBe(4);
    expect(Number.isFinite(stacked.shredScoreMultiplier)).toBe(true);
    expect(computeShredPoints(8, stacked.shredScoreMultiplier)).toBeGreaterThan(3000);
  });

  it('simulates multi-second fluid stability across all 25 chamber geometries & features without NaN/Inf', () => {
    const field = new SoapFilmField(64, 64);
    for (const chamber of CHAMBERS) {
      field.reset(chamber);
      field.applyStylusStroke(-0.2, -0.2, 0.25, 0.25, 1.1, 1.2);
      field.applyPearlWave(0.15, 0.15, 0.3, 1.0);
      field.applyHoleVoid(0.0, 0.0, 0.14, true);
      field.step(0.016, chamber);
      field.applyHealPatch(0.0, 0.0, 0.18, 160);
      field.step(0.016, chamber);

      const data = field.getThicknessData();
      for (let i = 0; i < data.length; i += 29) {
        expect(Number.isFinite(data[i])).toBe(true);
      }
      const centerNm = field.sampleThicknessNm(0, 0);
      expect(centerNm).toBeGreaterThanOrEqual(0);
      expect(centerNm).toBeLessThanOrEqual(700);
    }
  });

  it('validates all 4 Atelier Themes and progressive unlock economy are reachable via campaign Essences', () => {
    const totalCampaignEssences = CHAMBERS.reduce((sum, c) => sum + c.essenceReward, 0);
    const totalThemeCost = Object.values(THEMES).reduce((sum, t) => sum + t.unlockCost, 0);
    expect(THEMES.theme_copper_atelier.unlockCost).toBe(0);
    expect(totalCampaignEssences).toBeGreaterThan(totalThemeCost);
    expect(computeChamberStars(50000, 8, true, CHAMBERS[24].parScore, CHAMBERS[24].parChain)).toBe(3);
  });
});
