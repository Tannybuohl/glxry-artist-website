import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useAudioPlayer } from '../context/AudioPlayerContext';

export function NowPlayingBar() {
  const {
    activeTrack,
    isPlaying,
    isMutedAutoplay,
    autoScrollEnabled,
    setAutoScrollEnabled,
    toggleTrack,
    unmute,
  } = useAudioPlayer();

  if (!activeTrack) return null;

  return (
    <aside
      aria-label="Audio playback controls"
      className="fixed bottom-3 right-3 left-3 z-30 mx-auto max-w-xl border border-[#FFF8F6]/25 bg-[#2B0904]/95 px-3.5 py-2.5 text-[#FFF8F6] backdrop-blur-md shadow-lg sm:left-auto sm:right-6 sm:w-auto sm:min-w-[380px]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => void toggleTrack(activeTrack)}
            aria-label={isPlaying ? 'Pause active track' : 'Play active track'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-[#FFF8F6] text-[#400F07] transition-colors hover:bg-[#FFF8F6]/90"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            )}
          </button>

          <div className="min-w-0">
            <p className="font-mono-meta text-[11px] text-[#FFF8F6]/65 truncate">
              {isPlaying
                ? isMutedAutoplay
                  ? 'Now playing · Muted'
                  : 'Now playing'
                : 'Paused'}
            </p>
            <p className="font-display text-base font-medium text-[#FFF8F6] truncate">
              {activeTrack.displayTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isMutedAutoplay && (
            <button
              type="button"
              onClick={unmute}
              className="inline-flex min-h-[34px] items-center gap-1 bg-[#FFF8F6] px-2.5 py-1 text-xs font-medium text-[#400F07] whitespace-nowrap"
            >
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unmute</span>
            </button>
          )}

          {!isMutedAutoplay && isPlaying && (
            <Volume2 className="h-4 w-4 text-[#FFF8F6]/70 hidden sm:block" aria-hidden="true" />
          )}

          <button
            type="button"
            onClick={() => setAutoScrollEnabled(!autoScrollEnabled)}
            className="min-h-[34px] border border-[#FFF8F6]/25 px-2.5 py-1 font-mono-meta text-[11px] text-[#FFF8F6]/80 hover:text-[#FFF8F6] whitespace-nowrap"
            title="Toggle automatic playback when scrolling to tracks"
          >
            {autoScrollEnabled ? 'Scroll play: On' : 'Scroll play: Off'}
          </button>
        </div>
      </div>
    </aside>
  );
}
