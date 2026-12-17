"use client";

import React from "react";
import { motion } from "framer-motion";
import { artistProfile } from "@/data/artist";

export function BioSection() {
  return (
    <section
      id="identity"
      className="relative bg-[#EDE7DC] py-24 text-[#0E0C0A] sm:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        {/* Exhibition Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#0E0C0A]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#7C2323]">
              01 · Artist Introduction
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-[#0E0C0A] sm:text-5xl lg:text-6xl">
              {artistProfile.legalName}
            </h2>
          </div>
          <p className="max-w-md font-serif-editorial text-xl italic text-[#4F473E]">
            “{artistProfile.quote}”
          </p>
        </div>

        {/* Sticky Monochrome Editorial Portrait + Story Chapters */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Monochrome Portrait */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-2xl border border-[#0E0C0A]/15 bg-[#E2DACB] p-3 shadow-[0_28px_70px_rgba(14,12,10,0.12)]"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-xl">
                  <img
                    src={artistProfile.bioPortraitMonochrome}
                    alt={`${artistProfile.stageName} (${artistProfile.legalName}) live concert portrait`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 pb-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#574E44]">
                  <span>{artistProfile.stageName} · Live Vocals</span>
                  <span>Hindustan Ke Hunarbaaz Winner</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="flex flex-col justify-between gap-12 lg:col-span-7">
            <div className="space-y-9">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65 }}
                className="font-serif-editorial text-2xl leading-relaxed text-[#0E0C0A] sm:text-3xl"
              >
                {artistProfile.bioParagraphs[0]}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="text-base leading-relaxed text-[#3E3730] sm:text-lg"
              >
                {artistProfile.bioParagraphs[1]}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.14 }}
                className="text-base leading-relaxed text-[#3E3730] sm:text-lg"
              >
                {artistProfile.bioParagraphs[2]}
              </motion.p>
            </div>

            {/* Verified Accolades & Repertoire Strip */}
            <div className="grid grid-cols-1 gap-6 border-t border-[#0E0C0A]/15 pt-10 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#0E0C0A]/15 bg-[#E2DACB]/70 p-6">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#7C2323]">
                  Verified Honors
                </p>
                <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#0E0C0A]">
                  <li>• Winner — Hindustan Ke Hunarbaaz</li>
                  <li>• Three-Time National-Level Winner</li>
                  <li>• Founder &amp; Frontman — Gavaiya Live</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#0E0C0A]/15 bg-[#E2DACB]/70 p-6">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#7C2323]">
                  Live Repertoire
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {artistProfile.repertoirePillars.map((pillar) => (
                    <span
                      key={pillar}
                      className="rounded-full border border-[#0E0C0A]/20 bg-[#EDE7DC] px-3.5 py-1.5 text-xs font-medium text-[#0E0C0A]"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
