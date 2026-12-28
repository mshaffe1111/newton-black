import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { chromium } from 'playwright-core';

// Pure-Node PNG decoder (8-bit RGB/RGBA, filters 0-4) for Anti-Black-Void & Act-Diversity Pixel Gate
function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function sampleOuterWorldColor(pngPath) {
  const buf = fs.readFileSync(pngPath);
  if (buf.readUInt32BE(0) !== 0x89504e47) {
    throw new Error(`Not a valid PNG: ${pngPath}`);
  }
  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 8;
  let colorType = 6;
  const idatChunks = [];
  while (offset < buf.length) {
    const len = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    const data = buf.subarray(offset + 8, offset + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === 'IDAT') {
      idatChunks.push(data);
    } else if (type === 'IEND') {
      break;
    }
    offset += 12 + len;
  }
  const bpp = colorType === 6 ? 4 : colorType === 2 ? 3 : 4;
  if (bitDepth !== 8 || (colorType !== 6 && colorType !== 2)) {
    return { meanLuma: 0, r: 0, g: 0, b: 0, unsupported: true };
  }
  const raw = zlib.inflateSync(Buffer.concat(idatChunks));
  const stride = width * bpp;
  const prevRow = new Uint8Array(stride);
  const currRow = new Uint8Array(stride);

  const topY1 = Math.floor(height * 0.04);
  const topY2 = Math.floor(height * 0.22);
  const botY1 = Math.floor(height * 0.80);
  const botY2 = Math.floor(height * 0.95);
  const xStep = Math.max(1, Math.floor(width / 80));

  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let sumLuma = 0;
  let count = 0;

  let pos = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[pos++];
    for (let x = 0; x < stride; x++) {
      const byte = raw[pos++];
      const a = x >= bpp ? currRow[x - bpp] : 0;
      const b = prevRow[x];
      const c = x >= bpp ? prevRow[x - bpp] : 0;
      let val = byte;
      if (filter === 1) val = (byte + a) & 0xff;
      else if (filter === 2) val = (byte + b) & 0xff;
      else if (filter === 3) val = (byte + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) val = (byte + paethPredictor(a, b, c)) & 0xff;
      currRow[x] = val;
    }
    if ((y >= topY1 && y <= topY2) || (y >= botY1 && y <= botY2)) {
      for (let px = 0; px < width; px += xStep) {
        const idx = px * bpp;
        const r = currRow[idx];
        const g = currRow[idx + 1];
        const b = currRow[idx + 2];
        sumR += r;
        sumG += g;
        sumB += b;
        sumLuma += 0.2126 * r + 0.7152 * g + 0.0722 * b;
        count++;
      }
    }
    prevRow.set(currRow);
  }

  return {
    meanLuma: Number((sumLuma / Math.max(1, count)).toFixed(1)),
    r: Math.round(sumR / Math.max(1, count)),
    g: Math.round(sumG / Math.max(1, count)),
    b: Math.round(sumB / Math.max(1, count)),
  };
}

const URL = process.env.AUDIT_URL || 'http://127.0.0.1:5173/';
const OUT_DIR =
  process.env.AUDIT_OUT ||
  'C:\\Users\\mshaf\\.gemini\\antigravity\\brain\\843948a8-3fd6-4f98-b835-acd4b30ba4d7\\shots';
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

fs.mkdirSync(OUT_DIR, { recursive: true });

const BANNED_AI_COPY = [
  'THIN-FILM ALCHEMY',
  'INFUSE ONE OPTICAL LAW',
  'HARMONY PRESERVED',
  'MEMBRANE SUSPENDED',
  'BEGIN AWAKENING',
  'TAP · PEARL',
  'SURFACTANT PEARL',
  'PLOW A GOLD WAVE',
];

async function measureRealFps(page, durationMs = 700) {
  return page.evaluate((ms) => {
    return new Promise((resolve) => {
      let frames = 0;
      const start = performance.now();
      function step(now) {
        frames++;
        if (now - start >= ms) {
          const elapsed = Math.max(1, now - start);
          resolve(Math.round((frames * 1000) / elapsed));
        } else {
          requestAnimationFrame(step);
        }
      }
      requestAnimationFrame(step);
    });
  }, durationMs);
}

async function domAudit(page, label, opts = {}) {
  const realFps = opts.measureFps ? await measureRealFps(page, 650) : null;

  return page.evaluate(
    ({ lbl, bannedCopy, checkTitleVerbs, checkStartNav, checkDuplicateButtons, measuredFps }) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const clipped = [];
      const smallFonts = [];
      const tinyKeyButtons = [];
      const trapezoidButtons = [];
      const outOfBounds = [];
      const collapsed = [];
      const bannedSparkles = [];
      const bannedCopyFound = [];
      const duplicateButtons = [];
      const hudCollisions = [];
      let startNavAudit = null;

      const uiRoot = document.querySelector('#ui-layer');
      const visibleText = uiRoot ? (uiRoot.innerText || '') : '';

      // 1. Check banned sparkle glyphs and robotic em-dashes in live rendered DOM
      for (const glyph of ['✦', '✧', '✨', '—']) {
        if (visibleText.includes(glyph)) {
          bannedSparkles.push(glyph);
        }
      }

      // 2. Check banned AI slop copy
      const upperText = visibleText.toUpperCase();
      for (const phrase of bannedCopy) {
        if (upperText.includes(phrase)) {
          bannedCopyFound.push(phrase);
        }
      }

      // 3. Check Start Screen upfront 4-verb plain-English guide & 5-item nav row
      let titleVerbsPresent = null;
      if (checkTitleVerbs) {
        titleVerbsPresent = {
          drag: /\bDRAG\b/i.test(visibleText),
          swipe: /\b(SWIPE|SLASH)\b/i.test(visibleText),
          circle: /\b(CIRCLE|BUBBLE)\b/i.test(visibleText),
          tap: /\bTAP\b/i.test(visibleText),
        };
      }
      if (checkStartNav) {
        const expected = ['CHAMBERS', 'ENDLESS', 'DAILY', 'ZEN', 'ATELIER'];
        const navBtns = Array.from(document.querySelectorAll('#ui-layer button')).filter((b) => {
          const st = window.getComputedStyle(b);
          if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) < 0.05) return false;
          const t = (b.textContent || '').replace(/\s+/g, ' ').trim().toUpperCase();
          return expected.includes(t);
        });
        const foundLabels = navBtns.map((b) => (b.textContent || '').replace(/\s+/g, ' ').trim().toUpperCase());
        const missing = expected.filter((e) => !foundLabels.includes(e));
        const rowBuckets = [...new Set(navBtns.map((b) => Math.round(b.getBoundingClientRect().top / 8)))];
        const minH = navBtns.length > 0 ? Math.min(...navBtns.map((b) => Math.round(b.getBoundingClientRect().height))) : 0;
        const minW = navBtns.length > 0 ? Math.min(...navBtns.map((b) => Math.round(b.getBoundingClientRect().width))) : 0;
        const maxRight = navBtns.length > 0 ? Math.max(...navBtns.map((b) => Math.round(b.getBoundingClientRect().right))) : 0;
        startNavAudit = {
          foundCount: navBtns.length,
          missing,
          rowCount: rowBuckets.length,
          minHeight: minH,
          minWidth: minW,
          overflowRight: maxRight > vw + 2,
        };
      }

      const buttonLabelCounts = new Map();
      const all = Array.from(document.querySelectorAll('#ui-layer *'));
      for (const el of all) {
        const style = window.getComputedStyle(el);
        if (
          style.display === 'none' ||
          style.visibility === 'hidden' ||
          parseFloat(style.opacity) < 0.05
        ) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;

        const isButton = el.tagName === 'BUTTON' || el.getAttribute('role') === 'button';
        if (isButton) {
          const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
          const aria = el.getAttribute('aria-label') || '';
          const btnName = txt || aria || el.className || 'button';

          if (rect.height < 44) {
            tinyKeyButtons.push({
              text: btnName.slice(0, 40),
              w: Math.round(rect.width),
              h: Math.round(rect.height),
            });
          }

          if (style.clipPath && style.clipPath.includes('polygon')) {
            trapezoidButtons.push({
              text: btnName.slice(0, 40),
              clipPath: style.clipPath.slice(0, 60),
            });
          }

          // Check if inside a vertical scroll container that itself fits inside viewport
          let inVertScroller = false;
          let p = el.parentElement;
          while (p && p !== document.body) {
            const ps = window.getComputedStyle(p);
            if ((ps.overflowY === 'auto' || ps.overflowY === 'scroll') && p.scrollHeight > p.clientHeight + 4) {
              inVertScroller = true;
              break;
            }
            p = p.parentElement;
          }

          const horizOverflow = rect.left < -2 || rect.right > vw + 2;
          const vertOverflow = !inVertScroller && (rect.top < -2 || rect.bottom > vh + 2);
          if (horizOverflow || vertOverflow) {
            outOfBounds.push({
              text: btnName.slice(0, 40),
              rect: {
                l: Math.round(rect.left),
                t: Math.round(rect.top),
                r: Math.round(rect.right),
                b: Math.round(rect.bottom),
              },
            });
          }

          if (checkDuplicateButtons && txt.length > 0) {
            const key = txt.toUpperCase();
            buttonLabelCounts.set(key, (buttonLabelCounts.get(key) || 0) + 1);
          }
        }

        // Leaf text checks
        if (el.children.length === 0 && (el.textContent || '').trim().length > 0) {
          const txt = (el.textContent || '').trim();
          if (el.scrollWidth > el.clientWidth + 3 && style.overflowX !== 'visible') {
            clipped.push({
              text: txt.slice(0, 45),
              sw: el.scrollWidth,
              cw: el.clientWidth,
            });
          }
          const fontSize = parseFloat(style.fontSize);
          if (fontSize < 12.5) {
            smallFonts.push({
              text: txt.slice(0, 40),
              px: Math.round(fontSize * 10) / 10,
            });
          }
        }
      }

      if (checkDuplicateButtons) {
        for (const [k, count] of buttonLabelCounts.entries()) {
          if (count > 1) duplicateButtons.push({ label: k, count });
        }
      }

      // Check HUD element overlaps (specifically boss bar vs top HUD vs onboarding vs entry-veil vs hero callout)
      const hudCheckSelectors = [
        '.hud-top-left',
        '.hud-top-right',
        '.hud-center',
        '.boss-hud',
        '.boss-bar-wrap',
        '.onboarding-header',
        '.onboarding-pill',
        '.hud-boss',
        '.world-entry-veil',
        '.world-callout-banner',
      ];
      const hudBoxes = [];
      for (const sel of hudCheckSelectors) {
        for (const el of document.querySelectorAll(sel)) {
          const st = window.getComputedStyle(el);
          if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) < 0.05) {
            continue;
          }
          const r = el.getBoundingClientRect();
          if (r.width > 4 && r.height > 4) {
            hudBoxes.push({ sel, r });
          }
        }
      }
      for (let i = 0; i < hudBoxes.length; i++) {
        for (let j = i + 1; j < hudBoxes.length; j++) {
          const a = hudBoxes[i];
          const b = hudBoxes[j];
          const overlapX = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
          const overlapY = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
          if (overlapX > 4 && overlapY > 4) {
            hudCollisions.push({ a: a.sel, b: b.sel, overlapX: Math.round(overlapX), overlapY: Math.round(overlapY) });
          }
        }
      }

      // Check floating world callouts for horizontal edge clipping AND overlapping pileups
      const visibleCallouts = [];
      for (const co of document.querySelectorAll('.world-callout')) {
        const st = window.getComputedStyle(co);
        if (st.display === 'none' || parseFloat(st.opacity) < 0.05) continue;
        const r = co.getBoundingClientRect();
        if (r.width > 4 && r.height > 4) {
          visibleCallouts.push({ text: (co.textContent || '').trim().slice(0, 45), r });
          if (r.left < 0 || r.right > vw) {
            clipped.push({
              text: `CALLOUT_CLIP: ${(co.textContent || '').trim().slice(0, 45)}`,
              sw: Math.round(r.width),
              cw: vw,
            });
          }
        }
      }
      for (let i = 0; i < visibleCallouts.length; i++) {
        for (let j = i + 1; j < visibleCallouts.length; j++) {
          const a = visibleCallouts[i];
          const b = visibleCallouts[j];
          const ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
          const oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
          if (ox > 8 && oy > 6) {
            hudCollisions.push({
              a: `callout:${a.text}`,
              b: `callout:${b.text}`,
              overlapX: Math.round(ox),
              overlapY: Math.round(oy),
            });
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
      const audioBands = hud?.audioBands ?? null;
      let audioBandsInvalid = false;
      if (audioBands) {
        for (const k of ['bass', 'mid', 'treble', 'energy', 'beatPulse']) {
          const v = audioBands[k];
          if (typeof v !== 'number' || !Number.isFinite(v) || v < -0.01 || v > 1.5) {
            audioBandsInvalid = true;
          }
        }
      }

      return {
        label: lbl,
        viewport: `${vw}x${vh}`,
        phase: hud?.phase,
        score: hud?.score,
        pearls: hud?.pearls,
        isZenMode: Boolean(hud?.isZenMode),
        relicPreviewBoss: hud?.relicPreviewBoss ?? null,
        gyroEnabled: hud?.gyroEnabled ?? null,
        bubbleCount: Array.isArray(hud?.bubbles) ? hud.bubbles.length : null,
        audioBands,
        audioBandsInvalid,
        onboarding: hud?.onboarding ?? null,
        perf: perf ? { ...perf, measuredFps } : { measuredFps },
        bannedSparkles,
        bannedCopyFound,
        titleVerbsPresent,
        startNavAudit,
        trapezoidButtons,
        clippedCount: clipped.length,
        clipped: clipped.slice(0, 8),
        smallFontCount: smallFonts.length,
        smallFonts: smallFonts.slice(0, 8),
        tinyKeyButtons,
        outOfBounds,
        duplicateButtons,
        hudCollisions,
        collapsed,
      };
    },
    {
      lbl: label,
      bannedCopy: BANNED_AI_COPY,
      checkTitleVerbs: Boolean(opts.checkTitleVerbs),
      checkStartNav: Boolean(opts.checkStartNav),
      checkDuplicateButtons: Boolean(opts.checkDuplicateButtons),
      measuredFps: realFps,
    }
  );
}

async function dragOnCanvas(page, x1, y1, x2, y2, steps = 14, stepMs = 16) {
  await page.mouse.move(x1, y1);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    await page.mouse.move(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t);
    await page.waitForTimeout(stepMs);
  }
  await page.mouse.up();
}

async function shortTapCanvas(page, x, y) {
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.waitForTimeout(55);
  await page.mouse.up();
}

async function loopDragOnCanvas(page, cx, cy, rx, ry, steps = 28, stepMs = 14) {
  const x0 = cx + rx;
  const y0 = cy;
  await page.mouse.move(x0, y0);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2.18;
    const x = cx + Math.cos(theta) * rx;
    const y = cy + Math.sin(theta) * ry;
    await page.mouse.move(x, y);
    await page.waitForTimeout(stepMs);
  }
  await page.mouse.up();
}

function fileDiffRatio(pathA, pathB) {
  const bufA = fs.readFileSync(pathA);
  const bufB = fs.readFileSync(pathB);
  if (bufA.equals(bufB)) return 0;
  const len = Math.min(bufA.length, bufB.length);
  let diff = Math.abs(bufA.length - bufB.length);
  for (let i = 0; i < len; i++) {
    if (bufA[i] !== bufB[i]) diff++;
  }
  return Number((diff / Math.max(bufA.length, bufB.length, 1)).toFixed(4));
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
  const motionTelemetry = {};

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

    // Clear storage first to guarantee true cold-player first launch
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 });
    await page.evaluate(() => {
      try {
        localStorage.clear();
      } catch {
        // ignore
      }
    });
    await page.reload({ waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(1800);

    // Probe WebGL2 + GPU renderer
    const glInfo = await page.evaluate(() => {
      const c = document.querySelector('#webgl-mount canvas');
      const probe = document.createElement('canvas');
      const gl2 = probe.getContext('webgl2');
      let renderer = 'unknown';
      let halfFloat = false;
      if (gl2) {
        const dbg = gl2.getExtension('WEBGL_debug_renderer_info');
        if (dbg) renderer = gl2.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
        halfFloat = Boolean(gl2.getExtension('EXT_color_buffer_float') || gl2.getExtension('EXT_color_buffer_half_float'));
      }
      return {
        canvasOk: Boolean(c),
        w: c?.width ?? 0,
        h: c?.height ?? 0,
        webgl2: Boolean(gl2),
        renderer,
        halfFloatFbo: halfFloat,
        hasGlobal: Boolean(window.__NEWTON_BLACK__),
      };
    });
    console.log('WEBGL_INFO:', JSON.stringify(glInfo));

    // =========================================================================
    // 01. Mobile Portrait (390x844) — Cold-Player Start Screen
    // =========================================================================
    await dragOnCanvas(page, 130, 390, 260, 350, 10, 14);
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT_DIR, '01_title_mobile_portrait.png') });
    audits.push(await domAudit(page, '01_title_mobile_portrait', { checkTitleVerbs: true, checkStartNav: true, measureFps: true }));

    // =========================================================================
    // 02. Laptop Desktop (1280x800) & 1080p Desktop (1920x1080) — Start Screen
    // =========================================================================
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT_DIR, '02_title_desktop_1280.png') });
    audits.push(await domAudit(page, '02_title_desktop_1280', { checkTitleVerbs: true, checkStartNav: true, measureFps: true }));

    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.waitForTimeout(650);
    // Regression check (#179 #1): clicking open sky (200, 200) must NEVER spawn floating ripples or shards!
    await shortTapCanvas(page, 200, 200);
    await page.waitForTimeout(120);
    await page.screenshot({ path: path.join(OUT_DIR, '02b_title_desktop_1920x1080.png') });
    audits.push(await domAudit(page, '02b_title_desktop_1920x1080', { checkTitleVerbs: true, checkStartNav: true, measureFps: true }));

    // =========================================================================
    // 03–09. Mobile Portrait (390x844) — Live Interactive Onboarding & Motion
    // =========================================================================
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);

    // Click the real PLAY button (tests real CTA + 3D Camera Dive!)
    const clickedPlay = await page.evaluate(() => {
      const btn = document.querySelector('[data-action="continue"]');
      if (btn instanceof HTMLElement) {
        btn.click();
        return true;
      }
      return false;
    });
    if (!clickedPlay) {
      await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_1'));
    }
    // Wait for smooth 3D Camera Dive to settle into Chamber 1 Beat 0
    await page.waitForTimeout(1300);

    // 03. Onboarding Beat 0 Initial State
    await page.screenshot({ path: path.join(OUT_DIR, '03_onboarding_beat0_initial.png') });
    const beat0Audit = await domAudit(page, '03_onboarding_beat0_initial', { measureFps: true });
    audits.push(beat0Audit);
    motionTelemetry.beat0 = beat0Audit.onboarding;

    // 04–06. REAL DRAG ACTION MULTI-FRAME SEQUENCE (t=0ms, +250ms, +500ms)
    const p04 = path.join(OUT_DIR, '04_drag_t0ms.png');
    const p05 = path.join(OUT_DIR, '05_drag_t250ms.png');
    const p06 = path.join(OUT_DIR, '06_drag_t500ms.png');

    await page.mouse.move(115, 485);
    await page.mouse.down();
    // Move slightly to start wake and snap t=0ms
    await page.mouse.move(145, 455);
    await page.screenshot({ path: p04 });

    // Continue carving across the film over ~250ms
    for (let i = 1; i <= 10; i++) {
      const t = i / 10;
      await page.mouse.move(145 + (275 - 145) * t, 455 + (355 - 455) * t);
      await page.waitForTimeout(22);
    }
    await page.screenshot({ path: p05 });
    await page.mouse.up();

    // Wait +250ms more (total +500ms from drag start) to see black trap & fluid wake
    await page.waitForTimeout(250);
    await page.screenshot({ path: p06 });
    const postDragAudit = await domAudit(page, '06_drag_t500ms');
    audits.push(postDragAudit);
    motionTelemetry.postDragOnboarding = postDragAudit.onboarding;
    motionTelemetry.dragDiff_0_to_250 = fileDiffRatio(p04, p05);
    motionTelemetry.dragDiff_250_to_500 = fileDiffRatio(p05, p06);

    // 07. POP & 3D CRYSTAL SHATTER
    // Do a second carve + trigger burst/shatter so 3D faceted crystal shards are caught mid-flight!
    await dragOnCanvas(page, 250, 480, 140, 380, 12, 14);
    await page.waitForTimeout(220);
    await page.evaluate(() => {
      if (window.__NEWTON_BLACK__?.triggerDemoBurst) {
        window.__NEWTON_BLACK__.triggerDemoBurst();
      }
    });
    await page.waitForTimeout(140);
    await page.screenshot({ path: path.join(OUT_DIR, '07_pop_shatter_portrait.png') });
    audits.push(await domAudit(page, '07_pop_shatter_portrait'));

    // 08. SLASH-TO-STITCH (Fast swipe across the open hole!)
    await page.waitForTimeout(500);
    // Swipe swiftly right through the arena center/offset where holes live
    await dragOnCanvas(page, 105, 430, 295, 410, 6, 10);
    await page.waitForTimeout(90);
    await page.screenshot({ path: path.join(OUT_DIR, '08_slash_stitch_portrait.png') });
    audits.push(await domAudit(page, '08_slash_stitch_portrait'));

    // 09. TAP-FOR-SHOCKWAVE (Marangoni Pearl!)
    await page.waitForTimeout(300);
    const pearlsBefore = await page.evaluate(() => window.__NEWTON_BLACK__?.getHud()?.pearls ?? -1);
    await shortTapCanvas(page, 195, 420);
    await page.waitForTimeout(140);
    const pearlsAfter = await page.evaluate(() => window.__NEWTON_BLACK__?.getHud()?.pearls ?? -1);
    motionTelemetry.pearlsBeforeTap = pearlsBefore;
    motionTelemetry.pearlsAfterTap = pearlsAfter;
    await page.screenshot({ path: path.join(OUT_DIR, '09_tap_pearl_portrait.png') });
    audits.push(await domAudit(page, '09_tap_pearl_portrait'));

    // =========================================================================
    // 10. Mobile Portrait (390x844) — ALL 5 ACT WORLDS & ALL 5 BOSSES
    // =========================================================================
    // Act 2-1 Portrait (Monsoon Copper Observatory)
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c2_1'));
    await page.waitForTimeout(1100);
    await page.screenshot({ path: path.join(OUT_DIR, '10_act2_monsoon_portrait.png') });
    audits.push(await domAudit(page, '10_act2_monsoon_portrait'));

    // Act 4-1 Portrait (Vermilion Mirage Sunset Aqueducts)
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c4_1'));
    await page.waitForTimeout(1100);
    await page.screenshot({ path: path.join(OUT_DIR, '10_act4_vermilion_portrait.png') });
    audits.push(await domAudit(page, '10_act4_vermilion_portrait'));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_5'));
    await page.waitForTimeout(1300);
    await dragOnCanvas(page, 120, 490, 260, 360, 12, 14);
    await page.waitForTimeout(260);
    await page.screenshot({ path: path.join(OUT_DIR, '10a_boss1_broodmother_portrait.png') });
    audits.push(await domAudit(page, '10a_boss1_broodmother_portrait', { measureFps: true }));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c2_5'));
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT_DIR, '10b_boss2_helios_portrait.png') });
    audits.push(await domAudit(page, '10b_boss2_helios_portrait'));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c3_1'));
    await page.waitForTimeout(1100);
    await page.screenshot({ path: path.join(OUT_DIR, '10c_act3_cryo_molten_portrait.png') });
    audits.push(await domAudit(page, '10c_act3_cryo_molten_portrait'));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c3_5'));
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT_DIR, '10d_boss3_lung_portrait.png') });
    audits.push(await domAudit(page, '10d_boss3_lung_portrait'));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_2'));
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(OUT_DIR, '10f_chamber2_pins_portrait.png') });
    audits.push(await domAudit(page, '10f_chamber2_pins_portrait'));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_3'));
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(OUT_DIR, '10g_chamber3_sweeper_portrait.png') });
    audits.push(await domAudit(page, '10g_chamber3_sweeper_portrait'));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_4'));
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(OUT_DIR, '10h_chamber4_gravity_tilt_portrait.png') });
    audits.push(await domAudit(page, '10h_chamber4_gravity_tilt_portrait'));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c5_1'));
    await page.waitForTimeout(1100);
    await page.screenshot({ path: path.join(OUT_DIR, '10e_act5_eclipse_portrait.png') });
    audits.push(await domAudit(page, '10e_act5_eclipse_portrait'));

    // =========================================================================
    // 11. Mobile Landscape (844x390) — Start (cold + progressed), Hex, Boss 1
    // =========================================================================
    await page.setViewportSize({ width: 844, height: 390 });
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('title'));
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT_DIR, '11a_landscape_start_844x390.png') });
    audits.push(await domAudit(page, '11a_landscape_start_844x390', { checkTitleVerbs: true, checkStartNav: true }));

    // Simulate progressed save (Chamber 25 "Absolute Zero" unlocked) to verify CONTINUE never clips in 844x390!
    await page.evaluate(() => {
      try {
        const raw = localStorage.getItem('newton_black_save_v1');
        const data = raw ? JSON.parse(raw) : {};
        data.highestUnlockedIndex = 25;
        data.essences = 1250;
        localStorage.setItem('newton_black_save_v1', JSON.stringify(data));
      } catch {}
    });
    await page.reload({ waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(OUT_DIR, '11c_landscape_start_progressed_844x390.png') });
    audits.push(await domAudit(page, '11c_landscape_start_progressed_844x390', { checkTitleVerbs: true }));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c2_1'));
    await page.waitForTimeout(1300);
    await dragOnCanvas(page, 340, 230, 495, 165, 12, 14);
    await page.waitForTimeout(260);
    await page.screenshot({ path: path.join(OUT_DIR, '11_landscape_hex_844x390.png') });
    audits.push(await domAudit(page, '11_landscape_hex_844x390', { measureFps: true }));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_5'));
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(OUT_DIR, '11b_landscape_boss1_844x390.png') });
    audits.push(await domAudit(page, '11b_landscape_boss1_844x390'));

    // =========================================================================
    // 12. Desktop 1080p (1920x1080) — Boss 4 Rival Sovereign on 3D Catenoid
    // =========================================================================
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c4_5'));
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.__NEWTON_BLACK__.triggerDemoBurst());
    await page.waitForTimeout(320);
    await page.screenshot({ path: path.join(OUT_DIR, '12_boss4_catenoid_1920x1080.png') });
    audits.push(await domAudit(page, '12_boss4_catenoid_1920x1080', { measureFps: true }));

    // =========================================================================
    // 13. Mobile Portrait (390x844) — Boss 5 (Absolute Zero)
    // =========================================================================
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c5_5'));
    await page.waitForTimeout(1400);
    await dragOnCanvas(page, 120, 480, 260, 360, 12, 14);
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, '13_boss5_portrait.png') });
    audits.push(await domAudit(page, '13_boss5_portrait', { measureFps: true }));

    // =========================================================================
    // 14. Mobile Portrait (390x844) — Chamber Atlas (+ ZEN Quick-Launch Check)
    // =========================================================================
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('atlas'));
    await page.waitForTimeout(550);
    motionTelemetry.atlasZenPill = await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('#ui-layer button')).find((b) =>
        (b.textContent || '').trim().toUpperCase().includes('ZEN')
      );
      return btn ? { present: true, height: Math.round(btn.getBoundingClientRect().height) } : { present: false, height: 0 };
    });
    await page.screenshot({ path: path.join(OUT_DIR, '14_atlas_portrait.png') });
    audits.push(await domAudit(page, '14_atlas_portrait'));

    // =========================================================================
    // 15. Mobile Portrait (390x844) — Reagent Draft
    // =========================================================================
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('reagent_draft'));
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(OUT_DIR, '15_reagent_draft_portrait.png') });
    audits.push(await domAudit(page, '15_reagent_draft_portrait'));

    // =========================================================================
    // 16. Mobile Portrait (390x844) — Atelier (Live 3D View + Locked Theme Check)
    // =========================================================================
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('atelier'));
    await page.waitForTimeout(650);
    await page.screenshot({ path: path.join(OUT_DIR, '16_atelier_portrait.png') });
    audits.push(await domAudit(page, '16_atelier_portrait'));

    // Click a locked theme (Murano) to verify zero button/text squish!
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('#ui-layer button')).find((b) =>
        (b.textContent || '').toLowerCase().includes('murano')
      );
      if (btn instanceof HTMLElement) btn.click();
    });
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, '16b_atelier_locked_theme_portrait.png') });
    audits.push(await domAudit(page, '16b_atelier_locked_theme_portrait'));

    // =========================================================================
    // 17. Mobile Portrait (390x844) — Victory, Defeat, Pause, Codex
    // =========================================================================
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('victory'));
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(OUT_DIR, '17_victory_ceremony_portrait.png') });
    audits.push(await domAudit(page, '17_victory_ceremony_portrait', { checkDuplicateButtons: true }));

    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('defeat'));
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT_DIR, '17b_defeat_portrait.png') });
    audits.push(await domAudit(page, '17b_defeat_portrait', { checkDuplicateButtons: true }));

    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('paused'));
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, '17c_paused_portrait.png') });
    audits.push(await domAudit(page, '17c_paused_portrait'));

    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('codex'));
    await page.waitForTimeout(500);
    motionTelemetry.codexLoopEntry = await page.evaluate(() => {
      const txt = (document.querySelector('#ui-layer')?.innerText || '').toUpperCase();
      return (txt.includes('CIRCLE') || txt.includes('LOOP')) && (txt.includes('BUBBLE') || txt.includes('CAGE'));
    });
    await page.screenshot({ path: path.join(OUT_DIR, '17d_codex_portrait.png') });
    audits.push(await domAudit(page, '17d_codex_portrait'));

    // =========================================================================
    // 18. Mobile Portrait (390x844) — Settings (LOW -> AUTO + GYRO TILT)
    // =========================================================================
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('settings'));
    await page.waitForTimeout(450);
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('#ui-layer button'));
      const lowBtn = btns.find((b) => (b.textContent || '').trim().toUpperCase() === 'LOW');
      if (lowBtn instanceof HTMLElement) lowBtn.click();
    });
    await page.waitForTimeout(250);
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('#ui-layer button'));
      const autoBtn = btns.find((b) => (b.textContent || '').trim().toUpperCase() === 'AUTO');
      if (autoBtn instanceof HTMLElement) autoBtn.click();
    });
    await page.waitForTimeout(450);
    const settingsQualityCheck = await page.evaluate(() => {
      const labels = ['AUTO', 'ULTRA', 'HIGH', 'MED', 'MEDIUM', 'LOW'];
      const qBtns = Array.from(document.querySelectorAll('#ui-layer button')).filter((b) =>
        labels.includes((b.textContent || '').trim().toUpperCase())
      );
      const tops = [...new Set(qBtns.map((b) => Math.round(b.getBoundingClientRect().top / 6)))];
      const headerText = (document.querySelector('#ui-layer')?.innerText || '').split('\n')[0] || '';
      const gyroBtn = Array.from(document.querySelectorAll('#ui-layer button')).find((b) =>
        (b.textContent || '').toUpperCase().includes('GYRO')
      );
      const gyroRect = gyroBtn ? gyroBtn.getBoundingClientRect() : null;
      return {
        buttonCount: qBtns.length,
        rowCount: tops.length,
        headerText,
        gyroPresent: Boolean(gyroBtn),
        gyroHeight: gyroRect ? Math.round(gyroRect.height) : 0,
      };
    });
    motionTelemetry.settingsQualityCheck = settingsQualityCheck;
    await page.screenshot({ path: path.join(OUT_DIR, '18_settings_portrait.png') });
    audits.push(await domAudit(page, '18_settings_portrait'));

    // =========================================================================
    // 19. Mobile Portrait (390x844) — 3D Floating Soap Bubble Cage & Pop!
    // =========================================================================
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_2'));
    await page.waitForTimeout(1600);
    // Draw a real circular Bubble-Lasso loop around the center of the liquid film
    await loopDragOnCanvas(page, 195, 422, 82, 82, 28, 14);
    await page.waitForTimeout(260);
    const liveLassoBubbles = await page.evaluate(() => {
      const hud = window.__NEWTON_BLACK__?.getHud?.();
      const bands = window.__NEWTON_BLACK__?.getAudioBands?.() ?? hud?.audioBands ?? null;
      return {
        bubblesAfterLoop: Array.isArray(hud?.bubbles) ? hud.bubbles.length : null,
        audioBands: bands,
      };
    });
    motionTelemetry.liveLassoCheck = liveLassoBubbles;
    // Also spawn a guaranteed caged demo bubble if none trapped an enemy on that exact random tick
    if (!liveLassoBubbles.bubblesAfterLoop) {
      await page.evaluate(() => window.__NEWTON_BLACK__?.spawnDemoBubble?.());
      await page.waitForTimeout(280);
    }
    const bubbleActivePath = path.join(OUT_DIR, '19a_bubble_cage_active_portrait.png');
    await page.screenshot({ path: bubbleActivePath });
    const bubbleActiveAudit = await domAudit(page, '19a_bubble_cage_active_portrait', { measureFps: true });
    audits.push(bubbleActiveAudit);

    // Tap center to pop the hovering 3D Soap Bubble Cage & unleash rainbow crystal shards
    await shortTapCanvas(page, 195, 422);
    await page.waitForTimeout(160);
    const bubblePopPath = path.join(OUT_DIR, '19b_bubble_cage_pop_portrait.png');
    await page.screenshot({ path: bubblePopPath });
    audits.push(await domAudit(page, '19b_bubble_cage_pop_portrait'));
    motionTelemetry.bubbleActiveToPopDiff = fileDiffRatio(bubbleActivePath, bubblePopPath);

    // =========================================================================
    // 20. Mobile Portrait (390x844) — Zen Optical Sandbox (Worlds I, III, V)
    // =========================================================================
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('title'));
    await page.waitForTimeout(500);
    const clickedZen = await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('#ui-layer button')).find(
        (b) => (b.textContent || '').trim().toUpperCase() === 'ZEN'
      );
      if (btn instanceof HTMLElement) {
        btn.click();
        return true;
      }
      if (window.__NEWTON_BLACK__?.startZen) {
        window.__NEWTON_BLACK__.startZen(1);
        return true;
      }
      return false;
    });
    motionTelemetry.clickedZen = clickedZen;
    await page.waitForTimeout(1100);
    // Sculpt a floating 3D iridescent soap bubble in Act 1 Solar Conservatory
    await loopDragOnCanvas(page, 195, 422, 76, 76, 26, 14);
    await page.waitForTimeout(340);
    motionTelemetry.zenUiCheck = await page.evaluate(() => {
      const whisper = document.querySelector('#ui-layer .zen-whisper, #ui-layer .zen-hint');
      const wRect = whisper ? whisper.getBoundingClientRect() : null;
      const snapBtn = Array.from(document.querySelectorAll('#ui-layer button')).find((b) => {
        const t = `${b.textContent || ''} ${b.getAttribute('aria-label') || ''}`.toUpperCase();
        return t.includes('SNAP') || t.includes('POSTCARD') || t.includes('CAPTURE');
      });
      const sRect = snapBtn ? snapBtn.getBoundingClientRect() : null;
      return {
        whisperHeight: wRect ? Math.round(wRect.height) : 0,
        snapPresent: Boolean(snapBtn),
        snapW: sRect ? Math.round(sRect.width) : 0,
        snapH: sRect ? Math.round(sRect.height) : 0,
      };
    });
    await page.screenshot({ path: path.join(OUT_DIR, '20a_zen_act1_solar_bubble_portrait.png') });
    audits.push(await domAudit(page, '20a_zen_act1_solar_bubble_portrait', { measureFps: true }));

    // Switch Zen Sandbox to World III (Borealis) via real bottom bar button
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('#ui-layer button')).find(
        (b) => (b.textContent || '').trim().toUpperCase() === 'III'
      );
      if (btn instanceof HTMLElement) btn.click();
      else if (window.__NEWTON_BLACK__?.setZenAct) window.__NEWTON_BLACK__.setZenAct(3);
    });
    await page.waitForTimeout(900);
    await loopDragOnCanvas(page, 185, 415, 74, 74, 24, 14);
    await page.waitForTimeout(320);
    await page.screenshot({ path: path.join(OUT_DIR, '20b_zen_act3_borealis_portrait.png') });
    audits.push(await domAudit(page, '20b_zen_act3_borealis_portrait'));

    // Switch Zen Sandbox to World V (Solar Eclipse)
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('#ui-layer button')).find(
        (b) => (b.textContent || '').trim().toUpperCase() === 'V'
      );
      if (btn instanceof HTMLElement) btn.click();
      else if (window.__NEWTON_BLACK__?.setZenAct) window.__NEWTON_BLACK__.setZenAct(5);
    });
    await page.waitForTimeout(900);
    await loopDragOnCanvas(page, 200, 420, 74, 74, 24, 14);
    await page.waitForTimeout(320);
    await page.screenshot({ path: path.join(OUT_DIR, '20c_zen_act5_eclipse_portrait.png') });
    audits.push(await domAudit(page, '20c_zen_act5_eclipse_portrait'));

    // Verify CHIMES & CLEAR buttons work cleanly in Zen Sandbox
    motionTelemetry.zenChimesCheck = await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('#ui-layer button')).find((b) =>
        (b.textContent || '').toUpperCase().includes('CHIME')
      );
      if (btn instanceof HTMLElement) {
        const h = Math.round(btn.getBoundingClientRect().height);
        btn.click();
        return { present: true, height: h };
      }
      return { present: false, height: 0 };
    });
    await page.waitForTimeout(250);
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('#ui-layer button')).find(
        (b) => (b.textContent || '').trim().toUpperCase() === 'CLEAR'
      );
      if (btn instanceof HTMLElement) btn.click();
    });
    await page.waitForTimeout(350);

    // =========================================================================
    // 21. Mobile Portrait (390x844) — Atelier 3D Boss Relic Gallery (360° Orbit)
    // =========================================================================
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('atelier'));
    await page.waitForTimeout(600);
    const clickedRelics = await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('#ui-layer button')).find((b) =>
        (b.textContent || '').trim().toUpperCase().includes('RELIC')
      );
      if (btn instanceof HTMLElement) {
        btn.click();
        return true;
      }
      if (window.__NEWTON_BLACK__?.openRelics) {
        window.__NEWTON_BLACK__.openRelics(0);
        return true;
      }
      return false;
    });
    motionTelemetry.clickedRelics = clickedRelics;
    await page.waitForTimeout(750);
    const relicBoss1Before = path.join(OUT_DIR, '21a_atelier_relic_boss1_portrait.png');
    await page.screenshot({ path: relicBoss1Before });
    audits.push(await domAudit(page, '21a_atelier_relic_boss1_portrait', { measureFps: true }));

    // Drag horizontally across the 3D Relic canvas to test 360° finger-drag turntable orbit
    await dragOnCanvas(page, 110, 390, 280, 370, 14, 16);
    await page.waitForTimeout(250);
    const relicBoss1After = path.join(OUT_DIR, '21b_atelier_relic_boss1_orbited_portrait.png');
    await page.screenshot({ path: relicBoss1After });
    motionTelemetry.relicOrbitDiff = fileDiffRatio(relicBoss1Before, relicBoss1After);

    // Switch through Relics 2, 3, 4, and 5 to verify 5/5 center-of-mass museum framing!
    for (const [idx, fname] of [
      [1, '21d_atelier_relic_boss2_portrait.png'],
      [2, '21e_atelier_relic_boss3_portrait.png'],
      [3, '21f_atelier_relic_boss4_portrait.png'],
      [4, '21c_atelier_relic_boss5_portrait.png'],
    ]) {
      await page.evaluate((bossIdx) => {
        if (window.__NEWTON_BLACK__?.setRelicPreview) {
          window.__NEWTON_BLACK__.setRelicPreview(bossIdx);
        }
      }, idx);
      await page.waitForTimeout(550);
      await page.screenshot({ path: path.join(OUT_DIR, fname) });
      audits.push(await domAudit(page, fname.replace('.png', ''), { measureFps: idx === 4 }));
    }

    // =========================================================================
    // 22. Milestone 2 — Living Creature Ecology & Showstopping Boss Set-Pieces
    // =========================================================================
    // 22a. Living Creature Ecology Showcase (Manta + Silk Weaver Filaments + Dew Mimic)
    await page.evaluate(() => {
      window.__NEWTON_BLACK__.startChamber('c2_1');
    });
    await page.waitForTimeout(900);
    await page.evaluate(() => {
      window.__NEWTON_BLACK__?.spawnEcologyShowcase?.();
    });
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT_DIR, '22a_ecology_showcase_portrait.png') });
    audits.push(await domAudit(page, '22a_ecology_showcase_portrait', { measureFps: true }));

    // 22b. Boss 2 (Helios) Volumetric 3D Solar Beams
    await page.evaluate(() => {
      window.__NEWTON_BLACK__.startChamber('c2_5');
    });
    await page.waitForTimeout(900);
    await page.evaluate(() => {
      window.__NEWTON_BLACK__?.setBossPhase?.(1);
    });
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(OUT_DIR, '22b_boss2_helios_solar_beams_portrait.png') });
    audits.push(await domAudit(page, '22b_boss2_helios_solar_beams_portrait', { measureFps: true }));

    // 22c. Boss 5 Phase 3 Eclipse Fracture (Cathedral Spire-Pull + Vortex + Ring Fracture)
    await page.evaluate(() => {
      window.__NEWTON_BLACK__.startChamber('c5_5');
    });
    await page.waitForTimeout(900);
    await page.evaluate(() => {
      window.__NEWTON_BLACK__?.setBossPhase?.(2);
    });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(OUT_DIR, '22c_boss5_phase3_eclipse_fracture_portrait.png') });
    audits.push(await domAudit(page, '22c_boss5_phase3_eclipse_fracture_portrait', { measureFps: true }));

    // 22d. Boss 4 (Rival Sovereign) 3D Amethyst Calligraphy Nib & Counter-Trail at 1080p
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.evaluate(() => {
      window.__NEWTON_BLACK__.startChamber('c4_5');
    });
    await page.waitForTimeout(950);
    await page.evaluate(() => {
      window.__NEWTON_BLACK__?.setBossPhase?.(1);
    });
    await page.waitForTimeout(950);
    await page.screenshot({ path: path.join(OUT_DIR, '22d_boss4_rival_stylus_1920x1080.png') });
    audits.push(await domAudit(page, '22d_boss4_rival_stylus_1920x1080', { measureFps: true }));

    // =========================================================================
    // 23. Milestone 3A — Twin-Vessel Split-Film Bridge & Bubble-Chain Cascade
    // =========================================================================
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c2_3'));
    await page.waitForTimeout(2400);
    await page.screenshot({ path: path.join(OUT_DIR, '23a_split_film_twin_bridge_portrait.png') });
    audits.push(await domAudit(page, '23a_split_film_twin_bridge_portrait', { measureFps: true }));

    // Trigger Bubble-to-Bubble Domino Chain Cascade during opening 1.0s to PROVE .world-entry-veil immediately dismisses!
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_2'));
    await page.waitForTimeout(1000);
    await page.evaluate(() => {
      window.__NEWTON_BLACK__?.triggerBubbleChainDemo?.();
    });
    await page.waitForTimeout(260);
    motionTelemetry.liveStarPipsCheck = await page.evaluate(() => {
      const pips = document.querySelectorAll('#ui-layer [class*="star-pip"], #ui-layer .hud-live-stars svg');
      const hud = window.__NEWTON_BLACK__?.getHud?.();
      return {
        pipCount: pips.length,
        liveStars: hud?.liveStars ?? null,
        nextStarScore: hud?.nextStarScore ?? null,
      };
    });
    await page.screenshot({ path: path.join(OUT_DIR, '23b_bubble_chain_cascade_portrait.png') });
    audits.push(await domAudit(page, '23b_bubble_chain_cascade_portrait', { measureFps: true }));

    // =========================================================================
    // 24. Milestone 3B — Boss 1 Amber Eggs, Boss 3 Thermal Ring & Boss Victory Relic
    // =========================================================================
    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c1_5'));
    await page.waitForTimeout(1100);
    await page.evaluate(() => {
      window.__NEWTON_BLACK__?.triggerBoss1Eggs?.();
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT_DIR, '24a_boss1_amber_eggs_portrait.png') });
    audits.push(await domAudit(page, '24a_boss1_amber_eggs_portrait', { measureFps: true }));

    await page.evaluate(() => window.__NEWTON_BLACK__.startChamber('c3_5'));
    await page.waitForTimeout(1100);
    await page.evaluate(() => {
      window.__NEWTON_BLACK__?.triggerBoss3Thermal?.();
    });
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(OUT_DIR, '24b_boss3_thermal_ring_portrait.png') });
    audits.push(await domAudit(page, '24b_boss3_thermal_ring_portrait', { measureFps: true }));

    // Trigger Boss Victory Relic Unlocked Ceremony & verify INSPECT IN 3D button >=44px
    await page.evaluate(() => {
      if (window.__NEWTON_BLACK__?.setVictoryRelicBoss) {
        window.__NEWTON_BLACK__.setVictoryRelicBoss(0);
      } else {
        window.__NEWTON_BLACK__?.openPhase?.('victory');
      }
    });
    await page.waitForTimeout(500);
    motionTelemetry.bossVictoryRelicCheck = await page.evaluate(() => {
      const txt = (document.querySelector('#ui-layer')?.innerText || '').toUpperCase();
      const inspectBtn = Array.from(document.querySelectorAll('#ui-layer button')).find((b) =>
        (b.textContent || '').toUpperCase().includes('INSPECT')
      );
      return {
        hasRelicBanner: txt.includes('RELIC'),
        inspectPresent: Boolean(inspectBtn),
        inspectHeight: inspectBtn ? Math.round(inspectBtn.getBoundingClientRect().height) : 0,
      };
    });
    await page.screenshot({ path: path.join(OUT_DIR, '24c_boss_victory_relic_unlock_portrait.png') });
    audits.push(await domAudit(page, '24c_boss_victory_relic_unlock_portrait', { checkDuplicateButtons: true }));

    // =========================================================================
    // 25. Cold First-Time Player 5-Step Plain-English Tutorial Walkthrough (390x844)
    // =========================================================================
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => {
      try {
        localStorage.clear();
      } catch {}
    });
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => Boolean(window.__NEWTON_BLACK__), { timeout: 20000 });
    await page.waitForTimeout(1000);

    // 25a. Plain-English HOW TO PLAY (?) modal
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('codex'));
    await page.waitForTimeout(500);
    motionTelemetry.plainGuideCheck = await page.evaluate(() => {
      const txt = (document.querySelector('#ui-layer')?.innerText || '').toUpperCase();
      const tutBtn = Array.from(document.querySelectorAll('#ui-layer button')).find((b) =>
        (b.textContent || '').toUpperCase().includes('TUTORIAL')
      );
      return {
        hasHowToWin: txt.includes('WIN') || txt.includes('SURVIVE'),
        hasHowYouLose: txt.includes('LOSE') || txt.includes('LIVES'),
        hasTutorialBtn: Boolean(tutBtn),
        tutorialBtnHeight: tutBtn ? Math.round(tutBtn.getBoundingClientRect().height) : 0,
      };
    });
    await page.screenshot({ path: path.join(OUT_DIR, 'tut_plain_guide.png') });
    audits.push(await domAudit(page, 'tut_plain_guide'));

    // Launch guided tutorial cleanly from the real PLAY GUIDED TUTORIAL button (or startChamber('c1_1'))
    const startedTut = await page.evaluate(() => {
      const tutBtn = Array.from(document.querySelectorAll('#ui-layer button')).find((b) =>
        (b.textContent || '').toUpperCase().includes('TUTORIAL')
      );
      if (tutBtn instanceof HTMLElement) {
        tutBtn.click();
        return true;
      }
      window.__NEWTON_BLACK__.startChamber('c1_1');
      return false;
    });
    motionTelemetry.startedFromGuideTutorialBtn = startedTut;
    await page.waitForTimeout(1300);

    // Step 1 of 5: DRAG TO OPEN A TRAP
    await page.screenshot({ path: path.join(OUT_DIR, 'tut_step1_drag.png') });
    const tutStep1Audit = await domAudit(page, 'tut_step1_drag', { measureFps: true });
    audits.push(tutStep1Audit);

    // Perform real slow drag across the center line to open a dark trap hole -> Step 2 (SHRED)
    await dragOnCanvas(page, 120, 445, 270, 405, 16, 20);
    await page.waitForTimeout(450);
    let currStep = await page.evaluate(() => window.__NEWTON_BLACK__?.getHud?.()?.onboardingGuide?.step ?? window.__NEWTON_BLACK__?.getHud?.()?.onboarding?.step ?? -1);
    if (currStep < 1 && (await page.evaluate(() => Boolean(window.__NEWTON_BLACK__?.setOnboardingStep)))) {
      await page.evaluate(() => window.__NEWTON_BLACK__.setOnboardingStep(1));
      await page.waitForTimeout(400);
    }
    await page.screenshot({ path: path.join(OUT_DIR, 'tut_step2_shred.png') });
    audits.push(await domAudit(page, 'tut_step2_shred'));

    // Wait for lured spider to shred (or advance to Step 3: SWIPE FAST TO CLOSE HOLE)
    await page.waitForTimeout(2600);
    currStep = await page.evaluate(() => window.__NEWTON_BLACK__?.getHud?.()?.onboardingGuide?.step ?? window.__NEWTON_BLACK__?.getHud?.()?.onboarding?.step ?? -1);
    if (currStep < 2 && (await page.evaluate(() => Boolean(window.__NEWTON_BLACK__?.setOnboardingStep)))) {
      await page.evaluate(() => window.__NEWTON_BLACK__.setOnboardingStep(2));
      await page.waitForTimeout(400);
    }
    await page.screenshot({ path: path.join(OUT_DIR, 'tut_step3_swipe_close.png') });
    audits.push(await domAudit(page, 'tut_step3_swipe_close'));

    // Perform fast swipe across center open hole -> Step 4 (CIRCLE TO BUBBLE TRAP)
    await dragOnCanvas(page, 115, 425, 275, 425, 6, 10);
    await page.waitForTimeout(550);
    currStep = await page.evaluate(() => window.__NEWTON_BLACK__?.getHud?.()?.onboardingGuide?.step ?? window.__NEWTON_BLACK__?.getHud?.()?.onboarding?.step ?? -1);
    if (currStep < 3 && (await page.evaluate(() => Boolean(window.__NEWTON_BLACK__?.setOnboardingStep)))) {
      await page.evaluate(() => window.__NEWTON_BLACK__.setOnboardingStep(3));
      await page.waitForTimeout(450);
    }
    await page.screenshot({ path: path.join(OUT_DIR, 'tut_step4_circle_bubble.png') });
    audits.push(await domAudit(page, 'tut_step4_circle_bubble'));

    // Draw a real circle around center spiders -> lifts 3D bubble -> tap to pop -> Step 5 (TAP BLAST & REPAIR)
    await loopDragOnCanvas(page, 195, 422, 82, 82, 28, 14);
    await page.waitForTimeout(380);
    await shortTapCanvas(page, 195, 422);
    await page.waitForTimeout(550);
    currStep = await page.evaluate(() => window.__NEWTON_BLACK__?.getHud?.()?.onboardingGuide?.step ?? window.__NEWTON_BLACK__?.getHud?.()?.onboarding?.step ?? -1);
    if (currStep < 4 && (await page.evaluate(() => Boolean(window.__NEWTON_BLACK__?.setOnboardingStep)))) {
      await page.evaluate(() => window.__NEWTON_BLACK__.setOnboardingStep(4));
      await page.waitForTimeout(450);
    }
    await page.screenshot({ path: path.join(OUT_DIR, 'tut_step5_tap_blast.png') });
    audits.push(await domAudit(page, 'tut_step5_tap_blast', { measureFps: true }));

    // 25b. Plain-English Defeat screen with defeatTip
    await page.evaluate(() => window.__NEWTON_BLACK__.openPhase('defeat'));
    await page.waitForTimeout(500);
    motionTelemetry.plainDefeatCheck = await page.evaluate(() => {
      const txt = (document.querySelector('#ui-layer')?.innerText || '').toUpperCase();
      const hud = window.__NEWTON_BLACK__?.getHud?.();
      return {
        defeatTip: hud?.defeatTip ?? null,
        hasRingTipText: txt.includes('RING') || txt.includes('EDGE') || txt.includes('HOLE') || txt.includes('SWIPE'),
      };
    });
    await page.screenshot({ path: path.join(OUT_DIR, 'tut_plain_defeat.png') });
    audits.push(await domAudit(page, 'tut_plain_defeat', { checkDuplicateButtons: true }));

    // =========================================================================
    // COMPUTE RUTHLESS AUTO-FAIL SUMMARY
    // =========================================================================
    const autoFails = [];
    if (consoleErrors.length > 0) autoFails.push(`CONSOLE_ERRORS(${consoleErrors.length})`);
    if (failedRequests.length > 0) autoFails.push(`FAILED_REQUESTS(${failedRequests.length})`);
    if (motionTelemetry.dragDiff_0_to_250 === 0 && motionTelemetry.dragDiff_250_to_500 === 0) {
      autoFails.push('STATIC_CANVAS_NO_DRAG_MOTION');
    }

    for (const a of audits) {
      if (a.bannedSparkles.length > 0) autoFails.push(`${a.label}:BANNED_SPARKLES(${a.bannedSparkles.join(',')})`);
      if (a.bannedCopyFound.length > 0) autoFails.push(`${a.label}:BANNED_AI_COPY(${a.bannedCopyFound.join(',')})`);
      if (a.trapezoidButtons.length > 0) autoFails.push(`${a.label}:TRAPEZOID_BUTTONS(${a.trapezoidButtons.length})`);
      if (a.titleVerbsPresent) {
        const missing = Object.entries(a.titleVerbsPresent)
          .filter(([, ok]) => !ok)
          .map(([k]) => k.toUpperCase());
        if (missing.length > 0) autoFails.push(`${a.label}:MISSING_TITLE_VERBS(${missing.join(',')})`);
      }
      if (a.startNavAudit) {
        if (a.startNavAudit.missing.length > 0) {
          autoFails.push(`${a.label}:MISSING_START_NAV(${a.startNavAudit.missing.join(',')})`);
        }
        if (a.startNavAudit.rowCount > 1) {
          autoFails.push(`${a.label}:START_NAV_WRAPPED(${a.startNavAudit.rowCount}_ROWS)`);
        }
        if (a.startNavAudit.minWidth < 44) {
          autoFails.push(`${a.label}:START_NAV_NARROW(${a.startNavAudit.minWidth}px<44px)`);
        }
        if (a.startNavAudit.overflowRight) {
          autoFails.push(`${a.label}:START_NAV_OVERFLOW_RIGHT`);
        }
      }
      if (a.audioBandsInvalid) {
        autoFails.push(`${a.label}:INVALID_AUDIO_FFT_BANDS`);
      }
      if (a.clippedCount > 0) autoFails.push(`${a.label}:CLIPPED_TEXT(${a.clippedCount})`);
      if (a.smallFontCount > 0) autoFails.push(`${a.label}:SMALL_FONTS<12.5px(${a.smallFontCount})`);
      if (a.tinyKeyButtons.length > 0) autoFails.push(`${a.label}:BUTTONS<44px(${a.tinyKeyButtons.length})`);
      if (a.outOfBounds.length > 0) autoFails.push(`${a.label}:OUT_OF_BOUNDS(${a.outOfBounds.length})`);
      if (a.duplicateButtons.length > 0) autoFails.push(`${a.label}:DUPLICATE_BUTTONS(${a.duplicateButtons.map((d) => d.label).join(',')})`);
      if (a.hudCollisions.length > 0) autoFails.push(`${a.label}:HUD_COLLISIONS(${a.hudCollisions.length})`);
      if (a.collapsed.length > 0) autoFails.push(`${a.label}:CANVAS_COLLAPSED`);
      const fpsVal = a.perf?.measuredFps ?? a.perf?.fps;
      if (typeof fpsVal === 'number' && fpsVal > 0 && fpsVal < 50) {
        autoFails.push(`${a.label}:LOW_FPS(${fpsVal})`);
      }
    }

    // =========================================================================
    // ANTI-BLACK-VOID & 5-ACT DIVERSITY PIXEL GATE (390x844 Portrait)
    // =========================================================================
    const worldShots = [
      { id: 'act1_solar', file: '03_onboarding_beat0_initial.png', minLuma: 36 },
      { id: 'act2_monsoon', file: '10_act2_monsoon_portrait.png', minLuma: 22 },
      { id: 'act3_borealis', file: '10c_act3_cryo_molten_portrait.png', minLuma: 22 },
      { id: 'act4_vermilion', file: '10_act4_vermilion_portrait.png', minLuma: 36 },
      { id: 'act5_eclipse', file: '13_boss5_portrait.png', minLuma: 8 },
    ];
    const worldColorAudit = {};
    for (const ws of worldShots) {
      const full = path.join(OUT_DIR, ws.file);
      if (fs.existsSync(full)) {
        const stats = sampleOuterWorldColor(full);
        worldColorAudit[ws.id] = stats;
        if (stats.meanLuma < ws.minLuma) {
          autoFails.push(`DEAD_BLACK_VOID(${ws.id}:luma=${stats.meanLuma}<${ws.minLuma})`);
        }
      }
    }
    const worldIds = Object.keys(worldColorAudit);
    const minPairDistances = [];
    for (let i = 0; i < worldIds.length; i++) {
      for (let j = i + 1; j < worldIds.length; j++) {
        const a = worldColorAudit[worldIds[i]];
        const b = worldColorAudit[worldIds[j]];
        const dist = Math.round(Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b));
        minPairDistances.push({ pair: `${worldIds[i]}_vs_${worldIds[j]}`, dist });
        if (dist < 20) {
          autoFails.push(`ACTS_LOOK_TOO_SIMILAR(${worldIds[i]}_vs_${worldIds[j]}:rgbDist=${dist}<20)`);
        }
      }
    }

    const report = {
      url: URL,
      outDir: OUT_DIR,
      glInfo,
      motionTelemetry,
      worldColorAudit,
      minPairDistances,
      consoleErrors,
      failedRequests,
      autoFails,
      audits,
    };
    fs.writeFileSync(path.join(OUT_DIR, 'audit_report.json'), JSON.stringify(report, null, 2));

    console.log(
      'AUDIT_SUMMARY:',
      JSON.stringify(
        {
          shots: audits.length + 2,
          webgl2: glInfo.webgl2,
          gpu: glInfo.renderer,
          consoleErrors: consoleErrors.length,
          failedRequests: failedRequests.length,
          worldColorAudit,
          motionTelemetry,
          fpsSamples: audits
            .filter((a) => a.perf?.measuredFps || a.perf?.fps)
            .map((a) => `${a.label}:gov=${a.perf?.fps ?? '?'}/raf=${a.perf?.measuredFps ?? '?'}`),
          autoFailCount: autoFails.length,
          autoFails,
        },
        null,
        2
      )
    );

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
