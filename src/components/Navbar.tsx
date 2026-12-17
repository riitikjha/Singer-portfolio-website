"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { artistProfile } from "@/data/artist";
import { useAudioPlayer } from "./AudioProvider";

const navItems = [
  { id: "identity", num: "01", label: "The Artist", href: "#identity" },
  { id: "music", num: "02", label: "Music", href: "#music" },
  { id: "performances", num: "03", label: "Stage", href: "#performances" },
  { id: "videos", num: "04", label: "Film", href: "#videos" },
  { id: "journey", num: "05", label: "Journey", href: "#journey" },
  { id: "booking", num: "06", label: "Book Live", href: "#booking" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const { isPlaying, currentTrack, togglePlay, isMuted, toggleMute } =
    useAudioPlayer();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...navItems.map((n) => n.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#D99B52]/20 bg-[#080706]/85 backdrop-blur-lg"
            : "bg-gradient-to-b from-[#080706]/80 via-[#080706]/30 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1480px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          {/* Brand Monogram + Quick Audio Pill */}
          <div className="flex items-center gap-4">
            <a
              href="#hero"
              className="group flex items-center gap-3 text-[#F5F0E8] focus:outline-none"
              aria-label="Gavaiya — Back to top"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D99B52]/50 font-display text-sm font-bold text-[#D99B52] transition-colors group-hover:bg-[#D99B52] group-hover:text-[#080706]">
                {artistProfile.monogram}
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-[0.26em]">
                {artistProfile.stageName}
              </span>
            </a>

            <button
              type="button"
              onClick={togglePlay}
              data-audio-stop-control
              className="hidden items-center gap-2 rounded-full border border-[#D99B52]/25 bg-[#12100E]/85 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9D9589] transition-colors hover:border-[#D99B52]/65 hover:text-[#F5F0E8] xl:flex"
              aria-label={isPlaying ? "Pause audio" : "Play Gavaiya audio"}
            >
              {isPlaying ? (
                <Pause className="h-3 w-3 text-[#D99B52]" />
              ) : (
                <Play className="h-3 w-3 text-[#D99B52]" />
              )}
              <span className="max-w-[155px] truncate">
                {isPlaying ? currentTrack.title : "Listen · Gavaiya"}
              </span>
            </button>
          </div>

          {/* Center Desktop Navigation with Active Section Indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-baseline gap-1.5 py-1 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-[#F5F0E8]"
                      : "text-[#9D9589] hover:text-[#F5F0E8]"
                  }`}
                >
                  <span
                    className={`font-mono-tech text-[10px] transition-colors ${
                      isActive
                        ? "text-[#D99B52]"
                        : "text-[#D99B52]/60 group-hover:text-[#D99B52]"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#D99B52]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleMute}
              data-audio-stop-control
              aria-label={isMuted ? "Unmute audio" : "Mute audio"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D99B52]/25 text-[#9D9589] transition-colors hover:border-[#D99B52]/65 hover:text-[#F5F0E8]"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4 text-[#7C2323]" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#D99B52]" />
              )}
            </button>

            <a
              href="#booking"
              className="hidden rounded-full bg-[#D99B52] px-5 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#080706] transition-all hover:bg-[#ECC084] sm:inline-flex"
            >
              Enquire
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D99B52]/35 text-[#F5F0E8] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX }}
          className="h-[1.5px] w-full origin-left bg-gradient-to-r from-[#7C2323] via-[#D99B52] to-[#ECC084]"
        />
      </header>

      {/* Mobile Fullscreen Exhibition Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#080706]/98 px-6 py-7 backdrop-blur-xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b border-[#D99B52]/20 pb-4">
              <div>
                <p className="font-display text-base font-bold uppercase tracking-[0.22em] text-[#F5F0E8]">
                  {artistProfile.stageName}
                </p>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9D9589]">
                  {artistProfile.legalName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B52]/35 text-[#F5F0E8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-4 py-6">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                  className="flex items-baseline gap-4 border-b border-[#D99B52]/12 pb-3"
                >
                  <span className="font-mono-tech text-xs text-[#D99B52]">
                    {item.num}
                  </span>
                  <span className="font-display text-3xl font-bold uppercase tracking-tight text-[#F5F0E8]">
                    {item.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 border-t border-[#D99B52]/20 pt-5">
              <button
                type="button"
                onClick={togglePlay}
                className="flex w-full items-center justify-between rounded-full border border-[#D99B52]/35 bg-[#12100E] px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F5F0E8]"
              >
                <span className="truncate">
                  {isPlaying
                    ? `Playing: ${currentTrack.title}`
                    : `Listen: ${currentTrack.title}`}
                </span>
                {isPlaying ? (
                  <Pause className="h-4 w-4 text-[#D99B52]" />
                ) : (
                  <Play className="h-4 w-4 text-[#D99B52]" />
                )}
              </button>
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-[#D99B52] px-5 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#080706]"
              >
                Book Gavaiya Live
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
