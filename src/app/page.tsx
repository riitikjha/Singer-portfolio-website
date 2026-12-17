"use client";

import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { BioSection } from "@/components/BioSection";
import { MusicSection } from "@/components/MusicSection";
import { PerformancesSection } from "@/components/PerformancesSection";
import { VideoSection } from "@/components/VideoSection";
import { JourneySection } from "@/components/JourneySection";
import { BookingSection } from "@/components/BookingSection";
import { SocialAndFooter } from "@/components/SocialAndFooter";
import { FloatingPlayer } from "@/components/FloatingPlayer";

export default function HomePage() {
  return (
    <main className="relative">
      <HeroSection />
      <BioSection />
      <MusicSection />
      <PerformancesSection />
      <VideoSection />
      <JourneySection />
      <BookingSection />
      <SocialAndFooter />
      <FloatingPlayer />
    </main>
  );
}
