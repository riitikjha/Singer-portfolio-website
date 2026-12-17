"use client";

import React, { useEffect, useRef } from "react";
import { useAudioPlayer } from "./AudioProvider";

export function AudioSpectrumBars({
  barCount = 8,
  heightClass = "h-7",
  barWidthClass = "w-[3px]",
  className = "",
}: {
  barCount?: number;
  heightClass?: string;
  barWidthClass?: string;
  className?: string;
}) {
  const { isPlaying, subscribeAudioFrame } = useAudioPlayer();
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const applyBars = (bars: number[]) => {
      for (let i = 0; i < barCount; i++) {
        const el = barRefs.current[i];
        if (!el) continue;
        const val = bars[i % bars.length] ?? 0.14;
        const scale = Math.max(0.16, Math.min(1, val));
        el.style.transform = `scaleY(${scale.toFixed(3)})`;
      }
    };

    if (!isPlaying) {
      applyBars(Array.from({ length: barCount }, () => 0.16));
      return;
    }

    const unsubscribe = subscribeAudioFrame((bars) => {
      applyBars(bars);
    });
    return unsubscribe;
  }, [barCount, isPlaying, subscribeAudioFrame]);

  return (
    <div
      className={`flex items-end gap-[3px] ${heightClass} ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: barCount }).map((_, idx) => (
        <span
          key={idx}
          ref={(el) => {
            barRefs.current[idx] = el;
          }}
          className={`${barWidthClass} h-full origin-bottom rounded-full bg-gradient-to-t from-[#7C2323] via-[#D99B52] to-[#ECC084] transition-opacity duration-200`}
          style={{
            transform: "scaleY(0.16)",
            opacity: isPlaying ? 0.95 : 0.28,
            willChange: isPlaying ? "transform" : "auto",
          }}
        />
      ))}
    </div>
  );
}
