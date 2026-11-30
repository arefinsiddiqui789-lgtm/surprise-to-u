"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { HeartSVG, SparkleSVG, LeafSVG, PaintDot } from "./decorations";

type SisterPhoto = {
  id: number;
  src: string;
  title: string;
  caption: string;
  note: string;
  tag: string;
  rotate: number;
  tape: "left" | "center" | "right";
  sticker: "heart" | "sparkle" | "bow";
  stickerColor: string;
};

const PHOTOS: SisterPhoto[] = [
  {
    id: 1,
    src: "/photos/photo-1.jpg",
    title: "Grace & Elegance",
    caption: "A timeless, elegant portrait",
    note: "Wishing you confidence, happiness, and peace in every step you take in life.",
    tag: "Elegance",
    rotate: -2.5,
    tape: "left",
    sticker: "sparkle",
    stickerColor: "#ff8fab",
  },
  {
    id: 2,
    src: "/photos/photo-2.jpg",
    title: "Serenity & Calm",
    caption: "Gentle and pleasant smile",
    note: "May your life always be filled with serenity, good health, and quiet contentment.",
    tag: "Serenity",
    rotate: 2,
    tape: "center",
    sticker: "heart",
    stickerColor: "#e63946",
  },
  {
    id: 3,
    src: "/photos/photo-3.jpg",
    title: "Bright & Cheerful",
    caption: "Radiant in traditional wear",
    note: "May your days ahead be as bright, pleasant, and cheerful as your warm smile.",
    tag: "Brightness",
    rotate: -1.8,
    tape: "right",
    sticker: "sparkle",
    stickerColor: "#e63946",
  },
  {
    id: 4,
    src: "/photos/photo-4.jpg",
    title: "Peaceful Moments",
    caption: "Enjoying the calm breeze by the water",
    note: "Praying that every year brings you tranquil days, ease of mind, and good fortune.",
    tag: "Peace of Mind",
    rotate: 2.2,
    tape: "center",
    sticker: "bow",
    stickerColor: "#ff8fab",
  },
];

export default function MemoriesGallery() {
  const [active, setActive] = useState<SisterPhoto | null>(null);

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
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full bg-rose-200/30 blur-3xl pointer-events-none" aria-hidden />

      {/* Drifting leaves */}
      <div className="absolute top-10 left-2 sm:left-8 w-12 opacity-40 rotate-12 animate-drift">
        <LeafSVG className="w-full h-auto" />
      </div>
      <div className="absolute bottom-20 right-2 sm:right-8 w-10 opacity-40 -rotate-12 animate-drift-slow">
        <LeafSVG className="w-full h-auto" color="#9bbf85" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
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
              photo moments &amp; birthday wishes
            </span>
            <PaintDot color="#ff8fab" size={8} />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-rose-500 leading-tight">
            Moments &amp; Birthday Wishes For
            <br />
            <span className="text-rose-600">Mushfika Naznin</span>
          </h2>
          <p className="mt-6 font-serif-elegant italic text-rose-900/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            A gallery of beautiful moments, wishing you good health, peace of mind, and continuous happiness.
          </p>
        </motion.div>

        {/* Polaroid scrapbook grid for the 4 photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {PHOTOS.map((photo, i) => (
            <PolaroidPhotoCard
              key={photo.id}
              photo={photo}
              index={i}
              onOpen={() => setActive(photo)}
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
            wishing you good health, peace, and happiness, Mushfika Naznin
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
          keep scrolling to see more
        </motion.p>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {active && <PhotoLightbox photo={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}

/* ---------- Polaroid Photo Card with 3D tilt ---------- */
function PolaroidPhotoCard({
  photo,
  index,
  onOpen,
}: {
  photo: SisterPhoto;
  index: number;
  onOpen: () => void;
}) {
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
      initial={{ opacity: 0, y: 50, rotate: photo.rotate * 1.5, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rotate, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        type: "spring",
        bounce: 0.35,
      }}
      style={{ perspective: 1000 }}
      className="group relative flex flex-col"
    >
      {/* Paper tape decoration on top */}
      <div
        className="absolute -top-2.5 z-30 w-14 h-5 bg-rose-200/70 backdrop-blur-sm border-l border-r border-dashed border-rose-300/60 pointer-events-none"
        style={{
          left:
            photo.tape === "left" ? "18%" : photo.tape === "right" ? "62%" : "40%",
          transform: `rotate(${photo.tape === "left" ? -6 : photo.tape === "right" ? 6 : 0}deg)`,
          boxShadow: "0 2px 5px rgba(0,0,0,0.06)",
        }}
      />

      <motion.button
        ref={ref}
        type="button"
        onClick={onOpen}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        aria-label={`View photo: ${photo.title}`}
        whileHover={{ y: -8, scale: 1.03, rotate: 0 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 280, damping: 18 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          transform: "translateZ(0)",
        }}
        className="relative w-full bg-white rounded-xl p-3 sm:p-3.5 border border-rose-100/90 cursor-pointer shadow-[0_12px_32px_-10px_rgba(90,31,42,0.18)] hover:shadow-[0_24px_50px_-12px_rgba(230,57,70,0.35)] transition-shadow duration-500 text-left"
      >
        {/* Photo Container */}
        <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-rose-50 border border-rose-100">
          <img
            src={photo.src}
            alt={photo.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* Soft vignette overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              boxShadow: "inset 0 0 35px rgba(0,0,0,0.08)",
            }}
          />

          {/* Top tag badge */}
          <div className="absolute top-2 left-2 z-10">
            <span className="font-script text-xs px-2.5 py-0.5 rounded-full bg-white/85 backdrop-blur-sm border border-rose-200 text-rose-600 font-medium">
              {photo.tag}
            </span>
          </div>

          {/* Corner sticker */}
          {photo.sticker === "heart" && (
            <motion.div
              className="absolute -top-1 -right-1 z-20 pointer-events-none"
              animate={{ y: [0, -4, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <HeartSVG className="w-5 h-5 sticker-shadow" color={photo.stickerColor} withSparkle />
            </motion.div>
          )}
          {photo.sticker === "sparkle" && (
            <motion.div
              className="absolute -top-1 -right-1 z-20 pointer-events-none"
              animate={{ scale: [0.8, 1.15, 0.8], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <SparkleSVG className="w-5 h-5 sticker-shadow" color={photo.stickerColor} />
            </motion.div>
          )}
          {photo.sticker === "bow" && (
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-7 z-20 pointer-events-none">
              <BowMiniSVG color={photo.stickerColor} />
            </div>
          )}
        </div>

        {/* Polaroid bottom caption */}
        <div className="pt-3 pb-1 px-1 text-center">
          <h3 className="font-display text-lg sm:text-xl text-rose-800 font-semibold group-hover:text-rose-600 transition-colors">
            {photo.title}
          </h3>
          <p className="mt-1 font-handwriting text-rose-900/80 text-sm leading-tight">
            {photo.caption}
          </p>
          <div className="mt-2.5 flex items-center justify-center gap-1.5 text-rose-400">
            <span className="h-px w-6 bg-rose-200" />
            <span className="font-script text-xs text-rose-500">tap to view</span>
            <span className="h-px w-6 bg-rose-200" />
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

/* ---------- Mini bow SVG ---------- */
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

/* ---------- Photo Lightbox modal ---------- */
function PhotoLightbox({
  photo,
  onClose,
}: {
  photo: SisterPhoto;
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
        background: "rgba(50, 10, 20, 0.8)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Photo view"
    >
      {/* Close button */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur text-white text-xs sm:text-sm cursor-pointer hover:bg-white/30 transition-colors"
      >
        <span className="font-script">tap anywhere to close ✕</span>
      </motion.button>

      {/* Floating hearts */}
      <FloatingLightboxHearts />

      <motion.div
        initial={{ scale: 0.85, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0, y: 20 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.35 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-2xl p-4 sm:p-6 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)] max-w-md w-full max-h-[90vh] overflow-y-auto border-2 border-rose-200"
      >
        {/* Photo Image */}
        <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-rose-50 border border-rose-100 shadow-inner">
          <img
            src={photo.src}
            alt={photo.title}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Modal Info Content */}
        <div className="mt-4 text-center px-2">
          <span className="inline-block px-3 py-0.5 rounded-full bg-rose-50 border border-rose-200 font-script text-xs sm:text-sm text-rose-600 font-medium mb-1">
            {photo.tag}
          </span>
          <h3 className="font-display text-2xl text-rose-800 leading-tight">
            {photo.title}
          </h3>
          <p className="font-script text-rose-500 text-sm mt-0.5">
            {photo.caption}
          </p>

          {/* Divider */}
          <div className="my-3 flex items-center justify-center gap-2">
            <span className="h-px w-10 bg-rose-300" />
            <HeartSVG className="w-3.5 h-3.5" color="#e63946" />
            <span className="h-px w-10 bg-rose-300" />
          </div>

          {/* Note message */}
          <p className="font-serif-elegant text-rose-900/85 text-base leading-relaxed">
            {photo.note}
          </p>

          {/* Footer note */}
          <div className="mt-4 pt-3 border-t border-rose-200/60 flex items-center justify-between text-xs text-rose-500 font-script">
            <span>happy birthday, Mushfika Naznin</span>
            <span>best wishes always ♡</span>
          </div>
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
