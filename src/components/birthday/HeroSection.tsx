"use client";

import { motion } from "framer-motion";
import { LilySVG, HeartSVG, SparkleSVG, SparkleField } from "./decorations";

export default function HeroSection({ revealed = true }: { revealed?: boolean }) {
  const scrollToMessage = () => {
    const el = document.getElementById("birthday-message");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
      animate={
        revealed
          ? { opacity: 1, scale: 1, filter: "blur(0px)" }
          : { opacity: 0, scale: 0.96, filter: "blur(6px)" }
      }
      transition={{ duration: 1.2, ease: [0.4, 0.0, 0.2, 1] }}
      className="relative min-h-screen flex items-center justify-center px-4 py-16 sm:py-20 overflow-hidden bg-dreamy"
    >
      {/* Lilies - left */}
      <motion.div
        initial={{ opacity: 0, x: -40, rotate: -8 }}
        animate={{ opacity: 1, x: 0, rotate: -4 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="absolute left-0 bottom-0 sm:bottom-6 sm:left-6 w-32 sm:w-48 md:w-64 lg:w-72 pointer-events-none animate-sway"
      >
        <LilySVG
          className="w-full h-auto sticker-shadow"
          primary="#ffd6e0"
          secondary="#ffffff"
          accent="#e63946"
        />
      </motion.div>

      {/* Lilies - right (different shade) */}
      <motion.div
        initial={{ opacity: 0, x: 40, rotate: 8 }}
        animate={{ opacity: 1, x: 0, rotate: 4 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="absolute right-0 bottom-0 sm:bottom-6 sm:right-6 w-28 sm:w-44 md:w-56 lg:w-64 pointer-events-none animate-sway"
        style={{ animationDelay: "1s" }}
      >
        <LilySVG
          className="w-full h-auto sticker-shadow"
          primary="#ff8fab"
          secondary="#ffe5ec"
          accent="#c8113e"
        />
      </motion.div>

      {/* Top corner lilies */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute top-20 right-6 sm:top-24 sm:right-16 w-16 sm:w-24 md:w-28 animate-drift"
      >
        <LilySVG
          className="w-full h-auto opacity-80"
          primary="#ffe5ec"
          secondary="#ffffff"
          accent="#ff8fab"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute top-24 left-6 sm:top-32 sm:left-16 w-14 sm:w-20 md:w-24 animate-drift-slow"
      >
        <LilySVG
          className="w-full h-auto opacity-80"
          primary="#ffd6e0"
          secondary="#fff"
          accent="#e63946"
        />
      </motion.div>

      {/* Sparkles overlay */}
      <SparkleField count={6} />

      {/* Hearts in hero (floating accent) */}
      <motion.div
        className="absolute top-1/3 left-1/4 w-5 sm:w-7"
        animate={{ y: [0, -12, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <HeartSVG color="#e63946" className="w-full h-full" />
      </motion.div>
      <motion.div
        className="absolute top-1/2 right-1/4 w-4 sm:w-6"
        animate={{ y: [0, -16, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
      >
        <HeartSVG color="#ff8fab" className="w-full h-full" />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Sister portrait in hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="relative mx-auto mb-6 sm:mb-8 w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40"
        >
          <div className="w-full h-full rounded-full p-1 sm:p-1.5 bg-gradient-to-tr from-rose-400 via-pink-300 to-rose-200 shadow-[0_15px_35px_-10px_rgba(230,57,70,0.4)]">
            <div className="w-full h-full rounded-full overflow-hidden border-2 sm:border-[3px] border-white bg-rose-50">
              <img
                src="/photos/photo-2.jpg"
                alt="Mushfika Naznin"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-md flex items-center justify-center border border-rose-100">
            <SparkleSVG className="w-4 h-4 animate-sparkle" color="#e63946" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-title font-bold leading-[1.1] tracking-tight"
        >
          <span className="block text-shimmer text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
            Happy Birthday,
          </span>
          <span className="block font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] mt-2 text-rose-500">
            Mushfika Naznin
            <span className="inline-block ml-2 text-rose-400 align-top text-2xl sm:text-4xl md:text-5xl">
              ♡
            </span>
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 sm:mt-8 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 sm:w-16 bg-rose-300" />
          <HeartSVG className="w-4 h-4" color="#e63946" />
          <span className="h-px w-10 sm:w-16 bg-rose-300" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-serif-elegant italic mt-6 text-lg sm:text-xl md:text-2xl text-rose-900/80 max-w-2xl mx-auto leading-relaxed"
        >
          Wishing a very happy, healthy, and blessed birthday to my dear sister, Mushfika Naznin.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-10 sm:mt-12"
        >
          <button
            onClick={scrollToMessage}
            className="group relative inline-flex items-center gap-3 px-7 sm:px-9 py-4 sm:py-5 rounded-full bg-gradient-to-r from-rose-500 via-rose-400 to-pink-400 text-white font-serif-elegant text-base sm:text-lg font-medium shadow-[0_15px_40px_-10px_rgba(230,57,70,0.6)] hover:shadow-[0_20px_50px_-10px_rgba(230,57,70,0.7)] hover:-translate-y-1 transition-all duration-300 active:translate-y-0"
          >
            <HeartSVG className="w-4 h-4 group-hover:scale-125 transition-transform" color="#fff" />
            <span>View Birthday Wishes</span>
            <span className="text-rose-200">♡</span>
            <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white/30 backdrop-blur flex items-center justify-center animate-pulse-soft">
              <SparkleSVG className="w-3 h-3" color="#fff" />
            </span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
