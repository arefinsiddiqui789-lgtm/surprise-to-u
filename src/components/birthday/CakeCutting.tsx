"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeartSVG, SparkleSVG, PaintDot } from "./decorations";

/**
 * Interactive Celebration Birthday Cake Section.
 * Completely interactive: blow out the candles, make a wish, and cut a sweet slice!
 * Zero video or external photo dependencies.
 */
export default function CakeCutting() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [cakeCut, setCakeCut] = useState(false);
  const [wishMade, setWishMade] = useState(false);

  const handleBlowCandles = () => {
    setCandlesLit(false);
    setWishMade(true);
  };

  const handleCutCake = () => {
    setCakeCut(true);
  };

  const handleReset = () => {
    setCandlesLit(true);
    setCakeCut(false);
    setWishMade(false);
  };

  return (
    <section
      id="cake-cutting"
      className="relative px-4 py-20 sm:py-28 md:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #fff8f3 0%, #ffe5ec 40%, #ffd6e0 80%, #ff8fab 100%)",
      }}
    >
      {/* Soft background glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-rose-200/30 blur-3xl pointer-events-none" aria-hidden />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-pink-200/40 blur-3xl pointer-events-none" aria-hidden />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-rose-200">
            <PaintDot color="#e63946" size={8} />
            <span className="font-script text-rose-500 text-base sm:text-lg tracking-wide">
              birthday celebration
            </span>
            <PaintDot color="#ff8fab" size={8} />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-rose-500 leading-tight">
            Birthday Celebration For
            <br />
            <span className="text-rose-600">Mushfika Naznin</span>
          </h2>
          <p className="mt-6 font-serif-elegant italic text-rose-900/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Wishing a very happy birthday to dear sister Mushfika Naznin. May this year be filled with good health, peace of mind, and continuous happiness.
          </p>
        </motion.div>

        {/* Interactive Cake card with ornate gilded frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[500px]"
        >
          {/* Outer ornate frame */}
          <div className="relative rounded-[2.5rem] p-2.5 sm:p-4 bg-gradient-to-br from-rose-100 via-white to-rose-100 shadow-[0_30px_80px_-20px_rgba(230,57,70,0.4)]">
            {/* Inner gilded border */}
            <div className="relative rounded-[2rem] p-1.5 sm:p-2 bg-gradient-to-br from-rose-400 via-rose-500 to-pink-600">
              {/* Inner cream stage */}
              <div className="relative rounded-[1.7rem] p-6 sm:p-8 bg-gradient-to-b from-[#fff7f9] via-[#ffeff4] to-[#ffe5ee] text-center overflow-hidden">
                {/* Floating ambient hearts */}
                <HeartsOverlay />
                <SparklesOverlay />

                {/* Cake SVG Illustration & Interactive candles */}
                <div className="relative w-full max-w-[340px] mx-auto my-4 select-none">
                  <AnimatedCake candlesLit={candlesLit} cakeCut={cakeCut} />
                </div>

                {/* Status Message */}
                <AnimatePresence mode="wait">
                  {wishMade && (
                    <motion.div
                      key="wish-message"
                      initial={{ opacity: 0, y: 15, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="my-3 px-4 py-2.5 rounded-full bg-rose-500/10 border border-rose-300 text-rose-700 font-script text-base sm:text-lg"
                    >
                      ✨ Wishing you a blessed, healthy, and happy birthday, Mushfika Naznin! ✨
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Interactive Controls */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3 relative z-20">
                  {candlesLit ? (
                    <button
                      onClick={handleBlowCandles}
                      className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 via-rose-400 to-pink-500 text-white font-serif-elegant text-sm sm:text-base font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                    >
                      <SparkleSVG className="w-4 h-4 animate-sparkle" color="#fff" />
                      <span>Blow Out The Candles 🎂</span>
                    </button>
                  ) : !cakeCut ? (
                    <button
                      onClick={handleCutCake}
                      className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 via-rose-400 to-pink-500 text-white font-serif-elegant text-sm sm:text-base font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                    >
                      <HeartSVG className="w-4 h-4 group-hover:scale-125 transition-transform" color="#fff" />
                      <span>Cut The Cake 🍰</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 border border-rose-300 text-rose-600 font-serif-elegant text-xs sm:text-sm font-medium hover:bg-white hover:text-rose-700 transition-all cursor-pointer shadow-sm"
                    >
                      <span>Light the candles again ♡</span>
                    </button>
                  )}
                </div>

                <p className="mt-3 font-script text-rose-400 text-xs sm:text-sm">
                  {candlesLit
                    ? "tap the button above to blow the candles"
                    : !cakeCut
                    ? "now tap to cut your birthday cake slice!"
                    : "happy birthday, dear sister ♡"}
                </p>
              </div>
            </div>

            {/* Corner sparkle */}
            <SparkleSVG className="absolute top-4 right-4 z-20 w-4 h-4 animate-sparkle" color="#ff8fab" />
          </div>

          {/* Caption below cake */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center mt-6 font-script text-rose-500/90 text-xl sm:text-2xl"
          >
            happy birthday, Mushfika Naznin ♡
          </motion.p>
        </motion.div>

        {/* Bottom whisper */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-10 font-script text-rose-400/80 text-base sm:text-lg"
        >
          keep scrolling, one more little surprise waiting
        </motion.p>
      </div>
    </section>
  );
}

/* ---------- SVG Birthday Cake with Candles & Slices ---------- */
function AnimatedCake({ candlesLit, cakeCut }: { candlesLit: boolean; cakeCut: boolean }) {
  return (
    <svg viewBox="0 0 320 280" className="w-full h-auto drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Cake Stand Base */}
      <ellipse cx="160" cy="255" rx="110" ry="16" fill="#fbcfe8" opacity="0.6" />
      <path d="M140 240 L135 265 L185 265 L180 240 Z" fill="#f43f5e" opacity="0.2" />
      <ellipse cx="160" cy="242" rx="100" ry="14" fill="#ffffff" stroke="#f43f5e" strokeWidth="2.5" />

      {/* Bottom Tier */}
      <rect x="75" y="170" width="170" height="65" rx="12" fill="#ffe4e6" stroke="#fb7185" strokeWidth="2" />
      {/* Bottom Tier Frosting Drips */}
      <path
        d="M75 180 Q85 195 95 180 T115 180 T135 180 T155 180 T175 180 T195 180 T215 180 T235 180 T245 180"
        fill="#f43f5e"
        opacity="0.3"
      />
      {/* Decorative Strawberry Pearls on Bottom Tier */}
      {[90, 115, 140, 165, 190, 215, 230].map((x, i) => (
        <circle key={i} cx={x} cy="210" r="4" fill="#fb7185" />
      ))}

      {/* Top Tier */}
      <rect x="105" y="115" width="110" height="58" rx="10" fill="#fff1f2" stroke="#fb7185" strokeWidth="2" />
      {/* Top Tier Cream Drips */}
      <path
        d="M105 125 Q115 138 125 125 T145 125 T165 125 T185 125 T205 125 T215 125"
        fill="#fb7185"
        opacity="0.4"
      />

      {/* Strawberry On Top */}
      <path d="M160 102 C152 92 148 106 160 114 C172 106 168 92 160 102 Z" fill="#e11d48" />
      <path d="M160 97 Q158 92 154 94 M160 97 Q162 92 166 94" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />

      {/* Candles */}
      {/* Left Candle */}
      <Candle cx={130} topY={80} lit={candlesLit} color="#f43f5e" />
      {/* Middle Candle */}
      <Candle cx={160} topY={70} lit={candlesLit} color="#fb7185" />
      {/* Right Candle */}
      <Candle cx={190} topY={80} lit={candlesLit} color="#f43f5e" />

      {/* Cut Slice Animation */}
      {cakeCut && (
        <g className="animate-bounce" style={{ transformOrigin: "210px 180px" }}>
          <path
            d="M215 160 L245 160 L240 225 L210 225 Z"
            fill="#fda4af"
            stroke="#e11d48"
            strokeWidth="2"
            opacity="0.9"
          />
          <text x="212" y="195" fontSize="16" fill="#fff" fontWeight="bold">🍰</text>
        </g>
      )}
    </svg>
  );
}

/* ---------- Single Candle with Flickering Flame & Smoke ---------- */
function Candle({ cx, topY, lit, color }: { cx: number; topY: number; lit: boolean; color: string }) {
  return (
    <g>
      {/* Candle Body */}
      <rect x={cx - 3.5} y={topY} width="7" height="35" rx="2" fill={color} stroke="#ffffff" strokeWidth="1" />
      {/* Candle stripes */}
      <line x1={cx - 3} y1={topY + 8} x2={cx + 3} y2={topY + 13} stroke="#ffffff" strokeWidth="1.5" />
      <line x1={cx - 3} y1={topY + 20} x2={cx + 3} y2={topY + 25} stroke="#ffffff" strokeWidth="1.5" />
      {/* Wick */}
      <line x1={cx} y1={topY} x2={cx} y2={topY - 6} stroke="#333333" strokeWidth="1.5" strokeLinecap="round" />

      {/* Flame */}
      {lit ? (
        <g>
          {/* Flame Glow halo */}
          <circle cx={cx} cy={topY - 14} r="14" fill="#fde047" opacity="0.35" className="animate-pulse" />
          {/* Outer yellow flame */}
          <path
            d={`M${cx} ${topY - 24} Q${cx + 7} ${topY - 14} ${cx} ${topY - 6} Q${cx - 7} ${topY - 14} ${cx} ${topY - 24} Z`}
            fill="#facc15"
            className="animate-wiggle"
          />
          {/* Inner orange heart of flame */}
          <path
            d={`M${cx} ${topY - 20} Q${cx + 4} ${topY - 14} ${cx} ${topY - 7} Q${cx - 4} ${topY - 14} ${cx} ${topY - 20} Z`}
            fill="#ea580c"
          />
        </g>
      ) : (
        /* Smoke wisps after blowing out */
        <g opacity="0.6">
          <path
            d={`M${cx} ${topY - 7} Q${cx + 4} ${topY - 16} ${cx - 2} ${topY - 24} Q${cx + 5} ${topY - 32} ${cx} ${topY - 40}`}
            stroke="#9ca3af"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <SparkleSVG className="w-3 h-3" color="#fbcfe8" style={{ transform: `translate(${cx - 6}px, ${topY - 30}px)` }} />
        </g>
      )}
    </g>
  );
}

/* ---------- Hearts floating up over the cake ---------- */
function HeartsOverlay() {
  const hearts = [
    { left: "10%", delay: 0, size: 14, color: "#e63946" },
    { left: "85%", delay: 1.2, size: 12, color: "#ff8fab" },
    { left: "22%", delay: 2.4, size: 10, color: "#ff8fab" },
    { left: "75%", delay: 3.0, size: 11, color: "#e63946" },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {hearts.map((h, i) => (
        <motion.div
          key={i}
          initial={{ y: "100%", x: 0, opacity: 0, scale: 0 }}
          animate={{
            y: ["100%", "-10%"],
            x: [0, (i % 2 === 0 ? 1 : -1) * (8 + i * 2)],
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0.6],
            rotate: [0, 30, -10, 20],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            delay: h.delay,
            ease: "easeOut",
          }}
          className="absolute"
          style={{ left: h.left, width: h.size, height: h.size }}
        >
          <HeartSVG className="w-full h-full" color={h.color} withSparkle={i % 2 === 0} />
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Sparkles drifting down ---------- */
function SparklesOverlay() {
  const sparkles = Array.from({ length: 6 });
  const colors = ["#e63946", "#ff8fab", "#ffd6e0", "#fff3b0", "#c8113e"];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((_, i) => {
        const left = (i * 15 + 8) % 100;
        const delay = (i * 0.4) % 4;
        const duration = 3.5 + (i % 3);
        const color = colors[i % colors.length];
        const size = 5 + (i % 3) * 2;
        return (
          <motion.div
            key={i}
            initial={{ y: -10, opacity: 0, rotate: 0 }}
            animate={{
              y: ["-10%", "110%"],
              opacity: [0, 1, 1, 0],
              rotate: [0, 180, 360],
              x: [0, (i % 2 ? 1 : -1) * (10 + i * 2)],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: "linear",
            }}
            className="absolute"
            style={{ left: `${left}%`, width: size, height: size }}
          >
            <SparkleSVG className="w-full h-full" color={color} />
          </motion.div>
        );
      })}
    </div>
  );
}
