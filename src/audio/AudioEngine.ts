import { AUDIO_TRACK_PATHS, VO_PATHS } from '../contracts/catalog';
import type { IAudioEngine } from '../contracts/interfaces';
import type { AudioSettings, AudioTrackId, SfxId, VoId } from '../contracts/types';

const SFX_PATHS: Record<SfxId, string> = {
  sfx_drag_glide: './audio/sfx_drag_glide.mp3',
  sfx_pearl_pop: './audio/sfx_pearl_pop.mp3',
  sfx_meta_crackle: './audio/sfx_meta_crackle.mp3',
  sfx_rupture_pop: './audio/sfx_rupture_pop.mp3',
  sfx_shred_combo: './audio/sfx_shred_combo.mp3',
  sfx_stitch_weld: './audio/sfx_stitch_weld.mp3',
  sfx_tesla_arc: './audio/sfx_tesla_arc.mp3',
  sfx_boss_hit: './audio/sfx_boss_hit.mp3',
  sfx_ui_blade: './audio/sfx_ui_blade.mp3',
  sfx_rim_warning: './audio/sfx_rim_warning.mp3',
  sfx_rim_shatter: './audio/sfx_rim_shatter.mp3',
};

// Cathedral reverb send weight per mastered foley cue
const SFX_REVERB_SEND: Record<SfxId, number> = {
  sfx_drag_glide: 0.16,
  sfx_pearl_pop: 0.52,
  sfx_meta_crackle: 0.24,
  sfx_rupture_pop: 0.44,
  sfx_shred_combo: 0.62,
  sfx_stitch_weld: 0.48,
  sfx_tesla_arc: 0.56,
  sfx_boss_hit: 0.58,
  sfx_ui_blade: 0.22,
  sfx_rim_warning: 0.08,
  sfx_rim_shatter: 0.65,
};

export interface AudioFftBands {
  bass: number;
  mid: number;
  treble: number;
  energy: number;
  beatPulse: number;
}

// 5 World-Distinct Harmonic Scales (Hz) — all procedural chimes, combos & bubbles quantize to the active Act's key!
// Act 1: D Lydian | Act 2: D Dorian | Act 3: F# Ionian | Act 4: A Phrygian-Dominant | Act 5: C# Harmonic Minor
const ACT_SCALES_HZ: Record<number, readonly number[]> = {
  1: [587.33, 659.25, 739.99, 830.61, 880.0, 987.77, 1108.73, 1174.66],
  2: [587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5, 1174.66],
  3: [739.99, 830.61, 932.33, 987.77, 1108.73, 1244.51, 1396.91, 1479.98],
  4: [440.0, 466.16, 554.37, 587.33, 659.25, 698.46, 783.99, 880.0],
  5: [554.37, 622.25, 659.25, 739.99, 830.61, 880.0, 1046.5, 1108.73],
};

// Musical tempo (BPM) per World for continuous subtle FFT rhythmic synesthesia cadence
const ACT_BPM: Record<number, number> = {
  1: 96,
  2: 108,
  3: 88,
  4: 114,
  5: 102,
};

// Musical ascending playback ratios so real foley shred samples climb harmonically in tune
const PENTATONIC_RATIOS = [1.0, 1.1225, 1.2599, 1.4983, 1.6818, 1.8877, 2.0, 2.0] as const;

interface ActiveMusicVoice {
  trackId: AudioTrackId;
  source: AudioBufferSourceNode;
  gain: GainNode;
  startedAt: number;
  offsetSec: number;
  durationSec: number;
}

interface StereoWidthMatrix {
  input: ChannelSplitterNode;
  output: ChannelMergerNode;
  ll: GainNode;
  lr: GainNode;
  rl: GainNode;
  rr: GainNode;
}

export class AudioEngine implements IAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private masterLimiter: DynamicsCompressorNode | null = null;
  private analyser: AnalyserNode | null = null;
  private fftBins = new Uint8Array(64);
  private fftBands: AudioFftBands = { bass: 0, mid: 0, treble: 0, energy: 0, beatPulse: 0 };
  private smoothedBass = 0;
  private beatPulseDecay = 0;
  private activeActScale = 1;
  private musicBus: GainNode | null = null;
  private musicDuckGain: GainNode | null = null;
  private tensionFilter: BiquadFilterNode | null = null;
  private comboShimmerEQ: BiquadFilterNode | null = null;
  private comboIntensityGain: GainNode | null = null;
  private stereoMatrix: StereoWidthMatrix | null = null;

  private sfxBus: GainNode | null = null;
  private voBus: GainNode | null = null;
  private subBassBus: GainNode | null = null;
  private subBassFilter: BiquadFilterNode | null = null;

  // Algorithmic Cathedral Convolution Reverb Send
  private reverbInput: GainNode | null = null;
  private reverbConvolver: ConvolverNode | null = null;
  private reverbHighpass: BiquadFilterNode | null = null;
  private reverbWetGain: GainNode | null = null;

  private dragGain: GainNode | null = null;
  private dragFilter: BiquadFilterNode | null = null;
  private dragSource: AudioBufferSourceNode | null = null;

  // 5 Act-Distinct Procedural Acoustic Ambience Beds (zero external files!)
  private ambienceBus: GainNode | null = null;
  private ambienceNodes: AudioNode[] = [];
  private ambienceStoppables: Array<{ stop: (when?: number) => void }> = [];
  private currentAmbienceAct = 0;
  private pendingAmbienceAct = 1;
  private noiseBuffer: AudioBuffer | null = null;

  private settings: AudioSettings = {
    masterVolume: 0.85,
    musicVolume: 0.72,
    sfxVolume: 0.9,
    voVolume: 0.85,
    muted: false,
  };

  private bufferCache = new Map<string, AudioBuffer>();
  private loadingPromises = new Map<string, Promise<AudioBuffer | null>>();
  private missingUrls = new Set<string>();

  private currentTrackId: AudioTrackId | null = null;
  private pendingTrackId: AudioTrackId | null = null;
  private activeMusic: ActiveMusicVoice | null = null;
  private trackBookmarks = new Map<AudioTrackId, number>();

  private activeVoSource: AudioBufferSourceNode | null = null;
  private tension01 = 0;
  private comboBoost01 = 0;
  private overdriveBoost = false;
  private lastSfxTime = new Map<SfxId, number>();
  private disposed = false;

  unlock(): void {
    if (this.disposed) return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      try {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterLimiter = this.ctx.createDynamicsCompressor();
        this.masterLimiter.threshold.value = -8.0;
        this.masterLimiter.knee.value = 8;
        this.masterLimiter.ratio.value = 6.0;
        this.masterLimiter.attack.value = 0.004;
        this.masterLimiter.release.value = 0.14;

        this.musicBus = this.ctx.createGain();
        this.musicDuckGain = this.ctx.createGain();
        this.tensionFilter = this.ctx.createBiquadFilter();
        this.comboShimmerEQ = this.ctx.createBiquadFilter();
        this.comboIntensityGain = this.ctx.createGain();
        this.sfxBus = this.ctx.createGain();
        this.voBus = this.ctx.createGain();
        this.subBassBus = this.ctx.createGain();
        this.subBassFilter = this.ctx.createBiquadFilter();
        this.dragGain = this.ctx.createGain();
        this.dragFilter = this.ctx.createBiquadFilter();

        this.tensionFilter.type = 'lowpass';
        this.tensionFilter.frequency.value = 19000;
        this.tensionFilter.Q.value = 0.7;

        this.comboShimmerEQ.type = 'highshelf';
        this.comboShimmerEQ.frequency.value = 3600;
        this.comboShimmerEQ.gain.value = 0;
        this.comboIntensityGain.gain.value = 1.0;

        this.subBassFilter.type = 'lowpass';
        this.subBassFilter.frequency.value = 165;
        this.subBassFilter.Q.value = 0.8;

        this.dragFilter.type = 'bandpass';
        this.dragFilter.frequency.value = 340;
        this.dragFilter.Q.value = 1.65;
        this.dragGain.gain.value = 0;

        this.ambienceBus = this.ctx.createGain();
        this.ambienceBus.gain.value = 0.24;
        this.noiseBuffer = this.buildPinkNoiseBuffer(this.ctx);

        // Build M/S Stereo Width Matrix on music path for dynamic tension modulation
        const splitter = this.ctx.createChannelSplitter(2);
        const merger = this.ctx.createChannelMerger(2);
        const ll = this.ctx.createGain();
        const lr = this.ctx.createGain();
        const rl = this.ctx.createGain();
        const rr = this.ctx.createGain();
        splitter.connect(ll, 0);
        splitter.connect(lr, 1);
        splitter.connect(rl, 0);
        splitter.connect(rr, 1);
        ll.connect(merger, 0, 0);
        lr.connect(merger, 0, 0);
        rl.connect(merger, 0, 1);
        rr.connect(merger, 0, 1);
        this.stereoMatrix = { input: splitter, output: merger, ll, lr, rl, rr };

        // Build Algorithmic Cathedral Convolution Reverb Send (zero external impulse files!)
        this.reverbInput = this.ctx.createGain();
        this.reverbInput.gain.value = 1.0;
        this.reverbConvolver = this.ctx.createConvolver();
        this.reverbConvolver.buffer = this.buildCathedralImpulse(this.ctx);
        this.reverbHighpass = this.ctx.createBiquadFilter();
        this.reverbHighpass.type = 'highpass';
        this.reverbHighpass.frequency.value = 185;
        this.reverbHighpass.Q.value = 0.65;
        this.reverbWetGain = this.ctx.createGain();
        this.reverbWetGain.gain.value = 0.34;

        this.reverbInput.connect(this.reverbConvolver);
        this.reverbConvolver.connect(this.reverbHighpass);
        this.reverbHighpass.connect(this.reverbWetGain);
        this.reverbWetGain.connect(this.masterGain);

        // Music chain: musicBus -> duck -> tensionFilter -> comboShimmerEQ -> comboIntensityGain -> stereoMatrix -> masterGain
        this.musicBus.connect(this.musicDuckGain);
        this.ambienceBus.connect(this.musicBus);
        this.musicDuckGain.connect(this.tensionFilter);
        this.tensionFilter.connect(this.comboShimmerEQ);
        this.comboShimmerEQ.connect(this.comboIntensityGain);
        this.comboIntensityGain.connect(this.stereoMatrix.input);
        this.stereoMatrix.output.connect(this.masterGain);

        // Dry SFX, VO (with gentle conservatory air), and Sub-Bass bus (dry, tight)
        this.sfxBus.connect(this.masterGain);
        this.voBus.connect(this.masterGain);
        const voReverbSend = this.ctx.createGain();
        voReverbSend.gain.value = 0.13;
        this.voBus.connect(voReverbSend);
        voReverbSend.connect(this.reverbInput);

        this.subBassBus.connect(this.subBassFilter);
        this.subBassFilter.connect(this.masterGain);

        // Drag glide foley -> dry + subtle cathedral air
        this.dragFilter.connect(this.dragGain);
        this.dragGain.connect(this.sfxBus);
        const dragReverbSend = this.ctx.createGain();
        dragReverbSend.gain.value = 0.22;
        this.dragGain.connect(dragReverbSend);
        dragReverbSend.connect(this.reverbInput);

        this.masterGain.connect(this.masterLimiter);
        this.masterLimiter.connect(this.ctx.destination);

        // Zero-GC Live FFT Analyser side-tap for Tetris-Effect World & Fluid synesthesia!
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 128;
        this.analyser.smoothingTimeConstant = 0.78;
        if (this.fftBins.length !== this.analyser.frequencyBinCount) {
          this.fftBins = new Uint8Array(this.analyser.frequencyBinCount);
        }
        this.masterLimiter.connect(this.analyser);

        this.syncVolumes();
        this.applyTensionFilter();
        void this.preloadCoreFoley();
      } catch {
        this.ctx = null;
        return;
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore browser autoplay resume rejection until next gesture
      });
    }

    if (this.pendingTrackId && this.pendingTrackId !== this.currentTrackId) {
      const next = this.pendingTrackId;
      this.pendingTrackId = null;
      this.playMusic(next);
    }
    if (this.pendingAmbienceAct > 0 && this.currentAmbienceAct !== this.pendingAmbienceAct) {
      this.setActAmbience(this.pendingAmbienceAct);
    }
  }

  private buildPinkNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const len = Math.floor(ctx.sampleRate * 3.0);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let seed = 0x13579bdf;
    for (let i = 0; i < len; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const white = (seed / 4294967296) * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.11;
    }
    return buf;
  }

  setActScale(actIndex: number): void {
    this.activeActScale = Math.max(1, Math.min(5, Math.round(actIndex)));
  }

  private getActScale(): readonly number[] {
    return ACT_SCALES_HZ[this.activeActScale] ?? ACT_SCALES_HZ[1];
  }

  /**
   * Cycles harmonic progression root across I -> IV -> V -> vi every 16 beats per World,
   * so Zen glass-harp arpeggios, Bubble shimmers, Stitch chimes & Cascades evolve musically!
   */
  private getProgressionRootOffset(): number {
    const bpm = ACT_BPM[this.activeActScale] ?? 100;
    const tSec = this.ctx ? this.ctx.currentTime : performance.now() * 0.001;
    const chordIdx = Math.floor((tSec * (bpm / 60)) / 16) % 4;
    // Scale degree offsets for I (0), IV (3), V (4), vi (5)
    const progression = [0, 3, 4, 5];
    return progression[chordIdx] ?? 0;
  }

  private getChordVoicedHz(degreeOffset: number): number {
    const scale = this.getActScale();
    const root = this.getProgressionRootOffset();
    const total = root + degreeOffset;
    const idx = ((total % 7) + 7) % 7;
    const octaves = Math.floor(total / 7);
    let hz = scale[idx] * Math.pow(2, octaves);
    // Keep glass-harp voices inside the lush crystal sweet spot [420Hz..1760Hz]
    while (hz > 1760) hz *= 0.5;
    while (hz < 420) hz *= 2.0;
    return hz;
  }

  /**
   * Zero-GC live WebAudio FFT band extraction (`bass`, `mid`, `treble`, `energy`, `beatPulse` in 0..1)
   * powering synchronized 3D World & Thin-Film Liquid audio synesthesia at locked 60 FPS!
   */
  getAudioBands(): AudioFftBands {
    const bpm = ACT_BPM[this.activeActScale] ?? 100;
    const tSec = this.ctx ? this.ctx.currentTime : performance.now() * 0.001;
    const beatPhase = (tSec * (bpm / 60)) % 1;
    // Crisp musical downbeat curve so all 5 Worlds breathe continuously on the World's rhythm
    const rhythmicCadence = Math.pow(Math.max(0, 1 - beatPhase * 2.15), 2.0);
    const hasActiveSound =
      !this.settings.muted &&
      (this.activeMusic !== null || this.ambienceStoppables.length > 0 || this.pendingTrackId !== null);

    if (!this.ctx || !this.analyser || this.settings.muted || this.ctx.state !== 'running') {
      const idleFloor = hasActiveSound ? 0.06 + rhythmicCadence * 0.22 : 0;
      this.fftBands.bass = Math.max(this.fftBands.bass * 0.85, idleFloor * 0.85);
      this.fftBands.mid = Math.max(this.fftBands.mid * 0.85, idleFloor * 0.55);
      this.fftBands.treble = Math.max(this.fftBands.treble * 0.85, idleFloor * 0.35);
      this.fftBands.energy = Math.max(this.fftBands.energy * 0.85, idleFloor * 0.7);
      this.fftBands.beatPulse = Math.max(this.fftBands.beatPulse * 0.84, idleFloor);
      if (this.fftBands.bass < 0.0005) this.fftBands.bass = 0;
      if (this.fftBands.mid < 0.0005) this.fftBands.mid = 0;
      if (this.fftBands.treble < 0.0005) this.fftBands.treble = 0;
      if (this.fftBands.energy < 0.0005) this.fftBands.energy = 0;
      if (this.fftBands.beatPulse < 0.0005) this.fftBands.beatPulse = 0;
      return this.fftBands;
    }

    this.analyser.getByteFrequencyData(this.fftBins);
    const len = this.fftBins.length;
    if (len < 16) return this.fftBands;

    // At 48kHz / fftSize=128 (~375Hz/bin): bins 0..2 = bass, 3..11 = mid, 12..32 = treble
    const bassRaw = (this.fftBins[0] * 0.5 + this.fftBins[1] * 0.35 + this.fftBins[2] * 0.15) / 255;
    let midSum = 0;
    for (let i = 3; i <= 11; i++) midSum += this.fftBins[i];
    const midRaw = midSum / (9 * 255);

    const trebleEnd = Math.min(len - 1, 32);
    let trebleSum = 0;
    for (let i = 12; i <= trebleEnd; i++) trebleSum += this.fftBins[i];
    const trebleRaw = trebleSum / (Math.max(1, trebleEnd - 11) * 255);

    const bass = Math.min(1, bassRaw * 1.25);
    const mid = Math.min(1, midRaw * 1.45);
    const treble = Math.min(1, trebleRaw * 1.85);
    const energy = Math.min(1, bass * 0.46 + mid * 0.34 + treble * 0.2);

    const bassFlux = Math.max(0, bass - this.smoothedBass * 1.04);
    this.smoothedBass = this.smoothedBass * 0.88 + bass * 0.12;
    const musicalHeartbeat = hasActiveSound ? 0.08 + rhythmicCadence * (0.26 + energy * 0.32) : 0;
    this.beatPulseDecay = Math.min(1, Math.max(this.beatPulseDecay * 0.86, bassFlux * 3.8, musicalHeartbeat));
    if (this.beatPulseDecay < 0.0005) this.beatPulseDecay = 0;

    this.fftBands.bass = Math.max(bass, musicalHeartbeat * 0.5);
    this.fftBands.mid = mid;
    this.fftBands.treble = treble;
    this.fftBands.energy = Math.max(energy, musicalHeartbeat * 0.45);
    this.fftBands.beatPulse = this.beatPulseDecay;
    return this.fftBands;
  }

  /**
   * Layers a subtle, world-unique procedural acoustic ambience bed beneath the Lyria BGM:
   * Act 1: Sunlit glass wind-chime shimmer | Act 2: Rain-on-glass courtyard | Act 3: Borealis crystal aurora
   * Act 4: Warm desert Aeolian wind | Act 5: Deep Solar Eclipse cathedral organ sub-harmonic
   */
  setActAmbience(actIndex: number): void {
    const clamped = Math.max(0, Math.min(5, Math.round(actIndex)));
    if (clamped >= 1) this.activeActScale = clamped;
    this.pendingAmbienceAct = clamped;
    if (this.disposed || !this.ctx || !this.ambienceBus) return;
    if (this.currentAmbienceAct === clamped && this.ambienceStoppables.length > 0) return;

    this.stopActAmbience();
    this.currentAmbienceAct = clamped;
    if (clamped === 0) return;

    const now = this.ctx.currentTime;
    const bedGain = this.ctx.createGain();
    bedGain.gain.setValueAtTime(0.0001, now);
    bedGain.gain.linearRampToValueAtTime(0.18, now + 0.65);
    bedGain.connect(this.ambienceBus);
    if (this.reverbInput) {
      const rev = this.ctx.createGain();
      rev.gain.value = 0.62;
      bedGain.connect(rev);
      rev.connect(this.reverbInput);
      this.ambienceNodes.push(rev);
    }
    this.ambienceNodes.push(bedGain);

    const addTone = (freq: number, type: OscillatorType, vol: number, lfoHz = 0.22, lfoDepth = 0.025) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      const g = this.ctx.createGain();
      g.gain.value = vol;
      if (lfoHz > 0) {
        const lfo = this.ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = lfoHz;
        const lfoG = this.ctx.createGain();
        lfoG.gain.value = lfoDepth;
        lfo.connect(lfoG);
        lfoG.connect(g.gain);
        lfo.start(now);
        this.ambienceStoppables.push(lfo);
        this.ambienceNodes.push(lfo, lfoG);
      }
      osc.connect(g);
      g.connect(bedGain);
      osc.start(now);
      this.ambienceStoppables.push(osc);
      this.ambienceNodes.push(osc, g);
    };

    const addFilteredNoise = (centerHz: number, q: number, vol: number, sweepHz = 0, sweepDepth = 0) => {
      if (!this.ctx || !this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = centerHz;
      filt.Q.value = q;
      if (sweepHz > 0 && sweepDepth > 0) {
        const lfo = this.ctx.createOscillator();
        lfo.frequency.value = sweepHz;
        const lfoG = this.ctx.createGain();
        lfoG.gain.value = sweepDepth;
        lfo.connect(lfoG);
        lfoG.connect(filt.frequency);
        lfo.start(now);
        this.ambienceStoppables.push(lfo);
        this.ambienceNodes.push(lfo, lfoG);
      }
      const g = this.ctx.createGain();
      g.gain.value = vol;
      src.connect(filt);
      filt.connect(g);
      g.connect(bedGain);
      src.start(now);
      this.ambienceStoppables.push(src);
      this.ambienceNodes.push(src, filt, g);
    };

    if (clamped === 1) {
      // Act 1: Sunlit Venetian Glass Wind-Chime Shimmer (D5 / A5 / F#6 whisper overtones)
      addTone(587.33, 'sine', 0.055, 0.19, 0.025);
      addTone(880.0, 'sine', 0.038, 0.27, 0.02);
      addTone(1479.98, 'sine', 0.018, 0.34, 0.014);
    } else if (clamped === 2) {
      // Act 2: Monsoon Rain-on-Glass Courtyard (gentle filtered rain + sapphire fifth)
      addFilteredNoise(2100, 0.9, 0.16, 0.18, 420);
      addTone(220.0, 'sine', 0.065, 0.14, 0.02);
      addTone(329.63, 'sine', 0.04, 0.21, 0.015);
    } else if (clamped === 3) {
      // Act 3: Borealis Arctic Crystal Aurora (crystalline high fifths with slow aurora LFO)
      addTone(493.88, 'sine', 0.055, 0.16, 0.03);
      addTone(739.99, 'triangle', 0.032, 0.23, 0.02);
      addTone(1108.73, 'sine', 0.024, 0.31, 0.016);
    } else if (clamped === 4) {
      // Act 4: Vermilion Desert Aeolian Wind + Warm Golden Open Fifth
      addFilteredNoise(540, 2.4, 0.22, 0.15, 220);
      addTone(146.83, 'triangle', 0.06, 0.12, 0.02);
      addTone(220.0, 'sine', 0.045, 0.19, 0.018);
    } else {
      // Act 5: Solar Eclipse Cathedral Pipe-Organ Sub-Harmonic Drone
      addTone(73.42, 'sine', 0.11, 0.11, 0.025);
      addTone(110.0, 'triangle', 0.05, 0.16, 0.018);
      addTone(293.66, 'sine', 0.032, 0.24, 0.015);
    }
  }

  private stopActAmbience(): void {
    const now = this.ctx?.currentTime ?? 0;
    for (const s of this.ambienceStoppables) {
      try {
        s.stop(now + 0.02);
      } catch {
        // ignore
      }
    }
    this.ambienceStoppables = [];
    for (const n of this.ambienceNodes) {
      try {
        n.disconnect();
      } catch {
        // ignore
      }
    }
    this.ambienceNodes = [];
    this.currentAmbienceAct = 0;
  }

  /**
   * Mathematically synthesizes a lush 2.35s stereo Optical Conservatory / Cathedral
   * impulse response (crisp stone-and-glass early reflections + air-absorbed diffuse tail).
   */
  private buildCathedralImpulse(ctx: AudioContext): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const durationSec = 2.35;
    const length = Math.max(1, Math.floor(sampleRate * durationSec));
    const buffer = ctx.createBuffer(2, length, sampleRate);

    // Deterministic PRNG so the impulse has consistent musical sheen across runs
    let seed = 0x51a7c0de;
    const nextRand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return (seed / 4294967296) * 2 - 1;
    };

    // Sculpted early reflections (ms, amplitude, L/R offset)
    const earlyTaps: Array<[number, number, number]> = [
      [13, 0.58, 0.0],
      [24, -0.46, 2.2],
      [37, 0.41, -1.8],
      [53, -0.35, 3.1],
      [71, 0.29, -2.5],
      [92, -0.24, 1.9],
      [118, 0.19, -3.0],
    ];

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);

      // Inject crisp architectural early reflections
      for (const [ms, amp, offsetMs] of earlyTaps) {
        const tapMs = Math.max(2, ms + (ch === 0 ? 0 : offsetMs));
        const idx = Math.floor((tapMs / 1000) * sampleRate);
        if (idx < length) {
          data[idx] += amp * (ch === 0 ? 1.0 : -0.94);
          if (idx + 1 < length) data[idx + 1] += amp * 0.32;
        }
      }

      // Diffuse crystalline cathedral tail with progressive air-absorption smoothing
      let lp = 0;
      const preDelaySamples = Math.floor(0.022 * sampleRate);
      const fadeInSamples = Math.floor(0.03 * sampleRate);
      for (let i = preDelaySamples; i < length; i++) {
        const t = (i - preDelaySamples) / (length - preDelaySamples);
        const env = Math.pow(1 - t, 1.85) * Math.exp(-t * 2.45);
        const fadeIn = i - preDelaySamples < fadeInSamples ? (i - preDelaySamples) / fadeInSamples : 1;
        const white = nextRand();
        // Progressive high-frequency air damping as reverb tail decays
        const smooth = 0.28 + t * 0.58;
        lp = lp * smooth + white * (1 - smooth);
        data[i] += lp * env * fadeIn * 0.42;
      }

      // Normalize safely
      let peak = 0;
      for (let i = 0; i < length; i++) {
        const a = Math.abs(data[i]);
        if (a > peak) peak = a;
      }
      if (peak > 0.001) {
        const norm = 0.55 / peak;
        for (let i = 0; i < length; i++) data[i] *= norm;
      }
    }

    return buffer;
  }

  private async preloadCoreFoley(): Promise<void> {
    const priority: SfxId[] = [
      'sfx_drag_glide',
      'sfx_pearl_pop',
      'sfx_meta_crackle',
      'sfx_rupture_pop',
      'sfx_shred_combo',
      'sfx_stitch_weld',
      'sfx_tesla_arc',
      'sfx_boss_hit',
      'sfx_ui_blade',
    ];
    for (const id of priority) {
      if (this.disposed) return;
      void this.loadBuffer(SFX_PATHS[id]);
    }
  }

  applySettings(settings: AudioSettings): void {
    this.settings = { ...settings };
    this.syncVolumes();
  }

  private syncVolumes(): void {
    if (!this.ctx || !this.masterGain || !this.musicBus || !this.sfxBus || !this.voBus) return;
    const now = this.ctx.currentTime;
    const master = this.settings.muted ? 0 : Math.max(0, Math.min(1, this.settings.masterVolume));
    const sfxVol = Math.max(0, Math.min(1, this.settings.sfxVolume));
    this.masterGain.gain.setTargetAtTime(master, now, 0.04);
    this.musicBus.gain.setTargetAtTime(Math.max(0, Math.min(1, this.settings.musicVolume)), now, 0.05);
    this.sfxBus.gain.setTargetAtTime(sfxVol, now, 0.04);
    this.voBus.gain.setTargetAtTime(Math.max(0, Math.min(1, this.settings.voVolume)), now, 0.04);
    if (this.subBassBus) {
      this.subBassBus.gain.setTargetAtTime(sfxVol * 0.85, now, 0.04);
    }
  }

  private async loadBuffer(url: string): Promise<AudioBuffer | null> {
    if (this.disposed || !this.ctx || this.missingUrls.has(url)) return null;
    const cached = this.bufferCache.get(url);
    if (cached) return cached;

    const inflight = this.loadingPromises.get(url);
    if (inflight) return inflight;

    const promise = (async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          this.missingUrls.add(url);
          return null;
        }
        const raw = await res.arrayBuffer();
        if (!this.ctx || this.disposed) return null;
        const decoded = await this.ctx.decodeAudioData(raw.slice(0));
        this.bufferCache.set(url, decoded);
        return decoded;
      } catch {
        this.missingUrls.add(url);
        return null;
      } finally {
        this.loadingPromises.delete(url);
      }
    })();

    this.loadingPromises.set(url, promise);
    return promise;
  }

  playMusic(trackId: AudioTrackId): void {
    if (this.disposed) return;
    this.pendingTrackId = trackId;
    if (!this.ctx || !this.musicBus) return;
    if (this.currentTrackId === trackId && this.activeMusic) return;

    const url = AUDIO_TRACK_PATHS[trackId];
    if (!url) return;

    this.currentTrackId = trackId;
    void this.loadBuffer(url).then((buffer) => {
      if (!buffer || !this.ctx || !this.musicBus || this.disposed) return;
      if (this.currentTrackId !== trackId) return;

      const now = this.ctx.currentTime;
      const fadeSec = 0.85;

      // Bookmark and fade out outgoing track
      if (this.activeMusic) {
        const prev = this.activeMusic;
        const elapsed = (now - prev.startedAt + prev.offsetSec) % Math.max(0.1, prev.durationSec);
        this.trackBookmarks.set(prev.trackId, elapsed);
        try {
          prev.gain.gain.cancelScheduledValues(now);
          prev.gain.gain.setValueAtTime(prev.gain.gain.value, now);
          prev.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
          prev.source.stop(now + fadeSec + 0.05);
        } catch {
          // Already stopped
        }
      }

      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = trackId !== 'bgm_victory';

      const voiceGain = this.ctx.createGain();
      voiceGain.gain.setValueAtTime(0.0001, now);
      voiceGain.gain.linearRampToValueAtTime(1.0, now + fadeSec);

      source.connect(voiceGain);
      voiceGain.connect(this.musicBus);

      const savedOffset = trackId === 'bgm_victory' ? 0 : (this.trackBookmarks.get(trackId) ?? 0);
      const startOffset = savedOffset % Math.max(0.1, buffer.duration);
      try {
        source.start(now, startOffset);
      } catch {
        source.start(now, 0);
      }

      this.activeMusic = {
        trackId,
        source,
        gain: voiceGain,
        startedAt: now,
        offsetSec: startOffset,
        durationSec: buffer.duration,
      };
    });
  }

  setTension(tension01: number): void {
    const clamped = Math.max(0, Math.min(1, tension01));
    if (Math.abs(clamped - this.tension01) < 0.01) return;
    this.tension01 = clamped;
    this.applyTensionFilter();
  }

  /**
   * Adaptive musical swell as combo chains climb (2x -> 4x -> 8x -> 16x) or PRISM OVERDRIVE ignites!
   */
  setComboIntensity(chain: number, overdriveActive: boolean): void {
    const boost = overdriveActive ? 1.0 : Math.min(0.85, Math.max(0, (chain - 1) * 0.22));
    if (Math.abs(boost - this.comboBoost01) < 0.02 && overdriveActive === this.overdriveBoost) return;
    this.comboBoost01 = boost;
    this.overdriveBoost = overdriveActive;
    this.applyTensionFilter();
  }

  private applyTensionFilter(): void {
    if (!this.ctx || !this.tensionFilter) return;
    const now = this.ctx.currentTime;
    const t = this.tension01;
    const c = this.comboBoost01;

    // Dynamic low-pass sweep + resonant pressure Q; Overdrive & high chains open crystalline air!
    const baseCutoff = 19000 - Math.pow(t, 0.85) * 16800;
    const cutoff = this.overdriveBoost ? Math.max(14500, baseCutoff + 6500) : Math.max(1800, baseCutoff + c * 2800);
    const q = 0.7 + t * 3.1;
    this.tensionFilter.frequency.setTargetAtTime(Math.min(20000, cutoff), now, 0.08);
    this.tensionFilter.Q.setTargetAtTime(q, now, 0.08);

    // High-shelf crystalline shimmer + gentle musical intensity lift on combos & Overdrive
    if (this.comboShimmerEQ) {
      const shelfDb = this.overdriveBoost ? 5.2 : c * 3.8;
      this.comboShimmerEQ.gain.setTargetAtTime(shelfDb, now, 0.12);
    }
    if (this.comboIntensityGain) {
      const drive = this.overdriveBoost ? 1.16 : 1.0 + c * 0.09;
      this.comboIntensityGain.gain.setTargetAtTime(drive, now, 0.12);
    }

    // Dynamic stereo-width modulation: wide shimmering cathedral on combos/Overdrive -> tight crisis tunnel at extreme rim danger
    if (this.stereoMatrix) {
      let width =
        t < 0.55
          ? 1.06 + (t / 0.55) * 0.28
          : 1.34 - ((t - 0.55) / 0.45) * 0.84;
      if (this.overdriveBoost) width = Math.max(width, 1.36);
      else width += c * 0.14;
      const same = 0.5 * (1 + width);
      const cross = 0.5 * (1 - width);
      this.stereoMatrix.ll.gain.setTargetAtTime(same, now, 0.09);
      this.stereoMatrix.rr.gain.setTargetAtTime(same, now, 0.09);
      this.stereoMatrix.lr.gain.setTargetAtTime(cross, now, 0.09);
      this.stereoMatrix.rl.gain.setTargetAtTime(cross, now, 0.09);
    }

    // Lush cathedral reverb & Act ambience bloom during PRISM ZONE, tighter dry snap during rim crisis
    if (this.reverbWetGain) {
      const wet = this.overdriveBoost ? 0.46 : Math.max(0.18, 0.36 - t * 0.14 + c * 0.06);
      this.reverbWetGain.gain.setTargetAtTime(wet, now, 0.1);
    }
    if (this.ambienceBus) {
      const ambLevel = this.overdriveBoost ? 0.42 : 0.24 + c * 0.08;
      this.ambienceBus.gain.setTargetAtTime(ambLevel, now, 0.14);
    }
  }

  private connectWithOptionalPan(node: AudioNode, panX: number): AudioNode {
    if (!this.ctx || Math.abs(panX) < 0.02 || typeof this.ctx.createStereoPanner !== 'function') {
      return node;
    }
    const panner = this.ctx.createStereoPanner();
    panner.pan.value = Math.max(-0.85, Math.min(0.85, panX));
    node.connect(panner);
    return panner;
  }

  private ensureContextActive(): boolean {
    if (this.disposed || this.settings.muted || !this.ctx) return false;
    if (this.ctx.state === 'closed') return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Browser will finish resuming on active user gesture
      });
    }
    return true;
  }

  playSfx(sfxId: SfxId, pitchScale = 1.0, gainScale = 1.0, panX = 0): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;

    const nowMs = performance.now();
    const minCooldown = sfxId === 'sfx_rim_warning' ? 620 : sfxId === 'sfx_meta_crackle' ? 190 : 28;
    const prevMs = this.lastSfxTime.get(sfxId) ?? 0;
    if (nowMs - prevMs < minCooldown) return;
    this.lastSfxTime.set(sfxId, nowMs);

    // Pair physical sub-bass tactile thumps & crisp micro-transients cleanly with major acoustic events
    if (sfxId === 'sfx_rupture_pop') {
      this.playSubThump(0.76 * gainScale, 118);
    } else if (sfxId === 'sfx_boss_hit') {
      this.playSubThump(0.95 * gainScale, 96);
    } else if (sfxId === 'sfx_rim_shatter') {
      this.playSubThump(1.0, 82);
    } else if (sfxId === 'sfx_pearl_pop' && pitchScale < 1.25) {
      this.playSubThump(0.46 * gainScale, 134);
    } else if (sfxId === 'sfx_stitch_weld') {
      this.playSubThump(0.36 * gainScale, 142);
    } else if (sfxId === 'sfx_meta_crackle') {
      this.triggerGlassHarpNote(1174.66 * pitchScale, this.ctx.currentTime, 0.08 * gainScale, 0.22, panX);
    }

    const url = SFX_PATHS[sfxId];
    if (!url) return;

    void this.loadBuffer(url).then((buffer) => {
      if (!buffer || !this.ctx || !this.sfxBus || this.disposed || this.settings.muted) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      const jitter = sfxId === 'sfx_shred_combo' ? 0.992 + Math.random() * 0.016 : 0.965 + Math.random() * 0.07;
      src.playbackRate.value = Math.max(0.55, Math.min(2.1, pitchScale * jitter));

      const g = this.ctx.createGain();
      g.gain.value = Math.max(0.05, Math.min(1.4, gainScale));
      src.connect(g);

      const spatialOut = this.connectWithOptionalPan(g, panX);
      spatialOut.connect(this.sfxBus);

      // Route weighted send into the Algorithmic Cathedral Convolution Reverb
      const revWeight = SFX_REVERB_SEND[sfxId] ?? 0.25;
      if (this.reverbInput && revWeight > 0.01) {
        const revSend = this.ctx.createGain();
        revSend.gain.value = revWeight;
        spatialOut.connect(revSend);
        revSend.connect(this.reverbInput);
      }

      src.start();
    });
  }

  /**
   * Pentatonic ascending harmonic glass-harp resonance for 1x -> 2x -> 4x -> 8x cascades!
   * Plays both the mastered foley `sfx_shred_combo` at exact pentatonic tuning AND layers
   * crystalline glass-harp overtones blooming through the Cathedral Convolver.
   */
  playComboShred(chain: number, panX = 0): void {
    const scale = this.getActScale();
    const idx = Math.max(0, Math.min(scale.length - 1, chain - 1));
    const ratio = PENTATONIC_RATIOS[idx];
    this.playSfx('sfx_shred_combo', ratio, Math.min(1.12, 0.92 + idx * 0.03), panX);

    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) {
      return;
    }

    const baseHz = scale[idx];
    const now = this.ctx.currentTime;

    // Layer crystalline glass-harp note + ascending chordal bloom quantized to the active Act's scale!
    this.triggerGlassHarpNote(baseHz, now, 0.22, 0.68, panX);
    if (chain >= 2) {
      const secondHz = scale[Math.min(scale.length - 1, idx + 2)];
      this.triggerGlassHarpNote(secondHz, now + 0.042, 0.16, 0.72, panX * 0.7 + 0.18);
      this.playSubThump(0.55, 110);
    }
    if (chain >= 3) {
      this.triggerGlassHarpNote(baseHz * 2.0, now + 0.082, 0.13, 0.85, panX * 0.5 - 0.22);
      this.playSubThump(0.75, 98);
    }
    if (chain >= 4) {
      const highFifth = scale[Math.min(scale.length - 1, idx + 3)] * 1.5;
      this.triggerGlassHarpNote(highFifth, now + 0.125, 0.12, 1.05, 0);
      this.playSubThump(0.95, 86);
    }
    if (chain >= 5) {
      this.triggerWarmBrassVoice(scale[0] * 0.375, now, 0.12, 0.95, panX * 0.3);
      this.triggerGlassHarpNote(scale[7] * 1.5, now + 0.16, 0.11, 1.25, -panX * 0.4);
    }
  }

  /**
   * Ascending glass-harp flourish on Stitch welds (extra luminous fifth on Clutch Welds)
   * quantized to the active Act's harmonic key.
   */
  playStitchHarmonic(isClutch: boolean, panX = 0): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) {
      return;
    }
    const now = this.ctx.currentTime;
    this.triggerGlassHarpNote(this.getChordVoicedHz(isClutch ? 4 : 2), now, isClutch ? 0.17 : 0.11, 0.55, panX);
    if (isClutch) {
      this.triggerGlassHarpNote(this.getChordVoicedHz(7), now + 0.048, 0.14, 0.78, panX * 0.6);
      this.playSubThump(0.62, 108);
    }
  }

  /**
   * Crisp celebratory ascending scale chime for Onboarding Beats 0 -> 4.
   */
  playOnboardingChime(completedStep: number): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) {
      return;
    }
    const scale = this.getActScale();
    const now = this.ctx.currentTime;
    const baseIdx = Math.max(0, Math.min(4, completedStep));
    this.triggerGlassHarpNote(scale[baseIdx], now, 0.16, 0.65, -0.15);
    this.triggerGlassHarpNote(scale[baseIdx + 2], now + 0.065, 0.15, 0.8, 0.15);
    if (completedStep >= 3) {
      this.triggerGlassHarpNote(scale[5], now + 0.13, 0.16, 1.05, 0);
      this.triggerGlassHarpNote(scale[7], now + 0.195, 0.13, 1.25, 0);
    }
  }

  /**
   * Escalating Balatro x Tetris Effect sequential detonation chime during PRISM ZONE Symphonic Cascade!
   */
  playZoneCascadeNote(stepIdx: number, panX = 0): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const scale = this.getActScale();
    const now = this.ctx.currentTime;
    const idx = Math.max(0, Math.min(scale.length - 1, stepIdx));
    const hz = scale[idx];
    this.triggerGlassHarpNote(hz, now, 0.24, 0.95, panX);
    this.triggerGlassHarpNote(hz * 1.5, now + 0.032, 0.16, 1.05, panX * 0.5);
    if (stepIdx >= 3) {
      this.triggerWarmBrassVoice(hz * 0.25, now, 0.14, 1.1, panX * 0.3);
      this.triggerGlassHarpNote(hz * 2.0, now + 0.06, 0.15, 1.2, -panX * 0.4);
    }
    this.playSubThump(Math.min(1.0, 0.65 + stepIdx * 0.08), Math.max(76, 118 - stepIdx * 6));
  }

  /**
   * Buoyant rising glass-bell inflation harmonic when a 3D Soap Bubble Cage lifts off the film!
   */
  playBubbleInflate(radius = 0.22, panX = 0): void {
    this.playSfx('sfx_pearl_pop', 1.28, 0.65, panX);
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const sizeShift = Math.max(0.88, Math.min(1.12, 1.08 - radius * 0.45));
    this.triggerGlassHarpNote(this.getChordVoicedHz(0) * sizeShift, now, 0.14, 0.72, panX);
    this.triggerGlassHarpNote(this.getChordVoicedHz(2) * sizeShift, now + 0.048, 0.13, 0.8, panX * 0.7 + 0.1);
    this.triggerGlassHarpNote(this.getChordVoicedHz(4) * sizeShift, now + 0.095, 0.12, 0.9, panX * 0.5 - 0.1);
  }

  /**
   * Euphoric crystal-harp chord + warm cathedral bloom when popping a hovering 3D Soap Bubble Cage!
   */
  playBubblePopChord(trappedCount = 1, panX = 0): void {
    const pitch = Math.min(1.75, 1.15 + Math.max(0, trappedCount - 1) * 0.12);
    this.playSfx('sfx_shred_combo', pitch, 0.98, panX);
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const degrees = [0, 2, 4, 7];
    for (let i = 0; i < degrees.length; i++) {
      this.triggerGlassHarpNote(this.getChordVoicedHz(degrees[i]), now + i * 0.03, 0.18, 0.95 + i * 0.08, panX * 0.5 + (i - 1.5) * 0.15);
    }
    if (trappedCount >= 2) {
      this.triggerWarmBrassVoice(this.getChordVoicedHz(0) * 0.25, now, 0.15, 1.05, panX * 0.4);
      this.triggerGlassHarpNote(this.getChordVoicedHz(4) * 1.5, now + 0.12, 0.14, 1.2, 0);
    }
    this.playSubThump(Math.min(1.0, 0.72 + trappedCount * 0.08), 96);
  }

  /**
   * Razor-crisp mid-air harmonic slice chord on AIR SUTURE bubble slash!
   */
  playAirSutureChord(panX = 0): void {
    this.playSfx('sfx_stitch_weld', 1.38, 0.96, panX);
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    this.triggerGlassHarpNote(this.getChordVoicedHz(4), now, 0.18, 0.85, panX - 0.18);
    this.triggerGlassHarpNote(this.getChordVoicedHz(6), now + 0.025, 0.16, 0.9, panX + 0.18);
    this.triggerGlassHarpNote(this.getChordVoicedHz(7) * 1.25, now + 0.055, 0.14, 1.05, 0);
    this.playSubThump(0.76, 112);
  }

  /**
   * Soft rising harmonic glass-harp shimmer while tracing a curving Bubble-Lasso loop!
   */
  playLassoShimmer(progress01: number, panX = 0): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const deg = Math.max(0, Math.min(7, Math.floor(progress01 * 8)));
    const now = this.ctx.currentTime;
    this.triggerGlassHarpNote(this.getChordVoicedHz(deg), now, 0.075 + progress01 * 0.045, 0.48, panX);
  }

  /**
   * Ascending Act-scale crystalline cascade leap for Bubble-to-Bubble Domino Chains (`CHAIN CAGE ×N!`).
   */
  playBubbleChainChord(chainStep: number, trappedTotal = 1, panX = 0): void {
    const step = Math.max(1, Math.min(6, chainStep));
    this.playSfx('sfx_shred_combo', Math.min(2.0, 1.18 + step * 0.14), 0.98, panX);
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    this.triggerGlassHarpNote(this.getChordVoicedHz(step), now, 0.2, 0.92, panX);
    this.triggerGlassHarpNote(this.getChordVoicedHz(step + 2), now + 0.032, 0.17, 1.0, panX * 0.5 + 0.14);
    this.triggerGlassHarpNote(this.getChordVoicedHz(step + 4), now + 0.064, 0.15, 1.18, -panX * 0.4);
    if (step >= 2 || trappedTotal >= 3) {
      this.triggerWarmBrassVoice(this.getChordVoicedHz(0) * 0.25, now, 0.14, 1.05, panX * 0.3);
    }
    this.playSubThump(Math.min(1.0, 0.72 + step * 0.07), Math.max(78, 114 - step * 6));
  }

  /**
   * Prestigious Cathedral Brass + Glass-Harp Fanfare when unlocking a 3D Boss Relic on Victory!
   */
  playRelicUnlockFanfare(): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const scale = this.getActScale();
    const now = this.ctx.currentTime;
    this.triggerWarmBrassVoice(scale[0] * 0.25, now, 0.15, 1.65, -0.22);
    this.triggerWarmBrassVoice(scale[4] * 0.25, now + 0.04, 0.14, 1.7, 0.22);
    this.triggerWarmBrassVoice(scale[0] * 0.5, now + 0.08, 0.12, 1.75, 0);
    const fanfare = [scale[0], scale[2], scale[4], scale[6], scale[7]];
    for (let i = 0; i < fanfare.length; i++) {
      this.triggerGlassHarpNote(fanfare[i], now + 0.06 + i * 0.065, 0.17, 1.35, (i - 2) * 0.16);
    }
    this.playSubThump(0.92, 86);
  }

  /**
   * Crisp optical aperture click + champagne crystal chime for Zen & Relic `SNAP` postcards!
   */
  playShutterChime(): void {
    this.playSfx('sfx_ui_blade', 1.48, 0.78, 0);
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const scale = this.getActScale();
    const now = this.ctx.currentTime;
    this.triggerGlassHarpNote(scale[4], now + 0.015, 0.12, 0.65, -0.15);
    this.triggerGlassHarpNote(scale[7], now + 0.055, 0.13, 0.85, 0.15);
  }

  /**
   * Delicate ascending golden star-bell chime when crossing 1-Star, 2-Star, or 3-Star Par mid-match!
   */
  playStarEarnedChime(starIndex: 1 | 2 | 3): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const scale = this.getActScale();
    const now = this.ctx.currentTime;
    this.triggerGlassHarpNote(scale[2], now, 0.13, 0.85, -0.2);
    this.triggerGlassHarpNote(scale[4], now + 0.055, 0.14, 0.95, 0.2);
    if (starIndex >= 2) {
      this.triggerGlassHarpNote(scale[6], now + 0.11, 0.14, 1.05, 0);
    }
    if (starIndex >= 3) {
      this.triggerGlassHarpNote(scale[7] * 1.5, now + 0.165, 0.15, 1.3, 0);
      this.triggerWarmBrassVoice(scale[0] * 0.5, now + 0.04, 0.08, 0.95, 0);
    }
  }

  /**
   * Crisp amber-shatter harmonic chord when crushing Broodmother's Rupture Egg Sacs!
   */
  playBroodCrushChord(panX = 0): void {
    this.playSfx('sfx_shred_combo', 1.24, 0.92, panX);
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const scale = this.getActScale();
    const now = this.ctx.currentTime;
    this.triggerGlassHarpNote(scale[3], now, 0.16, 0.72, panX);
    this.triggerGlassHarpNote(scale[5], now + 0.036, 0.15, 0.85, panX * 0.5 + 0.15);
    this.playSubThump(0.72, 114);
  }

  /**
   * Crystalline icy-steam quench chord when slicing Boss 3's molten Thermal Exhale Ring!
   */
  playThermalQuenchChord(panX = 0): void {
    this.playSfx('sfx_stitch_weld', 1.42, 0.98, panX);
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const scale = this.getActScale();
    const now = this.ctx.currentTime;
    this.triggerGlassHarpNote(scale[4], now, 0.17, 0.85, panX - 0.15);
    this.triggerGlassHarpNote(scale[7], now + 0.032, 0.16, 0.95, panX + 0.15);
    this.triggerGlassHarpNote(scale[7] * 1.5, now + 0.072, 0.14, 1.15, 0);
    this.playSubThump(0.84, 98);
  }

  /**
   * High-sparkle *Smash Hit* crystal glass shatter chord with combo pitch-lift punch!
   */
  playCryoShatter(panX = 0, combo = 1): void {
    const lift = 1.0 + Math.min(0.28, Math.max(0, combo - 1) * 0.055);
    this.playSfx('sfx_shred_combo', Math.min(2.0, 1.56 * lift), 0.96, panX);
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const shards = [1318.51, 1760.0, 2093.0, 2637.02];
    for (let i = 0; i < shards.length; i++) {
      this.triggerGlassHarpNote(shards[i] * lift, now + i * 0.02, 0.13, 0.55 + i * 0.08, panX + (i - 1.5) * 0.16);
    }
    this.playSubThump(0.72, 134);
  }

  /**
   * Lush 3-note pentatonic crystal-harp arpeggio on Start Screen taps (instant second-1 magic!).
   */
  playTitleArpeggio(arenaX: number, arenaY: number): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const norm = Math.max(0, Math.min(0.999, (arenaX + arenaY * 0.65 + 1.4) / 2.8));
    const baseDeg = Math.floor(norm * 5);
    const pan = Math.max(-0.75, Math.min(0.75, arenaX));
    this.triggerGlassHarpNote(this.getChordVoicedHz(baseDeg), now, 0.14, 1.05, pan);
    this.triggerGlassHarpNote(this.getChordVoicedHz(baseDeg + 2), now + 0.055, 0.12, 1.1, pan * 0.6 + 0.14);
    this.triggerGlassHarpNote(this.getChordVoicedHz(baseDeg + 4), now + 0.115, 0.11, 1.25, pan * 0.4 - 0.14);
  }

  /**
   * Plucked cathedral violin/cello harmonic chord with combo pitch-lift punch on DOUBLE SUTURE!
   */
  playSutureChord(panX = 0, combo = 1): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const lift = 1.0 + Math.min(0.24, Math.max(0, combo - 1) * 0.045);
    this.triggerWarmBrassVoice(220.0 * lift, now, 0.13, 0.92, panX * 0.5);
    this.triggerWarmBrassVoice(329.63 * lift, now + 0.018, 0.11, 0.95, panX * 0.5);
    this.triggerGlassHarpNote(880.0 * lift, now, 0.18, 0.85, panX - 0.14);
    this.triggerGlassHarpNote(1108.73 * lift, now + 0.032, 0.15, 0.92, panX + 0.14);
    this.triggerGlassHarpNote(1760.0 * lift, now + 0.064, 0.11, 1.05, 0);
    this.playSubThump(0.74, 114);
  }

  /**
   * Triumphant cathedral brass-triad + high crystal-harp fanfare for extreme-risk BRINK WELD x3!
   */
  playBrinkChord(panX = 0): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    this.triggerWarmBrassVoice(146.83, now, 0.16, 1.1, panX * 0.4);
    this.triggerWarmBrassVoice(220.0, now + 0.015, 0.14, 1.12, panX * 0.4);
    this.triggerWarmBrassVoice(293.66, now + 0.032, 0.12, 1.15, 0);
    const notes = [587.33, 880.0, 1174.66, 1479.98, 1760.0];
    for (let i = 0; i < notes.length; i++) {
      this.triggerGlassHarpNote(notes[i], now + i * 0.032, 0.17, 1.05, panX * 0.5 + (i - 2) * 0.14);
    }
    this.playSubThump(1.0, 82);
  }

  /**
   * Cathedral brass + glass-harp major-9th chord with subtle pitch-lift punch for CLUTCH WELD SUPER-WAVES!
   */
  playClutchChord(panX = 0, combo = 1): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const lift = 1.0 + Math.min(0.22, Math.max(0, combo - 1) * 0.045);

    this.triggerWarmBrassVoice(146.83 * lift, now, 0.14, 0.85, panX * 0.4);
    this.triggerWarmBrassVoice(220.0 * lift, now + 0.015, 0.12, 0.88, panX * 0.4);

    this.triggerGlassHarpNote(587.33 * lift, now, 0.18, 0.75, panX - 0.15);
    this.triggerGlassHarpNote(880.0 * lift, now + 0.038, 0.17, 0.82, panX);
    this.triggerGlassHarpNote(1174.66 * lift, now + 0.078, 0.16, 0.92, panX + 0.15);
    this.triggerGlassHarpNote(1318.51 * lift, now + 0.12, 0.13, 1.05, 0);
    this.playSubThump(0.92, 92);
  }

  /**
   * Soaring 5-second PRISM OVERDRIVE ignition chord swell!
   */
  playOverdriveSwell(): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;

    // Majestic cathedral harmonic brass triad (D3 - A3 - F#4)
    this.triggerWarmBrassVoice(146.83, now, 0.16, 1.45, -0.25);
    this.triggerWarmBrassVoice(220.0, now + 0.03, 0.15, 1.5, 0.25);
    this.triggerWarmBrassVoice(369.99, now + 0.06, 0.11, 1.55, 0);

    // Shimmering prism glass-harp arpeggio climbing into the rafters
    const notes = [587.33, 739.99, 880.0, 1174.66, 1479.98];
    for (let i = 0; i < notes.length; i++) {
      this.triggerGlassHarpNote(notes[i], now + i * 0.045, 0.15, 1.15, (i - 2) * 0.18);
    }
    this.playSubThump(1.0, 84);
  }

  /**
   * Silky pentatonic glass-harp chime when touching or dragging across the live Start Screen dome!
   */
  playTitleChime(arenaX: number, arenaY: number, intensity = 0.75): void {
    if (!this.ensureContextActive() || !this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const norm = Math.max(0, Math.min(0.999, (arenaX + arenaY * 0.65 + 1.4) / 2.8));
    const deg = Math.floor(norm * 8);
    const hz = this.getChordVoicedHz(deg);
    const amp = Math.max(0.05, Math.min(0.18, 0.12 * intensity));
    this.triggerGlassHarpNote(hz, now, amp, 0.92, Math.max(-0.75, Math.min(0.75, arenaX)));
    if (intensity > 0.7) {
      this.triggerGlassHarpNote(this.getChordVoicedHz(deg + 4), now + 0.055, amp * 0.45, 0.7, arenaX * 0.5);
    }
  }

  private triggerWarmBrassVoice(
    freqHz: number,
    startTime: number,
    gainLevel: number,
    durationSec: number,
    panX: number
  ): void {
    if (!this.ctx || !this.sfxBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freqHz, startTime);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freqHz * 1.8, startTime);
    filter.frequency.exponentialRampToValueAtTime(freqHz * 4.2, startTime + 0.14);
    filter.frequency.exponentialRampToValueAtTime(freqHz * 1.4, startTime + durationSec);
    filter.Q.value = 1.8;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainLevel, startTime + 0.075);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    osc.connect(filter);
    filter.connect(env);
    const spatial = this.connectWithOptionalPan(env, panX);
    spatial.connect(this.sfxBus);

    if (this.reverbInput) {
      const revSend = this.ctx.createGain();
      revSend.gain.value = 0.72;
      spatial.connect(revSend);
      revSend.connect(this.reverbInput);
    }

    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.04);
  }

  /**
   * Dedicated Sub-Bass Tactile Thump Bus (bypasses reverb for tight physical impact).
   */
  playSubThump(intensity01 = 0.8, startHz = 112): void {
    if (!this.ensureContextActive() || !this.ctx || !this.subBassBus) return;

    const now = this.ctx.currentTime;
    const amp = Math.max(0.05, Math.min(1.0, intensity01)) * 0.52;
    const decaySec = 0.18 + intensity01 * 0.1;

    // Fundamental sub sine pitch-drop
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startHz, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.11);

    // Subtle 2nd harmonic warmth so small phone speakers perceive full bass punch
    const warmOsc = this.ctx.createOscillator();
    warmOsc.type = 'triangle';
    warmOsc.frequency.setValueAtTime(startHz * 1.98, now);
    warmOsc.frequency.exponentialRampToValueAtTime(72, now + 0.09);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(amp, now + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, now + decaySec);

    const warmEnv = this.ctx.createGain();
    warmEnv.gain.setValueAtTime(0.0001, now);
    warmEnv.gain.linearRampToValueAtTime(amp * 0.24, now + 0.005);
    warmEnv.gain.exponentialRampToValueAtTime(0.0001, now + decaySec * 0.65);

    osc.connect(env);
    env.connect(this.subBassBus);

    warmOsc.connect(warmEnv);
    warmEnv.connect(this.subBassBus);

    osc.start(now);
    warmOsc.start(now);
    osc.stop(now + decaySec + 0.02);
    warmOsc.stop(now + decaySec + 0.02);
  }

  private triggerGlassHarpNote(
    freqHz: number,
    startTime: number,
    gainLevel: number,
    decaySec: number,
    panX: number
  ): void {
    if (!this.ctx || !this.sfxBus) return;

    const out = this.ctx.createGain();
    out.gain.setValueAtTime(0.0001, startTime);
    out.gain.linearRampToValueAtTime(gainLevel, startTime + 0.004);
    out.gain.exponentialRampToValueAtTime(0.0001, startTime + decaySec);

    // Fundamental crystalline sine
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freqHz, startTime);
    osc1.connect(out);

    // Glass-harp inharmonic bell shimmer (2.756x ratio, short glistening tail)
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freqHz * 2.756, startTime);
    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.linearRampToValueAtTime(gainLevel * 0.28, startTime + 0.003);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + decaySec * 0.36);
    osc2.connect(overtoneGain);

    const spatial = this.connectWithOptionalPan(out, panX);
    spatial.connect(this.sfxBus);
    overtoneGain.connect(this.sfxBus);

    if (this.reverbInput) {
      const revSend = this.ctx.createGain();
      revSend.gain.value = 0.85;
      spatial.connect(revSend);
      overtoneGain.connect(revSend);
      revSend.connect(this.reverbInput);
    }

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + decaySec + 0.03);
    osc2.stop(startTime + decaySec * 0.4 + 0.03);
  }

  playVo(voId: VoId): void {
    if (this.disposed || this.settings.muted || !this.ctx || !this.voBus) return;
    const url = VO_PATHS[voId];
    if (!url) return;

    void this.loadBuffer(url).then((buffer) => {
      if (!buffer || !this.ctx || !this.voBus || this.disposed || this.settings.muted) return;
      const now = this.ctx.currentTime;

      if (this.activeVoSource) {
        try {
          this.activeVoSource.stop(now);
        } catch {
          // Ignore already ended VO
        }
        this.activeVoSource = null;
      }

      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      src.connect(this.voBus);

      // Duck music gracefully while the narrator / boss speaks
      if (this.musicDuckGain) {
        this.musicDuckGain.gain.cancelScheduledValues(now);
        this.musicDuckGain.gain.setTargetAtTime(0.62, now, 0.08);
      }

      src.onended = () => {
        if (this.activeVoSource === src) {
          this.activeVoSource = null;
          if (this.ctx && this.musicDuckGain) {
            this.musicDuckGain.gain.setTargetAtTime(1.0, this.ctx.currentTime, 0.25);
          }
        }
      };

      this.activeVoSource = src;
      src.start(now);
    });
  }

  setDragHum(active: boolean, speed01: number, thicknessNm: number): void {
    if (this.disposed || !this.ctx || !this.dragGain || !this.dragFilter) return;
    const now = this.ctx.currentTime;

    if (!active || this.settings.muted || this.ctx.state === 'closed') {
      this.dragGain.gain.setTargetAtTime(0, now, 0.055);
      return;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    // Lazily spin up looped real foley drag-glide sample once cached (and start immediately upon load)
    if (!this.dragSource) {
      const glideBuf = this.bufferCache.get(SFX_PATHS.sfx_drag_glide);
      if (glideBuf) {
        const src = this.ctx.createBufferSource();
        src.buffer = glideBuf;
        src.loop = true;
        src.connect(this.dragFilter);
        src.start(now);
        this.dragSource = src;
      } else {
        void this.loadBuffer(SFX_PATHS.sfx_drag_glide).then((buf) => {
          if (!buf || !this.ctx || !this.dragFilter || this.dragSource || this.disposed) return;
          const src = this.ctx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          src.connect(this.dragFilter);
          src.start(this.ctx.currentTime);
          this.dragSource = src;
        });
        return;
      }
    }

    // Thinner film (<150nm silver/black) sings higher & brighter; thick emerald (550nm) purrs warm & low
    const thinNorm = 1 - Math.max(0, Math.min(1, thicknessNm / 620));
    const freq = 230 + thinNorm * 1120;
    const rate = 0.8 + thinNorm * 0.62 + speed01 * 0.24;
    const vol = Math.min(0.36, 0.05 + speed01 * 0.28 + thinNorm * 0.06);

    this.dragFilter.frequency.setTargetAtTime(freq, now, 0.04);
    this.dragSource.playbackRate.setTargetAtTime(rate, now, 0.04);
    this.dragGain.gain.setTargetAtTime(vol, now, 0.04);
  }

  dispose(): void {
    this.disposed = true;
    this.stopActAmbience();
    try {
      this.activeMusic?.source.stop();
    } catch {
      // ignore
    }
    try {
      this.activeVoSource?.stop();
    } catch {
      // ignore
    }
    try {
      this.dragSource?.stop();
    } catch {
      // ignore
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {
        // ignore
      });
      this.ctx = null;
    }
  }
}
