import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Music, Pause, Play, RotateCcw, Trash2, Upload, Volume2, VolumeX } from 'lucide-react';
import { audioEngine, MusicSnapshot } from '../utils/audioEngine';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function MusicPlayerDock() {
  const [snap, setSnap] = useState<MusicSnapshot>(() => audioEngine.getSnapshot());
  const [expanded, setExpanded] = useState(false);
  const [lastVolume, setLastVolume] = useState(0.55);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return audioEngine.subscribe(setSnap);
  }, []);

  const handleToggleMute = () => {
    if (snap.volume > 0.01) {
      setLastVolume(snap.volume);
      audioEngine.setVolume(0);
    } else {
      audioEngine.setVolume(lastVolume || 0.55);
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    void audioEngine.loadCustomFile(file);
    e.target.value = '';
  };

  const progressMax = snap.duration > 0 ? snap.duration : 64;

  return (
    <div className="fixed safe-bottom-dock left-1/2 -translate-x-1/2 z-30 w-[min(94vw,540px)] pointer-events-auto">
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileUpload}
        className="hidden"
        aria-label="Upload background music file"
      />

      <div className="glass-panel rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 transition-all duration-300">
        {/* Compact primary row */}
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => audioEngine.toggle()}
              aria-label={snap.isPlaying ? 'Pause music' : 'Play music'}
              className="inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-[#4A1029]/85 border border-[#D6B477]/45 text-[#FFF5EB] hover:border-[#D6B477] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477]"
            >
              {snap.isPlaying ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5 translate-x-[1px]" />
              )}
            </button>

            {/* Animated equalizer bars */}
            <div className="hidden sm:flex items-end gap-[3px] h-4 w-5 shrink-0" aria-hidden="true">
              {[0.65, 1.0, 0.55, 0.85].map((h, i) => (
                <span
                  key={i}
                  className={`w-[3px] rounded-full bg-[#D6B477] origin-bottom transition-transform duration-300 ${
                    snap.isPlaying ? 'eq-bar-active' : 'opacity-40'
                  }`}
                  style={{
                    height: `${Math.round(h * 14)}px`,
                    animationDuration: `${0.75 + i * 0.18}s`,
                    animationDelay: `${i * 0.12}s`,
                    transform: snap.isPlaying ? undefined : 'scaleY(0.32)',
                  }}
                />
              ))}
            </div>

            <div className="min-w-0">
              <p className="text-xs sm:text-[13px] font-medium text-[#FFF5EB] truncate">
                {snap.trackTitle}
              </p>
              <p className="text-[11px] text-[#C8B9AE]/80 tabular-nums truncate">
                <span>{formatTime(snap.currentTime)} / {formatTime(progressMax)}</span>
                {snap.mode === 'custom' && snap.isSavedLocally && (
                  <>
                    <span className="mx-1.5 text-[#D6B477]/50" aria-hidden="true">·</span>
                    <span className="text-[#D6B477]/90">Saved</span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={snap.volume > 0 ? 'Mute music' : 'Unmute music'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#C8B9AE] hover:text-[#FFF5EB] hover:bg-[#FFF5EB]/8 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477]"
            >
              {snap.volume <= 0.01 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-label={expanded ? 'Collapse audio controls' : 'Expand audio controls'}
              aria-expanded={expanded}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#C8B9AE] hover:text-[#FFF5EB] hover:bg-[#FFF5EB]/8 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B477]"
            >
              {expanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronUp className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Expanded seek, volume, and custom upload controls */}
        {expanded && (
          <div className="mt-3 pt-3 border-t border-[#D6B477]/14 space-y-3 max-h-[45dvh] overflow-y-auto">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="text-[11px] text-[#C8B9AE] w-8 sm:w-9 tabular-nums shrink-0">
                {formatTime(snap.currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={progressMax}
                step={0.5}
                value={Math.min(snap.currentTime, progressMax)}
                onChange={(e) => audioEngine.seek(Number(e.target.value))}
                aria-label="Seek music progress"
                className="midnight-slider flex-1 min-w-0"
              />
              <span className="text-[11px] text-[#C8B9AE] w-8 sm:w-9 text-right tabular-nums shrink-0">
                {formatTime(progressMax)}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2.5 flex-1 min-w-[140px]">
                <span className="text-[11px] text-[#C8B9AE] shrink-0">Volume</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={snap.volume}
                  onChange={(e) => audioEngine.setVolume(Number(e.target.value))}
                  aria-label="Music volume"
                  className="midnight-slider flex-1 sm:max-w-[120px]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {snap.mode === 'custom' && (
                  <button
                    type="button"
                    onClick={() => audioEngine.switchToAmbient()}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FFF5EB]/18 min-h-[34px] px-3 py-1.5 text-[11px] text-[#C8B9AE] hover:text-[#FFF5EB] hover:border-[#D6B477]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Built-in Piano
                  </button>
                )}

                {snap.mode === 'ambient' && snap.hasSavedTrack && (
                  <button
                    type="button"
                    onClick={() => void audioEngine.useSavedSong()}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D98AAB]/45 bg-[#4A1029]/55 min-h-[34px] px-3 py-1.5 text-[11px] text-[#FFF5EB] hover:border-[#D6B477] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Music className="w-3 h-3 text-[#D6B477]" />
                    Saved Song
                  </button>
                )}

                {snap.mode === 'ambient' && !snap.hasSavedTrack && snap.hasConfiguredTrack && (
                  <button
                    type="button"
                    onClick={() => void audioEngine.useConfiguredSong()}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D98AAB]/45 bg-[#4A1029]/55 min-h-[34px] px-3 py-1.5 text-[11px] text-[#FFF5EB] hover:border-[#D6B477] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Music className="w-3 h-3 text-[#D6B477]" />
                    Default Song
                  </button>
                )}

                {snap.mode === 'custom' && snap.hasSavedTrack && (
                  <button
                    type="button"
                    onClick={() => void audioEngine.removeSavedSong()}
                    aria-label="Remove saved song"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FFF5EB]/16 min-h-[34px] px-2.5 py-1.5 text-[11px] text-[#C8B9AE] hover:text-[#FFF5EB] hover:border-[#D98AAB]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D6B477]/40 bg-[#211A3A]/70 min-h-[34px] px-3 py-1.5 text-[11px] font-medium text-[#FFF5EB] hover:border-[#D6B477] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Upload className="w-3 h-3 text-[#D6B477]" />
                  {snap.hasSavedTrack || snap.hasConfiguredTrack ? 'Change Song' : 'Upload Song'}
                </button>
              </div>
            </div>

            {snap.statusNotice && (
              <p className="text-[11px] text-[#D6B477]/90 leading-snug">
                {snap.statusNotice}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
