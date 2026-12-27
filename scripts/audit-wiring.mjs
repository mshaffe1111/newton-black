import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');
const PUBLIC_DIR = path.join(ROOT, 'public');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const srcFiles = walk(SRC_DIR).filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'));
const allSrcText = srcFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');

const failures = [];

// 1. Zero banned APIs (CanvasRenderingContext2D, BoxGeometry, SphereGeometry)
const bannedPatterns = [
  /getContext\s*\(\s*['"]2d['"]/g,
  /CanvasRenderingContext2D/g,
  /BoxGeometry/g,
  /SphereGeometry/g,
];
for (const pat of bannedPatterns) {
  if (pat.test(allSrcText)) {
    failures.push(`BANNED_API_FOUND: ${pat}`);
  }
}

// 2. Verify all 9 BGM, 12 VO, 11 SFX, 20 GLB, 3 Art, 7 Textures exist on disk
const expectedAssets = [
  'art/crest_newton_black.png',
  'art/icon-192.png',
  'art/icon-512.png',
  'audio/bgm_title.mp3',
  'audio/bgm_act1.mp3',
  'audio/bgm_act2.mp3',
  'audio/bgm_act3.mp3',
  'audio/bgm_act4.mp3',
  'audio/bgm_act5.mp3',
  'audio/bgm_boss_standard.mp3',
  'audio/bgm_boss_final.mp3',
  'audio/bgm_victory.mp3',
  'audio/vo_welcome.mp3',
  'audio/vo_act1_intro.mp3',
  'audio/vo_act2_intro.mp3',
  'audio/vo_act3_intro.mp3',
  'audio/vo_act4_intro.mp3',
  'audio/vo_act5_intro.mp3',
  'audio/vo_boss_broodmother.mp3',
  'audio/vo_boss_helios.mp3',
  'audio/vo_boss_lung.mp3',
  'audio/vo_boss_sovereign.mp3',
  'audio/vo_boss_zero.mp3',
  'audio/vo_victory.mp3',
  'audio/sfx_drag_glide.mp3',
  'audio/sfx_pearl_pop.mp3',
  'audio/sfx_meta_crackle.mp3',
  'audio/sfx_rupture_pop.mp3',
  'audio/sfx_shred_combo.mp3',
  'audio/sfx_stitch_weld.mp3',
  'audio/sfx_tesla_arc.mp3',
  'audio/sfx_boss_hit.mp3',
  'audio/sfx_ui_blade.mp3',
  'audio/sfx_rim_warning.mp3',
  'audio/sfx_rim_shatter.mp3',
  'models/chamber_circle.glb',
  'models/chamber_hex.glb',
  'models/chamber_crown.glb',
  'models/chamber_split.glb',
  'models/chamber_catenoid.glb',
  'models/chamber_crucible.glb',
  'models/tension_pin.glb',
  'models/cathedral_vault.glb',
  'models/rotating_arm.glb',
  'models/dew_orb.glb',
  'models/enemy_spider.glb',
  'models/enemy_leech.glb',
  'models/enemy_sentinel.glb',
  'models/enemy_skimmer.glb',
  'models/enemy_mite.glb',
  'models/boss_broodmother.glb',
  'models/boss_helios.glb',
  'models/boss_lung.glb',
  'models/boss_sovereign.glb',
  'models/boss_absolute_zero.glb',
  'textures/copper_albedo.jpg',
  'textures/copper_normal.jpg',
  'textures/copper_roughness.jpg',
  'textures/basalt_albedo.jpg',
  'textures/basalt_normal.jpg',
  'textures/murano_albedo.jpg',
  'textures/kintsugi_albedo.jpg',
];

for (const rel of expectedAssets) {
  const abs = path.join(PUBLIC_DIR, rel);
  if (!fs.existsSync(abs) || fs.statSync(abs).size === 0) {
    failures.push(`MISSING_OR_EMPTY_ASSET: public/${rel}`);
  }
}

// 3. Verify all 24 Reagent modifiers are consumed inside GameController.ts
const gameCtrlText = fs.readFileSync(path.join(SRC_DIR, 'game', 'GameController.ts'), 'utf8');
const requiredStats = [
  'tearExpandScale',
  'stitchLightningDamage',
  'pearlDoubleWave',
  'crestPushPower',
  'causticBurnDps',
  'prismRicochetCount',
  'pinGravityPull',
  'shredScoreMultiplier',
  'silverDrainResist',
  'shredPearlRefill',
  'stitchRadiusBonus',
  'metaDurationSec',
  'dewExplodeRadius',
  'wakeDrainEfficiency',
  'emeraldSlowBoost',
  'stitchHealAmount',
  'pearlRadiusScale',
  'maxPearls',
  'rimGraceShield',
  'rimShredRadiusBonus',
  'thermalShield',
  'goldWaveSpeedBonus',
  'bossDamageBonus',
  'zeroPointSurge',
];
for (const stat of requiredStats) {
  if (!gameCtrlText.includes(`this.stats.${stat}`)) {
    failures.push(`UNWIRED_REAGENT_STAT: ${stat}`);
  }
}

// 4. Verify all 5 Boss patterns are wired in GameController.ts
for (const pattern of ['silk_drain', 'prism_sweep', 'pressure_dome', 'mirror_wake', 'zero_collapse']) {
  if (!gameCtrlText.includes(`'${pattern}'`)) {
    failures.push(`UNWIRED_BOSS_PATTERN: ${pattern}`);
  }
}

// 5. Verify zero leaked API keys in repo
const secretRegex = /AQ\.Ab8RN6|AIzaSy[A-Za-z0-9_-]{20,}/g;
for (const f of walk(ROOT)) {
  if (f.includes('node_modules') || f.includes('.git') || f.endsWith('.glb') || f.endsWith('.mp3') || f.endsWith('.png') || f.endsWith('.jpg')) continue;
  const txt = fs.readFileSync(f, 'utf8');
  if (secretRegex.test(txt)) {
    failures.push(`SECRET_LEAK: ${f}`);
  }
}

if (failures.length > 0) {
  console.error('GATE 4 WIRING AUDIT FAILED:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log(
  `GATE 4 WIRING AUDIT PASS: ${expectedAssets.length} assets verified, ${requiredStats.length}/24 reagent stats live, 5/5 boss patterns wired, 0 banned APIs, 0 secret leaks.`
);
