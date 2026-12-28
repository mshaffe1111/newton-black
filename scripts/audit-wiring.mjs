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
function stripComments(code) {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:\\])\/\/.*$/gm, '$1');
}
const allSrcText = srcFiles.map((f) => stripComments(fs.readFileSync(f, 'utf8'))).join('\n');

const failures = [];

// 1. Zero banned APIs (CanvasRenderingContext2D, BoxGeometry, SphereGeometry)
const bannedPatterns = [
  /getContext\s*\(\s*['"]2d['"]/g,
  /CanvasRenderingContext2D/g,
  /\bBoxGeometry\b/g,
  /\bSphereGeometry\b/g,
];
for (const pat of bannedPatterns) {
  if (pat.test(allSrcText)) {
    failures.push(`BANNED_API_FOUND: ${pat}`);
  }
}

// 1b. Anti-AI-Slop Static Enforcement
const uiAndHtmlFiles = [
  ...walk(path.join(SRC_DIR, 'ui')),
  ...walk(path.join(SRC_DIR, 'styles')),
  path.join(ROOT, 'index.html'),
].filter((f) => fs.existsSync(f));

for (const f of uiAndHtmlFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  const rel = path.relative(ROOT, f);
  if (/[✦✧✨]/.test(txt)) {
    failures.push(`ANTI_SLOP_SPARKLE_GLYPH_FOUND: ${rel}`);
  }
  for (const cliché of [
    'THIN-FILM ALCHEMY',
    'INFUSE ONE OPTICAL LAW',
    'HARMONY PRESERVED',
    'MEMBRANE SUSPENDED',
    'BEGIN AWAKENING',
  ]) {
    if (txt.toUpperCase().includes(cliché)) {
      failures.push(`ANTI_SLOP_CLICHE_COPY: "${cliché}" in ${rel}`);
    }
  }
}

// 1c. Verify AAA Rebuild Architecture Modules & Zero Snow Dust Motes
for (const reqModule of [
  'src/graphics/gpuFluid.ts',
  'src/graphics/shatterPhysics.ts',
  'src/graphics/worldEnvironments.ts',
  'src/graphics/shaders/worldAtmosphereShader.ts',
]) {
  if (!fs.existsSync(path.join(ROOT, reqModule))) {
    failures.push(`MISSING_AAA_MODULE: ${reqModule}`);
  }
}
const rendererPath = path.join(SRC_DIR, 'graphics', 'NewtonRenderer.ts');
if (fs.existsSync(rendererPath)) {
  const rendererTxt = stripComments(fs.readFileSync(rendererPath, 'utf8'));
  if (/PointsMaterial\b|dustPoints\b|createDustMotes\b/.test(rendererTxt)) {
    failures.push('ANTI_SLOP_SNOW_DOTS: PointsMaterial / snow dust motes still present in NewtonRenderer.ts');
  }
  if (!rendererTxt.includes('GpuOpticalFluid') && !rendererTxt.includes('gpuFluid')) {
    failures.push('UNWIRED_GPU_FLUID: gpuFluid not imported/used in NewtonRenderer.ts');
  }
  if (!rendererTxt.includes('ShatterDebrisSystem') && !rendererTxt.includes('shatterPhysics')) {
    failures.push('UNWIRED_SHATTER_PHYSICS: shatterPhysics not imported/used in NewtonRenderer.ts');
  }
  if (!rendererTxt.includes('WorldEnvironmentSystem') && !rendererTxt.includes('worldEnvironments')) {
    failures.push('UNWIRED_WORLD_ENVIRONMENTS: WorldEnvironmentSystem not imported/used in NewtonRenderer.ts');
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
  if (
    f.includes('node_modules') ||
    f.includes('.git') ||
    f.endsWith('.glb') ||
    f.endsWith('.mp3') ||
    f.endsWith('.png') ||
    f.endsWith('.jpg')
  ) {
    continue;
  }
  const txt = fs.readFileSync(f, 'utf8');
  if (secretRegex.test(txt)) {
    failures.push(`SECRET_LEAK: ${f}`);
  }
}

if (failures.length > 0) {
  console.error('GATE 4 WIRING + ANTI-SLOP AUDIT FAILED:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log(
  `GATE 4 WIRING + ANTI-SLOP AUDIT PASS: ${expectedAssets.length} assets verified, ${requiredStats.length}/24 reagent stats live, 5/5 boss patterns wired, GPU fluid & shatter physics wired, 0 snow dots, 0 AI-slop sparkles/copy, 0 banned APIs, 0 secret leaks.`
);
