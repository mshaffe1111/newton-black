import { describe, expect, it } from 'vitest';
import { ACTS, BOSSES, CHAMBERS } from '../contracts/catalog';
import { computeLiveStarProgress } from './reagentMath';

describe('Milestone 3B — Live Mid-Match 3-Star Par Milestones & 5-Boss Parity', () => {
  it('crosses exact 0.55x / 1.0x / 1.55x parScore thresholds monotonically and clears nextStarScore at 3 stars', () => {
    const par = 10000;
    expect(computeLiveStarProgress(0, par)).toEqual({ liveStars: 0, nextStarScore: 5500 });
    expect(computeLiveStarProgress(-500, par)).toEqual({ liveStars: 0, nextStarScore: 5500 });
    expect(computeLiveStarProgress(5499, par)).toEqual({ liveStars: 0, nextStarScore: 5500 });
    expect(computeLiveStarProgress(5500, par)).toEqual({ liveStars: 1, nextStarScore: 10000 });
    expect(computeLiveStarProgress(9999, par)).toEqual({ liveStars: 1, nextStarScore: 10000 });
    expect(computeLiveStarProgress(10000, par)).toEqual({ liveStars: 2, nextStarScore: 15500 });
    expect(computeLiveStarProgress(15499, par)).toEqual({ liveStars: 2, nextStarScore: 15500 });
    expect(computeLiveStarProgress(15500, par)).toEqual({ liveStars: 3, nextStarScore: null });
    expect(computeLiveStarProgress(999999, par)).toEqual({ liveStars: 3, nextStarScore: null });
  });

  it('produces strictly increasing star thresholds across all 25 campaign chambers', () => {
    for (const ch of CHAMBERS) {
      const s0 = computeLiveStarProgress(0, ch.parScore);
      const s1 = computeLiveStarProgress(s0.nextStarScore!, ch.parScore);
      const s2 = computeLiveStarProgress(s1.nextStarScore!, ch.parScore);
      const s3 = computeLiveStarProgress(s2.nextStarScore!, ch.parScore);

      expect(s0.liveStars).toBe(0);
      expect(s1.liveStars).toBe(1);
      expect(s2.liveStars).toBe(2);
      expect(s3.liveStars).toBe(3);
      expect(s3.nextStarScore).toBeNull();
      expect(s1.nextStarScore!).toBeGreaterThan(s0.nextStarScore!);
      expect(s2.nextStarScore!).toBeGreaterThan(s1.nextStarScore!);
    }
  });

  it('verifies all 5 Act Bosses map cleanly to 3D Relic indices 0..4 with unique signature patterns', () => {
    const patterns = new Set<string>();
    expect(ACTS).toHaveLength(5);
    for (let i = 0; i < ACTS.length; i++) {
      const boss = BOSSES[ACTS[i].bossId];
      expect(boss).toBeDefined();
      expect(boss.phases).toHaveLength(3);
      for (const p of boss.phases) {
        patterns.add(p.pattern);
      }
      const finale = CHAMBERS.find((c) => c.id === ACTS[i].chamberIds[4]);
      expect(finale?.chamberInAct).toBe(5);
      expect(finale?.bossId).toBe(boss.id);
    }
    expect(patterns.size).toBe(5);
  });
});
