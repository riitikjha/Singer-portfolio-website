"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { liveGallery, type LiveGalleryItem } from "@/data/artist";

export function PerformancesSection() {
  const [lightboxItem, setLightboxItem] = useState<LiveGalleryItem | null>(
    null
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
      if (e.key === "ArrowRight" && lightboxItem) stepLightbox(1);
      if (e.key === "ArrowLeft" && lightboxItem) stepLightbox(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => {
    document.body.style.overflow = lightboxItem ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxItem]);

  const stepLightbox = (dir: 1 | -1) => {
    if (!lightboxItem) return;
    const idx = liveGallery.findIndex((i) => i.id === lightboxItem.id);
    const nextIdx = (idx + dir + liveGallery.length) % liveGallery.length;
    setLightboxItem(liveGallery[nextIdx]);
  };

  return (
    <section
      id="performances"
      className="relative border-t border-[#D99B52]/15 bg-[#100E0C] py-24 text-[#F5F0E8] sm:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#D99B52]/20 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#D99B52]">
              03 · Live Performances &amp; Stage Gallery
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl">
              Gavaiya Live
            </h2>
          </div>
          <p className="max-w-md font-serif-editorial text-lg italic text-[#9D9589]">
            From intimate monochrome recitals to full-band concert energy—click
            any frame to inspect in full-screen exhibition view.
          </p>
        </div>

        {/* Asymmetric Editorial Masonry Layout */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
          {/* Row 1: Wide Band Haze (7 cols) + Monochrome Encore (5 cols) */}
          <motion.button
            type="button"
            onClick={() => setLightboxItem(liveGallery[0])}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65 }}
            className="group relative overflow-hidden rounded-2xl border border-[#D99B52]/25 bg-[#080706] text-left focus:outline-none md:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={liveGallery[0].imageSrc}
                alt={liveGallery[0].title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/20 to-transparent" />
              <span className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B52]/40 bg-[#080706]/75 text-[#D99B52] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </div>
            <div className="p-6">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D99B52]">
                {liveGallery[0].category}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F5F0E8]">
                {liveGallery[0].title}
              </h3>
              <p className="mt-1.5 text-sm text-[#9D9589]">
                {liveGallery[0].caption}
              </p>
            </div>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => setLightboxItem(liveGallery[1])}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="group relative overflow-hidden rounded-2xl border border-[#D99B52]/25 bg-[#080706] text-left focus:outline-none md:col-span-5"
          >
            <div className="relative aspect-[4/4.2] w-full overflow-hidden">
              <img
                src={liveGallery[1].imageSrc}
                alt={liveGallery[1].title}
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/15 to-transparent" />
              <span className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B52]/40 bg-[#080706]/75 text-[#D99B52] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </div>
            <div className="p-6">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D99B52]">
                {liveGallery[1].category}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F5F0E8]">
                {liveGallery[1].title}
              </h3>
              <p className="mt-1.5 text-sm text-[#9D9589]">
                {liveGallery[1].caption}
              </p>
            </div>
          </motion.button>

          {/* Row 2: 3 Asymmetric Staggered Frames */}
          {liveGallery.slice(2, 5).map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl border border-[#D99B52]/20 bg-[#080706] text-left focus:outline-none md:col-span-4 ${
                idx === 1 ? "md:translate-y-6" : ""
              }`}
            >
              <div className="relative aspect-[4/4.6] w-full overflow-hidden">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-transparent to-transparent" />
                <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#D99B52]/40 bg-[#080706]/75 text-[#D99B52] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="p-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D99B52]">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#F5F0E8]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#9D9589]">{item.caption}</p>
              </div>
            </motion.button>
          ))}

          {/* Row 3: Full-Width Stage Chemistry Feature */}
          <motion.button
            type="button"
            onClick={() => setLightboxItem(liveGallery[5])}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65 }}
            className="group relative overflow-hidden rounded-2xl border border-[#D99B52]/25 bg-[#080706] text-left focus:outline-none md:col-span-12 md:mt-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="relative aspect-[16/10] overflow-hidden md:col-span-7">
                <img
                  src={liveGallery[5].imageSrc}
                  alt={liveGallery[5].title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10 md:col-span-5">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#D99B52]">
                  {liveGallery[5].category}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F0E8] sm:text-3xl">
                  {liveGallery[5].title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9D9589]">
                  {liveGallery[5].caption}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D99B52]">
                  Open Fullscreen <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080706]/95 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <div className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#D99B52]/30 bg-[#12100E] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#D99B52]/15 px-5 py-4">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D99B52]">
                    {lightboxItem.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#F5F0E8]">
                    {lightboxItem.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous image"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D99B52]/30 text-[#EDE7DC] hover:border-[#D99B52]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next image"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D99B52]/30 text-[#EDE7DC] hover:border-[#D99B52]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label="Close lightbox"
                    className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#D99B52]/15 text-[#F5F0E8] hover:bg-[#D99B52] hover:text-[#080706]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative flex max-h-[72vh] items-center justify-center bg-[#080706] p-4">
                <img
                  src={lightboxItem.imageSrc}
                  alt={lightboxItem.title}
                  className="max-h-[66vh] w-auto rounded-xl object-contain"
                />
              </div>

              <div className="border-t border-[#D99B52]/15 px-6 py-3 text-sm text-[#9D9589]">
                {lightboxItem.caption}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
