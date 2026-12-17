"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { featuredVideo } from "@/data/artist";

export function VideoSection() {
  return (
    <section
      id="videos"
      className="relative overflow-hidden bg-[#080706] py-24 text-[#F5F0E8] sm:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#D99B52]/20 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#D99B52]">
              04 · Video Experience
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl">
              Live Film Showcase
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#9D9589] sm:text-base">
            {featuredVideo.description}
          </p>
        </div>

        {/* Clickable Official YouTube Thumbnail Card -> Redirects directly to Video Link */}
        <motion.a
          href={featuredVideo.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
          aria-label={`Watch ${featuredVideo.title} on YouTube`}
          className="group relative block overflow-hidden rounded-3xl border border-[#D99B52]/35 bg-[#12100E] shadow-[0_36px_110px_rgba(0,0,0,0.8)]"
        >
          <div className="relative aspect-video w-full overflow-hidden">
            <img
              src={featuredVideo.thumbnailSrc}
              alt={`${featuredVideo.title} — YouTube performance thumbnail`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />

            {/* Subtle film vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080706]/95 via-[#080706]/15 to-transparent transition-opacity duration-500 group-hover:opacity-80" />

            {/* Center Play Disc */}
            <span className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#D99B52]/60 bg-[#080706]/80 text-[#D99B52] shadow-2xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D99B52] group-hover:text-[#080706] sm:h-24 sm:w-24">
              <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8" />
            </span>

            {/* Bottom Caption Strip */}
            <div className="absolute right-0 bottom-0 left-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-10">
              <div>
                <span className="mb-2 inline-block rounded-full border border-[#D99B52]/45 bg-[#080706]/80 px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D99B52] backdrop-blur-md">
                  {featuredVideo.tag}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#F5F0E8] sm:text-4xl">
                  {featuredVideo.title}
                </h3>
                <p className="mt-1.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#EDE7DC]/80">
                  {featuredVideo.creditLine}
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#D99B52] px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#080706]">
                Watch on YouTube <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  );
}
