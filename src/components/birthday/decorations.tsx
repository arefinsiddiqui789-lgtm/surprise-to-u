"use client";

import { motion } from "framer-motion";

/**
 * Decorative SVG illustrations for Mushfika Naznin's birthday website.
 * Hand-crafted lilies, hearts, leaves, paint strokes, brushes and stickers.
 */

/* ---------- Lily (pink & white) ---------- */
export function LilySVG({
  className = "",
  primary = "#ffd6e0",
  secondary = "#ffffff",
  accent = "#e63946",
  stamen = "#f5a623",
}: {
  className?: string;
  primary?: string;
  secondary?: string;
  accent?: string;
  stamen?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 220"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`petalGrad-${primary}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={secondary} />
          <stop offset="100%" stopColor={primary} />
        </linearGradient>
        <linearGradient id={`petalGradInner-${accent}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={primary} />
          <stop offset="100%" stopColor={accent} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      {/* Stem */}
      <path
        d="M100 220 Q98 160 100 110"
        stroke="#7fa86a"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path
        d="M100 180 Q70 170 55 150 Q80 150 100 170 Z"
        fill="#9bbf85"
        opacity="0.85"
      />
      <path
        d="M100 160 Q130 150 145 130 Q120 140 100 155 Z"
        fill="#9bbf85"
        opacity="0.7"
      />
      {/* Back petals */}
      <g>
        <path
          d="M100 110 Q60 90 50 50 Q70 60 100 80 Z"
          fill={`url(#petalGrad-${primary})`}
          stroke={accent}
          strokeOpacity="0.3"
          strokeWidth="0.5"
        />
        <path
          d="M100 110 Q140 90 150 50 Q130 60 100 80 Z"
          fill={`url(#petalGrad-${primary})`}
          stroke={accent}
          strokeOpacity="0.3"
          strokeWidth="0.5"
        />
        <path
          d="M100 110 Q100 60 110 20 Q90 50 95 80 Z"
          fill={`url(#petalGradInner-${accent})`}
          stroke={accent}
          strokeOpacity="0.35"
          strokeWidth="0.5"
        />
      </g>
      {/* Front petals */}
      <path
        d="M100 110 Q70 130 55 160 Q85 145 100 115 Z"
        fill={`url(#petalGrad-${primary})`}
        stroke={accent}
        strokeOpacity="0.3"
        strokeWidth="0.5"
      />
      <path
        d="M100 110 Q130 130 145 160 Q115 145 100 115 Z"
        fill={`url(#petalGrad-${primary})`}
        stroke={accent}
        strokeOpacity="0.3"
        strokeWidth="0.5"
      />
      {/* Center */}
      <ellipse cx="100" cy="100" rx="14" ry="22" fill={primary} opacity="0.6" />
      {/* Stamens */}
      <g stroke={stamen} strokeWidth="1.4" strokeLinecap="round">
        <path d="M100 100 Q92 80 88 70" />
        <path d="M100 100 Q100 78 100 68" />
        <path d="M100 100 Q108 80 112 70" />
        <path d="M100 100 Q84 82 78 76" />
        <path d="M100 100 Q116 82 122 76" />
      </g>
      <circle cx="88" cy="70" r="2.5" fill="#d97706" />
      <circle cx="100" cy="68" r="2.5" fill="#d97706" />
      <circle cx="112" cy="70" r="2.5" fill="#d97706" />
      <circle cx="78" cy="76" r="2" fill="#d97706" />
      <circle cx="122" cy="76" r="2" fill="#d97706" />
    </svg>
  );
}

/* ---------- Heart shapes ---------- */
export function HeartSVG({
  className = "",
  color = "#e63946",
  withSparkle = false,
}: {
  className?: string;
  color?: string;
  withSparkle?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 28 C16 28 4 21 4 12 C4 7 8 4 12 4 C14 4 16 6 16 8 C16 6 18 4 20 4 C24 4 28 7 28 12 C28 21 16 28 16 28 Z"
        fill={color}
      />
      {withSparkle && (
        <>
          <circle cx="22" cy="8" r="1" fill="#fff" opacity="0.9" />
          <circle cx="10" cy="14" r="0.8" fill="#fff" opacity="0.7" />
        </>
      )}
    </svg>
  );
}

/* ---------- Sparkle / star sticker ---------- */
export function SparkleSVG({ className = "", color = "#e63946" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M12 2 C12.5 6 13 8 17 9 C13 10 12.5 12 12 16 C11.5 12 11 10 7 9 C11 8 11.5 6 12 2 Z"
        fill={color}
      />
      <path
        d="M19 14 C19.2 16 19.5 17 21 17.5 C19.5 18 19.2 19 19 21 C18.8 19 18.5 18 17 17.5 C18.5 17 18.8 16 19 14 Z"
        fill={color}
        opacity="0.8"
      />
    </svg>
  );
}

/* ---------- Small leaf / sprig ---------- */
export function LeafSVG({ className = "", color = "#9bbf85" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 60 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M30 78 Q30 50 30 20"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M30 60 Q12 55 6 40 Q22 42 30 56 Z" fill={color} opacity="0.85" />
      <path d="M30 50 Q48 45 54 30 Q38 32 30 46 Z" fill={color} opacity="0.7" />
      <path d="M30 38 Q16 32 12 18 Q24 22 30 32 Z" fill={color} opacity="0.7" />
    </svg>
  );
}

/* ---------- Painter palette ---------- */
export function PaletteSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Palette body */}
      <path
        d="M120 20 C60 20 20 60 20 110 C20 150 50 180 90 180 C100 180 105 175 105 168 C105 160 100 155 100 148 C100 138 110 132 122 132 L160 132 C200 132 220 110 220 80 C220 45 175 20 120 20 Z"
        fill="#fff8f3"
        stroke="#c8113e"
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      {/* Thumb hole */}
      <ellipse cx="90" cy="165" rx="14" ry="8" fill="#fff8f3" stroke="#c8113e" strokeOpacity="0.4" strokeWidth="2" />
      {/* Paint blobs */}
      <circle cx="65" cy="65" r="14" fill="#ff8fab" />
      <circle cx="105" cy="50" r="13" fill="#e63946" />
      <circle cx="150" cy="55" r="14" fill="#ffd9c0" />
      <circle cx="185" cy="85" r="13" fill="#e6e0fa" />
      <circle cx="180" cy="120" r="12" fill="#d5f5e3" />
      <circle cx="140" cy="100" r="11" fill="#fff3b0" />
      {/* Highlight */}
      <ellipse cx="100" cy="50" rx="40" ry="12" fill="#ffffff" opacity="0.45" />
    </svg>
  );
}

/* ---------- Paint brush ---------- */
export function BrushSVG({
  className = "",
  bristle = "#e63946",
  rotate = 0,
}: {
  className?: string;
  bristle?: string;
  rotate?: number;
}) {
  return (
    <svg
      viewBox="0 0 60 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {/* Bristles */}
      <path
        d="M30 62 Q22 50 24 35 Q28 22 30 10 Q32 22 36 35 Q38 50 30 62 Z"
        fill={bristle}
      />
      <path
        d="M30 60 Q26 48 27 35 Q29 22 30 14 Q31 22 33 35 Q34 48 30 60 Z"
        fill={bristle}
        opacity="0.7"
      />
      {/* Metal ferrule */}
      <rect x="22" y="62" width="16" height="22" rx="2" fill="#d1d1d1" />
      <rect x="22" y="62" width="16" height="6" fill="#b0b0b0" />
      {/* Handle */}
      <rect x="24" y="80" width="12" height="100" rx="3" fill="#a0522d" />
    </svg>
  );
}

/* ---------- Paint stroke / splash ---------- */
export function PaintStrokeSVG({
  className = "",
  color = "#ff8fab",
  variant = 1,
}: {
  className?: string;
  color?: string;
  variant?: 1 | 2 | 3 | 4;
}) {
  const paths: Record<number, string> = {
    1: "M10 80 Q30 20 70 30 Q120 40 150 10 Q180 30 200 60 Q210 90 180 110 Q150 130 100 120 Q40 110 10 80 Z",
    2: "M20 40 C40 10 80 10 100 40 C120 70 160 70 180 40 C200 10 220 30 220 60 C220 100 180 120 140 110 C100 100 60 130 30 100 C10 80 10 60 20 40 Z",
    3: "M30 60 C40 30 80 20 100 40 C110 50 120 30 140 40 C170 50 200 30 210 70 C220 110 180 130 140 120 C100 110 60 140 40 110 C20 90 20 80 30 60 Z",
    4: "M10 100 C20 60 60 40 90 60 C110 70 130 50 150 70 C180 90 210 70 210 100 C210 130 170 140 130 130 C90 120 50 150 20 130 C10 120 5 110 10 100 Z",
  };
  return (
    <svg
      viewBox="0 0 220 150"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d={paths[variant]} fill={color} opacity="0.85" />
      <path d={paths[variant]} fill="white" opacity="0.18" />
    </svg>
  );
}

/* ---------- Cute bow sticker ---------- */
export function BowSVG({ className = "", color = "#e63946" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 80 60" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M40 30 Q15 5 5 25 Q5 40 25 35 Z" fill={color} />
      <path d="M40 30 Q65 5 75 25 Q75 40 55 35 Z" fill={color} />
      <path d="M40 30 Q15 55 5 35 Q5 25 25 25 Z" fill={color} opacity="0.85" />
      <path d="M40 30 Q65 55 75 35 Q75 25 55 25 Z" fill={color} opacity="0.85" />
      <ellipse cx="40" cy="30" rx="6" ry="8" fill={color} />
      <ellipse cx="40" cy="28" rx="4" ry="3" fill="#fff8f3" opacity="0.6" />
    </svg>
  );
}

/* ---------- Paint dot ---------- */
export function PaintDot({ color, size = 8 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" aria-hidden="true">
      <circle cx="5" cy="5" r="4.5" fill={color} />
      <circle cx="4" cy="4" r="1.5" fill="white" opacity="0.6" />
    </svg>
  );
}

/* ---------- Floating background hearts ---------- */
export function FloatingHearts() {
  const hearts = Array.from({ length: 5 });
  const palette = ["#e63946", "#ff8fab", "#ffd6e0", "#c8113e", "#ff6b9d"];
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {hearts.map((_, i) => {
        const left = (i * 19 + 7) % 100;
        const size = 10 + ((i * 3) % 8);
        const duration = 18 + (i % 4) * 4;
        const delay = (i * 2.7) % 10;
        const color = palette[i % palette.length];
        return (
          <div
            key={i}
            className="absolute opacity-70"
            style={{
              left: `${left}%`,
              bottom: "-30px",
              width: size,
              height: size,
              animation: `float-up ${duration}s linear ${delay}s infinite`,
            }}
          >
            <HeartSVG className="w-full h-full" color={color} withSparkle={false} />
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Sparkle particles ---------- */
export function SparkleField({ count = 8 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${(i * 11 + 7) % 95}%`,
            top: `${(i * 17 + 5) % 90}%`,
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
          transition={{
            duration: 2 + (i % 3),
            repeat: Infinity,
            delay: (i % 5) * 0.4,
          }}
        >
          <SparkleSVG className="w-3 h-3" color={i % 2 ? "#e63946" : "#ff8fab"} />
        </motion.div>
      ))}
    </div>
  );
}
