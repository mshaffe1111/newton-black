import type { Vec2 } from '../contracts/types';

export interface SoapBubbleCage {
  id: number;
  x: number;
  y: number;
  altitude: number;
  radius: number;
  age: number;
  maxLife: number;
  trappedEnemyIds: number[];
  hue: number;
  popping: boolean;
}

export interface LassoLoopResult {
  closed: boolean;
  polygon: Vec2[];
  cx: number;
  cy: number;
  radius: number;
  area: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function segmentIntersection(
  a: Vec2,
  b: Vec2,
  c: Vec2,
  d: Vec2
): Vec2 | null {
  const rX = b.x - a.x;
  const rY = b.y - a.y;
  const sX = d.x - c.x;
  const sY = d.y - c.y;
  const denom = rX * sY - rY * sX;
  if (Math.abs(denom) < 1e-6) return null;
  const qpX = c.x - a.x;
  const qpY = c.y - a.y;
  const t = (qpX * sY - qpY * sX) / denom;
  const u = (qpX * rY - qpY * rX) / denom;
  if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
    return { x: a.x + t * rX, y: a.y + t * rY };
  }
  return null;
}

/**
 * Ray-casting point-in-polygon check for 2D arena coordinates.
 */
export function pointInPolygon(x: number, y: number, poly: Vec2[]): boolean {
  if (poly.length < 3) return false;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;
    const intersects =
      yi > y !== yj > y &&
      x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

/**
 * Computes shoelace area, centroid, and effective clamped radius of a closed loop polygon.
 */
export function polygonAreaAndCentroid(poly: Vec2[]): {
  area: number;
  cx: number;
  cy: number;
  radius: number;
} {
  if (poly.length < 3) {
    return { area: 0, cx: 0, cy: 0, radius: 0 };
  }
  let signed2 = 0;
  let cxAcc = 0;
  let cyAcc = 0;
  for (let i = 0; i < poly.length; i++) {
    const p0 = poly[i];
    const p1 = poly[(i + 1) % poly.length];
    const cross = p0.x * p1.y - p1.x * p0.y;
    signed2 += cross;
    cxAcc += (p0.x + p1.x) * cross;
    cyAcc += (p0.y + p1.y) * cross;
  }
  const area = Math.abs(signed2) * 0.5;
  let cx = 0;
  let cy = 0;
  if (Math.abs(signed2) > 1e-6) {
    cx = cxAcc / (3 * signed2);
    cy = cyAcc / (3 * signed2);
  } else {
    for (const p of poly) {
      cx += p.x;
      cy += p.y;
    }
    cx /= poly.length;
    cy /= poly.length;
  }

  let meanDist = 0;
  for (const p of poly) {
    meanDist += Math.hypot(p.x - cx, p.y - cy);
  }
  meanDist /= poly.length;
  const equivRadius = Math.sqrt(area / Math.PI);
  const rawRadius = Math.max(meanDist * 0.92, equivRadius);
  return {
    area,
    cx,
    cy,
    radius: clamp(rawRadius, 0.14, 0.38),
  };
}

/**
 * Detects whether a drag stroke polyline has curved into a closed lasso loop
 * (via self-intersection OR start/tail proximity < closeDist with area >= minArea).
 */
export function detectClosedLassoLoop(
  points: Vec2[],
  closeDist = 0.28,
  minArea = 0.045
): LassoLoopResult | null {
  const n = points.length;
  if (n < 6) return null;

  const pPrev = points[n - 2];
  const pLast = points[n - 1];

  // 1. Check exact self-intersection against earlier non-adjacent segments
  for (let i = n - 5; i >= 0; i--) {
    const hit = segmentIntersection(points[i], points[i + 1], pPrev, pLast);
    if (hit) {
      const poly: Vec2[] = [hit];
      for (let k = i + 1; k <= n - 2; k++) {
        poly.push(points[k]);
      }
      const metrics = polygonAreaAndCentroid(poly);
      if (metrics.area >= minArea) {
        const distC = Math.hypot(metrics.cx, metrics.cy);
        const scale = distC > 0.72 ? 0.72 / distC : 1;
        return {
          closed: true,
          polygon: poly,
          cx: metrics.cx * scale,
          cy: metrics.cy * scale,
          radius: metrics.radius,
          area: metrics.area,
        };
      }
    }
  }

  // 2. Check start-to-end / tail-to-earlier proximity closure with sufficient swept arc length
  let arcLen = 0;
  for (let i = n - 1; i >= 1; i--) {
    arcLen += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    const span = n - 1 - i;
    if (span >= 5 && arcLen >= 0.52) {
      const d = Math.hypot(pLast.x - points[i].x, pLast.y - points[i].y);
      if (d <= closeDist) {
        const poly = points.slice(i);
        const metrics = polygonAreaAndCentroid(poly);
        if (metrics.area >= minArea) {
          const distC = Math.hypot(metrics.cx, metrics.cy);
          const scale = distC > 0.72 ? 0.72 / distC : 1;
          return {
            closed: true,
            polygon: poly,
            cx: metrics.cx * scale,
            cy: metrics.cy * scale,
            radius: metrics.radius,
            area: metrics.area,
          };
        }
      }
    }
  }

  return null;
}

/**
 * Returns true when a live drag trail is clearly curving toward a closed loop (>= ~125 deg net turn),
 * allowing the 3D renderer to light up a luminous lasso preview trace.
 */
export function isCurvingTowardClosure(points: Vec2[]): boolean {
  if (points.length < 5) return false;
  let signedTurn = 0;
  let prevAng: number | null = null;
  let length = 0;

  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    const segLen = Math.hypot(dx, dy);
    if (segLen < 0.015) continue;
    length += segLen;
    const ang = Math.atan2(dy, dx);
    if (prevAng !== null) {
      let delta = ang - prevAng;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      signedTurn += delta;
    }
    prevAng = ang;
  }

  return length >= 0.34 && Math.abs(signedTurn) >= 2.15;
}

export interface BubbleChainArc {
  x1: number;
  y1: number;
  z1: number;
  x2: number;
  y2: number;
  z2: number;
  life: number;
  maxLife?: number;
}

/**
 * Finds neighboring floating 3D Soap Bubble Cages within airborne domino shockwave reach,
 * sorted closest-first for sequential ascending `CHAIN CAGE` detonations.
 */
export function findChainBubbleNeighbors(
  origin: Pick<SoapBubbleCage, 'id' | 'x' | 'y' | 'radius'>,
  allBubbles: SoapBubbleCage[],
  chainRadius = 0.72
): SoapBubbleCage[] {
  const hits: Array<{ bubble: SoapBubbleCage; dist: number }> = [];
  for (const b of allBubbles) {
    if (!b || b.popping || b.id === origin.id) continue;
    const d = Math.hypot(b.x - origin.x, b.y - origin.y);
    const reach = chainRadius + origin.radius * 0.45 + b.radius * 0.45;
    if (d <= reach) {
      hits.push({ bubble: b, dist: d });
    }
  }
  hits.sort((a, b) => a.dist - b.dist);
  return hits.map((h) => h.bubble);
}

/**
 * Computes centroid, radius, and closure-progress strength (0..1) of an active curving lasso trace
 * for thin-film shader `uLassoGlow` feedback.
 */
export function computeLassoPreviewBounds(
  points: Vec2[]
): { x: number; y: number; radius: number; strength: number } | null {
  if (!isCurvingTowardClosure(points)) return null;
  let cx = 0;
  let cy = 0;
  for (const p of points) {
    cx += p.x;
    cy += p.y;
  }
  cx /= points.length;
  cy /= points.length;

  let meanR = 0;
  for (const p of points) {
    meanR += Math.hypot(p.x - cx, p.y - cy);
  }
  meanR /= points.length;

  const endDist = Math.hypot(
    points[points.length - 1].x - points[0].x,
    points[points.length - 1].y - points[0].y
  );
  const closeness = clamp(1 - endDist / 0.85, 0.25, 1.0);
  return {
    x: clamp(cx, -0.78, 0.78),
    y: clamp(cy, -0.78, 0.78),
    radius: clamp(meanR, 0.14, 0.42),
    strength: closeness,
  };
}
