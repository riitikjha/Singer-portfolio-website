"use client";

import React from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { artistProfile } from "@/data/artist";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6z" />
    </svg>
  );
}

export function SocialAndFooter() {
  const channels = [
    {
      name: "Instagram",
      handle: `@${artistProfile.instagramHandle}`,
      note: "Live clips, tour moments & studio reels",
      href: artistProfile.instagramUrl,
      icon: InstagramIcon,
      external: true,
    },
    {
      name: "YouTube",
      handle: "Kill Dil — Live Session",
      note: "Watch official live performance film",
      href: artistProfile.youtubeUrl,
      icon: YoutubeIcon,
      external: true,
    },
    {
      name: "WhatsApp",
      handle: artistProfile.phoneDisplay,
      note: "Instant live event & concert bookings",
      href: artistProfile.whatsappUrl,
      icon: MessageCircle,
      external: true,
    },
    {
      name: "Email",
      handle: artistProfile.email,
      note: "Management, press & collaborations",
      href: `mailto:${artistProfile.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <footer
      id="connect"
      className="relative border-t border-[#D99B52]/20 bg-[#080706] pt-24 pb-28 text-[#F5F0E8] sm:pt-32"
    >
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        {/* Section H: Social Presence */}
        <div className="mb-20">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#D99B52]">
                07 · Social Presence &amp; Direct Connect
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                Connect with Gavaiya
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#9D9589]">
              Follow live tour updates, concert clips, and reach management
              directly.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#D99B52]/25 bg-[#D99B52]/25 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.name}
                  href={ch.href}
                  target={ch.external ? "_blank" : undefined}
                  rel={ch.external ? "noopener noreferrer" : undefined}
                  className="group flex flex-col justify-between bg-[#080706] p-7 transition-colors hover:bg-[#12100E]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D99B52]">
                      <Icon className="h-4 w-4" />
                      {ch.name}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#9D9589] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D99B52]" />
                  </div>

                  <div className="mt-9">
                    <p className="break-all font-display text-lg font-bold text-[#F5F0E8] sm:break-normal">
                      {ch.handle}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9D9589]">
                      {ch.note}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Section I: Final Cinematic Footer */}
        <div className="border-t border-[#D99B52]/20 pt-16">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-display text-[clamp(2.5rem,7.2vw,6.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-[#F5F0E8]">
                {artistProfile.heroHeadline}
              </p>
              <p className="mt-4 max-w-xl font-serif-editorial text-xl italic text-[#EDE7DC] sm:text-2xl">
                “{artistProfile.heroStatement}”
              </p>
              <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#9D9589]">
                {artistProfile.legalName} · {artistProfile.roleLine}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#booking"
                className="rounded-full bg-[#D99B52] px-7 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#080706] transition-colors hover:bg-[#ECC084]"
              >
                Book Gavaiya Live
              </a>
              <a
                href={artistProfile.phoneHref}
                className="rounded-full border border-[#D99B52]/35 px-6 py-3.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#EDE7DC] transition-colors hover:border-[#D99B52]"
              >
                {artistProfile.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#D99B52]/15 pt-6 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#9D9589] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {artistProfile.stageName} (
              {artistProfile.legalName}). All rights reserved.
            </p>
            <p>{artistProfile.email}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
