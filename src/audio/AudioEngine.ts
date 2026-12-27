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

interface ActiveMusicVoice {
  trackId: AudioTrackId;
  source: AudioBufferSourceNode;
  gain: GainNode;
  startedAt: number;
  offsetSec: number;
  durationSec: number;
}

export class AudioEngine implements IAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private musicDuckGain: GainNode | null = null;
  private tensionFilter: BiquadFilterNode | null = null;
  private sfxBus: GainNode | null = null;
  private voBus: GainNode | null = null;
  private dragGain: GainNode | null = null;
  private dragFilter: BiquadFilterNode | null = null;
  private dragSource: AudioBufferSourceNode | null = null;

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
  private lastSfxTime = new Map<SfxId, number>();
  private disposed = false;

  unlock(): void {
    if (this.disposed) return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      try {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.musicBus = this.ctx.createGain();
        this.musicDuckGain = this.ctx.createGain();
        this.tensionFilter = this.ctx.createBiquadFilter();
        this.sfxBus = this.ctx.createGain();
        this.voBus = this.ctx.createGain();
        this.dragGain = this.ctx.createGain();
        this.dragFilter = this.ctx.createBiquadFilter();

        this.tensionFilter.type = 'lowpass';
        this.tensionFilter.frequency.value = 18500;
        this.tensionFilter.Q.value = 0.7;

        this.dragFilter.type = 'bandpass';
        this.dragFilter.frequency.value = 320;
        this.dragFilter.Q.value = 1.6;
        this.dragGain.gain.value = 0;

        this.musicBus.connect(this.musicDuckGain);
        this.musicDuckGain.connect(this.tensionFilter);
        this.tensionFilter.connect(this.masterGain);

        this.sfxBus.connect(this.masterGain);
        this.voBus.connect(this.masterGain);

        this.dragFilter.connect(this.dragGain);
        this.dragGain.connect(this.sfxBus);

        this.masterGain.connect(this.ctx.destination);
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
  }

  private async preloadCoreFoley(): Promise<void> {
    const priority: SfxId[] = [
      'sfx_drag_glide',
      'sfx_pearl_pop',
      'sfx_meta_crackle',
      'sfx_rupture_pop',
      'sfx_shred_combo',
      'sfx_stitch_weld',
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
    this.masterGain.gain.setTargetAtTime(master, now, 0.04);
    this.musicBus.gain.setTargetAtTime(Math.max(0, Math.min(1, this.settings.musicVolume)), now, 0.05);
    this.sfxBus.gain.setTargetAtTime(Math.max(0, Math.min(1, this.settings.sfxVolume)), now, 0.04);
    this.voBus.gain.setTargetAtTime(Math.max(0, Math.min(1, this.settings.voVolume)), now, 0.04);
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

  private applyTensionFilter(): void {
    if (!this.ctx || !this.tensionFilter) return;
    const now = this.ctx.currentTime;
    // As rim danger / boss intensity rises, tighten lowpass slightly with heightened Q for pressure feel
    const cutoff = 18500 - this.tension01 * 12800;
    const q = 0.7 + this.tension01 * 3.4;
    this.tensionFilter.frequency.setTargetAtTime(Math.max(1600, cutoff), now, 0.09);
    this.tensionFilter.Q.setTargetAtTime(q, now, 0.09);
  }

  playSfx(sfxId: SfxId, pitchScale = 1.0, gainScale = 1.0): void {
    if (this.disposed || this.settings.muted || !this.ctx || !this.sfxBus) return;
    if (this.ctx.state !== 'running') return;

    const nowMs = performance.now();
    const minCooldown = sfxId === 'sfx_rim_warning' ? 680 : sfxId === 'sfx_meta_crackle' ? 220 : 35;
    const prevMs = this.lastSfxTime.get(sfxId) ?? 0;
    if (nowMs - prevMs < minCooldown) return;
    this.lastSfxTime.set(sfxId, nowMs);

    const url = SFX_PATHS[sfxId];
    if (!url) return;

    void this.loadBuffer(url).then((buffer) => {
      if (!buffer || !this.ctx || !this.sfxBus || this.disposed || this.settings.muted) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      const jitter = 0.96 + Math.random() * 0.08;
      src.playbackRate.value = Math.max(0.55, Math.min(2.0, pitchScale * jitter));

      const g = this.ctx.createGain();
      g.gain.value = Math.max(0.05, Math.min(1.4, gainScale));
      src.connect(g);
      g.connect(this.sfxBus);
      src.start();
    });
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

    if (!active || this.settings.muted || this.ctx.state !== 'running') {
      this.dragGain.gain.setTargetAtTime(0, now, 0.06);
      return;
    }

    // Lazily spin up looped real foley drag-glide sample once cached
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
        void this.loadBuffer(SFX_PATHS.sfx_drag_glide);
        return;
      }
    }

    // Thinner film (<150nm silver/black) sings higher & brighter; thick emerald (550nm) purrs warm & low
    const thinNorm = 1 - Math.max(0, Math.min(1, thicknessNm / 620));
    const freq = 220 + thinNorm * 980;
    const rate = 0.78 + thinNorm * 0.55 + speed01 * 0.22;
    const vol = Math.min(0.32, (0.04 + speed01 * 0.26));

    this.dragFilter.frequency.setTargetAtTime(freq, now, 0.05);
    this.dragSource.playbackRate.setTargetAtTime(rate, now, 0.05);
    this.dragGain.gain.setTargetAtTime(vol, now, 0.05);
  }

  dispose(): void {
    this.disposed = true;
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
