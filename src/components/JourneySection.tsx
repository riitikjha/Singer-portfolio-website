"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Mic2, Music2, Sparkles } from "lucide-react";
import { journeyMilestones } from "@/data/artist";

const icons = [Music2, Award, Sparkles, Mic2];

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative border-t border-[#D99B52]/15 bg-[#12100E] py-24 text-[#F5F0E8] sm:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#D99B52]/20 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#D99B52]">
              05 · Artist Journey &amp; Honors
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl">
              Milestones &amp; Voice
            </h2>
          </div>
          <p className="max-w-md font-serif-editorial text-lg italic text-[#9D9589]">
            A journey built on national recognition, disciplined storytelling,
            and the collective live energy of Gavaiya Live.
          </p>
        </div>

        {/* Interactive Documentary Timeline Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {journeyMilestones.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#D99B52]/20 bg-[#080706] p-6 transition-colors hover:border-[#D99B52]/55"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-extrabold text-[#D99B52]">
                      {item.index}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B52]/30 text-[#D99B52] transition-colors group-hover:bg-[#D99B52] group-hover:text-[#080706]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9D9589]">
                    {item.badge}
                  </p>
                  <h3 className="mt-2 font-serif-editorial text-2xl font-medium leading-snug text-[#F5F0E8]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9D9589]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#D99B52]/15 pt-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#EDE7DC]">
                  {item.subtitle}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
