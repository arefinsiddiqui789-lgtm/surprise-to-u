"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { HeartSVG, LilySVG, SparkleSVG, LeafSVG } from "./decorations";

/* ============================================================
 * BirthdayMessage — the handwritten letter section.
 *
 * Includes:
 *   - <WritingText>    : types out text char-by-char with a blinking cursor
 *   - <EnvelopeOverlay>: sealed theater-curtain that opens on click
 *
 * Both helpers live in this file because they're only used here,
 * which keeps the project structure simple to read end-to-end.
 * ========================================================== */

// Letter paragraphs — typed out one after another.
const PARAGRAPHS: { text: string; highlight?: boolean }[] = [
  {
    text:
      "Happy birthday, my wonderful sister. Today the world feels a little softer, warmer, and so much brighter — all because it's the day you came into it.",
  },
  {
    text:
      "Having you as my sister is one of life's greatest gifts. From the countless laughs we've shared to the quiet comfort of always knowing you have my back, you make every ordinary day feel special.",
  },
  {
    text:
      "May this year bring you boundless happiness, peace in your heart, success in all your dreams, and all the love you so generously give to everyone around you.",
  },
  {
    text: "Happy birthday, Mushfika Naznin. You will always be cherished, today and forever.",
    highlight: true,
  },
];

const SIGNATURE_LINES = [
  { text: "with all my love and prayers,", className: "font-handwriting text-rose-400 text-base sm:text-lg" },
  { text: "your loving sibling", className: "font-display text-3xl sm:text-4xl text-rose-500 mt-1" },
];

export default function BirthdayMessage() {
  // envelope open state — writing doesn't begin until this is true
  const [letterOpened, setLetterOpened] = useState(false);
  // index of the paragraph currently being written
  const [activeIdx, setActiveIdx] = useState(0);
  // whether the signature has begun writing
  const [sigStarted, setSigStarted] = useState(false);
  // which signature line is currently being written
  const [sigIdx, setSigIdx] = useState(0);
  const [allDone, setAllDone] = useState(false);

  const handleOpen = () => setLetterOpened(true);

  const handleParagraphDone = () => {
    setActiveIdx((i) => {
      const next = i + 1;
      if (next >= PARAGRAPHS.length) {
        setTimeout(() => setSigStarted(true), 500);
        return i;
      }
      return next;
    });
  };

  const handleSigLineDone = () => {
    setSigIdx((i) => {
      const next = i + 1;
      if (next >= SIGNATURE_LINES.length) {
        setAllDone(true);
        return i;
      }
      return next;
    });
  };

  return (
    <section
      id="birthday-message"
      className="relative px-4 py-20 sm:py-28 md:py-32 bg-rose-blush overflow-hidden"
    >
      {/* Decorative side leaves */}
      <div className="absolute top-10 left-2 sm:left-6 w-16 sm:w-24 opacity-60 rotate-12 animate-drift">
        <LeafSVG className="w-full h-auto" />
      </div>
      <div className="absolute bottom-10 right-2 sm:right-6 w-14 sm:w-20 opacity-60 -rotate-12 animate-drift-slow">
        <LeafSVG className="w-full h-auto" color="#9bbf85" />
      </div>

      {/* Floating lilies on the side */}
      <div className="hidden md:block absolute top-1/3 -left-10 w-32 opacity-70 -rotate-12 animate-sway">
        <LilySVG className="w-full h-auto" primary="#ffd6e0" secondary="#fff" accent="#e63946" />
      </div>
      <div className="hidden md:block absolute top-1/4 -right-10 w-32 opacity-70 rotate-12 animate-sway">
        <LilySVG className="w-full h-auto" primary="#ff8fab" secondary="#ffe5ec" accent="#c8113e" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <HeartSVG className="w-4 h-4" color="#e63946" />
            <span className="font-script text-rose-400 text-xl sm:text-2xl tracking-wide">
              a letter, just for you
            </span>
            <HeartSVG className="w-4 h-4" color="#e63946" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-rose-500 leading-tight">
            To My Dearest Sister,
            <br />
            <span className="text-rose-600">Mushfika Naznin</span>
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-3 font-script text-rose-400/80 text-sm sm:text-base"
          >
            {letterOpened ? "watch as it writes itself to you" : "a sealed letter, waiting to be opened"}
          </motion.p>
        </motion.div>

        {/* Letter paper with sealed-envelope overlay */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotate: -1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="tape-corner relative"
        >
          <article className="letter-paper relative rounded-[2rem] px-6 sm:px-10 md:px-14 py-12 sm:py-16 md:py-20">
            {/* Single subtle corner sparkle (top-right only) */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
              <SparkleSVG className="w-4 h-4 animate-sparkle" color="#ff8fab" />
            </div>

            {/* Writing area */}
            <div className="font-handwriting text-rose-900/85 text-lg sm:text-xl md:text-2xl leading-[2] space-y-5 sm:space-y-6 text-left min-h-[300px]">
              {PARAGRAPHS.map((p, i) => {
                if (i > activeIdx) return null;
                const isActive = i === activeIdx;
                return (
                  <div key={i} className={p.highlight ? "text-rose-500" : ""}>
                    {isActive ? (
                      <WritingText
                        text={p.text}
                        speed={28}
                        showCursor
                        enabled={letterOpened}
                        startDelay={i === 0 ? 900 : 0}
                        onDone={handleParagraphDone}
                        className="block"
                      />
                    ) : (
                      <p>{p.text}</p>
                    )}
                  </div>
                );
              })}

              {/* Signature — begins writing after all paragraphs are done */}
              <AnimatePresence>
                {sigStarted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-10 sm:mt-12 text-right"
                  >
                    {SIGNATURE_LINES.map((line, i) => {
                      if (i > sigIdx) return null;
                      const isActive = i === sigIdx;
                      return (
                        <div key={i} className="mt-1">
                          {isActive ? (
                            <WritingText
                              text={line.text}
                              speed={55}
                              enabled={letterOpened}
                              startDelay={i === 0 ? 0 : 200}
                              showCursor={!allDone || i === sigIdx}
                              onDone={handleSigLineDone}
                              className={line.className}
                            />
                          ) : (
                            <p className={line.className}>{line.text}</p>
                          )}
                        </div>
                      );
                    })}

                    {/* Final heart flourish */}
                    {allDone && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.7, type: "spring", bounce: 0.5 }}
                        className="inline-flex items-center gap-1 mt-2 text-rose-400"
                      >
                        <HeartSVG className="w-4 h-4 animate-pulse-soft" color="#e63946" />
                        <span className="font-script text-xl">sisters forever</span>
                        <HeartSVG className="w-4 h-4 animate-pulse-soft" color="#e63946" />
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Single corner lily for softness */}
            <div className="absolute bottom-3 right-4 sm:bottom-5 sm:right-6 w-10 sm:w-14 -rotate-6 opacity-80">
              <LilySVG className="w-full h-auto" primary="#ff8fab" secondary="#ffe5ec" accent="#c8113e" />
            </div>

            {/* Sealed-envelope curtain overlay (covers the letter until clicked) */}
            <EnvelopeOverlay opened={letterOpened} onOpen={handleOpen} />
          </article>
        </motion.div>

        {/* Below the letter */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-8 font-script text-rose-400/80 text-base sm:text-lg"
        >
          keep scrolling, there&apos;s a little more waiting for you
        </motion.p>
      </div>
    </section>
  );
}

/* ============================================================
 * WritingText — types out text one character at a time
 * with a soft blinking cursor. Triggers when scrolled into view.
 * ========================================================== */
type WritingTextProps = {
  text: string;
  className?: string;
  speed?: number;
  startDelay?: number;
  showCursor?: boolean;
  onDone?: () => void;
  as?: "p" | "span" | "h2" | "h3";
  enabled?: boolean;
};

function WritingText({
  text,
  className = "",
  speed = 32,
  startDelay = 0,
  showCursor = true,
  onDone,
  as = "p",
  enabled = true,
}: WritingTextProps) {
  const [visibleChars, setVisibleChars] = useState(0);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (!inView || !enabled) return;
    const startTimer = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(startTimer);
  }, [inView, startDelay, enabled]);

  useEffect(() => {
    if (!started) return;

    let i = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const finish = () => {
      setDone(true);
      onDoneRef.current?.();
    };

    const tick = () => {
      i += 1;
      setVisibleChars(i);
      if (i >= text.length) {
        finish();
        return;
      }
      const ch = text[i - 1];
      let next = speed;
      if (ch === "." || ch === "!" || ch === "?") next = speed * 7;
      else if (ch === "," || ch === ";" || ch === "—") next = speed * 3.5;
      else if (ch === " ") next = speed * 0.7;
      if (!prefersReduced) next *= 0.7 + Math.random() * 0.6;
      else next = Math.min(next, 8);
      timeout = setTimeout(tick, next);
    };
    timeout = setTimeout(tick, prefersReduced ? 0 : speed);
    return () => clearTimeout(timeout);
  }, [started, speed, text]);

  const Tag = as as React.ElementType;

  return (
    <Tag ref={ref as any} className={className} aria-label={text} role="text">
      <span aria-hidden="true">{text.slice(0, visibleChars)}</span>
      {showCursor && !done && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block ml-0.5 -mb-0.5 w-[2px] h-[0.9em] bg-rose-500 align-middle rounded"
        />
      )}
      <span className="sr-only">{text}</span>
    </Tag>
  );
}

/* ============================================================
 * EnvelopeOverlay — sealed theater-curtain that opens on click.
 *
 * Two fabric panels meet in the middle (where the wax seal sits).
 * On click: the seal splits in half (one half rides each panel)
 * and the panels slide apart like real curtains parting.
 * ========================================================== */
function EnvelopeOverlay({
  opened,
  onOpen,
}: {
  opened: boolean;
  onOpen: () => void;
}) {
  return (
    <AnimatePresence>
      {!opened && (
        <motion.div
          key="curtain"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 z-30 cursor-pointer select-none overflow-hidden rounded-[2rem]"
          onClick={onOpen}
          aria-label="Tap to open the curtains and reveal your letter"
          role="button"
        >
          {/* Left curtain panel */}
          <motion.div
            initial={{ x: "0%" }}
            animate={opened ? { x: "-102%" } : { x: "0%" }}
            exit={{ x: "-102%" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 bottom-0 left-0 w-1/2"
            style={{ originX: 1 }}
          >
            <CurtainPanel side="left" />
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2">
              <WaxSealHalf side="left" />
            </div>
          </motion.div>

          {/* Right curtain panel */}
          <motion.div
            initial={{ x: "0%" }}
            animate={opened ? { x: "102%" } : { x: "0%" }}
            exit={{ x: "102%" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 bottom-0 right-0 w-1/2"
            style={{ originX: 0 }}
          >
            <CurtainPanel side="right" />
            <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2">
              <WaxSealHalf side="right" />
            </div>
          </motion.div>

          {/* Sparkles trailing the parting curtains */}
          {opened && (
            <>
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.2, 0.5],
                    y: [0, -30 - i * 10, -60 - i * 10],
                  }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ marginLeft: `${(i - 2) * 8}px` }}
                >
                  <SparkleSVG className="w-5 h-5" color={i % 2 ? "#ff8fab" : "#e63946"} />
                </motion.div>
              ))}
            </>
          )}

          {/* Pre-open decorative overlay (calligraphy + button) */}
          <motion.div
            animate={opened ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 pointer-events-none flex flex-col items-center justify-between py-8 sm:py-10"
          >
            <div className="text-center">
              <p className="font-script text-rose-600 text-2xl sm:text-3xl drop-shadow-sm">
                For Mushfika Naznin
              </p>
              <p className="font-script text-rose-500/70 text-xs sm:text-sm mt-1">
                a sister&apos;s letter, sealed with love
              </p>
            </div>

            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 via-rose-400 to-pink-500 text-white shadow-[0_10px_30px_-8px_rgba(230,57,70,0.6)]"
            >
              <span className="font-script text-base sm:text-lg">tap to open</span>
            </motion.div>
          </motion.div>

          {/* Floating hearts around the sealed curtain */}
          <motion.div
            className="absolute -top-3 left-1/3 w-4 h-4 pointer-events-none"
            animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <HeartSVG color="#e63946" className="w-full h-full" />
          </motion.div>
          <motion.div
            className="absolute top-1/2 -right-3 w-3 h-3 pointer-events-none"
            animate={{ y: [0, -12, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
          >
            <HeartSVG color="#ff8fab" className="w-full h-full" />
          </motion.div>
          <motion.div
            className="absolute -bottom-2 left-1/4 w-3 h-3 pointer-events-none"
            animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          >
            <HeartSVG color="#c8113e" className="w-full h-full" />
          </motion.div>

          {/* Corner sparkles */}
          <SparkleSVG className="absolute top-3 right-3 w-5 h-5 animate-sparkle pointer-events-none" color="#e63946" />
          <SparkleSVG className="absolute top-3 left-3 w-4 h-4 animate-sparkle pointer-events-none" color="#ff8fab" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Curtain panel — fabric look with vertical folds ---------- */
function CurtainPanel({ side }: { side: "left" | "right" }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          side === "left"
            ? "linear-gradient(90deg, #ff8fab 0%, #e63946 35%, #c8113e 70%, #a30d2e 100%)"
            : "linear-gradient(270deg, #ff8fab 0%, #e63946 35%, #c8113e 70%, #a30d2e 100%)",
        boxShadow:
          side === "left"
            ? "inset -20px 0 40px -10px rgba(0,0,0,0.25), inset 8px 0 12px -4px rgba(255,255,255,0.25)"
            : "inset 20px 0 40px -10px rgba(0,0,0,0.25), inset -8px 0 12px -4px rgba(255,255,255,0.25)",
      }}
    >
      <div
        className="absolute inset-0 opacity-40 mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.35) 0px, rgba(0,0,0,0.35) 2px, transparent 2px, transparent 18px, rgba(255,255,255,0.25) 18px, rgba(255,255,255,0.25) 20px, transparent 20px, transparent 38px)",
          backgroundSize: "38px 100%",
        }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            side === "left"
              ? "linear-gradient(120deg, rgba(255,255,255,0.5) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.15) 100%)"
              : "linear-gradient(60deg, rgba(255,255,255,0.5) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.15) 100%)",
        }}
      />
      <div
        className="absolute top-0 bottom-0 w-12"
        style={
          side === "left"
            ? { right: 0, background: "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 100%)" }
            : { left: 0, background: "linear-gradient(270deg, transparent 0%, rgba(0,0,0,0.35) 100%)" }
        }
      />
    </div>
  );
}

/* ---------- Wax seal — splits vertically when curtains part ---------- */
function WaxSealHalf({ side }: { side: "left" | "right" }) {
  return (
    <div className="relative">
      <div
        className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, #d12c3d 0%, #a30d2e 60%, #6e0420 100%)",
          boxShadow:
            "0 8px 20px rgba(110, 4, 32, 0.5), inset 0 2px 6px rgba(255,255,255,0.25), inset 0 -4px 8px rgba(0,0,0,0.3)",
          clipPath:
            side === "left"
              ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
              : "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        }}
      >
        <div
          className="absolute inset-2 rounded-full border-2 border-dashed border-rose-200/40"
          style={{ transform: side === "left" ? "translateX(-50%)" : "translateX(50%)" }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={side === "left" ? { left: "100%", transform: "translate(-50%, -50%)" } : { right: "100%", transform: "translate(50%, -50%)" }}
        >
          <div className="relative w-9 h-9 sm:w-11 sm:h-11">
            <div
              className="absolute inset-0 overflow-hidden"
              style={
                side === "left"
                  ? { clipPath: "polygon(0 0, 50% 0, 50% 100%, 0 100%)" }
                  : { clipPath: "polygon(50% 0, 100% 0, 100% 100%, 50% 100%)" }
              }
            >
              <HeartSVG className="w-full h-full" color="#fff" withSparkle />
            </div>
          </div>
        </div>
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-rose-950/40 to-transparent"
          style={side === "left" ? { right: -1 } : { left: -1 }}
        />
      </div>
    </div>
  );
}
