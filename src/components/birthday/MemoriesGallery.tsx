"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { HeartSVG, SparkleSVG, LeafSVG, PaintDot, LilySVG } from "./decorations";

type SisterKeepsake = {
  id: number;
  title: string;
  subtitle: string;
  quote: string;
  message: string;
  tag: string;
  bgGradient: string;
  accentColor: string;
  rotate: number;
  span: "tall" | "wide" | "square";
  tape: "left" | "center" | "right" | "none";
  sticker: "heart" | "sparkle" | "bow" | "none";
  stickerColor: string;
};

const KEEPSAKES: SisterKeepsake[] = [
  {
    id: 1,
    title: "Warmest Heart & Kindest Soul",
    subtitle: "Your gentle presence",
    quote: "The way you care for everyone around you makes the world so much softer.",
    message:
      "From the little things you do without asking to the warmth you bring into every conversation, your kindness is truly unmatched. Thank you for having the biggest, most compassionate heart.",
    tag: "Pure Kindness",
    bgGradient: "from-rose-100/80 via-pink-50 to-white",
    accentColor: "#e63946",
    rotate: -3,
    span: "square",
    tape: "left",
    sticker: "sparkle",
    stickerColor: "#ff8fab",
  },
  {
    id: 2,
    title: "Endless Laughter & Joy",
    subtitle: "Inside jokes only we get",
    quote: "Our silly laughter and secrets that nobody else in the world will ever understand.",
    message:
      "Some of the absolute best memories of my entire life are just you and me laughing until our stomachs hurt over the simplest, silliest things. Having a sister like you makes life a continuous adventure.",
    tag: "Unforgettable",
    bgGradient: "from-pink-100/90 via-rose-50 to-amber-50/40",
    accentColor: "#ff8fab",
    rotate: 2,
    span: "tall",
    tape: "center",
    sticker: "heart",
    stickerColor: "#e63946",
  },
  {
    id: 3,
    title: "My Forever Safe Space",
    subtitle: "Always a comforting embrace",
    quote: "No matter how stormy life gets, talking to you instantly brings peace to my heart.",
    message:
      "You are the person I know I can always count on without hesitation. You listen without judgment, encourage without pause, and understand me even when I cannot find the right words.",
    tag: "Comfort & Peace",
    bgGradient: "from-rose-50 via-purple-50/60 to-pink-50",
    accentColor: "#e63946",
    rotate: -2,
    span: "square",
    tape: "right",
    sticker: "none",
    stickerColor: "#ff8fab",
  },
  {
    id: 4,
    title: "My Constant Cheerleader",
    subtitle: "Believing in me always",
    quote: "Always celebrating my smallest wins and lifting my spirits when I doubt myself.",
    message:
      "Having you by my side makes me feel like I can conquer anything. You have always been my biggest supporter, reminding me of my worth and cheering me forward with genuine love.",
    tag: "Unconditional Love",
    bgGradient: "from-amber-50/70 via-rose-50 to-pink-100/60",
    accentColor: "#e63946",
    rotate: 3,
    span: "wide",
    tape: "left",
    sticker: "sparkle",
    stickerColor: "#e63946",
  },
  {
    id: 5,
    title: "Grace, Strength & Wisdom",
    subtitle: "A sister to look up to",
    quote: "I admire your gentle resilience and the beauty you carry in your mind and soul.",
    message:
      "You face every chapter of life with remarkable poise, strength, and integrity. Seeing you grow and flourish into such a remarkable woman fills my heart with endless pride.",
    tag: "Pure Inspiration",
    bgGradient: "from-purple-50 via-pink-50 to-rose-100/70",
    accentColor: "#ff8fab",
    rotate: -3,
    span: "square",
    tape: "center",
    sticker: "none",
    stickerColor: "#ff8fab",
  },
  {
    id: 6,
    title: "Sweetest Blessing In My Life",
    subtitle: "Gifted by destiny",
    quote: "Out of all the billions of people in the world, I got you as my sister.",
    message:
      "There is no greater treasure than having a sister who doubles as your best friend, confidante, and partner in crime. I thank God every single day that you are my sister, Mushfika Naznin.",
    tag: "Treasured Forever",
    bgGradient: "from-rose-100/70 via-pink-50 to-rose-50",
    accentColor: "#e63946",
    rotate: 2,
    span: "square",
    tape: "right",
    sticker: "heart",
    stickerColor: "#e63946",
  },
  {
    id: 7,
    title: "The Brightest Sunshine",
    subtitle: "Lighting up every room",
    quote: "Your lovely smile and warm energy turn ordinary days into pure golden sunshine.",
    message:
      "Your positive spirit, glowing laughter, and sweet heart radiate so effortlessly. Whenever you are around, everything feels lighter, warmer, and full of hope.",
    tag: "Pure Sunshine",
    bgGradient: "from-yellow-50/80 via-rose-50 to-pink-100/60",
    accentColor: "#ff8fab",
    rotate: -2,
    span: "tall",
    tape: "left",
    sticker: "sparkle",
    stickerColor: "#ff8fab",
  },
  {
    id: 8,
    title: "Sisters by Heart, Forever",
    subtitle: "An unbreakable bond",
    quote: "No matter how fast time flies or where life takes us, we will always be together.",
    message:
      "The bond between sisters is made of shared roots, shared laughter, and unconditional loyalty. Today, on your birthday, I promise to always stand by your side and love you endlessly.",
    tag: "Forever & Always",
    bgGradient: "from-pink-50 via-rose-100/60 to-red-50/50",
    accentColor: "#e63946",
    rotate: 3,
    span: "wide",
    tape: "center",
    sticker: "none",
    stickerColor: "#e63946",
  },
];

export default function MemoriesGallery() {
  const [active, setActive] = useState<SisterKeepsake | null>(null);

  return (
    <section
      id="memories"
      className="relative px-4 py-20 sm:py-28 md:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #fff8f3 0%, #fff3f6 45%, #ffe5ec 100%)",
      }}
    >
      {/* Soft single glow */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full bg-rose-200/30 blur-3xl" aria-hidden />

      {/* Drifting leaves */}
      <div className="absolute top-10 left-2 sm:left-8 w-12 opacity-40 rotate-12 animate-drift">
        <LeafSVG className="w-full h-auto" />
      </div>
      <div className="absolute bottom-20 right-2 sm:right-8 w-10 opacity-40 -rotate-12 animate-drift-slow">
        <LeafSVG className="w-full h-auto" color="#9bbf85" />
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
          <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-rose-200">
            <PaintDot color="#e63946" size={8} />
            <span className="font-script text-rose-500 text-base sm:text-lg tracking-wide">
              keepsakes &amp; little reasons of love
            </span>
            <PaintDot color="#ff8fab" size={8} />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-rose-500 leading-tight">
            Reasons Why You Are The
            <br />
            <span className="text-rose-600">World&apos;s Best Sister</span>
          </h2>
          <p className="mt-6 font-serif-elegant italic text-rose-900/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            A little scrapbook of cherished feelings, endless gratitude, and all the reasons having you as my sister is the sweetest blessing in the universe.
          </p>
        </motion.div>

        {/* Polaroid scrapbook grid of Keepsake Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-7 md:gap-10">
          {KEEPSAKES.map((k, i) => (
            <KeepsakeCard
              key={k.id}
              keepsake={k}
              index={i}
              onOpen={() => setActive(k)}
            />
          ))}
        </div>

        {/* Footer caption */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 sm:mt-14 flex items-center justify-center gap-2"
        >
          <HeartSVG className="w-3.5 h-3.5 animate-pulse-soft" color="#e63946" />
          <span className="font-script text-rose-500/80 text-sm sm:text-base">
            every single reason is just for you, Mushfika Naznin
          </span>
          <HeartSVG className="w-3.5 h-3.5 animate-pulse-soft" color="#ff8fab" />
        </motion.div>

        {/* Transition whisper */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center mt-10 font-script text-rose-400/70 text-sm sm:text-base"
        >
          keep scrolling, there&apos;s more waiting for you
        </motion.p>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {active && <KeepsakeLightbox keepsake={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}

/* ---------- Polaroid Keepsake Card with 3D tilt + aesthetic text layout ---------- */
function KeepsakeCard({
  keepsake,
  index,
  onOpen,
}: {
  keepsake: SisterKeepsake;
  index: number;
  onOpen: () => void;
}) {
  const spanClass =
    keepsake.span === "tall"
      ? "md:row-span-2 min-h-[340px]"
      : keepsake.span === "wide"
      ? "sm:col-span-2 min-h-[260px]"
      : "min-h-[280px]";

  // 3D tilt on mouse move
  const ref = useRef<HTMLButtonElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], ["7deg", "-7deg"]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], ["-7deg", "7deg"]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px);
    my.set(py);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: keepsake.rotate * 1.5, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotate: keepsake.rotate, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
        type: "spring",
        bounce: 0.35,
      }}
      style={{ perspective: 1000 }}
      className={`group relative ${spanClass} flex flex-col`}
    >
      {/* Paper tape decoration on top */}
      {keepsake.tape !== "none" && (
        <div
          className="absolute -top-2.5 z-30 w-14 h-5 bg-rose-200/70 backdrop-blur-sm border-l border-r border-dashed border-rose-300/60 pointer-events-none"
          style={{
            left:
              keepsake.tape === "left" ? "20%" : keepsake.tape === "right" ? "60%" : "42%",
            transform: `rotate(${keepsake.tape === "left" ? -6 : keepsake.tape === "right" ? 6 : 0}deg)`,
            boxShadow: "0 2px 5px rgba(0,0,0,0.06)",
          }}
        />
      )}

      <motion.button
        ref={ref}
        type="button"
        onClick={onOpen}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        aria-label={`View keepsake: ${keepsake.title}`}
        whileHover={{ y: -8, scale: 1.03, rotate: 0 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 280, damping: 18 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          transform: "translateZ(0)",
        }}
        className="relative w-full h-full flex flex-col justify-between bg-white rounded-xl p-4 sm:p-5 border border-rose-100/80 cursor-pointer shadow-[0_12px_32px_-10px_rgba(90,31,42,0.18)] hover:shadow-[0_24px_50px_-12px_rgba(230,57,70,0.35)] transition-shadow duration-500 text-left"
      >
        {/* Card inner decorative container */}
        <div
          className={`relative w-full h-full flex flex-col justify-between p-4 sm:p-5 rounded-lg bg-gradient-to-br ${keepsake.bgGradient} border border-rose-200/60 overflow-hidden`}
        >
          {/* Subtle background lily watermark */}
          <div className="absolute -bottom-6 -right-6 w-24 sm:w-28 opacity-15 pointer-events-none rotate-12">
            <LilySVG className="w-full h-auto" primary="#ffd6e0" secondary="#fff" accent="#e63946" />
          </div>

          {/* Top card header: badge and number */}
          <div className="flex items-center justify-between gap-2 z-10">
            <span className="font-script text-xs sm:text-sm px-2.5 py-0.5 rounded-full bg-white/80 border border-rose-200 text-rose-600 font-medium tracking-wide">
              {keepsake.tag}
            </span>
            <span className="font-title text-rose-300 text-sm font-semibold">
              #{keepsake.id.toString().padStart(2, "0")}
            </span>
          </div>

          {/* Center text: Title & Quote */}
          <div className="my-4 z-10">
            <h3 className="font-display text-xl sm:text-2xl text-rose-800 leading-snug font-semibold group-hover:text-rose-600 transition-colors">
              {keepsake.title}
            </h3>
            <p className="mt-2 font-handwriting text-rose-900/80 text-base sm:text-lg leading-relaxed italic">
              &ldquo;{keepsake.quote}&rdquo;
            </p>
          </div>

          {/* Bottom card footer: Read more hint */}
          <div className="flex items-center justify-between pt-2 border-t border-rose-200/50 z-10">
            <span className="font-script text-rose-500 text-xs sm:text-sm">
              tap to read note ♡
            </span>
            <div className="flex items-center gap-1 text-rose-400">
              <HeartSVG className="w-3.5 h-3.5" color="#e63946" />
            </div>
          </div>

          {/* Top corner stickers */}
          {keepsake.sticker === "heart" && (
            <motion.div
              className="absolute -top-1 -right-1 z-20 pointer-events-none"
              animate={{ y: [0, -4, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <HeartSVG className="w-5 h-5 sticker-shadow" color={keepsake.stickerColor} withSparkle />
            </motion.div>
          )}
          {keepsake.sticker === "sparkle" && (
            <motion.div
              className="absolute -top-1 -right-1 z-20 pointer-events-none"
              animate={{ scale: [0.8, 1.15, 0.8], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <SparkleSVG className="w-5 h-5 sticker-shadow" color={keepsake.stickerColor} />
            </motion.div>
          )}
          {keepsake.sticker === "bow" && (
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-7 z-20 pointer-events-none">
              <BowMiniSVG color={keepsake.stickerColor} />
            </div>
          )}
        </div>
      </motion.button>
    </motion.div>
  );
}

/* ---------- Mini bow SVG for polaroid decoration ---------- */
function BowMiniSVG({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 80 60" className="w-full h-auto sticker-shadow" aria-hidden>
      <path d="M40 30 Q15 5 5 25 Q5 40 25 35 Z" fill={color} />
      <path d="M40 30 Q65 5 75 25 Q75 40 55 35 Z" fill={color} />
      <path d="M40 30 Q15 55 5 35 Q5 25 25 25 Z" fill={color} opacity="0.85" />
      <path d="M40 30 Q65 55 75 35 Q75 25 55 25 Z" fill={color} opacity="0.85" />
      <ellipse cx="40" cy="30" rx="6" ry="8" fill={color} />
      <ellipse cx="40" cy="28" rx="4" ry="3" fill="#fff8f3" opacity="0.6" />
    </svg>
  );
}

/* ---------- Keepsake Lightbox modal (Zero external images!) ---------- */
function KeepsakeLightbox({
  keepsake,
  onClose,
}: {
  keepsake: SisterKeepsake;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center px-4 py-8"
      style={{
        background: "rgba(50, 10, 20, 0.78)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Keepsake close-up"
    >
      {/* Close hint */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur text-white text-xs sm:text-sm cursor-pointer"
        onClick={onClose}
      >
        <span className="font-script">tap anywhere to close ✕</span>
      </motion.div>

      {/* Floating hearts around modal */}
      <FloatingLightboxHearts />

      <motion.div
        initial={{ scale: 0.85, y: 30, rotate: -2, opacity: 0 }}
        animate={{ scale: 1, y: 0, rotate: 0, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0, y: 20 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.35 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-2xl p-5 sm:p-8 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)] max-w-lg w-full max-h-[88vh] overflow-y-auto border-2 border-rose-200"
      >
        {/* Top bow sticker */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 sm:w-14 z-20">
          <motion.div
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <BowMiniSVG color="#e63946" />
          </motion.div>
        </div>

        {/* Top-corner sparkles */}
        <motion.div
          className="absolute top-3 left-3 z-20"
          animate={{ scale: [0.7, 1, 0.7], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <SparkleSVG className="w-5 h-5" color="#ff8fab" />
        </motion.div>
        <motion.div
          className="absolute top-3 right-3 z-20"
          animate={{ scale: [0.7, 1, 0.7], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: 0.4 }}
        >
          <SparkleSVG className="w-5 h-5" color="#e63946" />
        </motion.div>

        {/* Modal content body */}
        <div className={`p-6 sm:p-7 rounded-xl bg-gradient-to-br ${keepsake.bgGradient} border border-rose-200/80`}>
          <div className="text-center mb-4">
            <span className="inline-block px-3 py-1 rounded-full bg-white/90 border border-rose-200 font-script text-sm sm:text-base text-rose-600 font-semibold mb-2">
              {keepsake.tag} · Reason #{keepsake.id}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-rose-800 leading-tight">
              {keepsake.title}
            </h3>
            <p className="font-script text-rose-400 text-sm sm:text-base mt-1">
              For my sister, Mushfika Naznin
            </p>
          </div>

          {/* Divider */}
          <div className="my-4 flex items-center justify-center gap-2">
            <span className="h-px w-12 bg-rose-300" />
            <HeartSVG className="w-3.5 h-3.5" color="#e63946" />
            <span className="h-px w-12 bg-rose-300" />
          </div>

          {/* Highlight quote */}
          <blockquote className="my-4 p-4 rounded-lg bg-white/70 border-l-4 border-rose-400 font-handwriting text-rose-900 text-lg sm:text-xl leading-relaxed italic">
            &ldquo;{keepsake.quote}&rdquo;
          </blockquote>

          {/* Detailed loving message */}
          <div className="mt-4 font-serif-elegant text-rose-900/90 text-base sm:text-lg leading-relaxed space-y-3">
            <p>{keepsake.message}</p>
          </div>

          {/* Signature flourish */}
          <div className="mt-6 pt-4 border-t border-rose-200/60 flex items-center justify-between">
            <span className="font-script text-rose-500 text-base">
              with endless love ♡
            </span>
            <div className="flex items-center gap-1.5">
              <HeartSVG className="w-4 h-4 animate-pulse-soft" color="#e63946" />
              <HeartSVG className="w-4 h-4 animate-pulse-soft" color="#ff8fab" />
            </div>
          </div>
        </div>

        {/* Close button at bottom */}
        <div className="mt-5 text-center">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-serif-elegant text-sm font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            Close Note ♡
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Floating hearts around lightbox ---------- */
function FloatingLightboxHearts() {
  const hearts = [
    { left: "10%", top: "20%", delay: 0, color: "#ff8fab", size: 14 },
    { left: "85%", top: "30%", delay: 0.4, color: "#e63946", size: 12 },
    { left: "15%", top: "70%", delay: 0.8, color: "#ff8fab", size: 10 },
    { left: "80%", top: "75%", delay: 1.2, color: "#e63946", size: 14 },
  ];
  return (
    <div className="absolute inset-0 pointer-events-none">
      {hearts.map((h, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: h.left, top: h.top, width: h.size, height: h.size }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.4, 1, 0.4],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: h.delay,
            ease: "easeInOut",
          }}
        >
          <HeartSVG className="w-full h-full" color={h.color} />
        </motion.div>
      ))}
    </div>
  );
}
