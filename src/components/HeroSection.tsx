"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Disc3, Pause, Play } from "lucide-react";
import { artistProfile } from "@/data/artist";
import { useAudioPlayer } from "./AudioProvider";
import { StageAtmosphere3D } from "./StageAtmosphere3D";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const { isPlaying, currentTrack, playTrack, frequencyData } = useAudioPlayer();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Movie-title entrance choreography
      gsap.from(".hero-stagger", {
        y: 34,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Scroll-driven layered parallax
      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (backdropRef.current) {
        gsap.to(backdropRef.current, {
          scale: 1.08,
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#080706] pt-24 pb-14 sm:pt-28 lg:pt-24"
    >
      {/* Atmospheric Concert Stage Backdrop */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
      >
        <img
          src={artistProfile.heroStageBackdrop}
          alt=""
          className="h-full w-full object-cover object-center filter saturate-75 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080706] via-[#080706]/85 to-[#080706]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-transparent to-[#080706]/75" />
      </div>

      {/* Three.js Interactive Audio-Reactive Particle Atmosphere */}
      <StageAtmosphere3D />

      {/* Main Editorial Exhibition Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1480px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Title Sequence Column */}
        <div className="flex flex-col lg:col-span-7">
          <div className="hero-stagger mb-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D99B52]/40 bg-[#12100E]/90 px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#D99B52]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99B52]" />
              {artistProfile.roleLine}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9D9589]">
              Hindustan Ke Hunarbaaz Winner
            </span>
          </div>

          <h1
            ref={titleRef}
            className="hero-stagger font-display text-[clamp(2.55rem,6.5vw,6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-[#F5F0E8]"
          >
            {artistProfile.heroHeadline}
          </h1>

          <p className="hero-stagger mt-4 font-mono-tech text-xs uppercase tracking-[0.24em] text-[#D99B52] sm:text-sm">
            {artistProfile.heroSubheadline}
          </p>

          <p className="hero-stagger mt-6 max-w-xl font-serif-editorial text-2xl italic leading-snug text-[#EDE7DC] sm:text-3xl">
            “{artistProfile.heroStatement}”
          </p>

          <p className="hero-stagger mt-4 max-w-lg text-sm leading-relaxed text-[#9D9589] sm:text-base">
            {artistProfile.heroIntro}
          </p>

          {/* 3 Master Prompt CTAs: Explore Artist, Listen to Music, Event Booking */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => playTrack(currentTrack.id)}
              className="group inline-flex items-center gap-3 rounded-full bg-[#D99B52] px-7 py-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#080706] transition-all hover:bg-[#ECC084]"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="ml-0.5 h-4 w-4" />
              )}
              <span>{isPlaying ? "Pause Audio" : "Listen to Music"}</span>
            </button>

            <a
              href="#identity"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D99B52]/40 bg-[#12100E]/80 px-6 py-4 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F5F0E8] transition-colors hover:border-[#D99B52] hover:bg-[#1C1814]"
            >
              <span>Explore the Artist</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#D99B52]" />
            </a>

            <a
              href="#booking"
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F0E8]/20 px-6 py-4 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#EDE7DC] transition-colors hover:border-[#D99B52] hover:text-[#D99B52]"
            >
              <span>Event Booking</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Verified Recognition Strip */}
          <div className="hero-stagger mt-11 grid max-w-2xl grid-cols-1 gap-5 border-t border-[#D99B52]/20 pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9D9589]">
                Title Honor
              </p>
              <p className="mt-1 text-xs font-medium text-[#F5F0E8]">
                Winner · Hindustan Ke Hunarbaaz
              </p>
            </div>
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9D9589]">
                National Stage
              </p>
              <p className="mt-1 text-xs font-medium text-[#F5F0E8]">
                3× National-Level Winner
              </p>
            </div>
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9D9589]">
                Live Experience
              </p>
              <p className="mt-1 text-xs font-medium text-[#F5F0E8]">
                Gavaiya Live Collective
              </p>
            </div>
          </div>
        </div>

        {/* Right Layered Portrait Stage */}
        <div
          ref={portraitRef}
          className="hero-stagger relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none"
        >
          {/* Floating Acoustic Badge anchored at upper-right outside soundcheck bar */}
          <button
            type="button"
            onClick={() => playTrack(currentTrack.id)}
            aria-label="Toggle stage audio preview"
            className="absolute top-6 right-4 z-20 hidden items-center gap-2 rounded-full border border-[#D99B52]/45 bg-[#080706]/90 px-4 py-2 shadow-xl backdrop-blur-md transition-transform hover:scale-105 sm:flex lg:-right-3"
          >
            <Disc3
              className={`h-4 w-4 text-[#D99B52] ${
                isPlaying ? "animate-vinyl-spin" : ""
              }`}
            />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#F5F0E8]">
              {isPlaying ? "Audio Live" : "3 Vocal Tracks"}
            </span>
          </button>

          <div className="relative overflow-hidden rounded-t-[200px] rounded-b-2xl border border-[#D99B52]/35 bg-[#12100E] shadow-[0_36px_100px_rgba(0,0,0,0.85)]">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <img
                src={artistProfile.heroPrimaryPhoto}
                alt="Gavaiya (Siddhant Suryavanshi) performing in golden backlight"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/15 to-transparent"
              />
            </div>

            {/* Bottom Audio Deck Trigger */}
            <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[#D99B52]/20 bg-[#12100E]/95 px-5 py-4 backdrop-blur-md">
              <button
                type="button"
                onClick={() => playTrack(currentTrack.id)}
                className="flex min-w-0 items-center gap-3.5 text-left focus:outline-none"
                aria-label={isPlaying ? "Pause vocal track" : "Play vocal track"}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D99B52] text-[#080706] transition-transform hover:scale-105">
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D99B52]">
                    {isPlaying ? "Now Playing" : "Featured Audio"}
                  </p>
                  <p className="truncate text-sm font-medium text-[#F5F0E8]">
                    {currentTrack.title}
                  </p>
                </div>
              </button>

              <div className="flex h-7 shrink-0 items-end gap-[3px]" aria-hidden="true">
                {frequencyData.slice(0, 8).map((val, idx) => (
                  <span
                    key={idx}
                    className="w-[3px] rounded-full bg-[#D99B52] transition-all duration-100"
                    style={{
                      height: `${Math.max(18, Math.round(val * 100))}%`,
                      opacity: isPlaying ? 0.95 : 0.3,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
