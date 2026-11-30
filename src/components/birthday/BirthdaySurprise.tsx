"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";
import { HeartSVG, SparkleSVG, LilySVG, PaintStrokeSVG, BowSVG } from "./decorations";

type ConfettiPiece = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  size: number;
  shape: "heart" | "circle" | "square" | "star";
};

const CONFETTI_COLORS = [
  "#e63946",
  "#ff8fab",
  "#ffd6e0",
  "#c8113e",
  "#ffd9c0",
  "#e6e0fa",
  "#d5f5e3",
  "#fff3b0",
];

export default function BirthdaySurprise() {
  const [opened, setOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const confetti = useMemo<ConfettiPiece[]>(() => {
    return Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 1.5,
      duration: 3 + Math.random() * 3,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      size: 8 + Math.random() * 14,
      shape: (["heart", "circle", "square", "star"] as const)[i % 4],
    }));
  }, []);

  useEffect(() => {
    if (opened) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [opened]);

  return (
    <section
      id="birthday-surprise"
      className="relative px-4 pt-16 sm:pt-20 md:pt-24 pb-20 sm:pb-28 md:pb-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #ffd6e0 0%, #ffe5ec 30%, #fff8f3 70%, #fffdf9 100%)",
      }}
    >
      {/* Soft glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-rose-200/30 blur-3xl" aria-hidden />

      {/* Background paint strokes (subtle) */}
      <PaintStrokeSVG
        className="absolute top-10 left-0 w-40 sm:w-56 opacity-15 rotate-6"
        color="#ff8fab"
        variant={2}
      />
      <PaintStrokeSVG
        className="absolute bottom-20 right-0 w-44 sm:w-64 opacity-15 -rotate-12"
        color="#e63946"
        variant={1}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-rose-200">
            <Sparkles className="w-4 h-4 text-rose-500" />
            <span className="font-script text-rose-500 text-base sm:text-lg">one last little surprise</span>
            <Sparkles className="w-4 h-4 text-rose-500" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-rose-500 leading-tight">
            A Gift, Wrapped Just For You
          </h2>
          <p className="mt-6 font-serif-elegant italic text-rose-900/70 text-base sm:text-lg md:text-xl max-w-xl mx-auto">
            Carefully tied with love, sealed with a heart, and waiting to be opened.
          </p>
        </motion.div>

        {/* Gift box */}
        <div className="relative mt-12 sm:mt-16 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="closed"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6, rotate: -10 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                {/* The gift box */}
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [0, 2, 0, -2, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="relative cursor-pointer select-none"
                  onClick={() => setOpened(true)}
                >
                  {/* Box body */}
                  <div className="relative w-44 sm:w-56 md:w-64 h-36 sm:h-44 md:h-52 mx-auto">
                    {/* Box base */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-3/4 rounded-md bg-gradient-to-br from-rose-500 to-rose-600 shadow-2xl border-4 border-rose-700/40">
                      {/* Vertical ribbon */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 sm:w-10 bg-rose-200/80 h-full" />
                      {/* Polka dots */}
                      <div className="absolute inset-0 opacity-30">
                        {[...Array(8)].map((_, i) => (
                          <span
                            key={i}
                            className="absolute w-2 h-2 rounded-full bg-white"
                            style={{
                              left: `${15 + (i % 4) * 25}%`,
                              top: `${20 + Math.floor(i / 4) * 40}%`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    {/* Box lid */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[108%] h-1/4 rounded-md bg-gradient-to-br from-rose-400 to-rose-500 shadow-xl border-4 border-rose-700/40">
                      {/* Ribbon on lid */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-full bg-rose-200/80" />
                    </div>
                    {/* Bow on top */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 sm:w-20 animate-wiggle">
                      <BowSVG className="w-full h-auto sticker-shadow" color="#e63946" />
                    </div>
                    {/* Tiny sparkle accents */}
                    <SparkleSVG className="absolute -top-2 -left-4 w-5 h-5 animate-sparkle" color="#ff8fab" />
                    <SparkleSVG className="absolute -top-2 -right-4 w-5 h-5 animate-sparkle" color="#e63946" />
                  </div>

                  {/* Floating hearts around the box */}
                  <motion.div
                    className="absolute -top-8 left-0 w-5 h-5"
                    animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <HeartSVG color="#e63946" className="w-full h-full" />
                  </motion.div>
                  <motion.div
                    className="absolute top-1/3 -right-8 w-4 h-4"
                    animate={{ y: [0, -12, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                  >
                    <HeartSVG color="#ff8fab" className="w-full h-full" />
                  </motion.div>
                  <motion.div
                    className="absolute bottom-0 -left-10 w-4 h-4"
                    animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  >
                    <HeartSVG color="#c8113e" className="w-full h-full" />
                  </motion.div>
                </motion.div>

                {/* Open button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setOpened(true)}
                  className="mt-8 inline-flex items-center gap-3 px-7 sm:px-9 py-4 sm:py-5 rounded-full bg-gradient-to-r from-rose-500 via-rose-400 to-pink-400 text-white font-serif-elegant text-base sm:text-lg font-medium shadow-[0_15px_40px_-10px_rgba(230,57,70,0.6)] hover:shadow-[0_20px_50px_-10px_rgba(230,57,70,0.7)] transition-all"
                >
                  <Gift className="w-4 h-4" />
                  <span>Open Your Surprise</span>
                  <span className="text-rose-200">♡</span>
                </motion.button>

                <p className="mt-4 font-script text-rose-400/80 text-sm sm:text-base">
                  tap to unwrap
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="opened"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
                className="relative"
              >
                {/* Burst of hearts at top */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-2">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20, scale: 0 }}
                      animate={{ opacity: 1, y: -40 - i * 8, scale: 1 }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className={i % 2 === 0 ? "w-5 h-5" : "w-4 h-4"}
                      style={{ marginLeft: i * 10 - 20 }}
                    >
                      <HeartSVG color={i % 2 ? "#ff8fab" : "#e63946"} className="w-full h-full" />
                    </motion.div>
                  ))}
                </div>

                {/* Opened card */}
                <motion.div
                  initial={{ rotateX: -40 }}
                  animate={{ rotateX: 0 }}
                  transition={{ duration: 0.8 }}
                  className="relative bg-gradient-to-br from-white via-rose-50 to-pink-50 rounded-[2rem] px-6 sm:px-10 md:px-14 py-10 sm:py-12 md:py-14 shadow-[0_30px_80px_-20px_rgba(230,57,70,0.4)] border-2 border-rose-200 max-w-2xl"
                >
                  {/* Single subtle corner lily */}
                  <div className="absolute -bottom-3 -right-3 w-10 sm:w-12 rotate-12 opacity-80">
                    <LilySVG className="w-full h-auto" primary="#ff8fab" secondary="#ffe5ec" accent="#c8113e" />
                  </div>

                  <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                      hidden: {},
                      visible: { transition: { staggerChildren: 0.15, delayChildren: 0.4 } },
                    }}
                    className="text-center"
                  >
                    <motion.div
                      variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                      className="font-script text-rose-400 text-lg sm:text-xl mb-2"
                    >
                      my sweetest wish for you, Mushfika
                    </motion.div>

                    <motion.h3
                      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                      className="font-display text-3xl sm:text-4xl md:text-5xl text-rose-500 leading-tight mb-6"
                    >
                      Happy, Happy Birthday,
                      <br />
                      <span className="text-rose-600">Mushfika Naznin</span>
                    </motion.h3>

                    <motion.p
                      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                      className="font-script text-rose-900/85 text-xl sm:text-2xl md:text-3xl leading-[1.8] mb-5"
                    >
                      I hope this year brings you everything soft and everything bright — mornings
                      that feel like sunbeams, countless reasons to smile, people who cherish you as the
                      treasure you are, and a heart that is always overflowing with joy.
                    </motion.p>

                    <motion.p
                      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                      className="font-script text-rose-900/85 text-xl sm:text-2xl md:text-3xl leading-[1.8] mb-5"
                    >
                      I pray that every dream you hold close to your heart comes true, and that all your
                      days ahead are blessed with peace, success, and good health. Thank you for being the
                      most wonderful sister. Whenever you need a hand to hold or someone to cheer you on,
                      I will always be right here by your side.
                    </motion.p>

                    <motion.div
                      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                      className="mt-7 flex items-center justify-center gap-2"
                    >
                      <HeartSVG className="w-4 h-4 animate-pulse-soft" color="#e63946" />
                      <HeartSVG className="w-5 h-5 animate-pulse-soft" color="#ff8fab" />
                      <HeartSVG className="w-4 h-4 animate-pulse-soft" color="#e63946" />
                    </motion.div>
                  </motion.div>
                </motion.div>

                {/* Reset button */}
                <button
                  onClick={() => setOpened(false)}
                  className="mt-8 font-script text-rose-400 text-base sm:text-lg underline decoration-dotted underline-offset-4 hover:text-rose-500 transition-colors"
                >
                  wrap it back up ♡
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Confetti overlay */}
        <AnimatePresence>
          {showConfetti && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, delay: 6 }}
              className="pointer-events-none fixed inset-0 z-50"
              aria-hidden
            >
              {confetti.map((piece) => (
                <div
                  key={piece.id}
                  className="absolute top-0"
                  style={{
                    left: `${piece.left}%`,
                    animation: `fall-confetti ${piece.duration}s linear ${piece.delay}s forwards`,
                  }}
                >
                  {piece.shape === "heart" && (
                    <HeartSVG className="w-full h-full" color={piece.color} withSparkle />
                  )}
                  {piece.shape === "circle" && (
                    <div
                      className="rounded-full"
                      style={{
                        width: piece.size,
                        height: piece.size,
                        backgroundColor: piece.color,
                      }}
                    />
                  )}
                  {piece.shape === "square" && (
                    <div
                      className="rotate-45"
                      style={{
                        width: piece.size,
                        height: piece.size,
                        backgroundColor: piece.color,
                      }}
                    />
                  )}
                  {piece.shape === "star" && (
                    <SparkleSVG className="w-full h-full" color={piece.color} />
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
