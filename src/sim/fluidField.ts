import type { IFluidField } from '../contracts/interfaces';
import type { ChamberDef, Vec2 } from '../contracts/types';

/**
 * Coupled nanometer thin-film thickness + surfactant Marangoni wave PDE solver.
 * Coordinates are normalized arena coordinates [-1, 1] x [-1, 1].
 * Thickness is stored in nanometers [0, 700]:
 *   < 20nm   : NEWTON BLACK (fatal tear / shred weapon)
 *   20..180  : Trembling Silver (critical thinning warning)
 *   180..450 : Molten Gold -> Electric Magenta (high-tension slingshot crests)
 *   > 450    : Deep Emerald / Teal (viscous damping safe ground)
 */
export class SoapFilmField implements IFluidField {
  readonly simWidth: number;
  readonly simHeight: number;
  private thick: Float32Array;
  private thickNext: Float32Array;
  private waveHeight: Float32Array;
  private waveVel: Float32Array;
  private surfactant: Float32Array;
  private surfactantNext: Float32Array;
  private packedTextureData: Float32Array; // R=thickNorm, G=waveHeight, B=surfactant, A=voidMask
  private time = 0;

  constructor(width = 96, height = 96) {
    this.simWidth = width;
    this.simHeight = height;
    const len = width * height;
    this.thick = new Float32Array(len);
    this.thickNext = new Float32Array(len);
    this.waveHeight = new Float32Array(len);
    this.waveVel = new Float32Array(len);
    this.surfactant = new Float32Array(len);
    this.surfactantNext = new Float32Array(len);
    this.packedTextureData = new Float32Array(len * 4);
    this.fillAmbient(0);
  }

  private fillAmbient(seed: number): void {
    const w = this.simWidth;
    const h = this.simHeight;
    for (let y = 0; y < h; y++) {
      const ny = (y / (h - 1)) * 2 - 1;
      for (let x = 0; x < w; x++) {
        const nx = (x / (w - 1)) * 2 - 1;
        const i = y * w + x;
        const r = Math.hypot(nx, ny);
        // Thick emerald meniscus near rim, crisp gold/magenta swirling interference bands inside
        const swirl =
          Math.sin(nx * 3.2 + seed + Math.cos(ny * 2.7 - seed * 0.6)) * 105 +
          Math.cos(ny * 3.8 - seed * 0.5 + Math.sin(nx * 2.5)) * 75;
        const rimMeniscus = Math.max(0, r - 0.65) * 340;
        const nm = Math.max(130, Math.min(640, 345 + swirl + rimMeniscus));
        this.thick[i] = nm;
        this.thickNext[i] = nm;
        this.waveHeight[i] = 0;
        this.waveVel[i] = 0;
        this.surfactant[i] = 0;
        this.surfactantNext[i] = 0;
      }
    }
    this.packOutput();
  }

  reset(chamber: ChamberDef): void {
    this.time = 0;
    this.fillAmbient(chamber.index * 0.73);
  }

  private toGrid(x: number, y: number): { gx: number; gy: number } {
    const gx = ((x + 1) * 0.5) * (this.simWidth - 1);
    const gy = ((y + 1) * 0.5) * (this.simHeight - 1);
    return {
      gx: Math.max(1, Math.min(this.simWidth - 2, gx)),
      gy: Math.max(1, Math.min(this.simHeight - 2, gy)),
    };
  }

  applyStylusStroke(
    x: number,
    y: number,
    dx: number,
    dy: number,
    crestPower: number,
    drainPower: number
  ): void {
    const { gx, gy } = this.toGrid(x, y);
    const len = Math.hypot(dx, dy);
    if (len < 0.0005) return;
    const ux = dx / len;
    const uy = dy / len;
    // 2x snappier stylus responsiveness: crisp gold crest plowed forward, decisive silver-to-black wake carved behind
    const speedBoost = Math.min(2.65, 0.9 + len * 24);
    const rad = 9.2;
    const w = this.simWidth;
    const h = this.simHeight;

    const x0 = Math.max(1, Math.floor(gx - rad));
    const x1 = Math.min(w - 2, Math.ceil(gx + rad));
    const y0 = Math.max(1, Math.floor(gy - rad));
    const y1 = Math.min(h - 2, Math.ceil(gy + rad));

    for (let yy = y0; yy <= y1; yy++) {
      const ry = yy - gy;
      const row = yy * w;
      for (let xx = x0; xx <= x1; xx++) {
        const rx = xx - gx;
        const dist = Math.hypot(rx, ry);
        if (dist >= rad) continue;
        const falloff = Math.pow(1 - dist / rad, 1.55);
        const dot = (rx * ux + ry * uy) / (dist + 0.55);
        const idx = row + xx;

        if (dot > 0.06) {
          // Plow luminous thick Gold/Magenta crest ahead of thumb with sculpted 3D heave
          const push = falloff * dot * 112 * crestPower * speedBoost;
          this.thick[idx] = Math.min(685, this.thick[idx] + push);
          this.waveVel[idx] += falloff * 1.18 * crestPower;
        } else {
          // Decisively drain gleaming Silver -> Newton Black trap wake behind thumb with trough dip
          const trenchBoost = dot < -0.25 ? 1.35 : 0.85;
          const drain = falloff * (0.65 + Math.abs(dot) * 0.95) * trenchBoost * 215 * drainPower * speedBoost;
          this.thick[idx] = Math.max(4, this.thick[idx] - drain);
          this.waveVel[idx] -= falloff * 0.88;
        }
      }
    }
  }

  applyPearlWave(x: number, y: number, radius: number, strength: number): void {
    const { gx, gy } = this.toGrid(x, y);
    const gr = Math.max(4.5, radius * this.simWidth * 0.5);
    const w = this.simWidth;
    const h = this.simHeight;
    const x0 = Math.max(1, Math.floor(gx - gr));
    const x1 = Math.min(w - 2, Math.ceil(gx + gr));
    const y0 = Math.max(1, Math.floor(gy - gr));
    const y1 = Math.min(h - 2, Math.ceil(gy + gr));

    for (let yy = y0; yy <= y1; yy++) {
      const row = yy * w;
      for (let xx = x0; xx <= x1; xx++) {
        const dist = Math.hypot(xx - gx, yy - gy);
        if (dist >= gr) continue;
        const norm = dist / gr;
        const idx = row + xx;
        // High-contrast Marangoni radial shockwave crest + core surfactant healing surge
        const ring = Math.exp(-Math.pow((norm - 0.58) / 0.21, 2));
        const coreHeal = Math.pow(1 - norm, 1.8);
        this.thick[idx] = Math.min(690, this.thick[idx] + (ring * 220 + coreHeal * 165) * strength);
        this.surfactant[idx] = Math.min(1.0, this.surfactant[idx] + (coreHeal * 0.95 + ring * 0.45) * strength);
        this.waveVel[idx] += (ring * 2.35 - coreHeal * 0.85) * strength;
      }
    }
  }

  applyHoleVoid(x: number, y: number, radius: number, open: boolean): void {
    const { gx, gy } = this.toGrid(x, y);
    const gr = Math.max(2.5, radius * this.simWidth * 0.5);
    const rimPad = open ? 5.4 : 2.8;
    const totalR = gr + rimPad;
    const w = this.simWidth;
    const h = this.simHeight;
    const x0 = Math.max(1, Math.floor(gx - totalR));
    const x1 = Math.min(w - 2, Math.ceil(gx + totalR));
    const y0 = Math.max(1, Math.floor(gy - totalR));
    const y1 = Math.min(h - 2, Math.ceil(gy + totalR));

    for (let yy = y0; yy <= y1; yy++) {
      const row = yy * w;
      for (let xx = x0; xx <= x1; xx++) {
        const dist = Math.hypot(xx - gx, yy - gy);
        if (dist >= totalR) continue;
        const idx = row + xx;
        if (dist < gr) {
          this.thick[idx] = open ? 0 : Math.min(this.thick[idx], 13);
          this.waveHeight[idx] *= 0.35;
        } else if (open) {
          // Smooth Taylor-Culick piled meniscus rim ridge outside retracting tear
          const rimFactor = 1 - (dist - gr) / rimPad;
          this.thick[idx] = Math.min(685, Math.max(this.thick[idx], 130 + rimFactor * 235));
          this.waveVel[idx] += rimFactor * 0.95;
        }
      }
    }
  }

  applyHealPatch(x: number, y: number, radius: number, amount: number): void {
    const { gx, gy } = this.toGrid(x, y);
    const gr = Math.max(3.8, radius * this.simWidth * 0.5);
    const w = this.simWidth;
    const h = this.simHeight;
    const x0 = Math.max(1, Math.floor(gx - gr));
    const x1 = Math.min(w - 2, Math.ceil(gx + gr));
    const y0 = Math.max(1, Math.floor(gy - gr));
    const y1 = Math.min(h - 2, Math.ceil(gy + gr));

    for (let yy = y0; yy <= y1; yy++) {
      const row = yy * w;
      for (let xx = x0; xx <= x1; xx++) {
        const dist = Math.hypot(xx - gx, yy - gy);
        if (dist >= gr) continue;
        const norm = dist / gr;
        const f = Math.pow(1 - norm, 1.25);
        // Elastic stitch snap rebound ring around the welded seam
        const snapRing = Math.exp(-Math.pow((norm - 0.62) / 0.22, 2));
        const idx = row + xx;
        this.thick[idx] = Math.min(670, Math.max(this.thick[idx] + amount * f, 285 * f));
        this.waveVel[idx] += f * 1.1 + snapRing * 1.55;
      }
    }
  }

  applyLeechDrain(x: number, y: number, radius: number, amount: number): void {
    const { gx, gy } = this.toGrid(x, y);
    const gr = Math.max(2.5, radius * this.simWidth * 0.5);
    const w = this.simWidth;
    const h = this.simHeight;
    const x0 = Math.max(1, Math.floor(gx - gr));
    const x1 = Math.min(w - 2, Math.ceil(gx + gr));
    const y0 = Math.max(1, Math.floor(gy - gr));
    const y1 = Math.min(h - 2, Math.ceil(gy + gr));

    for (let yy = y0; yy <= y1; yy++) {
      const row = yy * w;
      for (let xx = x0; xx <= x1; xx++) {
        const dist = Math.hypot(xx - gx, yy - gy);
        if (dist >= gr) continue;
        const f = 1 - dist / gr;
        const idx = row + xx;
        this.thick[idx] = Math.max(6, this.thick[idx] - amount * f);
        this.waveVel[idx] -= f * 0.18;
      }
    }
  }

  step(dt: number, chamber: ChamberDef): void {
    const safeDt = Math.min(0.033, Math.max(0.001, dt));
    this.time += safeDt;

    const w = this.simWidth;
    const h = this.simHeight;
    const gxSlope = chamber.gravitySlope.x;
    const gySlope = chamber.gravitySlope.y;
    const diffRate = 0.095 * (safeDt / 0.016);
    const waveC2 = 0.30;
    const waveDamp = Math.pow(0.962, safeDt / 0.016);
    const surfDecay = Math.pow(0.94, safeDt / 0.016);

    for (let y = 1; y < h - 1; y++) {
      const row = y * w;
      const ny = (y / (h - 1)) * 2 - 1;
      for (let x = 1; x < w - 1; x++) {
        const i = row + x;
        const nx = (x / (w - 1)) * 2 - 1;

        const c = this.thick[i];
        const l = this.thick[i - 1];
        const r = this.thick[i + 1];
        const u = this.thick[i - w];
        const d = this.thick[i + w];

        // Marangoni advection driven by surfactant gradient + gravity drainage slope
        const sGradX = (this.surfactant[i + 1] - this.surfactant[i - 1]) * 0.5;
        const sGradY = (this.surfactant[i + w] - this.surfactant[i - w]) * 0.5;
        const advX = (r - l) * (sGradX * 44 - gxSlope * 1.45) * safeDt;
        const advY = (d - u) * (sGradY * 44 - gySlope * 1.45) * safeDt;

        const lap = (l + r + u + d) * 0.25 - c;
        let nextNm = c + lap * diffRate + advX + advY;

        // Gentle capillary shimmer + slow edge meniscus replenishment
        const distRim = Math.hypot(nx, ny);
        if (distRim > 0.78) {
          nextNm += (490 - nextNm) * 0.018;
        } else {
          // Very mild ambient evaporation in higher Acts so player stays proactive
          const ambientDrift = chamber.index >= 21 ? -2.2 : 0.45;
          nextNm += ambientDrift * safeDt;
        }

        // Preserve sharp Newton Black zero pockets cleanly
        if (c < 1.5) nextNm = Math.min(nextNm, 3.0);

        this.thickNext[i] = Math.max(0, Math.min(700, nextNm));

        // 3D Capillary Surface Wave Equation
        const wLap =
          (this.waveHeight[i - 1] +
            this.waveHeight[i + 1] +
            this.waveHeight[i - w] +
            this.waveHeight[i + w]) *
            0.25 -
          this.waveHeight[i];
        this.waveVel[i] = (this.waveVel[i] + wLap * waveC2 * (safeDt / 0.016)) * waveDamp;

        // Surfactant diffusion
        const sAvg =
          (this.surfactant[i - 1] +
            this.surfactant[i + 1] +
            this.surfactant[i - w] +
            this.surfactant[i + w]) *
          0.25;
        this.surfactantNext[i] = (this.surfactant[i] + (sAvg - this.surfactant[i]) * 0.22) * surfDecay;
      }
    }

    // Apply chamber features directly into fluid field (molten/frost vents, rotating arm)
    for (const f of chamber.features) {
      if (f.kind === 'molten_vent') {
        this.applyLeechDrain(f.x, f.y, f.radius * 0.75, 28 * safeDt);
      } else if (f.kind === 'frost_vent') {
        this.applyHealPatch(f.x, f.y, f.radius * 0.7, 24 * safeDt);
      } else if (f.kind === 'rotating_arm') {
        const ang = this.time * (f.speed ?? 0.6) + (f.phase ?? 0);
        const ax = Math.cos(ang) * f.radius * 0.75;
        const ay = Math.sin(ang) * f.radius * 0.75;
        this.applyStylusStroke(ax, ay, -Math.sin(ang) * 0.04, Math.cos(ang) * 0.04, 0.55, 0.18);
      }
    }

    // Update 3D wave height & enforce lush rim boundary conditions
    for (let y = 1; y < h - 1; y++) {
      const row = y * w;
      for (let x = 1; x < w - 1; x++) {
        const i = row + x;
        this.waveHeight[i] = Math.max(-1.85, Math.min(1.85, this.waveHeight[i] + this.waveVel[i] * 0.38));
      }
    }

    for (let x = 0; x < w; x++) {
      this.thickNext[x] = 520;
      this.thickNext[(h - 1) * w + x] = 520;
      this.waveHeight[x] = 0;
      this.waveHeight[(h - 1) * w + x] = 0;
    }
    for (let y = 0; y < h; y++) {
      this.thickNext[y * w] = 520;
      this.thickNext[y * w + w - 1] = 520;
      this.waveHeight[y * w] = 0;
      this.waveHeight[y * w + w - 1] = 0;
    }

    // Swap buffers
    const tTmp = this.thick;
    this.thick = this.thickNext;
    this.thickNext = tTmp;

    const sTmp = this.surfactant;
    this.surfactant = this.surfactantNext;
    this.surfactantNext = sTmp;

    this.packOutput();
  }

  private packOutput(): void {
    const len = this.simWidth * this.simHeight;
    const out = this.packedTextureData;
    for (let i = 0; i < len; i++) {
      const nm = this.thick[i];
      const o = i * 4;
      out[o] = nm / 700.0; // R: normalized nanometer thickness [0..1]
      out[o + 1] = this.waveHeight[i] * 0.5 + 0.5; // G: vertical 3D surface displacement [0..1]
      out[o + 2] = Math.min(1, this.surfactant[i]); // B: Marangoni surfactant glow
      out[o + 3] = nm < 20 ? 0.0 : 1.0; // A: 0 = Newton Black void
    }
  }

  sampleThicknessNm(x: number, y: number): number {
    const { gx, gy } = this.toGrid(x, y);
    const ix = Math.floor(gx);
    const iy = Math.floor(gy);
    const fx = gx - ix;
    const fy = gy - iy;
    const w = this.simWidth;
    const i00 = iy * w + ix;
    const a = this.thick[i00] * (1 - fx) + this.thick[i00 + 1] * fx;
    const b = this.thick[i00 + w] * (1 - fx) + this.thick[i00 + w + 1] * fx;
    return a * (1 - fy) + b * fy;
  }

  /**
   * Injects a localized 3D capillary wave dimple or lift (e.g. creature stride, boss hover, impact splash).
   */
  applyWaveRipple(x: number, y: number, radius: number, impulse: number): void {
    const { gx, gy } = this.toGrid(x, y);
    const gr = Math.max(2.0, radius * this.simWidth * 0.5);
    const w = this.simWidth;
    const h = this.simHeight;
    const x0 = Math.max(1, Math.floor(gx - gr));
    const x1 = Math.min(w - 2, Math.ceil(gx + gr));
    const y0 = Math.max(1, Math.floor(gy - gr));
    const y1 = Math.min(h - 2, Math.ceil(gy + gr));

    for (let yy = y0; yy <= y1; yy++) {
      const row = yy * w;
      for (let xx = x0; xx <= x1; xx++) {
        const dist = Math.hypot(xx - gx, yy - gy);
        if (dist >= gr) continue;
        const norm = dist / gr;
        const f = Math.pow(1 - norm, 1.6);
        this.waveVel[row + xx] += impulse * f;
      }
    }
  }

  sampleWaveHeight(x: number, y: number): number {
    const { gx, gy } = this.toGrid(x, y);
    const ix = Math.floor(gx);
    const iy = Math.floor(gy);
    const fx = gx - ix;
    const fy = gy - iy;
    const w = this.simWidth;
    const i00 = iy * w + ix;
    const a = this.waveHeight[i00] * (1 - fx) + this.waveHeight[i00 + 1] * fx;
    const b = this.waveHeight[i00 + w] * (1 - fx) + this.waveHeight[i00 + w + 1] * fx;
    return a * (1 - fy) + b * fy;
  }

  sampleWaveSlope(x: number, y: number): Vec2 {
    const eps = 0.035;
    const dx = (this.sampleWaveHeight(x + eps, y) - this.sampleWaveHeight(x - eps, y)) / (2 * eps);
    const dy = (this.sampleWaveHeight(x, y + eps) - this.sampleWaveHeight(x, y - eps)) / (2 * eps);
    return { x: dx, y: dy };
  }

  sampleGradient(x: number, y: number): Vec2 {
    const eps = 0.03;
    const dx = (this.sampleThicknessNm(x + eps, y) - this.sampleThicknessNm(x - eps, y)) / (2 * eps);
    const dy = (this.sampleThicknessNm(x, y + eps) - this.sampleThicknessNm(x, y - eps)) / (2 * eps);
    return { x: dx, y: dy };
  }

  getThicknessData(): Float32Array {
    return this.packedTextureData;
  }

  getVelocityData(): Float32Array {
    return this.waveVel;
  }
}
