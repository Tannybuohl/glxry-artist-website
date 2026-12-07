import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ArrowUpRight,
  Music2,
} from 'lucide-react';
import { useAudioPlayer } from '../context/AudioPlayerContext';
import type { ResolvedTrack } from '../data/artist';

gsap.registerPlugin(ScrollTrigger);

interface TrackPlayerCardProps {
  track: ResolvedTrack;
  index?: number;
  variant?: 'mahogany' | 'pine';
  enableScrollPlay?: boolean;
  showVelvetStats?: boolean;
}

function formatTime(seconds: number | null | undefined): string {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function TrackPlayerCard({
  track,
  index,
  variant = 'mahogany',
  enableScrollPlay = true,
  showVelvetStats = false,
}: TrackPlayerCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const {
    activeTrack,
    isPlaying,
    isMutedAutoplay,
    isBuffering,
    currentTime,
    duration,
    playTrack,
    toggleTrack,
    unmute,
    seek,
  } = useAudioPlayer();

  const isThisTrack = activeTrack?.id === track.id;
  const isThisPlaying = isThisTrack && isPlaying;
  const isThisBuffering = isThisTrack && isBuffering;

  useEffect(() => {
    const el = cardRef.current;
    if (!el || !enableScrollPlay) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 56%',
      end: 'bottom 44%',
      onEnter: () => {
        void playTrack(track, { fromScroll: true });
      },
      onEnterBack: () => {
        void playTrack(track, { fromScroll: true });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [enableScrollPlay, playTrack, track]);

  const effectiveDuration =
    isThisTrack && duration > 0 ? duration : track.durationSeconds ?? 0;
  const progressPercent =
    isThisTrack && effectiveDuration > 0
      ? Math.min(100, (currentTime / effectiveDuration) * 100)
      : 0;

  const surfaceClasses =
    variant === 'pine'
      ? isThisTrack
        ? 'bg-[#174130] border-[#FFF8F6]/40'
        : 'bg-[#123325] border-[#FFF8F6]/18 hover:border-[#FFF8F6]/32'
      : isThisTrack
        ? 'bg-[#56170D] border-[#FFF8F6]/40'
        : 'bg-[#4A1209] border-[#FFF8F6]/15 hover:border-[#FFF8F6]/30';

  return (
    <article
      ref={cardRef}
      data-track-id={track.id}
      className={`group border p-4 sm:p-5 transition-colors duration-150 ${surfaceClasses}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
        {/* Real BandLab Cover + Direct Play/Pause Overlay Control */}
        <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-[#2B0904] border border-[#FFF8F6]/15">
          {!imgFailed ? (
            <img
              src={track.coverUrl}
              alt={`${track.displayTitle} cover art`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#2B0904] text-[#FFF8F6]/60">
              <Music2 className="h-6 w-6" aria-hidden="true" />
            </div>
          )}
        </div>

        {/* Track Title, Unboxed Metadata & Inline BandLab Audio Controls */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                {typeof index === 'number' && (
                  <span className="font-mono-meta text-xs text-[#FFF8F6]/50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                )}
                <h3 className="font-display text-2xl font-medium leading-tight text-[#FFF8F6] truncate">
                  {track.displayTitle}
                </h3>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#FFF8F6]/68">
                <span>GLXRY</span>
                {track.featuredArtist && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>feat. {track.featuredArtist}</span>
                  </>
                )}
                {showVelvetStats && track.durationLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-meta">{track.durationLabel}</span>
                  </>
                )}
                {showVelvetStats && typeof track.plays === 'number' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-meta">{track.plays} plays</span>
                  </>
                )}
              </div>
            </div>

            <a
              href={track.bandlabTrackUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${track.displayTitle} on BandLab`}
              className="inline-flex items-center gap-1 text-xs text-[#FFF8F6]/75 hover:text-[#FFF8F6] transition-colors whitespace-nowrap shrink-0"
            >
              <span>BandLab</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Inline Audio Controls */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void toggleTrack(track)}
              aria-label={
                isThisPlaying
                  ? `Pause ${track.displayTitle}`
                  : `Play ${track.displayTitle}`
              }
              className="inline-flex min-h-[42px] min-w-[104px] items-center justify-center gap-2 bg-[#FFF8F6] px-4 py-2 text-xs font-medium text-[#400F07] transition-colors duration-150 hover:bg-[#FFF8F6]/90 whitespace-nowrap shrink-0"
            >
              {isThisPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{isThisBuffering ? 'Loading' : 'Play'}</span>
                </>
              )}
            </button>

            {/* Scrubber & Time */}
            <div className="flex min-w-[160px] flex-1 items-center gap-2.5">
              <span className="font-mono-meta text-xs text-[#FFF8F6]/65 w-10 shrink-0">
                {isThisTrack ? formatTime(currentTime) : '0:00'}
              </span>
              <input
                type="range"
                min={0}
                max={effectiveDuration || 100}
                step={0.5}
                value={isThisTrack ? currentTime : 0}
                onChange={(e) => {
                  if (!isThisTrack) {
                    void playTrack(track);
                  }
                  seek(Number(e.target.value));
                }}
                aria-label={`Seek ${track.displayTitle}`}
                className="h-1.5 w-full cursor-pointer accent-[#FFF8F6] bg-[#FFF8F6]/20"
                style={{
                  background: `linear-gradient(to right, #FFF8F6 ${progressPercent}%, rgba(255,248,246,0.2) ${progressPercent}%)`,
                }}
              />
              <span className="font-mono-meta text-xs text-[#FFF8F6]/65 w-10 text-right shrink-0">
                {track.durationLabel ?? formatTime(effectiveDuration)}
              </span>
            </div>
          </div>

          {/* Clear Now Playing / Muted Autoplay Status Row */}
          {isThisTrack && (
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#FFF8F6]/12 pt-2 text-xs">
              <span className="font-mono-meta text-[#FFF8F6]">
                {isThisPlaying
                  ? isMutedAutoplay
                    ? 'Now playing · Muted for autoplay'
                    : 'Now playing'
                  : isThisBuffering
                    ? 'Connecting to BandLab audio...'
                    : 'Paused'}
              </span>

              {isMutedAutoplay && (
                <button
                  type="button"
                  onClick={unmute}
                  className="inline-flex items-center gap-1.5 border border-[#FFF8F6]/35 px-2.5 py-1 text-xs font-medium text-[#FFF8F6] hover:bg-[#FFF8F6]/10 whitespace-nowrap"
                >
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unmute audio</span>
                </button>
              )}

              {!isMutedAutoplay && isThisPlaying && (
                <span className="inline-flex items-center gap-1 text-[#FFF8F6]/70">
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>BandLab Audio</span>
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
