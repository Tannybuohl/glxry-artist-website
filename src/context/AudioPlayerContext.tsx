import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { ResolvedTrack } from '../data/artist';

interface PlayOptions {
  fromScroll?: boolean;
}

interface AudioPlayerContextValue {
  activeTrack: ResolvedTrack | null;
  isPlaying: boolean;
  isMutedAutoplay: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  autoScrollEnabled: boolean;
  hasUserInteracted: boolean;
  setAutoScrollEnabled: (enabled: boolean) => void;
  playTrack: (track: ResolvedTrack, options?: PlayOptions) => Promise<void>;
  toggleTrack: (track: ResolvedTrack) => Promise<void>;
  pauseCurrent: () => void;
  unmute: () => void;
  seek: (timeSeconds: number) => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeTrackRef = useRef<ResolvedTrack | null>(null);
  const hasInteractedRef = useRef(false);
  const lastManualPlayAtRef = useRef(0);
  const scrollTimerRef = useRef<number | null>(null);

  const [activeTrack, setActiveTrack] = useState<ResolvedTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMutedAutoplay, setIsMutedAutoplay] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [autoScrollEnabled, setAutoScrollEnabled] = useState(true);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);

  // Create persistent single HTMLAudioElement for exclusive playback without crossOrigin CORS block
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onWaiting = () => setIsBuffering(true);
    const onCanPlay = () => setIsBuffering(false);
    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const onError = () => {
      setIsBuffering(false);
      setIsPlaying(false);
    };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.src = '';
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, []);

  // Track first real user interaction so muted autoplay can unmute smoothly
  useEffect(() => {
    const markInteracted = () => {
      if (hasInteractedRef.current) return;
      hasInteractedRef.current = true;
      setHasUserInteracted(true);
      const audio = audioRef.current;
      if (audio && audio.muted) {
        audio.muted = false;
        setIsMutedAutoplay(false);
      }
    };

    window.addEventListener('pointerdown', markInteracted, { passive: true });
    window.addEventListener('keydown', markInteracted, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', markInteracted);
      window.removeEventListener('keydown', markInteracted);
    };
  }, []);

  const executePlay = useCallback(
    async (track: ResolvedTrack, fromScroll: boolean) => {
      const audio = audioRef.current;
      if (!audio || !track.audioUrl) return;

      const isSameTrack = activeTrackRef.current?.id === track.id;
      if (isSameTrack && !audio.paused) {
        return;
      }

      if (!isSameTrack) {
        audio.pause();
        audio.src = track.audioUrl;
        audio.currentTime = 0;
        setCurrentTime(0);
        setDuration(track.durationSeconds || 0);
        activeTrackRef.current = track;
        setActiveTrack(track);
      }

      setIsBuffering(true);

      if (!fromScroll) {
        hasInteractedRef.current = true;
        setHasUserInteracted(true);
        audio.muted = false;
        setIsMutedAutoplay(false);
      } else if (!hasInteractedRef.current) {
        audio.muted = true;
        setIsMutedAutoplay(true);
      } else {
        audio.muted = false;
        setIsMutedAutoplay(false);
      }

      try {
        await audio.play();
        setIsBuffering(false);
      } catch {
        try {
          audio.muted = true;
          setIsMutedAutoplay(true);
          await audio.play();
          setIsBuffering(false);
        } catch {
          setIsBuffering(false);
          setIsPlaying(false);
        }
      }
    },
    []
  );

  const playTrack = useCallback(
    async (track: ResolvedTrack, options?: PlayOptions) => {
      const fromScroll = Boolean(options?.fromScroll);

      if (fromScroll) {
        if (!autoScrollEnabled) return;
        if (Date.now() - lastManualPlayAtRef.current < 1600) return;

        if (scrollTimerRef.current) {
          window.clearTimeout(scrollTimerRef.current);
        }
        scrollTimerRef.current = window.setTimeout(() => {
          void executePlay(track, true);
        }, 160);
        return;
      }

      lastManualPlayAtRef.current = Date.now();
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
      await executePlay(track, false);
    },
    [autoScrollEnabled, executePlay]
  );

  const toggleTrack = useCallback(
    async (track: ResolvedTrack) => {
      const audio = audioRef.current;
      if (!audio) return;

      lastManualPlayAtRef.current = Date.now();
      hasInteractedRef.current = true;
      setHasUserInteracted(true);

      if (activeTrackRef.current?.id === track.id) {
        if (audio.paused) {
          audio.muted = false;
          setIsMutedAutoplay(false);
          try {
            await audio.play();
          } catch {
            // ignore
          }
        } else if (audio.muted) {
          audio.muted = false;
          setIsMutedAutoplay(false);
        } else {
          audio.pause();
        }
        return;
      }

      await executePlay(track, false);
    },
    [executePlay]
  );

  const pauseCurrent = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    lastManualPlayAtRef.current = Date.now();
    audio.pause();
  }, []);

  const unmute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    hasInteractedRef.current = true;
    setHasUserInteracted(true);
    audio.muted = false;
    setIsMutedAutoplay(false);
    if (audio.paused) {
      void audio.play().catch(() => {});
    }
  }, []);

  const seek = useCallback((timeSeconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(timeSeconds)) return;
    audio.currentTime = timeSeconds;
    setCurrentTime(timeSeconds);
  }, []);

  return (
    <AudioPlayerContext.Provider
      value={{
        activeTrack,
        isPlaying,
        isMutedAutoplay,
        isBuffering,
        currentTime,
        duration,
        autoScrollEnabled,
        hasUserInteracted,
        setAutoScrollEnabled,
        playTrack,
        toggleTrack,
        pauseCurrent,
        unmute,
        seek,
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
}

export function useAudioPlayer() {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) {
    throw new Error('useAudioPlayer must be used inside AudioPlayerProvider');
  }
  return ctx;
}
