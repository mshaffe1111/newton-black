import { describe, expect, it } from 'vitest';
import type { Vec2 } from '../contracts/types';
import { CHAMBERS } from '../contracts/catalog';
import {
  detectClosedLassoLoop,
  isCurvingTowardClosure,
  pointInPolygon,
  polygonAreaAndCentroid,
} from './bubbleLasso';
import { createDefaultSave, isChamberUnlocked, loadGyroEnabled } from './saveStore';

function makeCirclePolyline(
  cx: number,
  cy: number,
  radius: number,
  steps: number,
  endAngleRad: number
): Vec2[] {
  const pts: Vec2[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * endAngleRad;
    pts.push({
      x: cx + Math.cos(a) * radius,
      y: cy + Math.sin(a) * radius,
    });
  }
  return pts;
}

describe('Milestone 1 — 3D Bubble-Lasso Polygon Geometry & Sandbox Contracts', () => {
  it('accurately evaluates pointInPolygon for convex, concave, and degenerate polygons', () => {
    const square: Vec2[] = [
      { x: -0.25, y: -0.25 },
      { x: 0.25, y: -0.25 },
      { x: 0.25, y: 0.25 },
      { x: -0.25, y: 0.25 },
    ];
    expect(pointInPolygon(0, 0, square)).toBe(true);
    expect(pointInPolygon(0.18, -0.18, square)).toBe(true);
    expect(pointInPolygon(0.35, 0, square)).toBe(false);
    expect(pointInPolygon(-0.4, 0.4, square)).toBe(false);

    // Concave U-shape: point inside the hollow notch must be OUTSIDE
    const uShape: Vec2[] = [
      { x: -0.3, y: -0.3 },
      { x: 0.3, y: -0.3 },
      { x: 0.3, y: 0.3 },
      { x: 0.12, y: 0.3 },
      { x: 0.12, y: 0.0 },
      { x: -0.12, y: 0.0 },
      { x: -0.12, y: 0.3 },
      { x: -0.3, y: 0.3 },
    ];
    expect(pointInPolygon(0, -0.15, uShape)).toBe(true);
    expect(pointInPolygon(0, 0.18, uShape)).toBe(false);
    expect(pointInPolygon(0, 0, [{ x: 0, y: 0 }, { x: 1, y: 1 }])).toBe(false);
  });

  it('computes accurate shoelace area, centroid, and bounded bubble radius [0.14, 0.38]', () => {
    const rect: Vec2[] = [
      { x: 0.0, y: 0.0 },
      { x: 0.4, y: 0.0 },
      { x: 0.4, y: 0.3 },
      { x: 0.0, y: 0.3 },
    ];
    const m = polygonAreaAndCentroid(rect);
    expect(m.area).toBeCloseTo(0.12, 4);
    expect(m.cx).toBeCloseTo(0.2, 4);
    expect(m.cy).toBeCloseTo(0.15, 4);
    expect(m.radius).toBeGreaterThanOrEqual(0.14);
    expect(m.radius).toBeLessThanOrEqual(0.38);

    // Huge loop clamps radius to 0.38
    const giant = makeCirclePolyline(0, 0, 0.85, 24, Math.PI * 1.95);
    expect(polygonAreaAndCentroid(giant).radius).toBe(0.38);

    // Tiny loop clamps radius to 0.14
    const tiny = makeCirclePolyline(0, 0, 0.04, 16, Math.PI * 1.95);
    expect(polygonAreaAndCentroid(tiny).radius).toBe(0.14);
  });

  it('detects self-intersecting closed lasso loops and encloses multiple enemies accurately', () => {
    // Full loop with slight overshoot to trigger segment self-intersection
    const pts = makeCirclePolyline(0.05, -0.05, 0.24, 24, Math.PI * 2.15);
    const loop = detectClosedLassoLoop(pts);
    expect(loop).not.toBeNull();
    expect(loop!.closed).toBe(true);
    expect(loop!.area).toBeGreaterThanOrEqual(0.045);
    expect(loop!.cx).toBeCloseTo(0.05, 1);
    expect(loop!.cy).toBeCloseTo(-0.05, 1);

    // Enemies inside loop are captured; distant enemies are excluded
    const enemies = [
      { id: 1, x: 0.06, y: -0.04 },
      { id: 2, x: -0.02, y: -0.10 },
      { id: 3, x: 0.55, y: 0.45 },
    ];
    const trapped = enemies
      .filter((e) => pointInPolygon(e.x, e.y, loop!.polygon))
      .map((e) => e.id);
    expect(trapped).toEqual([1, 2]);
  });

  it('detects near-closure lasso loops without requiring exact self-intersection', () => {
    // 320-degree arc: ends within closeDist (0.28) of start without crossing
    const pts = makeCirclePolyline(0, 0, 0.22, 22, Math.PI * 1.78);
    const loop = detectClosedLassoLoop(pts, 0.28, 0.045);
    expect(loop).not.toBeNull();
    expect(loop!.closed).toBe(true);
    expect(loop!.area).toBeGreaterThan(0.10);
  });

  it('rejects open straight drags, short strokes, and micro-loops below minArea', () => {
    // Straight swipe across arena
    const line: Vec2[] = Array.from({ length: 14 }, (_, i) => ({
      x: -0.4 + i * 0.06,
      y: -0.2 + i * 0.03,
    }));
    expect(detectClosedLassoLoop(line)).toBeNull();

    // Micro circle (radius 0.05 -> area ~0.0078 < 0.045)
    const micro = makeCirclePolyline(0, 0, 0.05, 18, Math.PI * 2.2);
    expect(detectClosedLassoLoop(micro)).toBeNull();

    // Too few points
    expect(detectClosedLassoLoop([{ x: 0, y: 0 }, { x: 0.2, y: 0.2 }])).toBeNull();
  });

  it('clamps outer-rim lasso centroids safely inside vessel radius <= 0.72', () => {
    const rimLoop = makeCirclePolyline(0.75, 0.45, 0.22, 24, Math.PI * 2.15);
    const loop = detectClosedLassoLoop(rimLoop);
    expect(loop).not.toBeNull();
    expect(Math.hypot(loop!.cx, loop!.cy)).toBeLessThanOrEqual(0.7201);
  });

  it('lights up lasso preview via isCurvingTowardClosure only on intentional curved arcs', () => {
    const straight: Vec2[] = Array.from({ length: 10 }, (_, i) => ({
      x: -0.3 + i * 0.08,
      y: 0,
    }));
    expect(isCurvingTowardClosure(straight)).toBe(false);

    // 180-degree curved sweep around radius 0.22 (arc length ~0.69 >= 0.34, turn ~3.14 >= 2.15)
    const curved = makeCirclePolyline(0, 0, 0.22, 12, Math.PI);
    expect(isCurvingTowardClosure(curved)).toBe(true);

    // Counter-clockwise curved sweep also triggers
    const ccw = curved.map((p) => ({ x: p.x, y: -p.y }));
    expect(isCurvingTowardClosure(ccw)).toBe(true);
  });

  it('validates Zen / World opener accessibility and Node-safe gyro default', () => {
    expect(loadGyroEnabled()).toBe(false);
    const fresh = createDefaultSave();
    const openers = CHAMBERS.filter((c) => c.chamberInAct === 1);
    expect(openers).toHaveLength(5);
    for (const ch of openers) {
      expect(isChamberUnlocked(fresh, ch)).toBe(true);
    }
  });
});
