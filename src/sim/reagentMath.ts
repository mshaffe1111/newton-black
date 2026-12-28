import { getReagentById } from '../contracts/catalog';
import type { ReagentId } from '../contracts/types';

export interface CompiledPhysicsStats {
  tearExpandScale: number;
  stitchLightningDamage: number;
  pearlDoubleWave: boolean;
  crestPushPower: number;
  causticBurnDps: number;
  prismRicochetCount: number;
  pinGravityPull: number;
  shredScoreMultiplier: number;
  silverDrainResist: number;
  shredPearlRefill: number;
  stitchRadiusBonus: number;
  metaDurationSec: number;
  dewExplodeRadius: number;
  wakeDrainEfficiency: number;
  emeraldSlowBoost: number;
  stitchHealAmount: number;
  pearlRadiusScale: number;
  maxPearls: number;
  rimGraceShield: boolean;
  rimShredRadiusBonus: number;
  thermalShield: boolean;
  goldWaveSpeedBonus: number;
  bossDamageBonus: number;
  zeroPointSurge: boolean;
}

export const BASE_PHYSICS_STATS: CompiledPhysicsStats = {
  tearExpandScale: 1.0,
  stitchLightningDamage: 0,
  pearlDoubleWave: false,
  crestPushPower: 1.0,
  causticBurnDps: 0,
  prismRicochetCount: 0,
  pinGravityPull: 0,
  shredScoreMultiplier: 1.0,
  silverDrainResist: 0,
  shredPearlRefill: 0.28,
  stitchRadiusBonus: 0,
  metaDurationSec: 1.8,
  dewExplodeRadius: 0,
  wakeDrainEfficiency: 1.0,
  emeraldSlowBoost: 0,
  stitchHealAmount: 140,
  pearlRadiusScale: 1.0,
  maxPearls: 3,
  rimGraceShield: false,
  rimShredRadiusBonus: 0,
  thermalShield: false,
  goldWaveSpeedBonus: 0,
  bossDamageBonus: 0,
  zeroPointSurge: false,
};

export interface ActiveSynergy {
  id: 'suture_harmony' | 'solar_overload' | 'prism_synergy' | 'gravity_well' | 'aegis_alchemy';
  name: string;
  bonusLabel: string;
  scoreMult: number;
}

const SYNERGY_FAMILIES: Array<{
  id: ActiveSynergy['id'];
  name: string;
  bonusLabel: string;
  scoreMult: number;
  members: ReagentId[];
}> = [
  {
    id: 'suture_harmony',
    name: 'SUTURE HARMONY',
    bonusLabel: '+35% WELD & SUTURE',
    scoreMult: 1.35,
    members: [
      'reagent_tesla_filament',
      'reagent_copper_resonance',
      'reagent_needle_stitch',
      'reagent_zero_point',
      'reagent_mercury_crests',
    ],
  },
  {
    id: 'solar_overload',
    name: 'SOLAR OVERLOAD',
    bonusLabel: '+35% SOLAR & DEW',
    scoreMult: 1.35,
    members: [
      'reagent_solar_caustic',
      'reagent_gilded_wake',
      'reagent_thermal_balance',
      'reagent_volatile_dew',
      'reagent_refraction_lens',
    ],
  },
  {
    id: 'prism_synergy',
    name: 'PRISM SYNERGY',
    bonusLabel: '+40% ZONE & CHAIN',
    scoreMult: 1.4,
    members: [
      'reagent_bipolar_surfactant',
      'reagent_prism_split',
      'reagent_pearl_cascade',
      'reagent_harmonic_echo',
      'reagent_void_siphon',
    ],
  },
  {
    id: 'gravity_well',
    name: 'GRAVITY WELL',
    bonusLabel: '+35% RIM & BOSS',
    scoreMult: 1.35,
    members: [
      'reagent_cryo_glycerin',
      'reagent_magnetic_pins',
      'reagent_catenoid_flux',
      'reagent_obsidian_edge',
      'reagent_quantum_rim',
    ],
  },
  {
    id: 'aegis_alchemy',
    name: 'AEGIS ALCHEMY',
    bonusLabel: '+30% CLUTCH & HEAL',
    scoreMult: 1.3,
    members: [
      'reagent_silver_armor',
      'reagent_amber_viscosity',
      'reagent_meniscus_shield',
      'reagent_capillary_surge',
    ],
  },
];

export function detectActiveSynergies(reagentIds: ReagentId[]): ActiveSynergy[] {
  if (reagentIds.length < 2) return [];
  const owned = new Set(reagentIds);
  const active: ActiveSynergy[] = [];
  for (const fam of SYNERGY_FAMILIES) {
    let matches = 0;
    for (const m of fam.members) {
      if (owned.has(m)) matches += 1;
    }
    if (matches >= 2) {
      active.push({
        id: fam.id,
        name: fam.name,
        bonusLabel: fam.bonusLabel,
        scoreMult: fam.scoreMult,
      });
    }
  }
  return active;
}

/**
 * Returns unowned reagents that complete a Balatro-style Synergy family (currently at 1 owned member).
 */
export function getSynergyPartners(reagentIds: ReagentId[]): ReagentId[] {
  if (reagentIds.length === 0) return [];
  const owned = new Set(reagentIds);
  const partners = new Set<ReagentId>();
  for (const fam of SYNERGY_FAMILIES) {
    let matches = 0;
    for (const m of fam.members) {
      if (owned.has(m)) matches += 1;
    }
    if (matches === 1) {
      for (const m of fam.members) {
        if (!owned.has(m)) partners.add(m);
      }
    }
  }
  return Array.from(partners);
}

export function compileReagentStats(reagentIds: ReagentId[]): CompiledPhysicsStats {
  const stats: CompiledPhysicsStats = { ...BASE_PHYSICS_STATS };

  for (const id of reagentIds) {
    const def = getReagentById(id);
    const m = def.modifiers;
    if (m.tearExpandScale !== undefined) stats.tearExpandScale *= m.tearExpandScale;
    if (m.stitchLightningDamage !== undefined) stats.stitchLightningDamage += m.stitchLightningDamage;
    if (m.pearlDoubleWave) stats.pearlDoubleWave = true;
    if (m.crestPushPower !== undefined) stats.crestPushPower *= m.crestPushPower;
    if (m.causticBurnDps !== undefined) stats.causticBurnDps += m.causticBurnDps;
    if (m.prismRicochetCount !== undefined) stats.prismRicochetCount += m.prismRicochetCount;
    if (m.pinGravityPull !== undefined) stats.pinGravityPull += m.pinGravityPull;
    if (m.shredScoreMultiplier !== undefined) stats.shredScoreMultiplier *= m.shredScoreMultiplier;
    if (m.silverDrainResist !== undefined) {
      stats.silverDrainResist = Math.min(0.8, stats.silverDrainResist + m.silverDrainResist);
    }
    if (m.shredPearlRefill !== undefined) stats.shredPearlRefill += m.shredPearlRefill;
    if (m.stitchRadiusBonus !== undefined) stats.stitchRadiusBonus += m.stitchRadiusBonus;
    if (m.metaFlashBonusSec !== undefined) stats.metaDurationSec += m.metaFlashBonusSec;
    if (m.dewExplodeRadius !== undefined) stats.dewExplodeRadius = Math.max(stats.dewExplodeRadius, m.dewExplodeRadius);
    if (m.wakeDrainEfficiency !== undefined) stats.wakeDrainEfficiency *= m.wakeDrainEfficiency;
    if (m.emeraldSlowBoost !== undefined) stats.emeraldSlowBoost = Math.min(0.65, stats.emeraldSlowBoost + m.emeraldSlowBoost);
    if (m.stitchHealAmount !== undefined) stats.stitchHealAmount += m.stitchHealAmount;
    if (m.pearlRadiusScale !== undefined) stats.pearlRadiusScale *= m.pearlRadiusScale;
    if (m.pearlMaxChargesBonus !== undefined) stats.maxPearls += m.pearlMaxChargesBonus;
    if (m.rimGraceShield) stats.rimGraceShield = true;
    if (m.rimShredRadiusBonus !== undefined) stats.rimShredRadiusBonus += m.rimShredRadiusBonus;
    if (m.thermalShield) stats.thermalShield = true;
    if (m.goldWaveSpeedBonus !== undefined) stats.goldWaveSpeedBonus += m.goldWaveSpeedBonus;
    if (m.bossDamageBonus !== undefined) stats.bossDamageBonus += m.bossDamageBonus;
    if (m.zeroPointSurge) stats.zeroPointSurge = true;
  }

  // Balatro-style Specimen Synergies apply genuine multiplicative mastery bonuses when 2+ complementary reagents stack!
  const synergies = detectActiveSynergies(reagentIds);
  for (const syn of synergies) {
    if (syn.id === 'suture_harmony') {
      stats.stitchRadiusBonus += 0.12;
      stats.shredScoreMultiplier *= 1.12;
    } else if (syn.id === 'solar_overload') {
      stats.shredPearlRefill += 0.08;
      stats.shredScoreMultiplier *= 1.12;
    } else if (syn.id === 'prism_synergy') {
      stats.shredScoreMultiplier *= 1.18;
    } else if (syn.id === 'gravity_well') {
      stats.bossDamageBonus += 0.22;
      stats.rimShredRadiusBonus += 0.08;
    } else if (syn.id === 'aegis_alchemy') {
      stats.stitchHealAmount += 35;
      stats.shredScoreMultiplier *= 1.1;
    }
  }

  stats.tearExpandScale = Math.max(0.32, stats.tearExpandScale);
  return stats;
}

export function computeShredPoints(chainCount: number, scoreMultiplier: number): number {
  const clamped = Math.max(1, Math.min(8, chainCount));
  const cascadeMult = Math.pow(2, Math.min(3, clamped - 1)); // 1x, 2x, 4x, 8x
  return Math.round(350 * cascadeMult * scoreMultiplier);
}

export function computeChamberStars(
  score: number,
  bestChain: number,
  zeroPop: boolean,
  parScore: number,
  parChain: number
): 1 | 2 | 3 {
  let stars: 1 | 2 | 3 = 1;
  if (score >= parScore * 0.85 || bestChain >= parChain) stars = 2;
  // Require real Chain Shred mastery (never passive 1x stalling) to earn 3 full stars
  if (score >= parScore && bestChain >= parChain) {
    stars = 3;
  } else if (score >= parScore * 1.35 && zeroPop && bestChain >= 2) {
    stars = 3;
  }
  return stars;
}

/**
 * Live mid-match 3-star Par milestone calculator (0.55x / 1.0x / 1.55x parScore)
 * powering the campaign HUD star pips & ascending golden star-bell chimes.
 */
export function computeLiveStarProgress(
  score: number,
  parScore: number
): { liveStars: 0 | 1 | 2 | 3; nextStarScore: number | null } {
  const s = Math.max(0, Math.round(score));
  const par = Math.max(100, parScore);
  const t1 = Math.round(par * 0.55);
  const t2 = Math.round(par * 1.0);
  const t3 = Math.round(par * 1.55);
  if (s >= t3) return { liveStars: 3, nextStarScore: null };
  if (s >= t2) return { liveStars: 2, nextStarScore: t3 };
  if (s >= t1) return { liveStars: 1, nextStarScore: t2 };
  return { liveStars: 0, nextStarScore: t1 };
}
