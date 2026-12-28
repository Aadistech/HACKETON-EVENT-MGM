import React, { useEffect, useState } from "react";

const TARGET_TITLE = "NEXUSHACK";
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/$%";
const BOOT_STEPS = [
  "INITIALIZING ARENA PROTOCOL",
  "SYNCING 3RD FLOOR LAB 2 NODE",
  "CALIBRATING HEXZENTECH CORE",
  "ENCRYPTING CHALLENGE TRACKS",
  "SYSTEM READY // LAUNCHING",
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [decodedTitle, setDecodedTitle] = useState("#########");
  const [stepIndex, setStepIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  // Lock background scroll while preloader is active
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Smooth non-linear progress counter (0 -> 100 in ~2.2s)
  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Cubic ease-out-in feel for high-end motion
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const pct = Math.min(100, Math.round(eased * 100));

      setProgress(pct);
      setStepIndex(
        Math.min(
          BOOT_STEPS.length - 1,
          Math.floor((pct / 100) * BOOT_STEPS.length),
        ),
      );

      // Kinetic cipher decode synchronized with progress
      const lockedCount = Math.floor((pct / 100) * TARGET_TITLE.length);
      const nextText = TARGET_TITLE.split("")
        .map((char, idx) => {
          if (idx < lockedCount) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      setDecodedTitle(nextText);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDecodedTitle(TARGET_TITLE);
        setTimeout(() => {
          setIsExiting(true);
          document.body.style.overflow = "";
        }, 220);
        setTimeout(() => {
          setIsDone(true);
          onComplete?.();
        }, 980);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  if (isDone) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden select-none ${
        isExiting ? "pointer-events-none" : ""
      }`}
      aria-label="Loading NEXUSHACK 2027"
    >
      {/* Top Cinematic Shutter Panel */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#060608] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(225,29,72,0.18),transparent_65%)]" />
      </div>

      {/* Bottom Cinematic Shutter Panel */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#060608] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(225,29,72,0.16),transparent_65%)]" />
      </div>

      {/* Center Laser Seam Line on Exit */}
      <div
        className={`absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-rose-500 to-transparent shadow-[0_0_25px_#f43f5e] transition-opacity duration-500 ${
          isExiting ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Subtle Tech Grid + Scanline Overlay */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isExiting ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #f43f5e 1px, transparent 1px), linear-gradient(to bottom, #f43f5e 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="nx-scanline absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-rose-500/10 to-transparent" />
      </div>

      {/* Main Content Stage */}
      <div
        className={`relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center transition-all duration-500 ${
          isExiting ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Hexagonal Orbital Reactor */}
        <div className="relative mb-8 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          {/* Outer Rotating Dashed Ring */}
          <svg
            viewBox="0 0 120 120"
            className="nx-spin-slow absolute inset-0 h-full w-full text-rose-500/40"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
          </svg>

          {/* Counter-Rotating Hex Frame */}
          <svg
            viewBox="0 0 120 120"
            className="nx-spin-reverse absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)] text-rose-500"
          >
            <polygon
              points="60,6 108,33 108,87 60,114 12,87 12,33"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
          </svg>

          {/* Progress Arc */}
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="60"
              cy="60"
              r="44"
              fill="none"
              stroke="rgba(244,63,94,0.12)"
              strokeWidth="2.5"
            />
            <circle
              cx="60"
              cy="60"
              r="44"
              fill="none"
              stroke="#f43f5e"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 44}
              strokeDashoffset={2 * Math.PI * 44 * (1 - progress / 100)}
              className="drop-shadow-[0_0_10px_rgba(244,63,94,0.85)]"
            />
          </svg>

          {/* Center Core Emblem */}
          <div className="relative flex h-16 w-16 flex-col items-center justify-center rounded-xl border border-rose-500/40 bg-rose-500/10 shadow-[0_0_30px_rgba(244,63,94,0.28)] backdrop-blur-md">
            <span className="font-mono text-2xl font-black tracking-tighter text-white drop-shadow-[0_0_12px_rgba(244,63,94,0.8)]">
              NX
            </span>
          </div>
        </div>

        {/* Decoded Brand Lockup */}
        <p className="mb-2 text-[11px] font-semibold tracking-[0.32em] text-zinc-400 uppercase sm:text-xs">
          MGM COLLEGE OF CS &amp; IT • HEXZENTECH
        </p>

        <h1 className="font-mono text-4xl font-black tracking-[0.16em] text-white sm:text-6xl">
          {decodedTitle}
        </h1>

        <div className="mt-1 flex items-center gap-3">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-rose-500 sm:w-12" />
          <span className="font-mono text-xl font-extrabold tracking-[0.28em] text-rose-500 drop-shadow-[0_0_16px_rgba(244,63,94,0.75)] sm:text-2xl">
            2027
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-rose-500 sm:w-12" />
        </div>

        {/* High-Precision Progress Bar + Telemetry */}
        <div className="mt-8 w-full max-w-sm">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase sm:text-xs">
            <span className="truncate pr-3 text-left">
              {BOOT_STEPS[stepIndex]}
            </span>
            <span className="shrink-0 font-bold text-rose-400">
              {String(progress).padStart(3, "0")}%
            </span>
          </div>

          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-zinc-900 ring-1 ring-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-700 via-rose-500 to-rose-300 shadow-[0_0_18px_rgba(244,63,94,0.9)] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Partner Crests Footer Strip */}
        <div className="mt-8 flex items-center justify-center gap-4 opacity-80 sm:gap-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 p-1">
            <img
              src="https://mgmccsitcoc.org/images/logo.png"
              alt="MGM College"
              className="h-full w-full object-contain"
            />
          </div>
          <span className="h-4 w-[1px] bg-white/15" />
          <img
            src="https://teju0051.github.io/Assets/zentehc-remove-bg.png"
            alt="Zen-Tech"
            className="h-8 w-auto object-contain"
          />
          <span className="h-4 w-[1px] bg-white/15" />
          <div className="flex h-8 items-center justify-center rounded-lg bg-white/95 px-2 py-1">
            <img
              src="https://www.hexmind.in/HEXMIND-WHITE-BG.png"
              alt="HexMind"
              className="h-full w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
