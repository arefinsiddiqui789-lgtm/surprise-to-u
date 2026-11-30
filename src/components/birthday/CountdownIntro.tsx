"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeartSVG, SparkleSVG, BowSVG, LilySVG } from "./decorations";

type Phase = "count" | "burst" | "done";

/**
 * Simple intro: 3 → 2 → 1 → symbols animation → website reveals.
 *
 * The countdown is clean (just the numbers on a soft pink backdrop).
 * When "1" finishes, a burst of hearts, sparkles, and confetti explodes
 * outward from center while the overlay fades — perfectly handing off
 * to the website underneath.
 *
 * Calls `onReveal` at the start of the burst phase so the page can
 * coordinate a smooth hero entrance.
 */
export default function CountdownIntro({ onReveal }: { onReveal?: () => void }) {
  const [phase, setPhase] = useState<Phase>("count");
  const [count, setCount] = useState(3);

  // Countdown: 3 → 2 → 1 → burst
  useEffect(() => {
    if (phase !== "count") return;
    const t = setTimeout(() => {
      if (count > 1) {
        setCount((c) => c - 1);
      } else {
        setPhase("burst");
      }
    }, 850);
    return () => clearTimeout(t);
  }, [phase, count]);

  // After burst, fade out
  useEffect(() => {
    if (phase !== "burst") return;
    // Tell the page to start revealing the hero in sync with our fade
    onReveal?.();
    const t = setTimeout(() => setPhase("done"), 1600);
    return () => clearTimeout(t);
  }, [phase, onReveal]);

  // Lock body scroll during intro
  useEffect(() => {
    if (phase === "done") {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        key="intro-overlay"
        exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }}
        transition={{ duration: 1.2, ease: [0.4, 0.0, 0.2, 1] }}
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at center, #ffe5ec 0%, #ffd6e0 45%, #ff8fab 100%)",
        }}
      >
        {/* Decorative drifting lilies (subtle, in corners) */}
        <div className="absolute top-8 left-4 sm:left-12 w-20 sm:w-28 opacity-50 -rotate-12 animate-drift pointer-events-none">
          <LilySVG className="w-full h-auto" primary="#ffd6e0" secondary="#fff" accent="#e63946" />
        </div>
        <div className="absolute bottom-8 right-4 sm:right-12 w-20 sm:w-28 opacity-50 rotate-12 animate-drift-slow pointer-events-none">
          <LilySVG className="w-full h-auto" primary="#ff8fab" secondary="#ffe5ec" accent="#c8113e" />
        </div>
        <div className="absolute top-1/3 right-8 w-14 sm:w-20 opacity-40 rotate-12 animate-sway pointer-events-none">
          <LilySVG className="w-full h-auto" primary="#ffe5ec" secondary="#fff" accent="#ff8fab" />
        </div>
        <div className="absolute bottom-1/3 left-8 w-14 sm:w-20 opacity-40 -rotate-12 animate-sway pointer-events-none">
          <LilySVG className="w-full h-auto" primary="#ffd6e0" secondary="#fff" accent="#e63946" />
        </div>

        {/* Soft floating sparkles in background */}
        <BackgroundSparkles />

        {/* Top bow */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute top-8 left-1/2 -translate-x-1/2 w-14 sm:w-16"
        >
          <BowSVG className="w-full h-auto sticker-shadow animate-wiggle" color="#e63946" />
        </motion.div>

        {/* ---------- COUNTDOWN PHASE (just the number) ---------- */}
        <AnimatePresence mode="wait">
          {phase === "count" && (
            <motion.div
              key={`count-${count}`}
              initial={{ opacity: 0, scale: 0.3, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.6, rotate: 20 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="relative"
            >
              {/* Glow halo behind number */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="absolute inset-0 -m-16 rounded-full bg-white/40 blur-3xl"
              />
              <span className="relative font-title font-bold text-[8rem] sm:text-[12rem] md:text-[16rem] leading-none text-shimmer drop-shadow-[0_8px_30px_rgba(230,57,70,0.4)]">
                {count}
              </span>
            </motion.div>
          )}

          {/* ---------- BURST PHASE (symbols explosion + fade) ---------- */}
          {phase === "burst" && (
            <motion.div
              key="burst"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <SymbolsBurst />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

/* ---------- Symbols explosion (hearts + sparkles + confetti bursting outward) ---------- */
function SymbolsBurst() {
  const pieces = useMemo(() => {
    const colors = ["#e63946", "#ff8fab", "#ffd6e0", "#c8113e", "#ffd9c0", "#e6e0fa", "#d5f5e3", "#fff3b0"];
    return Array.from({ length: 70 }).map((_, i) => {
      // Distribute around a full circle with slight randomness
      const angle = (i / 70) * Math.PI * 2 + Math.random() * 0.3;
      const distance = 180 + Math.random() * 380;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        delay: Math.random() * 0.15,
        duration: 1.2 + Math.random() * 0.8,
        color: colors[i % colors.length],
        size: 8 + Math.random() * 16,
        shape: i % 4,
        rotate: (Math.random() - 0.5) * 720,
      };
    });
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Center flash */}
      <motion.div
        initial={{ opacity: 0.85, scale: 0 }}
        animate={{ opacity: 0, scale: 4 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="absolute w-32 h-32 rounded-full bg-white"
      />

      {/* Center heart pop */}
      <motion.div
        initial={{ opacity: 1, scale: 0 }}
        animate={{ opacity: [1, 1, 0], scale: [0, 1.4, 0.8] }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute"
      >
        <HeartSVG className="w-20 h-20 sm:w-28 sm:h-28" color="#e63946" withSparkle />
      </motion.div>

      {/* Bursting particles */}
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0, rotate: 0 }}
          animate={{
            x: p.x,
            y: p.y,
            opacity: [1, 1, 0],
            scale: [0, 1, 0.4],
            rotate: p.rotate,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "easeOut",
          }}
          className="absolute"
          style={{ width: p.size, height: p.size }}
        >
          {p.shape === 0 && <HeartSVG className="w-full h-full" color={p.color} withSparkle />}
          {p.shape === 1 && (
            <div
              className="w-full h-full rounded-full"
              style={{ backgroundColor: p.color }}
            />
          )}
          {p.shape === 2 && (
            <div
              className="w-full h-full rotate-45"
              style={{ backgroundColor: p.color }}
            />
          )}
          {p.shape === 3 && <SparkleSVG className="w-full h-full" color={p.color} />}
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Soft background sparkles during countdown ---------- */
function BackgroundSparkles() {
  const sparkles = Array.from({ length: 14 });
  const colors = ["#e63946", "#ff8fab", "#ffd6e0", "#c8113e"];
  return (
    <div className="absolute inset-0 pointer-events-none">
      {sparkles.map((_, i) => {
        const left = (i * 7 + 4) % 100;
        const top = (i * 11 + 7) % 100;
        const size = 6 + (i % 3) * 4;
        const delay = (i * 0.3) % 2;
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5], rotate: [0, 180] }}
            transition={{ duration: 2, repeat: Infinity, delay }}
          >
            <SparkleSVG className="w-full h-full" color={colors[i % colors.length]} />
          </motion.div>
        );
      })}
    </div>
  );
}
