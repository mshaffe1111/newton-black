import * as THREE from 'three';
import {
  AURORA_CURTAIN_FRAGMENT_SHADER,
  AURORA_CURTAIN_VERTEX_SHADER,
  BOKEH_MOTE_FRAGMENT_SHADER,
  BOKEH_MOTE_VERTEX_SHADER,
  ECLIPSE_CORONA_FRAGMENT_SHADER,
  ECLIPSE_CORONA_VERTEX_SHADER,
  LANTERN_HALO_FRAGMENT_SHADER,
  LANTERN_HALO_VERTEX_SHADER,
  RAIN_STREAK_FRAGMENT_SHADER,
  RAIN_STREAK_VERTEX_SHADER,
  ROSE_MEDALLION_FRAGMENT_SHADER,
  ROSE_MEDALLION_VERTEX_SHADER,
  SUNBEAM_SHAFT_FRAGMENT_SHADER,
  SUNBEAM_SHAFT_VERTEX_SHADER,
  createWorldSkyMaterial,
} from './shaders/worldAtmosphereShader';

export interface WorldIntensityState {
  combo: number;
  overdrive: number;
  danger: number;
  parallaxX: number;
  parallaxY: number;
  isTitle: boolean;
}

export interface ActSkyPalette {
  skyTop: THREE.Color;
  skyHorizon: THREE.Color;
  keyLight: THREE.Color;
  rimLight: THREE.Color;
  fogColor: THREE.Color;
}

interface RawActPalette {
  skyTop: string;
  skyHorizon: string;
  keyLight: string;
  rimLight: string;
  fogColor: string;
}

const ACT_PALETTES: readonly RawActPalette[] = [
  // Act 1 & Start Screen: Solar Conservatory (Sunlit Venetian Cerulean-Gold Cathedral)
  {
    skyTop: '#1b68b8',
    skyHorizon: '#fcd692',
    keyLight: '#fff2d4',
    rimLight: '#3cc4e0',
    fogColor: '#3a90b8',
  },
  // Act 2: Monsoon Copper Observatory (Rich Twilight Cobalt-Indigo & Warm Amber Lanterns)
  {
    skyTop: '#0e1b4d',
    skyHorizon: '#d47448',
    keyLight: '#ffbe7a',
    rimLight: '#5a96ff',
    fogColor: '#182756',
  },
  // Act 3: Borealis Prism Sanctuary (Deep Arctic Sapphire & Emerald-Cyan-Violet Aurora)
  {
    skyTop: '#0b2854',
    skyHorizon: '#24e0b8',
    keyLight: '#ccf4ff',
    rimLight: '#32f5be',
    fogColor: '#10466c',
  },
  // Act 4: Vermilion Mirage (Monument Valley Dusk-Plum & Blazing Coral-Apricot Sunset)
  {
    skyTop: '#441a56',
    skyHorizon: '#f46a4a',
    keyLight: '#ffca88',
    rimLight: '#ff6e7e',
    fogColor: '#8a344c',
  },
  // Act 5: Solar Eclipse Singularity (Deep Velvet Astral Obsidian & White-Gold Corona)
  {
    skyTop: '#050614',
    skyHorizon: '#463280',
    keyLight: '#fff6dc',
    rimLight: '#9678ff',
    fogColor: '#09091c',
  },
];

interface FloatingItem {
  obj: THREE.Object3D;
  baseY: number;
  baseX: number;
  baseZ: number;
  amp: number;
  speed: number;
  phase: number;
  swayAmp?: number;
}

interface OrbitingSpire {
  obj: THREE.Object3D;
  radius: number;
  angle: number;
  baseY: number;
  orbitSpeed: number;
  bobPhase: number;
  tiltX: number;
  tiltZ: number;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class WorldEnvironmentSystem {
  private readonly scene: THREE.Scene;
  private readonly root = new THREE.Group();
  private readonly parallaxRig = new THREE.Group();

  private readonly skyMesh: THREE.Mesh;
  private readonly skyMat: THREE.ShaderMaterial;

  private readonly actGroups: THREE.Group[] = [];
  private readonly actWeights: number[] = [1, 0, 0, 0, 0];
  private targetAct = 1; // 1..5
  private hasUpdatedOnce = false;

  // Dynamic shader references for synesthetic reactivity
  private readonly sunbeamMats: THREE.ShaderMaterial[] = [];
  private readonly sunbeamMeshes: { mesh: THREE.Mesh; baseRotZ: number; phase: number }[] = [];
  private readonly roseMats: THREE.ShaderMaterial[] = [];
  private readonly auroraMats: THREE.ShaderMaterial[] = [];
  private readonly eclipseNebulaMats: THREE.ShaderMaterial[] = [];
  private readonly bokehMats: THREE.ShaderMaterial[] = [];
  private readonly lanternHaloMats: THREE.ShaderMaterial[] = [];
  private rainMat: THREE.ShaderMaterial | null = null;
  private eclipseCoronaMat: THREE.ShaderMaterial | null = null;
  private eclipseCoronaMesh: THREE.Mesh | null = null;
  private act1LagoonPoolMat: THREE.MeshStandardMaterial | null = null;
  private readonly act1LagoonBaseColor = new THREE.Color('#0e4c64');
  private readonly act1LagoonGoldTint = new THREE.Color('#2ca8a0');

  // Animated 3D architectural props
  private readonly act2Lanterns: FloatingItem[] = [];
  private readonly act3FloatingSpires: FloatingItem[] = [];
  private readonly act4Monoliths: FloatingItem[] = [];
  private readonly act5Spires: OrbitingSpire[] = [];

  // Smoothed reactive state (zero per-frame allocations)
  private smoothCombo = 0;
  private smoothOverdrive = 0;
  private smoothDanger = 0;
  private smoothParallaxX = 0;
  private smoothParallaxY = 0;
  private lightningTimer = 2.2;
  private lightningValue = 0;

  // Resource tracking for clean disposal
  private readonly ownedGeometries: THREE.BufferGeometry[] = [];
  private readonly ownedMaterials: THREE.Material[] = [];

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.root.name = 'WorldEnvironmentSystemRoot';
    this.parallaxRig.name = 'WorldParallaxRig';

    // 1. Full-screen Procedural 5-Act Atmospheric Sky Dome (geodesic radius 40, inside camera.far = 100)
    this.skyMat = this.trackMat(createWorldSkyMaterial());
    const skyGeom = this.trackGeom(new THREE.IcosahedronGeometry(40, 4));
    this.skyMesh = new THREE.Mesh(skyGeom, this.skyMat);
    this.skyMesh.name = 'WorldSkyDome';
    this.skyMesh.renderOrder = -100;
    this.skyMesh.frustumCulled = false;
    this.root.add(this.skyMesh);

    this.root.add(this.parallaxRig);

    // 2. Build all 5 radically distinct Monument-Valley-grade 3D worlds
    const act1 = this.buildAct1SolarConservatory();
    const act2 = this.buildAct2MonsoonObservatory();
    const act3 = this.buildAct3BorealisSanctuary();
    const act4 = this.buildAct4VermilionMirage();
    const act5 = this.buildAct5SolarEclipse();

    this.actGroups.push(act1, act2, act3, act4, act5);
    for (let i = 0; i < this.actGroups.length; i++) {
      this.actGroups[i].visible = i === 0;
      this.parallaxRig.add(this.actGroups[i]);
    }

    this.scene.add(this.root);
  }

  private trackGeom<T extends THREE.BufferGeometry>(g: T): T {
    this.ownedGeometries.push(g);
    return g;
  }

  private trackMat<T extends THREE.Material>(m: T): T {
    this.ownedMaterials.push(m);
    return m;
  }

  // ===========================================================================
  // Public API
  // ===========================================================================

  public setAct(actIndex: number): void {
    const clamped = Math.max(1, Math.min(5, Math.round(actIndex || 1)));
    const changed = clamped !== this.targetAct;
    this.targetAct = clamped;

    // Immediately show ONLY the target Act's 3D architecture so two Worlds' arches NEVER overlap mid-transition
    // (the full-screen sky dome & liquid prism bloom continue smoothly cross-fading!).
    for (let i = 0; i < 5; i++) {
      const isTarget = i === clamped - 1;
      this.actGroups[i].visible = isTarget;
      if (!this.hasUpdatedOnce) {
        this.actWeights[i] = isTarget ? 1 : 0;
        this.actGroups[i].position.y = 0;
      } else if (changed && isTarget) {
        this.actGroups[i].position.y = -0.9;
      }
    }
    if (!this.hasUpdatedOnce) {
      this.syncSkyWeights();
    }
  }

  public getActSkyPalette(actIndex: number): ActSkyPalette {
    const idx = Math.max(1, Math.min(5, Math.round(actIndex || 1))) - 1;
    const raw = ACT_PALETTES[idx];
    return {
      skyTop: new THREE.Color(raw.skyTop),
      skyHorizon: new THREE.Color(raw.skyHorizon),
      keyLight: new THREE.Color(raw.keyLight),
      rimLight: new THREE.Color(raw.rimLight),
      fogColor: new THREE.Color(raw.fogColor),
    };
  }

  public update(time: number, dt: number, intensity: WorldIntensityState): void {
    this.hasUpdatedOnce = true;
    const safeDt = Math.min(Math.max(dt, 0.001), 0.1);

    // 1. Smoothly filter synesthetic intensity & parallax inputs
    const k = Math.min(1, safeDt * 6.5);
    const targetCombo = Math.max(0, Math.min(1.5, intensity.combo || 0));
    const targetOverdrive = Math.max(0, Math.min(1.2, intensity.overdrive || 0));
    const targetDanger = Math.max(0, Math.min(1.0, intensity.danger || 0));
    const targetPx = Math.max(-1, Math.min(1, intensity.parallaxX || 0));
    const targetPy = Math.max(-1, Math.min(1, intensity.parallaxY || 0));

    this.smoothCombo += (targetCombo - this.smoothCombo) * k;
    this.smoothOverdrive += (targetOverdrive - this.smoothOverdrive) * k;
    this.smoothDanger += (targetDanger - this.smoothDanger) * k;
    this.smoothParallaxX += (targetPx - this.smoothParallaxX) * Math.min(1, safeDt * 5.0);
    this.smoothParallaxY += (targetPy - this.smoothParallaxY) * Math.min(1, safeDt * 5.0);

    const energy = Math.min(1.5, this.smoothCombo * 0.55 + this.smoothOverdrive * 0.95);

    // 2. Smooth 5-Act cross-fade (brisk ~0.55s ease so Atlas previews & Act swaps feel lush & instant)
    const fadeStep = Math.min(1, safeDt * 6.2);
    let weightSum = 0;
    for (let i = 0; i < 5; i++) {
      const goal = i === this.targetAct - 1 ? 1 : 0;
      let w = this.actWeights[i] + (goal - this.actWeights[i]) * fadeStep;
      if (Math.abs(w - goal) < 0.004) w = goal;
      this.actWeights[i] = w;
      weightSum += w;
    }
    if (weightSum > 0.0001) {
      for (let i = 0; i < 5; i++) {
        this.actWeights[i] /= weightSum;
      }
    }
    this.syncSkyWeights();

    for (let i = 0; i < 5; i++) {
      const isTarget = i === this.targetAct - 1;
      const w = this.actWeights[i];
      const grp = this.actGroups[i];
      grp.visible = isTarget;
      if (isTarget) {
        const ease = w * w * (3 - 2 * w);
        grp.position.y = (1 - ease) * -1.1;
      }
    }

    // 3. Gentle diorama parallax shift
    const titleSwayX = intensity.isTitle ? Math.sin(time * 0.28) * 0.22 : 0;
    const titleSwayZ = intensity.isTitle ? Math.cos(time * 0.21) * 0.14 : 0;
    this.parallaxRig.position.x = -this.smoothParallaxX * 0.42 + titleSwayX;
    this.parallaxRig.position.z = -this.smoothParallaxY * 0.28 + titleSwayZ;
    this.parallaxRig.rotation.y = this.smoothParallaxX * 0.032;

    // 4. Monsoon distant sheet-lightning cadence (Act 2)
    if (this.actWeights[1] > 0.01) {
      this.lightningTimer -= safeDt * (1 + energy * 0.8);
      if (this.lightningTimer <= 0) {
        this.lightningValue = 0.78 + Math.sin(time * 13.7) * 0.22;
        this.lightningTimer = 3.0 + ((Math.sin(time * 7.3) * 0.5 + 0.5) * 3.6);
      }
      this.lightningValue = Math.max(0, this.lightningValue - safeDt * 2.8);
    } else {
      this.lightningValue = 0;
    }

    // 5. Update Sky Dome uniforms
    this.skyMat.uniforms.uTime.value = time;
    this.skyMat.uniforms.uCombo.value = this.smoothCombo;
    this.skyMat.uniforms.uOverdrive.value = this.smoothOverdrive;
    this.skyMat.uniforms.uDanger.value = this.smoothDanger;
    this.skyMat.uniforms.uParallax.value.set(this.smoothParallaxX, this.smoothParallaxY);
    this.skyMat.uniforms.uLightning.value = this.lightningValue;

    // 6. Update Act-specific live animations (only active Acts!)
    for (let i = 0; i < this.bokehMats.length; i++) {
      if (this.actWeights[i] > 0.015) {
        const m = this.bokehMats[i];
        m.uniforms.uTime.value = time;
        m.uniforms.uIntensity.value = energy;
      }
    }

    // Act 1: Stained-glass rose mosaic windows + sunlit Venetian turquoise reflecting pool shimmer
    if (this.actWeights[0] > 0.015) {
      for (let i = 0; i < this.roseMats.length; i++) {
        this.roseMats[i].uniforms.uTime.value = time;
        this.roseMats[i].uniforms.uIntensity.value = energy;
      }
      if (this.act1LagoonPoolMat) {
        const wave = 0.5 + 0.5 * Math.sin(time * 1.35) * Math.cos(time * 0.62);
        this.act1LagoonPoolMat.emissive.copy(this.act1LagoonBaseColor).lerp(this.act1LagoonGoldTint, wave * 0.42 + energy * 0.25);
        this.act1LagoonPoolMat.emissiveIntensity = 0.48 + wave * 0.24 + energy * 0.36;
      }
    }

    // Sunbeams (Act 1 & Act 4)
    if (this.actWeights[0] > 0.015 || this.actWeights[3] > 0.015) {
      for (let i = 0; i < this.sunbeamMats.length; i++) {
        this.sunbeamMats[i].uniforms.uTime.value = time;
        this.sunbeamMats[i].uniforms.uIntensity.value = energy;
      }
      for (let i = 0; i < this.sunbeamMeshes.length; i++) {
        const sb = this.sunbeamMeshes[i];
        sb.mesh.rotation.z = sb.baseRotZ + Math.sin(time * 0.35 + sb.phase) * (0.045 + energy * 0.045);
      }
    }

    // Act 2: Monsoon floating vermilion-amber lanterns & 3D silver rain
    if (this.actWeights[1] > 0.015) {
      if (this.rainMat) {
        this.rainMat.uniforms.uTime.value = time;
        this.rainMat.uniforms.uIntensity.value = energy;
        this.rainMat.uniforms.uLightning.value = this.lightningValue;
      }
      for (let i = 0; i < this.act2Lanterns.length; i++) {
        const l = this.act2Lanterns[i];
        const t = time * l.speed + l.phase;
        l.obj.position.y = l.baseY + Math.sin(t) * l.amp + energy * 0.42;
        l.obj.position.x = l.baseX + Math.cos(t * 0.7) * (l.swayAmp ?? 0.14);
        l.obj.rotation.z = Math.sin(t * 0.85) * 0.06;
      }
      for (let i = 0; i < this.lanternHaloMats.length; i++) {
        this.lanternHaloMats[i].uniforms.uIntensity.value = energy + Math.sin(time * 2.4 + i) * 0.08;
      }
    }

    // Act 3: Borealis undulating Aurora ribbons with live emerald-violet shimmer & gentle crystal spire float
    if (this.actWeights[2] > 0.015) {
      for (let i = 0; i < this.auroraMats.length; i++) {
        const m = this.auroraMats[i];
        m.uniforms.uTime.value = time;
        const ribbonBreath = 0.12 * Math.sin(time * (0.95 + i * 0.22) + i * 1.4);
        m.uniforms.uIntensity.value = Math.max(0, energy + ribbonBreath);
      }
      for (let i = 0; i < this.act3FloatingSpires.length; i++) {
        const item = this.act3FloatingSpires[i];
        item.obj.position.y = item.baseY + Math.sin(time * item.speed + item.phase) * item.amp + energy * 0.30;
      }
    }

    // Act 4: Vermilion Mirage levitating Monument Valley monoliths
    if (this.actWeights[3] > 0.015) {
      for (let i = 0; i < this.act4Monoliths.length; i++) {
        const m = this.act4Monoliths[i];
        m.obj.position.y = m.baseY + Math.sin(time * m.speed + m.phase) * m.amp + energy * 0.48;
      }
    }

    // Act 5: Solar Eclipse Corona flare + zero-gravity orbiting fractured obsidian spires
    // Spires smoothly dip downward when crossing the north eclipse corridor so ZERO spire obscures the moon disk!
    if (this.actWeights[4] > 0.015) {
      if (this.eclipseCoronaMat && this.eclipseCoronaMesh) {
        this.eclipseCoronaMat.uniforms.uTime.value = time;
        this.eclipseCoronaMat.uniforms.uIntensity.value = energy;
        const coronaScale = 1.0 + energy * 0.12 + Math.sin(time * 1.4) * 0.018;
        this.eclipseCoronaMesh.scale.setScalar(coronaScale);
      }
      for (let i = 0; i < this.eclipseNebulaMats.length; i++) {
        this.eclipseNebulaMats[i].uniforms.uTime.value = time;
        this.eclipseNebulaMats[i].uniforms.uIntensity.value = energy;
      }
      for (let i = 0; i < this.act5Spires.length; i++) {
        const sp = this.act5Spires[i];
        const ang = sp.angle + time * sp.orbitSpeed * (1 + energy * 0.45);
        const rad = sp.radius + energy * 0.24;
        const sx = Math.cos(ang) * rad;
        const sz = Math.sin(ang) * rad - 0.45;
        // Clear corridor in front of upper Eclipse Moon disk (sx near 0, sz < -3.0)
        const northOverlap = Math.max(0, -Math.sin(ang)) * Math.exp(-(sx * sx) * 0.22);
        const dipY = -northOverlap * 3.6;

        sp.obj.position.set(
          sx,
          sp.baseY + dipY + Math.sin(time * 0.75 + sp.bobPhase) * 0.30 + energy * 0.24,
          sz
        );
        sp.obj.rotation.y = -ang + Math.PI * 0.5;
        sp.obj.rotation.x = sp.tiltX + Math.sin(time * 0.5 + sp.bobPhase) * 0.06;
        sp.obj.rotation.z = sp.tiltZ + Math.cos(time * 0.45 + sp.bobPhase) * 0.06;
      }
    }
  }

  public dispose(): void {
    this.scene.remove(this.root);
    for (const g of this.ownedGeometries) {
      g.dispose();
    }
    for (const m of this.ownedMaterials) {
      m.dispose();
    }
    this.ownedGeometries.length = 0;
    this.ownedMaterials.length = 0;
  }

  private syncSkyWeights(): void {
    this.skyMat.uniforms.uActW0.value.set(
      this.actWeights[0],
      this.actWeights[1],
      this.actWeights[2],
      this.actWeights[3]
    );
    this.skyMat.uniforms.uActW4.value = this.actWeights[4];
  }

  // ===========================================================================
  // Reusable Sculpted Architectural Geometry Builders (Zero Box/SphereGeometry!)
  // ===========================================================================

  private createBeveledBlockGeometry(w: number, h: number, d: number, bevel = 0.025): THREE.ExtrudeGeometry {
    const hw = Math.max(0.01, w * 0.5 - bevel);
    const hh = Math.max(0.01, h * 0.5 - bevel);
    const shape = new THREE.Shape();
    shape.moveTo(-hw, -hh);
    shape.lineTo(hw, -hh);
    shape.lineTo(hw, hh);
    shape.lineTo(-hw, hh);
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.01, d - bevel * 2),
      bevelEnabled: bevel > 0.001,
      bevelSegments: 1,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel,
    });
    geom.center();
    return this.trackGeom(geom);
  }

  private createArchGeometry(
    width: number,
    height: number,
    archOpeningW: number,
    archOpeningH: number,
    depth: number,
    pointed = false
  ): THREE.ExtrudeGeometry {
    const hw = width * 0.5;
    const ohw = archOpeningW * 0.5;
    const shape = new THREE.Shape();
    shape.moveTo(-hw, 0);
    shape.lineTo(hw, 0);
    shape.lineTo(hw, height);
    shape.lineTo(-hw, height);
    shape.closePath();

    const hole = new THREE.Path();
    const springY = Math.max(0.15, archOpeningH - ohw * (pointed ? 1.15 : 0.95));
    hole.moveTo(-ohw, 0);
    hole.lineTo(-ohw, springY);
    if (pointed) {
      hole.quadraticCurveTo(-ohw * 0.85, archOpeningH * 0.88, 0, archOpeningH);
      hole.quadraticCurveTo(ohw * 0.85, archOpeningH * 0.88, ohw, springY);
    } else {
      hole.absarc(0, springY, ohw, Math.PI, 0, true);
    }
    hole.lineTo(ohw, 0);
    hole.closePath();
    shape.holes.push(hole);

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.045,
      bevelThickness: 0.05,
    });
    geom.center();
    return this.trackGeom(geom);
  }

  private createCurvedBalconyArc(innerR: number, outerR: number, height: number, arcAngle: number): THREE.ExtrudeGeometry {
    const startA = -arcAngle * 0.5;
    const endA = arcAngle * 0.5;
    const shape = new THREE.Shape();
    shape.absarc(0, 0, outerR, Math.PI * 0.5 + startA, Math.PI * 0.5 + endA, false);
    shape.absarc(0, 0, innerR, Math.PI * 0.5 + endA, Math.PI * 0.5 + startA, true);
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: height,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.04,
      curveSegments: 32,
    });
    geom.rotateX(-Math.PI * 0.5);
    geom.translate(0, -height * 0.5, 0);
    return this.trackGeom(geom);
  }

  private createCurvedRibbonGeometry(arcRadius: number, arcAngle: number, height: number, segsX = 36): THREE.BufferGeometry {
    const geom = new THREE.BufferGeometry();
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let ix = 0; ix <= segsX; ix++) {
      const u = ix / segsX;
      const theta = (u - 0.5) * arcAngle;
      const x = Math.sin(theta) * arcRadius;
      const z = -Math.cos(theta) * arcRadius;

      positions.push(x, 0, z);
      uvs.push(u, 0);

      positions.push(x, height, z);
      uvs.push(u, 1);

      if (ix < segsX) {
        const base = ix * 2;
        indices.push(base, base + 1, base + 2);
        indices.push(base + 1, base + 3, base + 2);
      }
    }

    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    return this.trackGeom(geom);
  }

  private createBokehMoteSystem(
    count: number,
    seed: number,
    colorA: string,
    colorB: string,
    opacity: number,
    sizeMul: number,
    minR = 3.7,
    maxR = 9.4,
    excludeNorthEclipse = false
  ): { points: THREE.Points; mat: THREE.ShaderMaterial } {
    const rand = mulberry32(seed);
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const drifts = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      let x = 0;
      let z = 0;
      for (let attempt = 0; attempt < 12; attempt++) {
        const ang = rand() * Math.PI * 2;
        const r = minR + rand() * (maxR - minR);
        x = Math.cos(ang) * r;
        z = Math.sin(ang) * r - 1.0;
        // For Act 5 Solar Eclipse, keep the ENTIRE north eclipse camera ray cone 100% clear of motes (even across drift & vertical buoyancy!)
        if (!excludeNorthEclipse || Math.abs(x) >= 4.6 || z >= 1.8) {
          break;
        }
      }
      if (excludeNorthEclipse && Math.abs(x) < 4.6 && z < 1.8) {
        x = (x >= 0 ? 1 : -1) * (4.8 + rand() * 3.2);
      }
      positions[i * 3] = x;
      positions[i * 3 + 1] = -5.2 + rand() * 5.2;
      positions[i * 3 + 2] = z;

      scales[i] = 0.55 + rand() * 1.1;
      phases[i] = rand() * Math.PI * 2;
      drifts[i * 3] = 0.25 + rand() * 0.55;
      drifts[i * 3 + 1] = 0.35 + rand() * 0.85;
      drifts[i * 3 + 2] = 0.25 + rand() * 0.55;
    }

    const geom = this.trackGeom(new THREE.BufferGeometry());
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geom.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geom.setAttribute('aDrift', new THREE.BufferAttribute(drifts, 3));

    const mat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: BOKEH_MOTE_VERTEX_SHADER,
        fragmentShader: BOKEH_MOTE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uSizeMul: { value: sizeMul },
          uColorA: { value: new THREE.Color(colorA) },
          uColorB: { value: new THREE.Color(colorB) },
          uOpacity: { value: opacity },
        },
      })
    );

    const points = new THREE.Points(geom, mat);
    points.frustumCulled = false;
    points.renderOrder = 2;
    this.bokehMats.push(mat);
    return { points, mat };
  }

  private addSunbeamShaft(
    parent: THREE.Group,
    pos: [number, number, number],
    rot: [number, number, number],
    radTop: number,
    radBot: number,
    height: number,
    colorHex: string,
    opacity: number,
    phase: number
  ): void {
    const geom = this.trackGeom(new THREE.CylinderGeometry(radTop, radBot, height, 20, 1, true));
    const mat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: SUNBEAM_SHAFT_VERTEX_SHADER,
        fragmentShader: SUNBEAM_SHAFT_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        fog: false,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color(colorHex) },
          uOpacity: { value: opacity },
          uIntensity: { value: 0 },
          uPhase: { value: phase },
        },
      })
    );
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.rotation.set(rot[0], rot[1], rot[2]);
    mesh.renderOrder = 1;
    parent.add(mesh);
    this.sunbeamMats.push(mat);
    this.sunbeamMeshes.push({ mesh, baseRotZ: rot[2], phase });
  }

  // ===========================================================================
  // ACT 1 & START SCREEN: SOLAR CONSERVATORY (Sunlit Venetian Glass Cathedral)
  // ===========================================================================
  private buildAct1SolarConservatory(): THREE.Group {
    const group = new THREE.Group();
    group.name = 'Act1_SolarConservatory';

    const travertineMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#f2e0be',
        roughness: 0.54,
        metalness: 0.08,
        emissive: '#3e2c14',
        emissiveIntensity: 0.34,
      })
    );
    const warmStoneMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#e2c494',
        roughness: 0.60,
        metalness: 0.10,
        emissive: '#342310',
        emissiveIntensity: 0.30,
      })
    );
    const brassMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#e8b654',
        roughness: 0.22,
        metalness: 0.88,
        emissive: '#583b0e',
        emissiveIntensity: 0.34,
      })
    );
    const lagoonPoolMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#228fa6',
        roughness: 0.14,
        metalness: 0.38,
        emissive: '#0e4c64',
        emissiveIntensity: 0.48,
      })
    );
    this.act1LagoonPoolMat = lagoonPoolMat;

    // 1. Curved Venetian Cathedral Colonnade with Vibrant Sapphire/Emerald/Amber Stained-Glass Rose Windows!
    const mainArchGeom = this.createArchGeometry(2.75, 3.8, 1.82, 2.75, 0.56, true);
    const corniceGeom = this.createBeveledBlockGeometry(2.96, 0.14, 0.72, 0.02);
    const colGeom = this.trackGeom(new THREE.CylinderGeometry(0.16, 0.21, 5.4, 12));
    const capGeom = this.trackGeom(new THREE.CylinderGeometry(0.28, 0.18, 0.28, 12));
    const finialGeom = this.trackGeom(new THREE.OctahedronGeometry(0.24, 0));
    const roseWindowGeom = this.trackGeom(new THREE.PlaneGeometry(1.72, 1.72));
    const roseFrameGeom = this.trackGeom(new THREE.TorusGeometry(0.82, 0.048, 10, 36));

    const archAngles = [-1.42, -0.96, -0.48, 0.0, 0.48, 0.96, 1.42];
    for (let i = 0; i < archAngles.length; i++) {
      const ang = archAngles[i];
      const rad = i === 3 ? 6.5 : 5.8 + Math.abs(ang) * 0.35;
      const ax = Math.sin(ang) * rad;
      const az = -Math.cos(ang) * rad - 0.55;
      const ay = i === 3 ? -3.1 : -3.4 - Math.abs(ang) * 0.25;

      const bay = new THREE.Group();
      bay.position.set(ax, ay, az);
      bay.rotation.y = -ang;

      bay.add(new THREE.Mesh(mainArchGeom, i % 2 === 0 ? travertineMat : warmStoneMat));

      const cornice = new THREE.Mesh(corniceGeom, brassMat);
      cornice.position.y = 1.96;
      bay.add(cornice);

      // Flush stained-glass rose mosaic inside the central 5 cathedral arch openings!
      if (i >= 1 && i <= 5) {
        const roseMat = this.trackMat(
          new THREE.ShaderMaterial({
            vertexShader: ROSE_MEDALLION_VERTEX_SHADER,
            fragmentShader: ROSE_MEDALLION_FRAGMENT_SHADER,
            transparent: true,
            depthWrite: false,
            blending: THREE.NormalBlending,
            side: THREE.DoubleSide,
            fog: false,
            uniforms: {
              uTime: { value: 0 },
              uIntensity: { value: 0 },
              uOpacity: { value: 0.92 },
            },
          })
        );
        const glass = new THREE.Mesh(roseWindowGeom, roseMat);
        glass.position.set(0, 0.14, 0.02);
        bay.add(glass);
        this.roseMats.push(roseMat);

        const frame = new THREE.Mesh(roseFrameGeom, brassMat);
        frame.position.set(0, 0.14, 0.08);
        bay.add(frame);
      }

      for (const sx of [-1.25, 1.25]) {
        const col = new THREE.Mesh(colGeom, travertineMat);
        col.position.set(sx, -2.9, 0);
        bay.add(col);
        const cap = new THREE.Mesh(capGeom, brassMat);
        cap.position.set(sx, -0.1, 0);
        bay.add(cap);
      }

      if (i % 2 === 1) {
        const finial = new THREE.Mesh(finialGeom, brassMat);
        finial.position.set(0, 2.38, 0);
        finial.scale.set(0.8, 1.5, 0.8);
        bay.add(finial);
      }

      group.add(bay);
    }

    // 2. Sculpted Sunlit Venetian Marble & Turquoise Reflecting Terrace flanking Lower Left & Right
    // Leaves a completely open sparkling turquoise-water center behind the circular gold PLAY seal!
    const lowerArcSpan = Math.PI * 0.24;
    const lowerTerraceGeom = this.createCurvedBalconyArc(4.25, 5.25, 0.42, lowerArcSpan);
    const lowerWaterGeom = this.createCurvedBalconyArc(4.42, 5.08, 0.12, lowerArcSpan * 0.94);
    const brassTrimArcGeom = this.createCurvedBalconyArc(4.21, 4.33, 0.12, lowerArcSpan);

    for (const side of [-1, 1]) {
      const wing = new THREE.Group();
      wing.position.set(0, -3.55, 0.35);
      // Place symmetrically in front-left & front-right quadrants (`z > 2.4, |x| > 2.1`)
      wing.rotation.y = side > 0 ? Math.PI * 0.72 : -Math.PI * 0.72;
      wing.add(new THREE.Mesh(lowerTerraceGeom, travertineMat));
      const pool = new THREE.Mesh(lowerWaterGeom, lagoonPoolMat);
      pool.position.y = 0.18;
      wing.add(pool);
      // Flush gilded brass inner rim sharing the EXACT wing transform (0.000mm misalignment across all aspect ratios!)
      const rail = new THREE.Mesh(brassTrimArcGeom, brassMat);
      rail.position.y = 0.23;
      wing.add(rail);
      group.add(wing);

      // Flanking widescreen sunlit Venetian stone piers
      const pier = new THREE.Mesh(this.trackGeom(new THREE.CylinderGeometry(0.48, 0.62, 3.6, 8)), warmStoneMat);
      pier.position.set(side * 5.65, -4.15, 2.45);
      group.add(pier);
      const collar = new THREE.Mesh(this.trackGeom(new THREE.TorusGeometry(0.54, 0.05, 8, 24)), brassMat);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(side * 5.65, -2.38, 2.45);
      group.add(collar);
    }

    // 3. Diagonal Golden Volumetric Sunbeam Shafts (soft Gaussian feather, zero wash-out!)
    this.addSunbeamShaft(group, [-3.8, -0.8, -5.4], [0.22, 0.2, -0.46], 0.82, 2.45, 13.0, '#ffda80', 0.10, 0.0);
    this.addSunbeamShaft(group, [3.9, -0.6, -4.8], [0.18, -0.15, -0.42], 0.75, 2.30, 12.5, '#ffd474', 0.09, 1.7);
    this.addSunbeamShaft(group, [-5.0, -1.6, 2.2], [-0.14, 0.18, -0.40], 0.72, 2.10, 11.5, '#ffda86', 0.08, 4.4);

    // 4. Drifting Sunlit Golden Pollen / Crystal Bokeh Motes
    const motes = this.createBokehMoteSystem(76, 101, '#ffd978', '#fff3c4', 0.58, 1.05);
    group.add(motes.points);

    return group;
  }

  // ===========================================================================
  // ACT 2: MONSOON COPPER OBSERVATORY (Indigo Twilight Rain Courtyard)
  // ===========================================================================
  private buildAct2MonsoonObservatory(): THREE.Group {
    const group = new THREE.Group();
    group.name = 'Act2_MonsoonObservatory';

    const verdigrisMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#2c7a74',
        roughness: 0.26,
        metalness: 0.68,
        emissive: '#0a2a2e',
        emissiveIntensity: 0.42,
      })
    );
    const slateMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#202d4f',
        roughness: 0.34,
        metalness: 0.26,
        emissive: '#0c1630',
        emissiveIntensity: 0.40,
      })
    );
    const copperTrimMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#c87e42',
        roughness: 0.24,
        metalness: 0.86,
        emissive: '#4c220a',
        emissiveIntensity: 0.38,
      })
    );
    const lanternGlassMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#ffb85c',
        roughness: 0.12,
        metalness: 0.04,
        emissive: '#ff5c12',
        emissiveIntensity: 2.65,
      })
    );

    // 1. Stepped Rain-Slicked Verdigris-Copper & Slate Observatory Balconies (hollow outer arcs!)
    const tierSpecs = [
      { innerR: 5.15, outerR: 6.10, y: -3.35, h: 0.42, arc: Math.PI * 1.10, mat: slateMat },
      { innerR: 6.35, outerR: 7.45, y: -4.25, h: 0.50, arc: Math.PI * 1.22, mat: verdigrisMat },
      { innerR: 7.70, outerR: 8.95, y: -5.35, h: 0.60, arc: Math.PI * 1.30, mat: slateMat },
    ];
    for (const t of tierSpecs) {
      const seg = this.createCurvedBalconyArc(t.innerR, t.outerR, t.h, t.arc);
      const mesh = new THREE.Mesh(seg, t.mat);
      mesh.position.set(0, t.y, -0.45);
      group.add(mesh);

      const rail = this.trackGeom(new THREE.TorusGeometry(t.innerR + 0.08, 0.052, 8, 40, t.arc));
      rail.rotateX(Math.PI * 0.5);
      const railMesh = new THREE.Mesh(rail, copperTrimMat);
      railMesh.position.set(0, t.y + t.h * 0.5 + 0.12, -0.45);
      railMesh.rotation.y = Math.PI * 0.5 + t.arc * 0.5;
      group.add(railMesh);
    }

    // 2. Sleek Symmetrical Stepped Copper Temple Eaves framing the outer upper sky (ZERO rim overlap!)
    const eaveBaseGeom = this.createBeveledBlockGeometry(2.55, 0.22, 1.05, 0.03);
    const eaveUpperGeom = this.createBeveledBlockGeometry(2.05, 0.20, 0.82, 0.025);
    const eaveRidgeGeom = this.createBeveledBlockGeometry(2.25, 0.09, 0.16, 0.015);
    const eavePostGeom = this.trackGeom(new THREE.CylinderGeometry(0.14, 0.18, 3.2, 8));
    const eaveAngles = [-1.18, -0.62, 0.0, 0.62, 1.18];
    for (let i = 0; i < eaveAngles.length; i++) {
      const ang = eaveAngles[i];
      const rad = i === 2 ? 6.85 : 6.45;
      const eave = new THREE.Group();
      eave.position.set(Math.sin(ang) * rad, -2.55 - Math.abs(ang) * 0.25, -Math.cos(ang) * rad - 0.55);
      eave.rotation.y = -ang;

      // Tiered verdigris pagoda roof eave with burnished copper upturned trim
      eave.add(new THREE.Mesh(eaveBaseGeom, verdigrisMat));
      const upper = new THREE.Mesh(eaveUpperGeom, slateMat);
      upper.position.y = 0.24;
      eave.add(upper);
      const ridge = new THREE.Mesh(eaveRidgeGeom, copperTrimMat);
      ridge.position.y = 0.40;
      eave.add(ridge);

      for (const sx of [-0.92, 0.92]) {
        const post = new THREE.Mesh(eavePostGeom, copperTrimMat);
        post.position.set(sx, -1.65, 0);
        eave.add(post);
      }
      group.add(eave);
    }

    // Flanking Lower Rain-Slicked Observatory Balcony Wings (split cleanly left/right for HUD!)
    const wingDeckGeom = this.createBeveledBlockGeometry(2.6, 0.34, 1.75, 0.03);
    const wingTrimGeom = this.createBeveledBlockGeometry(2.74, 0.09, 1.88, 0.015);
    const pillarGeom = this.trackGeom(new THREE.CylinderGeometry(0.22, 0.30, 4.2, 8));
    for (const side of [-1, 1]) {
      const balcony = new THREE.Group();
      balcony.position.set(side * 4.55, -3.55, 3.45);
      balcony.rotation.y = side * -0.44;

      balcony.add(new THREE.Mesh(wingDeckGeom, slateMat));
      const trim = new THREE.Mesh(wingTrimGeom, verdigrisMat);
      trim.position.y = 0.2;
      balcony.add(trim);

      const post = new THREE.Mesh(pillarGeom, verdigrisMat);
      post.position.set(side * 0.85, -2.2, 0);
      balcony.add(post);
      group.add(balcony);
    }

    // 3. 12 Luminous Glowing Vermilion-Amber Conservatory Lanterns with Soft Radial GLSL Halos!
    // Designed specifically for the 63-deg oblique camera: glowing amber glass globe visible from ABOVE!
    const orbGeom = this.trackGeom(new THREE.IcosahedronGeometry(0.30, 2));
    const bandRingGeom = this.trackGeom(new THREE.TorusGeometry(0.33, 0.032, 8, 20));
    bandRingGeom.rotateX(Math.PI * 0.5);
    const haloQuadGeom = this.trackGeom(new THREE.PlaneGeometry(2.15, 2.15));

    const lanternCoords: [number, number, number][] = [
      [-2.85, -2.55, -5.15],
      [2.85, -2.45, -5.20],
      [0.0, -2.75, -6.25],
      [-5.15, -2.35, -2.65],
      [5.15, -2.40, -2.55],
      [-5.85, -2.85, 0.85],
      [5.85, -2.75, 0.95],
      [-3.75, -2.85, 3.65],
      [3.75, -2.75, 3.75],
      [-2.35, -3.25, 4.85],
      [2.35, -3.15, 4.85],
      [-4.25, -3.35, -4.85],
    ];

    for (let i = 0; i < lanternCoords.length; i++) {
      const [lx, ly, lz] = lanternCoords[i];
      const lantern = new THREE.Group();
      lantern.position.set(lx, ly, lz);

      // Luminous vermilion-amber glass orb (open-top so glowing amber shines straight toward camera!)
      const orb = new THREE.Mesh(orbGeom, lanternGlassMat);
      orb.scale.set(1.0, 1.18, 1.0);
      lantern.add(orb);

      // Delicate equatorial & crown burnished-copper filigree rings (never blocks the glow!)
      const midRing = new THREE.Mesh(bandRingGeom, copperTrimMat);
      lantern.add(midRing);
      const topRing = new THREE.Mesh(bandRingGeom, copperTrimMat);
      topRing.scale.setScalar(0.68);
      topRing.position.y = 0.28;
      lantern.add(topRing);

      // Silky Gaussian radial warm-amber glow halo facing the oblique camera
      const haloMat = this.trackMat(
        new THREE.ShaderMaterial({
          vertexShader: LANTERN_HALO_VERTEX_SHADER,
          fragmentShader: LANTERN_HALO_FRAGMENT_SHADER,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          fog: false,
          uniforms: {
            uColorInner: { value: new THREE.Color('#ffd078') },
            uColorOuter: { value: new THREE.Color('#ff4e0e') },
            uOpacity: { value: 0.78 },
            uIntensity: { value: 0 },
          },
        })
      );
      const halo = new THREE.Mesh(haloQuadGeom, haloMat);
      halo.lookAt(0, 14, 7);
      halo.renderOrder = 2;
      lantern.add(halo);
      this.lanternHaloMats.push(haloMat);

      group.add(lantern);
      this.act2Lanterns.push({
        obj: lantern,
        baseX: lx,
        baseY: ly,
        baseZ: lz,
        amp: 0.22 + (i % 3) * 0.08,
        speed: 0.85 + (i % 4) * 0.16,
        phase: i * 0.92,
        swayAmp: 0.12 + (i % 3) * 0.05,
      });
    }

    // 4. 180 GPU-Animated 3D Slanted Silver Monsoon Rain Streaks (strictly outside vessel!)
    group.add(this.buildMonsoonRainSystem(180));

    // 5. Warm Vermilion-Amber & Silver Drizzle Bokeh Motes
    const motes = this.createBokehMoteSystem(72, 202, '#ff8a34', '#82b6ff', 0.58, 0.92);
    group.add(motes.points);

    return group;
  }

  private buildMonsoonRainSystem(count: number): THREE.Mesh {
    const rand = mulberry32(2026);
    const baseQuad = this.trackGeom(new THREE.PlaneGeometry(0.036, 1.45));
    baseQuad.rotateZ(-0.19);

    const instGeom = this.trackGeom(new THREE.InstancedBufferGeometry());
    instGeom.index = baseQuad.index;
    instGeom.attributes.position = baseQuad.attributes.position;
    instGeom.attributes.uv = baseQuad.attributes.uv;

    const origins = new Float32Array(count * 3);
    const params = new Float32Array(count * 2);

    for (let i = 0; i < count; i++) {
      const ang = rand() * Math.PI * 2;
      const r = 3.45 + rand() * 6.2;
      origins[i * 3] = Math.cos(ang) * r;
      origins[i * 3 + 1] = -2.2 + rand() * 3.0;
      origins[i * 3 + 2] = Math.sin(ang) * r - 0.8;

      params[i * 2] = 4.6 + rand() * 3.4;
      params[i * 2 + 1] = rand();
    }

    instGeom.setAttribute('aOrigin', new THREE.InstancedBufferAttribute(origins, 3));
    instGeom.setAttribute('aParams', new THREE.InstancedBufferAttribute(params, 2));
    instGeom.instanceCount = count;

    this.rainMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: RAIN_STREAK_VERTEX_SHADER,
        fragmentShader: RAIN_STREAK_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        fog: false,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#c6e4ff') },
          uOpacity: { value: 0.56 },
          uIntensity: { value: 0 },
          uLightning: { value: 0 },
        },
      })
    );

    const rainMesh = new THREE.Mesh(instGeom, this.rainMat);
    rainMesh.frustumCulled = false;
    rainMesh.renderOrder = 3;
    return rainMesh;
  }

  // ===========================================================================
  // ACT 3: BOREALIS PRISM SANCTUARY (Arctic Crystal Ice Cathedral)
  // ZERO front-crossing geometry! All crystal arches & spires strictly outside
  // the vessel (r >= 4.4 / z <= -5.2) beneath blazing Emerald/Cyan/Violet Aurora!
  // ===========================================================================
  private buildAct3BorealisSanctuary(): THREE.Group {
    const group = new THREE.Group();
    group.name = 'Act3_BorealisSanctuary';

    const aquaCrystalMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#52dcff',
        roughness: 0.12,
        metalness: 0.24,
        emissive: '#106e92',
        emissiveIntensity: 0.62,
        transparent: true,
        opacity: 0.82,
        flatShading: true,
      })
    );
    const mintCrystalMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#56ffd4',
        roughness: 0.14,
        metalness: 0.20,
        emissive: '#0e7866',
        emissiveIntensity: 0.58,
        transparent: true,
        opacity: 0.80,
        flatShading: true,
      })
    );
    const glacierStoneMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#88d4f0',
        roughness: 0.28,
        metalness: 0.28,
        emissive: '#123e64',
        emissiveIntensity: 0.45,
        flatShading: true,
      })
    );
    const silverTrimMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#d8f2ff',
        roughness: 0.16,
        metalness: 0.90,
        emissive: '#225a80',
        emissiveIntensity: 0.38,
      })
    );

    // 1. Live Undulating 3D Aurora Borealis Light Curtains BLAZING high across the Arctic Sapphire Sky!
    const auroraSpecs = [
      { r: 8.8, arc: Math.PI * 0.92, h: 5.2, y: -3.0, zOff: -0.8, c1: '#12ff9a', c2: '#14e4ff', c3: '#9a46ff', op: 0.76, spd: 0.74, amp: 0.68, ph: 0.0 },
      { r: 10.4, arc: Math.PI * 1.06, h: 5.8, y: -2.4, zOff: -1.6, c1: '#18e6ff', c2: '#22ffc2', c3: '#b856ff', op: 0.66, spd: 0.58, amp: 0.85, ph: 2.1 },
      { r: 7.8, arc: Math.PI * 0.78, h: 4.2, y: -3.6, zOff: -0.2, c1: '#20ffc0', c2: '#3ad8ff', c3: '#8c54ff', op: 0.58, spd: 0.88, amp: 0.50, ph: 4.0 },
      { r: 11.8, arc: Math.PI * 1.18, h: 6.2, y: -3.4, zOff: -2.4, c1: '#38ffc4', c2: '#2cc8ff', c3: '#c868ff', op: 0.50, spd: 0.50, amp: 0.98, ph: 5.3 },
      { r: 9.6, arc: Math.PI * 0.84, h: 4.6, y: -2.1, zOff: -1.2, c1: '#8e4aff', c2: '#18ffa8', c3: '#c674ff', op: 0.48, spd: 0.66, amp: 0.74, ph: 1.1 },
    ];
    for (const a of auroraSpecs) {
      const geom = this.createCurvedRibbonGeometry(a.r, a.arc, a.h, 40);
      const mat = this.trackMat(
        new THREE.ShaderMaterial({
          vertexShader: AURORA_CURTAIN_VERTEX_SHADER,
          fragmentShader: AURORA_CURTAIN_FRAGMENT_SHADER,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          fog: false,
          uniforms: {
            uTime: { value: 0 },
            uSpeed: { value: a.spd },
            uWaveAmp: { value: a.amp },
            uPhase: { value: a.ph },
            uOpacity: { value: a.op },
            uIntensity: { value: 0 },
            uColorLow: { value: new THREE.Color(a.c1) },
            uColorMid: { value: new THREE.Color(a.c2) },
            uColorHigh: { value: new THREE.Color(a.c3) },
          },
        })
      );
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(0, a.y, a.zOff);
      mesh.renderOrder = -12;
      group.add(mesh);
      this.auroraMats.push(mat);
    }

    // 2. Sculpted Pointed Crystal Cathedral Arches strictly BEHIND the upper vessel (`z <= -5.4`, ZERO crossing over arena!)
    const iceArchGeom = this.createArchGeometry(2.55, 3.45, 1.62, 2.55, 0.52, true);
    const iceTrimGeom = this.createBeveledBlockGeometry(2.74, 0.12, 0.64, 0.02);
    const archAngles = [-1.05, -0.52, 0.0, 0.52, 1.05];
    for (let i = 0; i < archAngles.length; i++) {
      const ang = archAngles[i];
      const rad = i === 2 ? 6.85 : 6.25 + Math.abs(ang) * 0.25;
      const bay = new THREE.Group();
      bay.position.set(Math.sin(ang) * rad, -3.55 - Math.abs(ang) * 0.22, -Math.cos(ang) * rad - 0.65);
      bay.rotation.y = -ang;

      bay.add(new THREE.Mesh(iceArchGeom, i % 2 === 0 ? aquaCrystalMat : glacierStoneMat));
      const trim = new THREE.Mesh(iceTrimGeom, silverTrimMat);
      trim.position.y = 1.78;
      bay.add(trim);
      group.add(bay);
    }

    // 3. Faceted Translucent Aquamarine Crystal Spires strictly framing outer flanks (r >= 4.4!)
    const spireBodyGeom = this.trackGeom(new THREE.CylinderGeometry(0.18, 0.54, 4.2, 6));
    const spireTipGeom = this.trackGeom(new THREE.ConeGeometry(0.18, 1.4, 6));
    const spirePlacements: { pos: [number, number, number]; scale: number; tilt: [number, number]; mint?: boolean; float?: boolean }[] = [
      { pos: [-4.2, -3.4, -5.6], scale: 1.25, tilt: [0.14, -0.18] },
      { pos: [-2.5, -4.0, -6.7], scale: 1.08, tilt: [0.10, -0.08], mint: true, float: true },
      { pos: [2.5, -3.9, -6.7], scale: 1.12, tilt: [0.12, 0.10], float: true },
      { pos: [4.3, -3.3, -5.5], scale: 1.28, tilt: [0.15, 0.18], mint: true },
      { pos: [-5.9, -3.2, -2.5], scale: 1.38, tilt: [0.06, -0.22] },
      { pos: [5.9, -3.1, -2.4], scale: 1.35, tilt: [0.08, 0.22], mint: true },
      { pos: [-6.6, -3.6, 1.2], scale: 1.22, tilt: [-0.08, -0.18], mint: true },
      { pos: [6.6, -3.5, 1.3], scale: 1.26, tilt: [-0.06, 0.18] },
      { pos: [-4.5, -3.9, 3.85], scale: 0.96, tilt: [-0.14, -0.16], float: true },
      { pos: [4.5, -3.8, 3.95], scale: 0.98, tilt: [-0.12, 0.16], mint: true, float: true },
      { pos: [-2.85, -4.45, 5.15], scale: 0.84, tilt: [-0.16, -0.12], mint: true },
      { pos: [2.85, -4.45, 5.15], scale: 0.86, tilt: [-0.16, 0.12] },
    ];

    for (let i = 0; i < spirePlacements.length; i++) {
      const sp = spirePlacements[i];
      const cluster = new THREE.Group();
      cluster.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
      cluster.rotation.set(sp.tilt[0], i * 0.7, sp.tilt[1]);
      cluster.scale.setScalar(sp.scale);

      const mat = sp.mint ? mintCrystalMat : aquaCrystalMat;
      cluster.add(new THREE.Mesh(spireBodyGeom, mat));
      const tip = new THREE.Mesh(spireTipGeom, mat);
      tip.position.y = 2.75;
      cluster.add(tip);

      const twin = new THREE.Mesh(spireBodyGeom, glacierStoneMat);
      twin.scale.set(0.54, 0.56, 0.54);
      twin.position.set(0.42, -0.65, 0.22);
      twin.rotation.z = -0.22;
      cluster.add(twin);

      group.add(cluster);
      if (sp.float) {
        this.act3FloatingSpires.push({
          obj: cluster,
          baseX: sp.pos[0],
          baseY: sp.pos[1],
          baseZ: sp.pos[2],
          amp: 0.22,
          speed: 0.65 + (i % 3) * 0.12,
          phase: i * 1.3,
        });
      }
    }

    // 4. Sparkling Emerald-Cyan-Violet Ice-Prism Bokeh Motes
    const motes = this.createBokehMoteSystem(85, 303, '#26ffb8', '#a078ff', 0.72, 1.05);
    group.add(motes.points);

    return group;
  }

  // ===========================================================================
  // ACT 4: VERMILION MIRAGE (Monument Valley Sunset Aqueducts)
  // ===========================================================================
  private buildAct4VermilionMirage(): THREE.Group {
    const group = new THREE.Group();
    group.name = 'Act4_VermilionMirage';

    const terracottaMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#dc624a',
        roughness: 0.58,
        metalness: 0.08,
        emissive: '#4e1816',
        emissiveIntensity: 0.42,
      })
    );
    const roseSandstoneMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#f29c7c',
        roughness: 0.52,
        metalness: 0.08,
        emissive: '#4e201a',
        emissiveIntensity: 0.40,
      })
    );
    const plumStoneMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#5c2658',
        roughness: 0.62,
        metalness: 0.14,
        emissive: '#220c26',
        emissiveIntensity: 0.38,
      })
    );
    const desertGoldMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#f5be54',
        roughness: 0.20,
        metalness: 0.88,
        emissive: '#704210',
        emissiveIntensity: 0.42,
      })
    );

    // 1. Iconic Monument Valley Multi-Arch Floating Aqueduct Bridges
    const aqArchGeom = this.createArchGeometry(2.2, 3.1, 1.38, 2.15, 0.72, false);
    const deckSlabGeom = this.createBeveledBlockGeometry(2.3, 0.22, 0.92, 0.025);
    const goldRailGeom = this.createBeveledBlockGeometry(2.3, 0.08, 0.12, 0.012);
    const aqPierGeom = this.createBeveledBlockGeometry(0.62, 4.4, 0.68, 0.03);
    const wingDeckSlabGeom = this.createBeveledBlockGeometry(6.7, 0.24, 0.96, 0.025);
    const wingTrimGeom = this.createBeveledBlockGeometry(6.7, 0.08, 0.14, 0.012);

    const upperBays = [-2, -1, 0, 1, 2];
    for (const idx of upperBays) {
      const ang = idx * 0.34;
      const rad = 6.9;
      const bay = new THREE.Group();
      bay.position.set(Math.sin(ang) * rad, -3.55 - Math.abs(idx) * 0.18, -Math.cos(ang) * rad - 0.35);
      bay.rotation.y = -ang;

      bay.add(new THREE.Mesh(aqArchGeom, idx % 2 === 0 ? roseSandstoneMat : terracottaMat));

      const deck = new THREE.Mesh(deckSlabGeom, roseSandstoneMat);
      deck.position.y = 1.66;
      bay.add(deck);

      const goldLine = new THREE.Mesh(goldRailGeom, desertGoldMat);
      goldLine.position.set(0, 1.82, 0.36);
      bay.add(goldLine);

      const pier = new THREE.Mesh(aqPierGeom, plumStoneMat);
      pier.position.set(1.06, -3.4, 0);
      bay.add(pier);

      group.add(bay);
    }

    for (const side of [-1, 1]) {
      const wing = new THREE.Group();
      wing.position.set(side * 5.75, -3.15, -0.3);
      wing.rotation.y = side * (Math.PI * 0.5 - 0.18);

      for (let b = -1; b <= 1; b++) {
        const bay = new THREE.Mesh(aqArchGeom, b === 0 ? roseSandstoneMat : terracottaMat);
        bay.position.set(b * 2.15, 0, 0);
        wing.add(bay);
      }
      const topDeck = new THREE.Mesh(wingDeckSlabGeom, roseSandstoneMat);
      topDeck.position.y = 1.66;
      wing.add(topDeck);

      const trim = new THREE.Mesh(wingTrimGeom, desertGoldMat);
      trim.position.set(0, 1.82, 0.42);
      wing.add(trim);

      group.add(wing);
    }

    // 2. Stepped Impossible Floating Monoliths & Burnished Gold Halos
    const monolithSpecs: { pos: [number, number, number]; scale: number; rotY: number; phase: number }[] = [
      { pos: [-3.9, -2.9, -4.8], scale: 1.05, rotY: 0.45, phase: 0.0 },
      { pos: [3.9, -2.85, -4.8], scale: 1.08, rotY: -0.45, phase: 1.4 },
      { pos: [-5.6, -2.7, 2.8], scale: 1.12, rotY: 0.82, phase: 2.7 },
      { pos: [5.6, -2.75, 2.8], scale: 1.10, rotY: -0.82, phase: 3.9 },
      { pos: [-2.85, -3.55, 4.65], scale: 0.86, rotY: 0.35, phase: 5.0 },
      { pos: [2.85, -3.55, 4.65], scale: 0.86, rotY: -0.35, phase: 6.1 },
    ];
    const step1Geom = this.createBeveledBlockGeometry(1.45, 0.34, 1.45, 0.03);
    const step2Geom = this.createBeveledBlockGeometry(1.06, 0.36, 1.06, 0.03);
    const step3Geom = this.createBeveledBlockGeometry(0.68, 1.35, 0.68, 0.025);
    const pyramidGeom = this.trackGeom(new THREE.ConeGeometry(0.54, 0.68, 4));
    const haloRingGeom = this.trackGeom(new THREE.TorusGeometry(0.58, 0.036, 8, 28));

    for (const ms of monolithSpecs) {
      const mono = new THREE.Group();
      mono.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
      mono.rotation.y = ms.rotY;
      mono.scale.setScalar(ms.scale);

      const s1 = new THREE.Mesh(step1Geom, plumStoneMat);
      s1.position.y = -0.85;
      mono.add(s1);

      const s2 = new THREE.Mesh(step2Geom, terracottaMat);
      s2.position.y = -0.5;
      mono.add(s2);

      const s3 = new THREE.Mesh(step3Geom, roseSandstoneMat);
      s3.position.y = 0.34;
      mono.add(s3);

      const cap = new THREE.Mesh(pyramidGeom, desertGoldMat);
      cap.position.y = 1.34;
      cap.rotation.y = Math.PI * 0.25;
      mono.add(cap);

      const ring = new THREE.Mesh(haloRingGeom, desertGoldMat);
      ring.position.y = 0.82;
      ring.rotation.x = Math.PI * 0.5;
      mono.add(ring);

      group.add(mono);
      this.act4Monoliths.push({
        obj: mono,
        baseX: ms.pos[0],
        baseY: ms.pos[1],
        baseZ: ms.pos[2],
        amp: 0.24,
        speed: 0.72,
        phase: ms.phase,
      });
    }

    // 3. Warm Rose-Gold Sunset Sunbeam Shafts & Apricot Bokeh Motes
    this.addSunbeamShaft(group, [-3.6, -0.8, -5.6], [0.24, 0.18, -0.44], 0.85, 2.45, 13.0, '#ff9c4e', 0.11, 0.8);
    this.addSunbeamShaft(group, [3.6, -0.8, -5.6], [0.24, -0.18, 0.44], 0.85, 2.45, 13.0, '#ff7864', 0.11, 2.4);

    const motes = this.createBokehMoteSystem(76, 404, '#ffba5a', '#ff7664', 0.62, 1.0);
    group.add(motes.points);

    return group;
  }

  // ===========================================================================
  // ACT 5: SOLAR ECLIPSE SINGULARITY (Astral Obsidian & Blinding White-Gold Corona)
  // ===========================================================================
  private buildAct5SolarEclipse(): THREE.Group {
    const group = new THREE.Group();
    group.name = 'Act5_SolarEclipse';

    const obsidianMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#121426',
        roughness: 0.12,
        metalness: 0.94,
        emissive: '#0c0d22',
        emissiveIntensity: 0.35,
        flatShading: true,
      })
    );
    const whiteGoldMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#fff2cc',
        roughness: 0.10,
        metalness: 0.96,
        emissive: '#ffe4a2',
        emissiveIntensity: 0.95,
      })
    );
    const amethystSeamMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#a87eff',
        roughness: 0.16,
        metalness: 0.42,
        emissive: '#804cff',
        emissiveIntensity: 1.15,
      })
    );

    // 1. Monumental Blazing White-Gold & Diamond Solar Eclipse Corona Ring (100% pitch-black core!)
    this.eclipseCoronaMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: ECLIPSE_CORONA_VERTEX_SHADER,
        fragmentShader: ECLIPSE_CORONA_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
        fog: false,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uOpacity: { value: 1.0 },
        },
      })
    );
    const coronaGeom = this.trackGeom(new THREE.PlaneGeometry(7.6, 7.6));
    this.eclipseCoronaMesh = new THREE.Mesh(coronaGeom, this.eclipseCoronaMat);
    this.eclipseCoronaMesh.position.set(0, -3.55, -7.4);
    this.eclipseCoronaMesh.lookAt(0, 12.5, 6.4);
    this.eclipseCoronaMesh.renderOrder = -8;
    group.add(this.eclipseCoronaMesh);

    // Subtle deep astronomical white-gold orbital ring recessed cleanly BELOW the Eclipse sightline!
    const astralRing = new THREE.Mesh(
      this.trackGeom(new THREE.TorusGeometry(6.8, 0.032, 8, 72)),
      whiteGoldMat
    );
    astralRing.position.set(0, -6.1, -0.4);
    astralRing.rotation.x = Math.PI * 0.5;
    group.add(astralRing);

    // 2. Sweeping Amethyst-Silver Starlight Nebula Ribbons
    const nebulaSpecs = [
      { r: 9.2, arc: Math.PI * 1.12, h: 4.4, y: -4.4, z: -0.9, c1: '#5e34c0', c2: '#9a84ff', c3: '#ffebb8', op: 0.42, spd: 0.42, ph: 0.5 },
      { r: 11.0, arc: Math.PI * 1.24, h: 5.2, y: -3.8, z: -1.8, c1: '#3e2c8e', c2: '#8496f0', c3: '#dec8ff', op: 0.34, spd: 0.32, ph: 3.1 },
    ];
    for (const n of nebulaSpecs) {
      const geom = this.createCurvedRibbonGeometry(n.r, n.arc, n.h, 36);
      const mat = this.trackMat(
        new THREE.ShaderMaterial({
          vertexShader: AURORA_CURTAIN_VERTEX_SHADER,
          fragmentShader: AURORA_CURTAIN_FRAGMENT_SHADER,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          fog: false,
          uniforms: {
            uTime: { value: 0 },
            uSpeed: { value: n.spd },
            uWaveAmp: { value: 0.58 },
            uPhase: { value: n.ph },
            uOpacity: { value: n.op },
            uIntensity: { value: 0 },
            uColorLow: { value: new THREE.Color(n.c1) },
            uColorMid: { value: new THREE.Color(n.c2) },
            uColorHigh: { value: new THREE.Color(n.c3) },
          },
        })
      );
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(0, n.y, n.z);
      mesh.renderOrder = -13;
      group.add(mesh);
      this.eclipseNebulaMats.push(mat);
    }

    // 3. Levitating Fractured Mirror-Obsidian Gothic Spires orbiting in zero gravity
    const spireMainGeom = this.trackGeom(new THREE.ConeGeometry(0.44, 3.4, 5));
    const spireBaseGeom = this.trackGeom(new THREE.ConeGeometry(0.42, 1.4, 5));
    spireBaseGeom.rotateX(Math.PI);
    const goldBandGeom = this.trackGeom(new THREE.TorusGeometry(0.45, 0.032, 6, 10));
    goldBandGeom.rotateX(Math.PI * 0.5);
    const seamGeom = this.createBeveledBlockGeometry(0.055, 2.1, 0.055, 0.008);

    const spireCount = 14;
    for (let i = 0; i < spireCount; i++) {
      const isOuter = i % 2 === 1;
      const angle = (i / spireCount) * Math.PI * 2;
      const radius = isOuter ? 7.0 + (i % 3) * 0.55 : 5.15 + (i % 3) * 0.35;
      const baseY = isOuter ? -3.6 - (i % 3) * 0.45 : -4.0 - (i % 2) * 0.4;

      const spire = new THREE.Group();
      const topCone = new THREE.Mesh(spireMainGeom, obsidianMat);
      topCone.position.y = 0.8;
      spire.add(topCone);

      const botCone = new THREE.Mesh(spireBaseGeom, obsidianMat);
      botCone.position.y = -1.65;
      spire.add(botCone);

      const band = new THREE.Mesh(goldBandGeom, whiteGoldMat);
      band.position.y = -0.9;
      spire.add(band);

      const seam = new THREE.Mesh(seamGeom, i % 3 === 0 ? whiteGoldMat : amethystSeamMat);
      seam.position.set(0, 0.15, 0.31);
      spire.add(seam);

      const s = isOuter ? 1.0 + (i % 3) * 0.14 : 0.76 + (i % 2) * 0.16;
      spire.scale.setScalar(s);

      const tiltX = ((i % 3) - 1) * 0.16;
      const tiltZ = (((i + 1) % 3) - 1) * 0.14;

      group.add(spire);
      this.act5Spires.push({
        obj: spire,
        radius,
        angle,
        baseY,
        orbitSpeed: (isOuter ? -0.055 : 0.075) * (0.85 + (i % 3) * 0.15),
        bobPhase: i * 1.15,
        tiltX,
        tiltZ,
      });
    }

    // 4. Amethyst & Platinum Starlight Bokeh Motes (strictly excluded from the upper Eclipse Moon silhouette!)
    const motes = this.createBokehMoteSystem(72, 505, '#ffebb8', '#a07eff', 0.58, 0.88, 3.8, 9.4, true);
    group.add(motes.points);

    return group;
  }
}
