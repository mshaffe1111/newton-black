import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const URL = process.env.AUDIT_URL || 'http://127.0.0.1:5173/';
const OUT_DIR =
  process.env.AUDIT_OUT ||
  'C:\\Users\\mshaf\\.gemini\\antigravity\\brain\\9a98bcf7-4df7-4620-bcf8-5b0a178c797c\\scratch\\shots_gate3';
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

fs.mkdirSync(OUT_DIR, { recursive: true });

async function domAudit(page, label) {
  return page.evaluate((lbl) => {
    const clipped = [];
    const tinyButtons = [];
    const collapsed = [];

    const all = Array.from(document.querySelectorAll('#ui-layer *'));
    for (const el of all) {
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) < 0.05) {
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;

      if (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') {
        if (rect.height < 28) {
          tinyButtons.push({ text: (el.textContent || '').trim().slice(0, 40), h: Math.round(rect.height) });
        }
      }

      if (el.children.length === 0 && (el.textContent || '').trim().length > 0) {
        if (el.scrollWidth > el.clientWidth + 3 && style.overflowX !== 'visible') {
          clipped.push({
            text: (el.textContent || '').trim().slice(0, 40),
            sw: el.scrollWidth,
            cw: el.clientWidth,
          });
        }
        const fontSize = parseFloat(style.fontSize);
        if (fontSize < 11.5) {
          clipped.push({ text: `SMALL_FONT(${fontSize}px): ${(el.textContent || '').trim().slice(0, 30)}` });
        }
      }
    }

    const canvas = document.querySelector('#webgl-mount canvas');
    const canvasRect = canvas ? canvas.getBoundingClientRect() : null;
    if (!canvasRect || canvasRect.width < 200 || canvasRect.height < 200) {
      collapsed.push('webgl-canvas-collapsed');
    }

    const perf = window.__NEWTON_BLACK__ ? window.__NEWTON_BLACK__.getPerformance() : null;
    const hud = window.__NEWTON_BLACK__ ? window.__NEWTON_BLACK__.getHud() : null;

    return {
      label: lbl,
      clippedCount: clipped.length,
      clipped: clipped.slice(0, 8),
      tinyButtons,
      collapsed,
      perf,
      phase: hud?.phase,
      score: hud?.score,
    };
  }, label);
}

async function dragOnCanvas(page, x1, y1, x2, y2, steps = 14) {
  await page.mouse.move(x1, y1);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    await page.mouse.move(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t);
    await page.waitForTimeout(18);
  }
  await page.mouse.up();
}

async function run() {
  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: [
      '--use-gl=angle',
      '--use-angle=d3d11',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--autoplay-policy=no-user-gesture-required',
    ],
  });

  const consoleErrors = [];
  const failedRequests = [];
  const audits = [];

  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      consoleErrors.push(`PAGEERROR: ${err.message}`);
    });
    page.on('response', (res) => {
      if (res.status() >= 400) {
        failedRequests.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);

    // Inspect WebGL info
    const glInfo = await page.evaluate(() => {
      const c = document.querySelector('#webgl-mount canvas');
      if (!c) return { ok: false };
      return { ok: true, w: c.width, h: c.height, hasGlobal: Boolean(window.__NEWTON_BLACK__) };
    });
    console.log('WEBGL_INFO:', JSON.stringify(glInfo));

    // 1. Mobile Portrait Title Screen (390x844)
    await dragOnCanvas(page, 120, 420, 270, 380, 10);
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT_DIR, '01_title_mobile_portrait.png') });
    audits.push(await domAudit(page, '01_title_mobile_portrait'));

    // 2. Mobile Portrait Guided Onboarding (Chamber 1)
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_1'));
    await page.waitForTimeout(1400);
    await page.screenshot({ path: path.join(OUT_DIR, '02_gameplay_onboarding_portrait.png') });
    audits.push(await domAudit(page, '02_gameplay_onboarding_portrait'));

    // 3. Mobile Portrait Mid-Action Combat (Drag + Pop + Shred + Pearl)
    await dragOnCanvas(page, 130, 500, 260, 360, 14);
    await page.waitForTimeout(200);
    await page.evaluate(() => window.__NEWTON_BLACK__.triggerDemoBurst());
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, '03_gameplay_action_portrait.png') });
    audits.push(await domAudit(page, '03_gameplay_action_portrait'));

    // 4. Mobile Portrait Boss 1 (Capillary Broodmother)
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_5'));
    await page.waitForTimeout(1500);
    await dragOnCanvas(page, 120, 480, 250, 370, 12);
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, '04_boss1_portrait.png') });
    audits.push(await domAudit(page, '04_boss1_portrait'));

    // 5. Mobile Portrait Brass Chamber Atlas
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('atlas'));
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT_DIR, '05_atlas_portrait.png') });
    audits.push(await domAudit(page, '05_atlas_portrait'));

    // 6. Mobile Portrait Reagent Draft
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('reagent_draft'));
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT_DIR, '06_reagent_draft_portrait.png') });
    audits.push(await domAudit(page, '06_reagent_draft_portrait'));

    // 7. Mobile Portrait Visual Field Guide (Codex)
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('codex'));
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT_DIR, '07_codex_portrait.png') });
    audits.push(await domAudit(page, '07_codex_portrait'));

    // 8. Mobile Portrait Atelier Themes
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('atelier'));
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT_DIR, '08_atelier_portrait.png') });
    audits.push(await domAudit(page, '08_atelier_portrait'));

    // 9. Mobile Landscape (844x390) — Hex Chamber + Sunbeam + Side-Docked HUD
    await page.setViewportSize({ width: 844, height: 390 });
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c2_1'));
    await page.waitForTimeout(1400);
    await dragOnCanvas(page, 340, 220, 480, 170, 12);
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT_DIR, '09_gameplay_landscape_hex.png') });
    audits.push(await domAudit(page, '09_gameplay_landscape_hex'));

    // 10. Laptop Desktop (1280x800) — Title Screen with Dirty-Save Reload Check
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(1600);
    await page.screenshot({ path: path.join(OUT_DIR, '10_title_desktop_1280.png') });
    audits.push(await domAudit(page, '10_title_desktop_1280'));

    // 11. Desktop 1080p (1920x1080) — Boss 4 Rival Sovereign on 3D Catenoid!
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c4_5'));
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.__NEWTON_BLACK__.triggerDemoBurst());
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, '11_boss4_catenoid_desktop.png') });
    audits.push(await domAudit(page, '11_boss4_catenoid_desktop'));

    // 12. Mobile Portrait (390x844) — Final Boss 5 (NEWTON BLACK: Absolute Zero!)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c5_5'));
    await page.waitForTimeout(1500);
    await dragOnCanvas(page, 120, 480, 260, 360, 12);
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT_DIR, '12_boss5_absolute_zero_portrait.png') });
    audits.push(await domAudit(page, '12_boss5_absolute_zero_portrait'));

    // 13. Mobile Portrait (390x844) — Victory Ceremony Screen
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('victory'));
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT_DIR, '13_victory_ceremony_portrait.png') });
    audits.push(await domAudit(page, '13_victory_ceremony_portrait'));

    const report = {
      url: URL,
      outDir: OUT_DIR,
      consoleErrors,
      failedRequests,
      audits,
    };
    fs.writeFileSync(path.join(OUT_DIR, 'audit_report.json'), JSON.stringify(report, null, 2));
    console.log('AUDIT_SUMMARY:', JSON.stringify({
      consoleErrors: consoleErrors.length,
      failedRequests: failedRequests.length,
      shots: 13,
      fpsSamples: audits.map((a) => `${a.label}:${a.perf?.fps ?? '?'}`),
      clippedIssues: audits.filter((a) => a.clippedCount > 0).map((a) => ({ l: a.label, c: a.clipped })),
      tinyButtons: audits.filter((a) => a.tinyButtons.length > 0).map((a) => ({ l: a.label, b: a.tinyButtons })),
    }, null, 2));

    if (consoleErrors.length > 0) console.log('CONSOLE_ERRORS:', consoleErrors);
    if (failedRequests.length > 0) console.log('FAILED_REQUESTS:', failedRequests);
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
