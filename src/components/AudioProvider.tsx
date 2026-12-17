"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import { audioTracks, type AudioTrack } from "@/data/artist";

type AudioFrameListener = (bars: number[], energy: number) => void;

interface AudioContextValue {
  tracks: AudioTrack[];
  currentTrack: AudioTrack;
  isPlaying: boolean;
  isMuted: boolean;
  awaitingGesture: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  hasInteracted: boolean;
  isPlayerMinimized: boolean;
  playTrack: (trackId?: string) => void;
  togglePlay: () => void;
  stopPlayback: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekTo: (seconds: number) => void;
  toggleMute: () => void;
  setVolume: (val: number) => void;
  setPlayerMinimized: (val: boolean) => void;
  getAudioEnergy: () => number;
  subscribeAudioFrame: (listener: AudioFrameListener) => () => void;
}

const AudioPlayerContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [currentTrackId, setCurrentTrackId] = useState<string>(audioTracks[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);
  const [volume, setVolumeState] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [measuredDuration, setMeasuredDuration] = useState<number>(
    audioTracks[0].durationSeconds
  );
  const [hasInteracted, setHasInteracted] = useState(true);
  const [isPlayerMinimized, setPlayerMinimized] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const webAudioRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaSourceConnectedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const userStoppedRef = useRef(false);
  const lastReportedSecRef = useRef(-1);

  const audioEnergyRef = useRef(0);
  const frameListenersRef = useRef<Set<AudioFrameListener>>(new Set());

  const currentTrack = useMemo(
    () => audioTracks.find((t) => t.id === currentTrackId) ?? audioTracks[0],
    [currentTrackId]
  );

  const ensureAudioElement = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioElRef.current) {
      const el = new Audio();
      el.preload = "auto";
      el.crossOrigin = "anonymous";
      audioElRef.current = el;
    }
    return audioElRef.current;
  }, []);

  const connectAnalyser = useCallback((el: HTMLAudioElement) => {
    if (typeof window === "undefined" || mediaSourceConnectedRef.current) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(el);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.8;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      webAudioRef.current = ctx;
      analyserRef.current = analyser;
      mediaSourceConnectedRef.current = true;
    } catch {
      // Fallback: native HTMLAudioElement playback still continues
    }
  }, []);

  // Attempt automatic playback on website open; fallback cleanly to first interaction
  useEffect(() => {
    const el = ensureAudioElement();
    if (!el) return;

    const targetUrl = new URL(audioTracks[0].audioSrc, window.location.origin).href;
    if (el.src !== targetUrl) {
      el.src = audioTracks[0].audioSrc;
    }
    el.volume = isMuted ? 0 : volume;
    el.muted = isMuted;

    let cancelled = false;

    const tryAutoplay = () => {
      if (cancelled || userStoppedRef.current) return;
      connectAnalyser(el);
      if (webAudioRef.current?.state === "suspended") {
        void webAudioRef.current.resume();
      }
      el.play()
        .then(() => {
          if (cancelled || userStoppedRef.current) {
            el.pause();
            return;
          }
          setAwaitingGesture(false);
          setIsPlaying(true);
        })
        .catch(() => {
          if (cancelled || userStoppedRef.current) return;
          setIsPlaying(false);
          setAwaitingGesture(true);
        });
    };

    tryAutoplay();

    const onFirstGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-audio-stop-control]")) {
        return;
      }
      if (!userStoppedRef.current) {
        tryAutoplay();
      }
      cleanupGestureListeners();
    };

    const cleanupGestureListeners = () => {
      window.removeEventListener("pointerdown", onFirstGesture, true);
      window.removeEventListener("keydown", onFirstGesture, true);
      window.removeEventListener("touchstart", onFirstGesture, true);
    };

    window.addEventListener("pointerdown", onFirstGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener("keydown", onFirstGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener("touchstart", onFirstGesture, {
      capture: true,
      passive: true,
    });

    return () => {
      cancelled = true;
      cleanupGestureListeners();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Attach audio element event listeners (throttled to whole-second updates to avoid React re-render jank)
  useEffect(() => {
    const el = ensureAudioElement();
    if (!el) return;

    const onTimeUpdate = () => {
      if (!Number.isNaN(el.currentTime)) {
        const wholeSec = Math.floor(el.currentTime);
        if (wholeSec !== lastReportedSecRef.current) {
          lastReportedSecRef.current = wholeSec;
          setCurrentTime(wholeSec);
        }
      }
    };
    const onLoadedMeta = () => {
      if (
        !Number.isNaN(el.duration) &&
        Number.isFinite(el.duration) &&
        el.duration > 0
      ) {
        setMeasuredDuration(el.duration);
      }
    };
    const onEnded = () => {
      const idx = audioTracks.findIndex((t) => t.id === currentTrackId);
      const next = audioTracks[(idx + 1) % audioTracks.length];
      lastReportedSecRef.current = -1;
      setCurrentTrackId(next.id);
      setCurrentTime(0);
      setIsPlaying(true);
    };

    el.addEventListener("timeupdate", onTimeUpdate);
    el.addEventListener("loadedmetadata", onLoadedMeta);
    el.addEventListener("ended", onEnded);

    return () => {
      el.removeEventListener("timeupdate", onTimeUpdate);
      el.removeEventListener("loadedmetadata", onLoadedMeta);
      el.removeEventListener("ended", onEnded);
    };
  }, [currentTrackId, ensureAudioElement]);

  // Sync track source, volume, mute, and play/pause
  useEffect(() => {
    const el = ensureAudioElement();
    if (!el) return;

    const targetUrl = new URL(currentTrack.audioSrc, window.location.origin).href;
    if (el.src !== targetUrl) {
      el.src = currentTrack.audioSrc;
      setMeasuredDuration(currentTrack.durationSeconds);
      lastReportedSecRef.current = 0;
      setCurrentTime(0);
    }

    el.volume = isMuted ? 0 : volume;
    el.muted = isMuted;

    if (isPlaying) {
      connectAnalyser(el);
      if (webAudioRef.current?.state === "suspended") {
        void webAudioRef.current.resume();
      }
      void el.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      el.pause();
    }
  }, [
    connectAnalyser,
    currentTrack,
    ensureAudioElement,
    isMuted,
    isPlaying,
    volume,
  ]);

  // Zero-re-render spectrum & energy update loop (~30fps via subscriber refs)
  useEffect(() => {
    if (!isPlaying) {
      audioEnergyRef.current = 0;
      const idleBars = Array.from({ length: 18 }, () => 0.16);
      frameListenersRef.current.forEach((cb) => cb(idleBars, 0));
      return;
    }

    let lastTick = 0;
    const buffer = analyserRef.current
      ? new Uint8Array(analyserRef.current.frequencyBinCount)
      : null;

    const updateSpectrum = (now: number) => {
      if (now - lastTick >= 33) {
        lastTick = now;
        let bars: number[];
        let energy: number;

        if (analyserRef.current && buffer) {
          analyserRef.current.getByteFrequencyData(buffer);
          bars = Array.from({ length: 18 }, (_, i) => {
            const val = buffer[i % buffer.length] / 255;
            return Math.max(0.16, Math.min(1, val * 1.4));
          });
          energy = bars.reduce((sum, v) => sum + v, 0) / bars.length;
        } else {
          const t = now / 240;
          bars = Array.from(
            { length: 18 },
            (_, i) => 0.24 + 0.48 * Math.abs(Math.sin(t + i * 0.55))
          );
          energy = 0.45;
        }

        audioEnergyRef.current = energy;
        frameListenersRef.current.forEach((cb) => cb(bars, energy));
      }

      rafRef.current = window.requestAnimationFrame(updateSpectrum);
    };

    rafRef.current = window.requestAnimationFrame(updateSpectrum);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      if (webAudioRef.current) {
        void webAudioRef.current.close();
      }
    };
  }, []);

  const playTrack = useCallback(
    (trackId?: string) => {
      userStoppedRef.current = false;
      setAwaitingGesture(false);
      setHasInteracted(true);
      setPlayerMinimized(false);
      if (trackId && trackId !== currentTrackId) {
        lastReportedSecRef.current = 0;
        setCurrentTrackId(trackId);
        setCurrentTime(0);
        setIsPlaying(true);
      } else if (trackId && trackId === currentTrackId) {
        setIsPlaying((prev) => !prev);
      } else {
        setIsPlaying(true);
      }
    },
    [currentTrackId]
  );

  const togglePlay = useCallback(() => {
    setHasInteracted(true);
    setPlayerMinimized(false);
    setAwaitingGesture(false);
    setIsPlaying((prev) => {
      const next = !prev;
      userStoppedRef.current = !next;
      return next;
    });
  }, []);

  const stopPlayback = useCallback(() => {
    userStoppedRef.current = true;
    setAwaitingGesture(false);
    setIsPlaying(false);
    lastReportedSecRef.current = 0;
    setCurrentTime(0);
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
  }, []);

  const nextTrack = useCallback(() => {
    userStoppedRef.current = false;
    setAwaitingGesture(false);
    setHasInteracted(true);
    lastReportedSecRef.current = 0;
    const idx = audioTracks.findIndex((t) => t.id === currentTrackId);
    const next = audioTracks[(idx + 1) % audioTracks.length];
    setCurrentTrackId(next.id);
    setCurrentTime(0);
    setIsPlaying(true);
  }, [currentTrackId]);

  const prevTrack = useCallback(() => {
    userStoppedRef.current = false;
    setAwaitingGesture(false);
    setHasInteracted(true);
    lastReportedSecRef.current = 0;
    const idx = audioTracks.findIndex((t) => t.id === currentTrackId);
    const prev = audioTracks[(idx - 1 + audioTracks.length) % audioTracks.length];
    setCurrentTrackId(prev.id);
    setCurrentTime(0);
    setIsPlaying(true);
  }, [currentTrackId]);

  const seekTo = useCallback(
    (seconds: number) => {
      const clamped = Math.max(0, Math.min(measuredDuration, seconds));
      lastReportedSecRef.current = Math.floor(clamped);
      setCurrentTime(clamped);
      if (audioElRef.current) {
        audioElRef.current.currentTime = clamped;
      }
    },
    [measuredDuration]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback(
    (val: number) => {
      const clamped = Math.max(0, Math.min(1, val));
      setVolumeState(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
      }
    },
    [isMuted]
  );

  const getAudioEnergy = useCallback(() => audioEnergyRef.current, []);

  const subscribeAudioFrame = useCallback((listener: AudioFrameListener) => {
    frameListenersRef.current.add(listener);
    return () => {
      frameListenersRef.current.delete(listener);
    };
  }, []);

  const value = useMemo<AudioContextValue>(
    () => ({
      tracks: audioTracks,
      currentTrack,
      isPlaying,
      isMuted,
      awaitingGesture,
      currentTime,
      duration: measuredDuration,
      volume,
      hasInteracted,
      isPlayerMinimized,
      playTrack,
      togglePlay,
      stopPlayback,
      nextTrack,
      prevTrack,
      seekTo,
      toggleMute,
      setVolume,
      setPlayerMinimized,
      getAudioEnergy,
      subscribeAudioFrame,
    }),
    [
      currentTrack,
      isPlaying,
      isMuted,
      awaitingGesture,
      currentTime,
      measuredDuration,
      volume,
      hasInteracted,
      isPlayerMinimized,
      playTrack,
      togglePlay,
      stopPlayback,
      nextTrack,
      prevTrack,
      seekTo,
      toggleMute,
      setVolume,
      getAudioEnergy,
      subscribeAudioFrame,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <AudioPlayerContext.Provider value={value}>
        {children}
      </AudioPlayerContext.Provider>
    </MotionConfig>
  );
}

export function useAudioPlayer() {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) {
    throw new Error("useAudioPlayer must be used within AudioProvider");
  }
  return ctx;
}
