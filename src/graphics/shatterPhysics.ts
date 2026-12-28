import * as THREE from 'three';

interface ShardSlot {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  wx: number;
  wy: number;
  wz: number;
  sx: number;
  sy: number;
  sz: number;
  life: number;
  maxLife: number;
  dissolving: boolean;
  dissolveProgress: number;
  bouncedRim: boolean;
  baseColor: THREE.Color;
}

const MAX_SHARDS = 320;
const GRAVITY = 10.6;
const BENCH_Y = -0.60;
const LIQUID_Y = 0.03;

/**
 * Builds a custom faceted asymmetric bipyramidal crystal shard geometry
 * with sharp obsidian and mercury optical facets.
 */
function createFacetedShardGeometry(): THREE.BufferGeometry {
  // 5-sided irregular crystal girdle + offset top/bottom apices
  const sides = 5;
  const ringVerts: Array<[number, number, number]> = [];
  const radii = [1.0, 0.78, 1.12, 0.72, 0.94];
  const yOffsets = [0.06, -0.05, 0.09, -0.08, 0.02];

  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + (i % 2 === 0 ? 0.14 : -0.08);
    const r = radii[i] * 0.52;
    ringVerts.push([Math.cos(a) * r, yOffsets[i], Math.sin(a) * r]);
  }

  const topApex: [number, number, number] = [0.08, 1.15, -0.06];
  const botApex: [number, number, number] = [-0.06, -0.82, 0.05];

  const positions: number[] = [];
  const normals: number[] = [];
  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const cb = new THREE.Vector3();
  const ab = new THREE.Vector3();

  const pushTri = (
    p0: [number, number, number],
    p1: [number, number, number],
    p2: [number, number, number]
  ) => {
    vA.set(p0[0], p0[1], p0[2]);
    vB.set(p1[0], p1[1], p1[2]);
    vC.set(p2[0], p2[1], p2[2]);
    cb.subVectors(vC, vB);
    ab.subVectors(vA, vB);
    cb.cross(ab).normalize();
    positions.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
    normals.push(cb.x, cb.y, cb.z, cb.x, cb.y, cb.z, cb.x, cb.y, cb.z);
  };

  for (let i = 0; i < sides; i++) {
    const curr = ringVerts[i];
    const next = ringVerts[(i + 1) % sides];
    // Upper crystal facet
    pushTri(curr, topApex, next);
    // Lower crystal facet
    pushTri(curr, next, botApex);
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  return geom;
}

/**
 * ShatterDebrisSystem — Instanced 3D faceted obsidian-and-mercury crystal shards
 * with real gravity, tumble spin, chamber rim ricochet bounces, and liquid-surface dissolve.
 */
export class ShatterDebrisSystem {
  private readonly arenaRadius: number;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.MeshStandardMaterial;
  private readonly mesh: THREE.InstancedMesh;
  private readonly slots: ShardSlot[] = [];
  private cursor = 0;
  private activeCount = 0;

  private readonly dummyObj = new THREE.Object3D();
  private readonly zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
  private readonly tmpAccent = new THREE.Color();
  private readonly obsidianCol = new THREE.Color('#141824');
  private readonly mercuryCol = new THREE.Color('#d8e4f4');
  private readonly champagneCol = new THREE.Color('#e8d3b0');

  constructor(arenaRadius: number) {
    this.arenaRadius = arenaRadius;
    this.geometry = createFacetedShardGeometry();
    this.material = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      metalness: 0.90,
      roughness: 0.18,
      flatShading: true,
      envMapIntensity: 0.95,
    });

    this.mesh = new THREE.InstancedMesh(this.geometry, this.material, MAX_SHARDS);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 8;

    const initColor = new THREE.Color('#141824');
    for (let i = 0; i < MAX_SHARDS; i++) {
      this.slots.push({
        active: false,
        x: 0,
        y: -10,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
        rz: 0,
        wx: 0,
        wy: 0,
        wz: 0,
        sx: 0.08,
        sy: 0.12,
        sz: 0.08,
        life: 0,
        maxLife: 1.0,
        dissolving: false,
        dissolveProgress: 0,
        bouncedRim: false,
        baseColor: new THREE.Color('#141824'),
      });
      this.mesh.setMatrixAt(i, this.zeroMatrix);
      this.mesh.setColorAt(i, initColor);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) {
      this.mesh.instanceColor.needsUpdate = true;
    }
  }

  getObject(): THREE.InstancedMesh {
    return this.mesh;
  }

  /** Collects up to `maxCount` airborne shards inside the aperture for 3D cast shadows on the deep basin floor. */
  collectShadowCasters(
    out: Array<{ x: number; y: number; z: number; radius: number }>,
    maxCount = 24
  ): void {
    if (this.activeCount <= 0) return;
    let added = 0;
    const rimLimit = this.arenaRadius * 0.96;
    for (let i = 0; i < MAX_SHARDS && added < maxCount; i++) {
      const s = this.slots[i];
      if (!s.active || s.dissolving || s.y < 0.08) continue;
      if (s.x * s.x + s.z * s.z > rimLimit * rimLimit) continue;
      out.push({
        x: s.x,
        y: s.y,
        z: s.z,
        radius: Math.max(0.08, (s.sx + s.sy) * 0.65),
      });
      added++;
    }
  }

  spawnShatter(
    worldX: number,
    worldY: number,
    worldZ: number,
    colorHex: string,
    count: number,
    intensity = 1.0,
    luminousOnly: boolean | 'rainbow' = false
  ): void {
    this.tmpAccent.set(colorHex || '#c8d6ee');
    const n = Math.min(Math.max(4, Math.round(count)), 48);

    for (let i = 0; i < n; i++) {
      const idx = this.cursor;
      this.cursor = (this.cursor + 1) % MAX_SHARDS;
      const slot = this.slots[idx];
      if (!slot.active) {
        this.activeCount++;
      }

      const ang = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.55;
      const radialSpeed = (1.15 + Math.random() * 3.1) * intensity;
      const upSpeed = (2.2 + Math.random() * 3.4) * intensity;

      slot.active = true;
      slot.dissolving = false;
      slot.dissolveProgress = 0;
      slot.bouncedRim = false;

      slot.x = worldX + (Math.random() - 0.5) * 0.14;
      slot.y = Math.max(0.08, worldY + 0.08 + Math.random() * 0.16);
      slot.z = worldZ + (Math.random() - 0.5) * 0.14;

      slot.vx = Math.cos(ang) * radialSpeed;
      slot.vy = upSpeed;
      slot.vz = Math.sin(ang) * radialSpeed;

      slot.rx = Math.random() * Math.PI * 2;
      slot.ry = Math.random() * Math.PI * 2;
      slot.rz = Math.random() * Math.PI * 2;

      const spinScale = 6.5 + Math.random() * 11.0;
      slot.wx = (Math.random() - 0.5) * spinScale;
      slot.wy = (Math.random() - 0.5) * spinScale;
      slot.wz = (Math.random() - 0.5) * spinScale;

      // Mix of needle slivers and chunky faceted crystal fragments
      const baseSz = (0.048 + Math.random() * 0.068) * (0.85 + intensity * 0.25);
      const sliver = Math.random() < 0.48;
      slot.sx = baseSz * (sliver ? 0.58 : 0.92 + Math.random() * 0.35);
      slot.sy = baseSz * (sliver ? 1.85 + Math.random() * 0.9 : 1.05 + Math.random() * 0.5);
      slot.sz = baseSz * (sliver ? 0.55 : 0.85 + Math.random() * 0.35);

      slot.maxLife = 0.78 + Math.random() * 0.65;
      slot.life = slot.maxLife;

      const roll = Math.random();
      if (luminousOnly === 'rainbow') {
        // Bubble Cage Pop: full-spectrum iridescent thin-film rainbow crystal fountain!
        const hue = (i / n + Math.random() * 0.12) % 1.0;
        slot.baseColor.setHSL(hue, 0.92, 0.68);
      } else if (luminousOnly) {
        // Sunlit Title / Victory mode: 100% luminous champagne-gold, turquoise & diamond crystal glints (ZERO dark flecks!)
        if (roll < 0.45) {
          slot.baseColor.set('#ffe59e').lerp(this.tmpAccent, 0.25);
        } else if (roll < 0.82) {
          slot.baseColor.set('#66ebfa').lerp(this.mercuryCol, 0.25);
        } else {
          slot.baseColor.set('#ffffff').lerp(this.champagneCol, 0.35);
        }
      } else if (roll < 0.48) {
        // Combat mode: 48% obsidian glass, 32% liquid mercury chrome, 20% accented crystal
        slot.baseColor.copy(this.obsidianCol).lerp(this.tmpAccent, 0.14);
      } else if (roll < 0.80) {
        slot.baseColor.copy(this.mercuryCol).lerp(this.champagneCol, Math.random() * 0.3);
      } else {
        slot.baseColor.copy(this.tmpAccent).lerp(this.mercuryCol, 0.28);
      }
      this.mesh.setColorAt(idx, slot.baseColor);
    }

    if (this.mesh.instanceColor) {
      this.mesh.instanceColor.needsUpdate = true;
    }
  }

  update(dt: number): void {
    if (this.activeCount <= 0) return;

    const rimInner = this.arenaRadius * 0.97;
    const rimOuter = this.arenaRadius * 1.15;
    const airDrag = Math.pow(0.68, dt);
    const liquidDrag = Math.pow(0.05, dt);

    let stillActive = 0;

    for (let i = 0; i < MAX_SHARDS; i++) {
      const s = this.slots[i];
      if (!s.active) continue;

      s.life -= dt;
      if (s.life <= 0) {
        s.active = false;
        this.mesh.setMatrixAt(i, this.zeroMatrix);
        continue;
      }

      if (s.dissolving) {
        s.dissolveProgress += dt * 3.1;
        if (s.dissolveProgress >= 1.0) {
          s.active = false;
          this.mesh.setMatrixAt(i, this.zeroMatrix);
          continue;
        }
        s.vx *= liquidDrag;
        s.vz *= liquidDrag;
        s.x += s.vx * dt;
        s.z += s.vz * dt;
        s.y -= dt * 0.16;
        s.rx += s.wx * dt * 0.25;
        s.ry += s.wy * dt * 0.35;
        s.rz += s.wz * dt * 0.25;
      } else {
        s.vx *= airDrag;
        s.vz *= airDrag;
        s.vy -= GRAVITY * dt;

        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.z += s.vz * dt;

        s.rx += s.wx * dt;
        s.ry += s.wy * dt;
        s.rz += s.wz * dt;

        const r = Math.hypot(s.x, s.z);

        // Physical bounce off the machined satin-champagne chamber rim!
        if (r >= rimInner && r <= rimOuter && s.y <= 0.24 && s.y >= -0.22) {
          const nx = s.x / Math.max(0.001, r);
          const nz = s.z / Math.max(0.001, r);
          const radialVel = s.vx * nx + s.vz * nz;
          if (!s.bouncedRim && radialVel > 0) {
            // Deflect cleanly inward or bounce upward off the beveled rim shoulder
            const bounceUp = Math.max(1.1, Math.abs(s.vy) * 0.52 + radialVel * 0.28);
            s.vx -= nx * radialVel * 1.52;
            s.vz -= nz * radialVel * 1.52;
            s.vy = Math.min(3.4, bounceUp);
            s.y = Math.max(s.y, 0.18);
            s.wx = (Math.random() - 0.5) * 14.0;
            s.wy = (Math.random() - 0.5) * 14.0;
            s.wz = (Math.random() - 0.5) * 14.0;
            s.bouncedRim = true;
          } else if (s.y < 0.18 && s.vy < 0) {
            s.y = 0.18;
            s.vy = -s.vy * 0.45;
            s.vx *= 0.82;
            s.vz *= 0.82;
          }
        } else if (r < rimInner && s.y <= LIQUID_Y && s.vy < 0) {
          // Splash into the soap liquid membrane and dissolve smoothly!
          s.y = LIQUID_Y;
          s.vy = 0;
          s.dissolving = true;
          s.dissolveProgress = 0;
        } else if (r > rimOuter && s.y <= BENCH_Y && s.vy < 0) {
          // Clatter onto the slate optical workbench surface
          s.y = BENCH_Y;
          if (Math.abs(s.vy) > 0.9) {
            s.vy = -s.vy * 0.42;
            s.vx *= 0.72;
            s.vz *= 0.72;
            s.wx *= 0.65;
            s.wz *= 0.65;
          } else {
            s.vy = 0;
            s.dissolving = true;
            s.dissolveProgress = 0;
          }
        }
      }

      const lifeFrac = Math.min(1, s.life / Math.max(0.05, s.maxLife * 0.35));
      const dissolveScale = s.dissolving ? Math.max(0, 1 - s.dissolveProgress) : 1.0;
      const scaleMul = lifeFrac * dissolveScale;

      this.dummyObj.position.set(s.x, s.y, s.z);
      this.dummyObj.rotation.set(s.rx, s.ry, s.rz);
      this.dummyObj.scale.set(
        s.sx * scaleMul,
        s.sy * scaleMul * (s.dissolving ? 0.55 + 0.45 * dissolveScale : 1.0),
        s.sz * scaleMul
      );
      this.dummyObj.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummyObj.matrix);
      stillActive++;
    }

    this.activeCount = stillActive;
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  clear(): void {
    for (let i = 0; i < MAX_SHARDS; i++) {
      this.slots[i].active = false;
      this.mesh.setMatrixAt(i, this.zeroMatrix);
    }
    this.activeCount = 0;
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
