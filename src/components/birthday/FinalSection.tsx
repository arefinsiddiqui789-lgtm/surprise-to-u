"use client";

import { motion } from "framer-motion";
import { HeartSVG, LilySVG, BowSVG, LeafSVG, SparkleField } from "./decorations";

export default function FinalSection() {
  return (
    <footer
      id="final-section"
      className="relative px-4 py-20 sm:py-28 md:py-36 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #fff8f3 0%, #ffe5ec 40%, #ffd6e0 70%, #ff8fab 100%)",
      }}
    >
      {/* Sparkles */}
      <SparkleField count={6} />

      {/* Top decorative wavy border */}
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-12 sm:h-16"
        aria-hidden
      >
        <path
          d="M0 40 Q 150 0 300 40 T 600 40 T 900 40 T 1200 40 L1200 0 L0 0 Z"
          fill="#fff8f3"
        />
      </svg>

      {/* Single decorative lily at bottom */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute bottom-4 right-2 sm:right-8 w-28 sm:w-40 animate-sway opacity-90"
        style={{ animationDelay: "1.2s" }}
      >
        <LilySVG className="w-full h-auto sticker-shadow" primary="#ff8fab" secondary="#ffe5ec" accent="#c8113e" />
      </motion.div>

      {/* Floating leaves */}
      <div className="absolute top-1/3 left-6 sm:left-16 w-10 sm:w-14 opacity-50 rotate-12 animate-drift">
        <LeafSVG className="w-full h-auto" />
      </div>

      {/* Floating hearts */}
      <motion.div
        className="absolute top-12 left-1/4 w-4 h-4"
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <HeartSVG className="w-full h-full" color="#fff" withSparkle />
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-1/4 w-4 h-4"
        animate={{ y: [0, -20, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
      >
        <HeartSVG className="w-full h-full" color="#fff" />
      </motion.div>

      {/* Center content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center pt-12">
        {/* Top bow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
          className="inline-block mb-8"
        >
          <BowSVG className="w-16 sm:w-20 mx-auto sticker-shadow" color="#e63946" />
        </motion.div>

        {/* Simple divider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <span className="h-px w-12 sm:w-16 bg-rose-700/40" />
          <HeartSVG className="w-4 h-4 animate-pulse-soft" color="#c8113e" />
          <span className="h-px w-12 sm:w-16 bg-rose-700/40" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-rose-700 leading-tight"
        >
          With warm wishes &amp; sincere prayers,
          <br />
          <span className="text-rose-600">to dear sister,</span>
          <br />
          <span className="text-rose-500">Mushfika Naznin</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-8 font-script text-rose-700/90 text-xl sm:text-2xl md:text-3xl leading-relaxed"
        >
          with prayers for your continuous health, happiness, and peace.
        </motion.p>

        {/* Tiny tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-10 font-script text-rose-500/70 text-sm sm:text-base"
        >
          happy birthday, Mushfika Naznin ♡
        </motion.p>

        {/* Bottom row of hearts — reduced to 3 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-8 flex items-center justify-center gap-2.5"
        >
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -8, 0], scale: [1, 1.15, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.25,
                ease: "easeInOut",
              }}
              className="w-4 h-4"
            >
              <HeartSVG
                color={i % 2 === 0 ? "#c8113e" : "#e63946"}
                className="w-full h-full"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Footer mini text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 font-serif-elegant italic text-rose-600/70 text-xs sm:text-sm tracking-wider"
        >
          wishing you good health, peace &amp; happiness · for mushfika naznin, always
        </motion.p>
      </div>
    </footer>
  );
}
