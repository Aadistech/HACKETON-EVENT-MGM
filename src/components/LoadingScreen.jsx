import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LOGOS = {
  mgm: "https://mgmccsitcoc.org/images/logo.png",
  zentech: "https://teju0051.github.io/Assets/zentehc-remove-bg.png",
  hexmind: "https://www.hexmind.in/HEXMIND-WHITE-BG.png",
};

/**
 * Film-opening intro timeline (ms):
 * 0        : Full white screen, "Organized by" fades in (red)
 * 2000     : MGM logo fades in below "Organized by"
 * 4000     : Act 1 fades out
 * 4700     : "Our Technology Partner" + Zen-Tech logo fades in
 * 8700     : Act 2 fades out (4s display)
 * 9400     : "Our Innovation Partner" + HexMind logo fades in
 * 13400    : Whole loading screen fades out (4s display)
 * 14250    : Unmounted, site fully revealed
 */
export default function LoadingScreen({ onComplete }) {
  const [act, setAct] = useState(1); // 1 | 2 | 3 | 0 (transition blank)
  const [showMgmLogo, setShowMgmLogo] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Preload logos so each frame appears instantly without flicker
  useEffect(() => {
    Object.values(LOGOS).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Lock page scroll while intro plays
  useEffect(() => {
    if (isDone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isDone]);

  // Orchestrate cinematic title-card sequence
  useEffect(() => {
    const timers = [];
    const schedule = (fn, delay) => {
      timers.push(window.setTimeout(fn, delay));
    };

    // Act 1: "Organized by" appears immediately; MGM logo appears after 2s
    schedule(() => setShowMgmLogo(true), 2000);
    // Fade out Act 1 after 2s showing MGM logo
    schedule(() => setAct(0), 4000);

    // Act 2: "Our Technology Partner" + Zen-Tech logo (shown for 4s)
    schedule(() => setAct(2), 4700);
    schedule(() => setAct(0), 8700);

    // Act 3: "Our Innovation Partner" + HexMind logo (shown for 4s)
    schedule(() => setAct(3), 9400);
    // Fade out entire white loading screen to reveal the site
    schedule(() => {
      setAct(0);
      setIsClosing(true);
    }, 13400);
    schedule(() => {
      setIsDone(true);
      onCompleteRef.current?.();
    }, 14250);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSkip = () => {
    setAct(0);
    setIsClosing(true);
    window.setTimeout(() => {
      setIsDone(true);
      onCompleteRef.current?.();
    }, 450);
  };

  if (isDone) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isClosing ? 0 : 1 }}
      transition={{ duration: isClosing ? 0.8 : 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-white px-6 select-none ${
        isClosing ? "pointer-events-none" : ""
      }`}
      role="status"
      aria-live="polite"
      aria-label="Opening intro for NEXUSHACK 2027"
    >
      {/* Subtle cinematic vignette on white stage */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(225,29,72,0.04)_100%)]"
        aria-hidden="true"
      />

      {/* Top & bottom thin red film accent lines */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isClosing ? 0 : 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-center bg-gradient-to-r from-transparent via-crimson-neon to-transparent opacity-70"
        aria-hidden="true"
      />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isClosing ? 0 : 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-center bg-gradient-to-r from-transparent via-crimson-neon to-transparent opacity-70"
        aria-hidden="true"
      />

      {/* Center Film Title Stage */}
      <div className="relative z-10 flex min-h-[260px] w-full max-w-2xl flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          {act === 1 && (
            <motion.div
              key="act-organized"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <p className="font-display text-2xl font-bold uppercase tracking-[0.26em] text-crimson-neon sm:text-3xl md:text-4xl">
                Organized by
              </p>

              <div className="mt-8 flex h-28 items-center justify-center sm:h-36">
                <AnimatePresence>
                  {showMgmLogo && (
                    <motion.img
                      key="mgm-logo"
                      src={LOGOS.mgm}
                      alt="MGM College of CS and IT"
                      initial={{ opacity: 0, scale: 0.88, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      className="max-h-28 w-auto object-contain sm:max-h-36"
                    />
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {act === 2 && (
            <motion.div
              key="act-tech"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <p className="font-display text-xl font-bold uppercase tracking-[0.22em] text-crimson-neon sm:text-3xl md:text-4xl">
                Our Technology Partner
              </p>

              <motion.img
                src={LOGOS.zentech}
                alt="Zen-Tech"
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 max-h-24 w-auto max-w-[85vw] object-contain sm:max-h-32"
              />
            </motion.div>
          )}

          {act === 3 && (
            <motion.div
              key="act-innovation"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <p className="font-display text-xl font-bold uppercase tracking-[0.22em] text-crimson-neon sm:text-3xl md:text-4xl">
                Our Innovation Partner
              </p>

              <motion.img
                src={LOGOS.hexmind}
                alt="HexMind"
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 max-h-24 w-auto max-w-[85vw] object-contain sm:max-h-32"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-6 bottom-6 z-20 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400 transition-colors hover:text-crimson-neon"
      >
        Skip Intro →
      </button>
    </motion.div>
  );
}
