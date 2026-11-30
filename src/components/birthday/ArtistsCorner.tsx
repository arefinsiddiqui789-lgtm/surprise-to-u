"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PaletteSVG, BrushSVG, PaintStrokeSVG, SparkleSVG, HeartSVG, PaintDot } from "./decorations";

type Color = {
  id: string;
  name: string;
  hex: string;
  wish: string;
  vibe: string;
};

const COLORS: Color[] = [
  {
    id: "rose",
    name: "Rose Pink",
    hex: "#ff8fab",
    vibe: "for love",
    wish: "May your heart always know it is loved — softly, loudly, and everything in between.",
  },
  {
    id: "crimson",
    name: "Crimson Red",
    hex: "#e63946",
    vibe: "for courage",
    wish: "May you always have the courage to chase the things that set your soul on fire.",
  },
  {
    id: "blush",
    name: "Baby Pink",
    hex: "#ffd6e0",
    vibe: "for gentleness",
    wish: "May your days be gentle, your nights be warm, and your heart be kind to itself.",
  },
  {
    id: "peach",
    name: "Soft Peach",
    hex: "#ffd9c0",
    vibe: "for warmth",
    wish: "May every room you walk into feel a little warmer because you are in it.",
  },
  {
    id: "lavender",
    name: "Lavender",
    hex: "#e6e0fa",
    vibe: "for dreams",
    wish: "May your dreams stay big, your nights stay dreamy, and your mornings stay hopeful.",
  },
  {
    id: "mint",
    name: "Mint",
    hex: "#d5f5e3",
    vibe: "for peace",
    wish: "May peace find you in the quiet moments, the loud ones, and everywhere in between.",
  },
  {
    id: "butter",
    name: "Butter Yellow",
    hex: "#fff3b0",
    vibe: "for sunshine",
    wish: "May you always find a little sunshine, even on the cloudiest of days.",
  },
  {
    id: "sky",
    name: "Soft Sky",
    hex: "#d6eaf8",
    vibe: "for freedom",
    wish: "May you always feel free — to grow, to change, to bloom in your own beautiful way.",
  },
];

export default function ArtistsCorner() {
  const [active, setActive] = useState<Color | null>(null);

  return (
    <section
      id="artists-corner"
      className="relative px-4 py-20 sm:py-28 md:py-32 paper-texture overflow-hidden"
    >
      {/* Background paint strokes */}
      <PaintStrokeSVG
        className="absolute top-10 left-0 w-40 sm:w-64 opacity-30 rotate-6"
        color="#ffd6e0"
        variant={1}
      />
      <PaintStrokeSVG
        className="absolute bottom-20 right-0 w-48 sm:w-72 opacity-25 -rotate-6"
        color="#e6e0fa"
        variant={3}
      />
      <PaintStrokeSVG
        className="absolute top-1/2 left-1/4 w-32 sm:w-48 opacity-20 rotate-12"
        color="#ffd9c0"
        variant={4}
      />

      {/* Brushes decoration */}
      <div className="absolute top-8 right-4 sm:right-10 hidden sm:block">
        <div className="relative w-24 h-40">
          <div className="absolute top-0 left-0">
            <BrushSVG className="w-8 h-32" bristle="#e63946" rotate={-12} />
          </div>
          <div className="absolute top-2 left-8">
            <BrushSVG className="w-8 h-32" bristle="#ff8fab" rotate={5} />
          </div>
          <div className="absolute top-4 left-16">
            <BrushSVG className="w-8 h-32" bristle="#ffd9c0" rotate={18} />
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <PaintDot color="#e63946" size={10} />
            <span className="font-script text-rose-400 text-xl sm:text-2xl">a sister&apos;s palette of wishes</span>
            <PaintDot color="#ff8fab" size={10} />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-rose-500 leading-tight max-w-3xl mx-auto">
            A World Full of Colours,
            <br />
            <span className="text-rose-600">Specially For Mushfika</span>
          </h2>
          <p className="mt-6 font-serif-elegant italic text-rose-900/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            Every shade tells a story, and every hue carries a heartfelt prayer and wish for my wonderful sister.
          </p>
        </motion.div>

        {/* Interactive palette + colors */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Palette SVG with clickable dots */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              <PaletteSVG className="w-full h-auto sticker-shadow" />

              {/* Clickable color buttons positioned over palette */}
              <button
                onClick={() => setActive(COLORS[0])}
                aria-label="Rose Pink"
                className="absolute group"
                style={{ top: "26%", left: "23%" }}
              >
                <span className="block w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#ff8fab] ring-2 ring-white/80 transition-transform group-hover:scale-125 group-hover:rotate-12 shadow-lg" />
              </button>
              <button
                onClick={() => setActive(COLORS[1])}
                aria-label="Crimson Red"
                className="absolute group"
                style={{ top: "20%", left: "41%" }}
              >
                <span className="block w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#e63946] ring-2 ring-white/80 transition-transform group-hover:scale-125 group-hover:-rotate-12 shadow-lg" />
              </button>
              <button
                onClick={() => setActive(COLORS[2])}
                aria-label="Baby Pink"
                className="absolute group"
                style={{ top: "22%", left: "60%" }}
              >
                <span className="block w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#ffd6e0] ring-2 ring-white/80 transition-transform group-hover:scale-125 group-hover:rotate-12 shadow-lg" />
              </button>
              <button
                onClick={() => setActive(COLORS[3])}
                aria-label="Soft Peach"
                className="absolute group"
                style={{ top: "33%", left: "75%" }}
              >
                <span className="block w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#ffd9c0] ring-2 ring-white/80 transition-transform group-hover:scale-125 group-hover:-rotate-12 shadow-lg" />
              </button>
              <button
                onClick={() => setActive(COLORS[4])}
                aria-label="Lavender"
                className="absolute group"
                style={{ top: "55%", left: "82%" }}
              >
                <span className="block w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#e6e0fa] ring-2 ring-white/80 transition-transform group-hover:scale-125 group-hover:rotate-12 shadow-lg" />
              </button>
              <button
                onClick={() => setActive(COLORS[5])}
                aria-label="Mint"
                className="absolute group"
                style={{ top: "70%", left: "75%" }}
              >
                <span className="block w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#d5f5e3] ring-2 ring-white/80 transition-transform group-hover:scale-125 group-hover:-rotate-12 shadow-lg" />
              </button>
              <button
                onClick={() => setActive(COLORS[6])}
                aria-label="Butter Yellow"
                className="absolute group"
                style={{ top: "47%", left: "56%" }}
              >
                <span className="block w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#fff3b0] ring-2 ring-white/80 transition-transform group-hover:scale-125 group-hover:rotate-12 shadow-lg" />
              </button>
              <button
                onClick={() => setActive(COLORS[7])}
                aria-label="Soft Sky"
                className="absolute group"
                style={{ top: "38%", left: "30%" }}
              >
                <span className="block w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#d6eaf8] ring-2 ring-white/80 transition-transform group-hover:scale-125 group-hover:-rotate-12 shadow-lg" />
              </button>

              {/* Instruction hint */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-script text-rose-400 text-sm sm:text-base"
              >
                tap a colour to uncover its wish
              </motion.p>
            </div>
          </motion.div>

          {/* Wish display */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative min-h-[280px] sm:min-h-[320px]"
          >
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 20, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -20, rotate: 2 }}
                  transition={{ duration: 0.5 }}
                  className="relative bg-white/80 backdrop-blur-sm rounded-3xl px-6 sm:px-8 py-7 sm:py-9 shadow-[0_20px_50px_-15px_rgba(230,57,70,0.25)] border-2"
                  style={{ borderColor: active.hex }}
                >
                  {/* Color swatch */}
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${active.hex} 0%, ${active.hex}cc 100%)`,
                      }}
                    >
                      <HeartSVG className="w-5 h-5" color="#fff" />
                    </div>
                    <div>
                      <p className="font-display text-2xl sm:text-3xl text-rose-500">{active.name}</p>
                      <p className="font-script text-rose-400 text-base sm:text-lg">{active.vibe}</p>
                    </div>
                  </div>
                  {/* Wish text */}
                  <p className="font-script text-rose-900/85 text-xl sm:text-2xl md:text-3xl leading-[1.7]">
                    &ldquo;{active.wish}&rdquo;
                  </p>
                  {/* Tiny brush stroke under */}
                  <div
                    className="mt-5 h-2 rounded-full opacity-70"
                    style={{
                      background: `linear-gradient(90deg, transparent 0%, ${active.hex} 30%, ${active.hex} 70%, transparent 100%)`,
                    }}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white/60 backdrop-blur-sm rounded-3xl px-6 sm:px-8 py-10 sm:py-12 border-2 border-dashed border-rose-200 text-center h-full flex flex-col items-center justify-center"
                >
                  <motion.div
                    animate={{ rotate: [0, 10, 0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <BrushSVG className="w-10 h-24 mx-auto" bristle="#e63946" />
                  </motion.div>
                  <p className="mt-4 font-script text-rose-500 text-2xl sm:text-3xl">
                    Pick a colour, any colour
                  </p>
                  <p className="mt-1 font-serif-elegant italic text-rose-400 text-sm sm:text-base">
                    Each one carries a little wish for you
                  </p>
                  <div className="flex gap-1 mt-4">
                    {COLORS.map((c) => (
                      <span
                        key={c.id}
                        className="w-3 h-3 rounded-full animate-pulse-soft"
                        style={{ backgroundColor: c.hex, animationDelay: `${Math.random()}s` }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Sparkle accent */}
            <SparkleSVG
              className="absolute -top-3 -right-3 w-8 h-8 animate-sparkle"
              color="#e63946"
            />
          </motion.div>
        </div>

        {/* Bottom message strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-14 sm:mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/70 backdrop-blur-sm border border-rose-200">
            <PaintDot color="#e63946" size={8} />
            <span className="font-script text-rose-500 text-lg sm:text-xl">
              eight colours, eight heartfelt wishes, for you, Mushfika Naznin
            </span>
            <PaintDot color="#ff8fab" size={8} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
