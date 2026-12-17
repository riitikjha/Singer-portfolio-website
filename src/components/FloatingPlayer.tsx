"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useAudioPlayer } from "./AudioProvider";

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function FloatingPlayer() {
  const {
    currentTrack,
    isPlaying,
    isMuted,
    awaitingGesture,
    currentTime,
    duration,
    hasInteracted,
    isPlayerMinimized,
    togglePlay,
    stopPlayback,
    nextTrack,
    prevTrack,
    seekTo,
    toggleMute,
    setPlayerMinimized,
  } = useAudioPlayer();

  if (!hasInteracted) return null;

  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <AnimatePresence>
      <motion.aside
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        aria-label="Persistent music player"
        className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-2xl sm:left-auto sm:right-6 sm:w-auto"
      >
        {isPlayerMinimized ? (
          <div className="ml-auto flex w-fit items-center gap-2 rounded-full border border-[#D99B52]/40 bg-[#12100E]/95 px-3 py-2 shadow-2xl backdrop-blur-lg">
            <button
              type="button"
              onClick={togglePlay}
              data-audio-stop-control
              aria-label={isPlaying ? "Pause audio" : "Play audio"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D99B52] text-[#080706]"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={stopPlayback}
              data-audio-stop-control
              aria-label="Stop song"
              title="Stop song"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D99B52]/30 text-[#EDE7DC] hover:border-[#D99B52] hover:text-[#D99B52]"
            >
              <Square className="h-3 w-3 fill-current" />
            </button>
            <span className="max-w-[140px] truncate font-mono-tech text-[11px] text-[#F5F0E8]">
              {currentTrack.title}
            </span>
            <button
              type="button"
              onClick={() => setPlayerMinimized(false)}
              data-audio-stop-control
              aria-label="Expand music player"
              className="flex h-7 w-7 items-center justify-center rounded-full text-[#9D9589] hover:text-[#F5F0E8]"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#D99B52]/35 bg-[#12100E]/95 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:min-w-[490px] sm:px-4 sm:py-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={currentTrack.artwork}
                  alt={currentTrack.title}
                  className="h-11 w-11 shrink-0 rounded-lg border border-[#D99B52]/35 object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-[#F5F0E8]">
                    {currentTrack.title}
                  </p>
                  <p className="truncate font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#D99B52]">
                    {awaitingGesture
                      ? "Click anywhere to play · or Stop"
                      : `Gavaiya · ${formatTime(currentTime)} / ${formatTime(duration)}`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={prevTrack}
                  data-audio-stop-control
                  aria-label="Previous track"
                  className="hidden h-8 w-8 items-center justify-center rounded-full text-[#9D9589] hover:text-[#F5F0E8] sm:flex"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  data-audio-stop-control
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D99B52] text-[#080706] transition-transform hover:scale-105"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={stopPlayback}
                  data-audio-stop-control
                  aria-label="Stop song"
                  title="Stop song"
                  className="flex h-9 items-center gap-1.5 rounded-full border border-[#D99B52]/35 px-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#EDE7DC] transition-colors hover:border-[#D99B52] hover:bg-[#D99B52]/15 hover:text-[#D99B52]"
                >
                  <Square className="h-3 w-3 fill-current" />
                  <span>Stop</span>
                </button>
                <button
                  type="button"
                  onClick={nextTrack}
                  data-audio-stop-control
                  aria-label="Next track"
                  className="hidden h-8 w-8 items-center justify-center rounded-full text-[#9D9589] hover:text-[#F5F0E8] sm:flex"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  data-audio-stop-control
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#9D9589] hover:text-[#F5F0E8]"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4 text-[#7C2323]" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-[#D99B52]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setPlayerMinimized(true)}
                  data-audio-stop-control
                  aria-label="Minimize music player"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#9D9589] hover:text-[#F5F0E8]"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={duration}
              step={0.5}
              value={currentTime}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Seek track"
              className="mt-2.5 h-1 w-full cursor-pointer appearance-none rounded-full bg-[#26211C] accent-[#D99B52]"
              style={{
                background: `linear-gradient(to right, #D99B52 ${progressPct}%, #26211C ${progressPct}%)`,
              }}
            />
          </div>
        )}
      </motion.aside>
    </AnimatePresence>
  );
}
