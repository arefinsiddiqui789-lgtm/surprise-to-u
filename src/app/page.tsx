"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import HeroSection from "@/components/birthday/HeroSection";
import BirthdayMessage from "@/components/birthday/BirthdayMessage";
import MemoriesGallery from "@/components/birthday/MemoriesGallery";
import ArtistsCorner from "@/components/birthday/ArtistsCorner";
import CakeCutting from "@/components/birthday/CakeCutting";
import BirthdaySurprise from "@/components/birthday/BirthdaySurprise";
import FinalSection from "@/components/birthday/FinalSection";
import { FloatingHearts } from "@/components/birthday/decorations";

// Load intro without SSR so it always starts at 3 on the client
const CountdownIntro = dynamic(
  () => import("@/components/birthday/CountdownIntro"),
  { ssr: false }
);

export default function Home() {
  // Whether the intro has finished and the hero should reveal
  const [revealed, setRevealed] = useState(false);

  const handleReveal = useCallback(() => {
    // Small delay so the overlay's fade-out starts before the hero animates in
    setTimeout(() => setRevealed(true), 150);
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#fff8f3] text-rose-900">
      {/* Countdown intro overlay (3, 2, 1, then symbols burst) */}
      <CountdownIntro onReveal={handleReveal} />

      {/* Floating hearts background (decorative, fixed) */}
      <FloatingHearts />

      {/* Page sections */}
      <HeroSection revealed={revealed} />
      <BirthdayMessage />
      <MemoriesGallery />
      <ArtistsCorner />
      <CakeCutting />
      <BirthdaySurprise />
      <FinalSection />
    </main>
  );
}
