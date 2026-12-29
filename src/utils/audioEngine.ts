// Procedural romantic midnight music box & ambient piano synthesizer (zero external 404 assets)
// Supports seamless switching to any user-uploaded audio file.

import {
  clearSavedAudioFile,
  getSavedAudioMode,
  loadSavedAudioFile,
  saveAudioFile,
  setSavedAudioMode,
} from './audioStorage';

export type MusicSourceMode = 'ambient' | 'custom';

export interface MusicSnapshot {
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  mode: MusicSourceMode;
  trackTitle: string;
  isSavedLocally: boolean;
  hasSavedTrack: boolean;
  hasConfiguredTrack: boolean;
  savedTrackTitle: string;
  statusNotice: string;
}

const CHORD_SEQUENCE: { bass: number; notes: number[] }[] = [
  // Emaj9 -> C#m9 -> Amaj9 -> Badd9 (luminous romantic nocturnal progression)
  { bass: 82.41, notes: [164.81, 207.65, 246.94, 329.63, 369.99, 493.88] },
  { bass: 69.3, notes: [138.59, 164.81, 207.65, 246.94, 329.63, 415.3] },
  { bass: 110.0, notes: [164.81, 207.65, 220.0, 277.18, 329.63, 415.3] },
  { bass: 123.47, notes: [185.0, 246.94, 277.18, 329.63, 369.99, 493.88] },
  // Gentle turnaround
  { bass: 82.41, notes: [164.81, 246.94, 311.13, 369.99, 415.3, 493.88] },
  { bass: 92.5, notes: [138.59, 185.0, 220.0, 277.18, 329.63, 440.0] },
  { bass: 110.0, notes: [164.81, 220.0, 277.18, 329.63, 415.3, 493.88] },
  { bass: 123.47, notes: [185.0, 246.94, 311.13, 369.99, 493.88, 622.25] },
];

const AMBIENT_LOOP_SECONDS = 64;

class MidnightAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private customObjectUrl: string | null = null;
  private mode: MusicSourceMode = 'ambient';
  private trackTitle = 'Midnight Nocturne (Built-in)';
  private isSavedLocally = false;
  private hasSavedTrack = false;
  private savedTrackTitle = '';
  private configuredUrl = '';
  private configuredTitle = 'Dedicated Song';
  private statusNotice = '';
  private restorePromise: Promise<void> | null = null;
  private isPlaying = false;
  private volume = 0.55;
  private ambientElapsed = 0;
  private lastTickTime = 0;
  private chordIndex = 0;
  private arpeggioStep = 0;
  private listeners = new Set<(snap: MusicSnapshot) => void>();
  private progressTimer: number | null = null;

  subscribe(listener: (snap: MusicSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  getSnapshot(): MusicSnapshot {
    if (this.mode === 'custom' && this.customAudio) {
      return {
        isPlaying: this.isPlaying,
        volume: this.volume,
        currentTime: this.customAudio.currentTime || 0,
        duration: Number.isFinite(this.customAudio.duration) ? this.customAudio.duration : 0,
        mode: this.mode,
        trackTitle: this.trackTitle,
        isSavedLocally: this.isSavedLocally,
        hasSavedTrack: this.hasSavedTrack,
        hasConfiguredTrack: Boolean(this.configuredUrl),
        savedTrackTitle: this.savedTrackTitle,
        statusNotice: this.statusNotice,
      };
    }

    return {
      isPlaying: this.isPlaying,
      volume: this.volume,
      currentTime: this.ambientElapsed % AMBIENT_LOOP_SECONDS,
      duration: AMBIENT_LOOP_SECONDS,
      mode: this.mode,
      trackTitle: this.trackTitle,
      isSavedLocally: false,
      hasSavedTrack: this.hasSavedTrack,
      hasConfiguredTrack: Boolean(this.configuredUrl),
      savedTrackTitle: this.savedTrackTitle,
      statusNotice: this.statusNotice,
    };
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playSoftNote(freq: number, duration: number, gainPeak: number, type: OscillatorType = 'sine'): void {
    if (!this.ctx || !this.masterGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const oscHarm = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    oscHarm.type = 'triangle';
    oscHarm.frequency.setValueAtTime(freq * 2, now);

    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.14;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    oscHarm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    oscHarm.start(now);
    osc.stop(now + duration + 0.06);
    oscHarm.stop(now + duration + 0.06);
  }

  private playWarmPad(freqs: number[], duration: number): void {
    if (!this.ctx || !this.masterGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? -1 : 1) * 4, now);

      filter.type = 'lowpass';
      filter.frequency.value = 680;

      const peak = idx === 0 ? 0.09 : 0.032;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 1.4);
      env.gain.linearRampToValueAtTime(peak * 0.72, now + duration - 1.2);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    });
  }

  private startAmbientLoop(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {
        /* ignore browser gesture restrictions */
      });
    }

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume * 0.45, now + 1.2);

    this.stopAmbientScheduler();

    const triggerStep = () => {
      if (!this.isPlaying || this.mode !== 'ambient') return;
      const chord = CHORD_SEQUENCE[this.chordIndex % CHORD_SEQUENCE.length];

      if (this.arpeggioStep === 0) {
        this.playWarmPad([chord.bass, chord.notes[0], chord.notes[2]], 7.8);
      }

      const noteOrder = [0, 2, 4, 5, 3, 4, 2, 1];
      const idx = noteOrder[this.arpeggioStep % noteOrder.length];
      const freq = chord.notes[idx] ?? chord.notes[0];
      const velocity = this.arpeggioStep % 4 === 0 ? 0.11 : 0.068;

      this.playSoftNote(freq, 3.6, velocity, 'sine');
      if (this.arpeggioStep === 3 || this.arpeggioStep === 6) {
        this.playSoftNote(freq * 2, 2.4, 0.025, 'sine');
      }

      this.arpeggioStep += 1;
      if (this.arpeggioStep >= 8) {
        this.arpeggioStep = 0;
        this.chordIndex = (this.chordIndex + 1) % CHORD_SEQUENCE.length;
      }
    };

    triggerStep();
    this.schedulerId = window.setInterval(triggerStep, 960);
    this.lastTickTime = performance.now();
    this.startProgressTicker();
  }

  private stopAmbientScheduler(): void {
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
  }

  private startProgressTicker(): void {
    if (this.progressTimer !== null) return;
    this.progressTimer = window.setInterval(() => {
      if (!this.isPlaying) return;
      if (this.mode === 'ambient') {
        const now = performance.now();
        this.ambientElapsed += (now - this.lastTickTime) / 1000;
        this.lastTickTime = now;
      }
      this.emit();
    }, 250);
  }

  private stopProgressTicker(): void {
    if (this.progressTimer !== null) {
      window.clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }

  async play(): Promise<void> {
    if (this.restorePromise) {
      await this.restorePromise;
    }
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (this.mode === 'custom' && this.customAudio) {
      this.customAudio.volume = this.volume;
      try {
        await this.customAudio.play();
      } catch {
        this.isPlaying = false;
        this.emit();
        return;
      }
      this.startProgressTicker();
    } else {
      this.startAmbientLoop();
    }

    this.emit();
  }

  pause(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.mode === 'custom' && this.customAudio) {
      this.customAudio.pause();
    } else {
      this.stopAmbientScheduler();
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      }
    }

    this.stopProgressTicker();
    this.emit();
  }

  toggle(): void {
    if (this.isPlaying) {
      this.pause();
    } else {
      void this.play();
    }
  }

  setVolume(value: number): void {
    const clamped = Math.max(0, Math.min(1, value));
    this.volume = clamped;

    if (this.customAudio) {
      this.customAudio.volume = clamped;
    }
    if (this.ctx && this.masterGain && this.isPlaying && this.mode === 'ambient') {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(clamped * 0.45, now + 0.08);
    }
    this.emit();
  }

  seek(timeSeconds: number): void {
    if (this.mode === 'custom' && this.customAudio && Number.isFinite(this.customAudio.duration)) {
      this.customAudio.currentTime = Math.max(0, Math.min(this.customAudio.duration, timeSeconds));
    } else {
      this.ambientElapsed = Math.max(0, timeSeconds);
      this.chordIndex = Math.floor((this.ambientElapsed / AMBIENT_LOOP_SECONDS) * CHORD_SEQUENCE.length) % CHORD_SEQUENCE.length;
    }
    this.emit();
  }

  private attachCustomBlob(blob: Blob, title: string, activate: boolean): void {
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
    }
    this.customObjectUrl = URL.createObjectURL(blob);

    if (this.customAudio) {
      this.customAudio.pause();
    }

    const audio = new Audio(this.customObjectUrl);
    audio.loop = true;
    audio.volume = this.volume;
    audio.addEventListener('loadedmetadata', () => this.emit());
    audio.addEventListener('timeupdate', () => this.emit());

    this.customAudio = audio;
    this.hasSavedTrack = true;
    this.savedTrackTitle = title;

    if (activate) {
      this.stopAmbientScheduler();
      this.mode = 'custom';
      this.trackTitle = title;
      this.isSavedLocally = true;
    }
  }

  restoreSavedSong(): Promise<void> {
    if (this.restorePromise) return this.restorePromise;
    this.restorePromise = (async () => {
      const record = await loadSavedAudioFile();
      if (!record) return;
      const preferredMode = getSavedAudioMode();
      this.attachCustomBlob(record.blob, record.title, preferredMode === 'custom');
      this.emit();
    })();
    return this.restorePromise;
  }

  async loadCustomFile(file: File): Promise<void> {
    const cleanTitle = file.name.replace(/\.[^/.]+$/, '');
    this.attachCustomBlob(file, cleanTitle, true);
    this.isPlaying = false;

    const saved = await saveAudioFile(file, cleanTitle);
    this.isSavedLocally = saved;
    this.hasSavedTrack = saved;
    this.statusNotice = saved
      ? 'Saved in this browser — stays after refresh.'
      : 'Playing for this session (browser storage unavailable).';

    await this.play();
    this.emit();
  }

  async useSavedSong(): Promise<void> {
    if (!this.hasSavedTrack || !this.customAudio) {
      await this.restoreSavedSong();
    }
    if (!this.customAudio) return;

    this.stopAmbientScheduler();
    this.mode = 'custom';
    this.trackTitle = this.savedTrackTitle || 'Saved Song';
    this.isSavedLocally = true;
    this.statusNotice = '';
    setSavedAudioMode('custom');

    if (this.isPlaying) {
      this.isPlaying = false;
      await this.play();
    } else {
      this.emit();
    }
  }

  async removeSavedSong(): Promise<void> {
    await clearSavedAudioFile();
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio = null;
    }
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
      this.customObjectUrl = null;
    }
    this.hasSavedTrack = false;
    this.savedTrackTitle = '';
    this.isSavedLocally = false;

    if (this.configuredUrl) {
      const wasPlaying = this.isPlaying;
      await this.useConfiguredUrl(this.configuredUrl, this.configuredTitle);
      this.statusNotice = 'Reverted to default song.';
      if (wasPlaying) {
        await this.play();
      } else {
        this.emit();
      }
      return;
    }

    this.statusNotice = 'Saved song removed.';
    this.mode = 'ambient';
    this.trackTitle = 'Midnight Nocturne (Built-in)';
    if (this.isPlaying) {
      this.startAmbientLoop();
    }
    this.emit();
  }

  async useConfiguredUrl(url: string, title = 'Dedicated Song'): Promise<void> {
    const trimmed = url.trim();
    if (!trimmed) return;

    this.configuredUrl = trimmed;
    this.configuredTitle = title.trim() || 'Dedicated Song';

    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
      this.customObjectUrl = null;
    }

    const audio = new Audio(trimmed);
    audio.preload = 'auto';
    audio.loop = true;
    audio.volume = this.volume;
    audio.addEventListener('loadedmetadata', () => this.emit());
    audio.addEventListener('timeupdate', () => this.emit());

    this.stopAmbientScheduler();
    this.customAudio = audio;
    this.mode = 'custom';
    this.trackTitle = this.configuredTitle;
    this.isSavedLocally = false;
    this.hasSavedTrack = false;
    this.statusNotice = '';
    this.isPlaying = false;
    this.emit();
  }

  async useConfiguredSong(): Promise<void> {
    if (!this.configuredUrl) return;
    const wasPlaying = this.isPlaying;
    await this.useConfiguredUrl(this.configuredUrl, this.configuredTitle);
    if (wasPlaying) {
      await this.play();
    }
  }

  switchToAmbient(): void {
    if (this.customAudio) {
      this.customAudio.pause();
    }
    this.mode = 'ambient';
    this.trackTitle = 'Midnight Nocturne (Built-in)';
    this.statusNotice = '';
    setSavedAudioMode('ambient');
    if (this.isPlaying) {
      this.startAmbientLoop();
    }
    this.emit();
  }
}

export const audioEngine = new MidnightAudioEngine();
