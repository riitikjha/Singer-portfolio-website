"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { artistProfile, audioTracks } from "@/data/artist";
import { useAudioPlayer } from "./AudioProvider";

function formatSeconds(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function MusicSection() {
  const {
    currentTrack,
    isPlaying,
    isMuted,
    currentTime,
    duration,
    volume,
    frequencyData,
    playTrack,
    nextTrack,
    prevTrack,
    seekTo,
    toggleMute,
    setVolume,
  } = useAudioPlayer();

  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="music"
      className="relative bg-[#080706] py-24 text-[#F5F0E8] sm:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#D99B52]/20 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#D99B52]">
              02 · Music &amp; Vocal Recordings
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl">
              The Listening Room
            </h2>
          </div>
          <p className="max-w-md font-serif-editorial text-lg italic text-[#9D9589]">
            Listen directly to Gavaiya’s original vocal sessions—rendered with
            live acoustic spectrum feedback and lossless transport controls.
          </p>
        </div>

        {/* Interactive Turntable Pedestal + Track Exhibition */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Vinyl Deck & Custom Player */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#D99B52]/25 bg-[#12100E] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.7)] sm:p-8 lg:sticky lg:top-28">
              <div className="relative mx-auto flex max-w-[330px] items-center justify-center py-3">
                {/* Spinning Vinyl Record */}
                <div
                  aria-hidden="true"
                  className={`absolute right-0 aspect-square h-[76%] rounded-full border border-[#D99B52]/35 bg-[radial-gradient(circle_at_center,#D99B52_0%,#D99B52_11%,#1b1815_12%,#070605_40%,#191613_58%,#070605_80%,#191613_100%)] shadow-2xl transition-transform duration-700 ${
                    isPlaying
                      ? "translate-x-8 animate-vinyl-spin sm:translate-x-10"
                      : "translate-x-4 animate-vinyl-paused"
                  }`}
                >
                  <div className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-[#080706]" />
                </div>

                {/* Track Artwork */}
                <motion.div
                  key={currentTrack.id}
                  initial={{ opacity: 0.6, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="relative z-10 aspect-square w-[82%] overflow-hidden rounded-xl border border-[#D99B52]/35 bg-[#080706] shadow-2xl"
                >
                  <img
                    src={currentTrack.artwork}
                    alt={currentTrack.title}
                    className="h-full w-full object-cover object-top"
                  />
                </motion.div>
              </div>

              {/* Active Track Metadata */}
              <div className="mt-6 border-t border-[#D99B52]/15 pt-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D99B52]">
                  {currentTrack.format} · {currentTrack.mood}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F5F0E8]">
                  {currentTrack.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9D9589]">
                  {currentTrack.notes}
                </p>

                {/* Live Spectrum Visualizer */}
                <div
                  className="mt-5 flex h-10 items-end gap-1 rounded-xl border border-[#D99B52]/15 bg-[#080706]/80 px-3 py-2"
                  aria-hidden="true"
                >
                  {frequencyData.map((val, idx) => (
                    <span
                      key={idx}
                      className="flex-1 rounded-full bg-gradient-to-t from-[#7C2323] via-[#D99B52] to-[#ECC084] transition-all duration-100"
                      style={{
                        height: `${Math.max(12, Math.round(val * 100))}%`,
                        opacity: isPlaying ? 0.95 : 0.25,
                      }}
                    />
                  ))}
                </div>

                {/* Seek Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#9D9589]">
                    <span>{formatSeconds(currentTime)}</span>
                    <span>{formatSeconds(duration)}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={duration}
                    step={0.5}
                    value={currentTime}
                    onChange={(e) => seekTo(Number(e.target.value))}
                    aria-label="Seek track position"
                    className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#26211C] accent-[#D99B52]"
                    style={{
                      background: `linear-gradient(to right, #D99B52 ${progressPct}%, #26211C ${progressPct}%)`,
                    }}
                  />
                </div>

                {/* Transport & Volume */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevTrack}
                      aria-label="Previous track"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B52]/25 text-[#EDE7DC] transition-colors hover:border-[#D99B52] hover:text-[#D99B52]"
                    >
                      <SkipBack className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => playTrack(currentTrack.id)}
                      aria-label={isPlaying ? "Pause audio" : "Play audio"}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D99B52] text-[#080706] transition-transform hover:scale-105"
                    >
                      {isPlaying ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="ml-0.5 h-5 w-5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={nextTrack}
                      aria-label="Next track"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B52]/25 text-[#EDE7DC] transition-colors hover:border-[#D99B52] hover:text-[#D99B52]"
                    >
                      <SkipForward className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Volume Control */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute" : "Mute"}
                      className="text-[#9D9589] hover:text-[#D99B52]"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4 text-[#7C2323]" />
                      ) : (
                        <Volume2 className="h-4 w-4 text-[#D99B52]" />
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      aria-label="Volume"
                      className="h-1 w-20 cursor-pointer accent-[#D99B52]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Large Editorial Track Rows + Official Channel Links */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="divide-y divide-[#D99B52]/15 border-y border-[#D99B52]/15">
              {audioTracks.map((track) => {
                const isSelected = currentTrack.id === track.id;
                const isThisPlaying = isSelected && isPlaying;

                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => playTrack(track.id)}
                    className={`group flex w-full flex-col gap-4 px-4 py-7 text-left transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-6 ${
                      isSelected
                        ? "bg-[#12100E]"
                        : "hover:bg-[#12100E]/60"
                    }`}
                  >
                    <div className="flex items-center gap-5 sm:gap-7">
                      <span className="font-mono-tech text-sm text-[#D99B52]">
                        {track.indexLabel}
                      </span>

                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#D99B52]/30">
                        <img
                          src={track.artwork}
                          alt={track.title}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        <span
                          className={`absolute inset-0 flex items-center justify-center bg-[#080706]/65 transition-opacity ${
                            isThisPlaying
                              ? "opacity-100"
                              : "opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          {isThisPlaying ? (
                            <Pause className="h-5 w-5 text-[#D99B52]" />
                          ) : (
                            <Play className="ml-0.5 h-5 w-5 text-[#F5F0E8]" />
                          )}
                        </span>
                      </div>

                      <div>
                        <h3
                          className={`font-display text-xl font-bold sm:text-2xl ${
                            isSelected ? "text-[#D99B52]" : "text-[#F5F0E8]"
                          }`}
                        >
                          {track.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#9D9589]">
                          {track.subtitle}
                        </p>
                        <span className="mt-2 inline-block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#D99B52]/80">
                          {track.mood}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 pl-10 sm:flex-col sm:items-end sm:pl-0">
                      <span className="font-mono-tech text-xs text-[#EDE7DC]">
                        {track.duration}
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9D9589] group-hover:text-[#D99B52]">
                        {isThisPlaying ? "Playing Now" : "Play Track"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Official YouTube Live Session Feature Link */}
            <a
              href={artistProfile.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-5 rounded-3xl border border-[#D99B52]/25 bg-[#12100E] p-6 transition-colors hover:border-[#D99B52]/65 sm:flex-row sm:items-center sm:p-8"
            >
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#D99B52]">
                  Watch Full Live Session
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F5F0E8]">
                  Kill Dil by Gavaiya — Live on YouTube
                </h3>
                <p className="mt-1.5 text-sm text-[#9D9589]">
                  Experience Gavaiya Live in full concert formation with drums,
                  bass, keys, and live vocals.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D99B52] px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#080706] transition-transform group-hover:scale-105">
                Watch Video <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
