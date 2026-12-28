import React, { useEffect } from "react";
import { eventConfig } from "../config/eventConfig";

export default function UnderDevModal({ isOpen, onClose, customTitle }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { badge, title, message, buttonText } = eventConfig.siteNotice;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-rose-500/30 bg-[#0d0d11] p-6 text-center shadow-[0_0_50px_rgba(244,63,94,0.2)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Glow Accent */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-rose-500 to-transparent" />

        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085"
            />
          </svg>
        </div>

        <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-rose-400 uppercase">
          {badge}
        </p>

        <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
          {customTitle || title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-zinc-300">{message}</p>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold tracking-wide text-white transition hover:bg-rose-500 active:scale-[0.99]"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
