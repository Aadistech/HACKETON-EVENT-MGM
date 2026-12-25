import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, ChevronDown, MapPin, ShieldAlert, Terminal } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import CountdownTimer from './CountdownTimer';

export default function Hero({ onRegisterClick }) {
  const { identity, dates } = eventConfig;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-16 sm:px-6 lg:px-8"
    >
      {/* Decorative HUD corner brackets */}
      <div
        className="pointer-events-none absolute top-24 left-6 hidden h-16 w-16 border-t-2 border-l-2 border-crimson-neon/40 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 right-6 hidden h-16 w-16 border-t-2 border-r-2 border-crimson-neon/40 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-6 hidden h-16 w-16 border-b-2 border-l-2 border-crimson-neon/40 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-6 hidden h-16 w-16 border-b-2 border-r-2 border-crimson-neon/40 lg:block"
        aria-hidden="true"
      />

      {/* Ambient radial energy ring */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-crimson-neon/10 sm:h-[700px] sm:w-[700px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-crimson-neon/15 sm:h-[490px] sm:w-[490px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-crimson-neon/35 bg-crimson-neon/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-crimson-glow backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-crimson-neon animate-pulse" />
          <span>{identity.statusBadge}</span>
        </motion.div>

        {/* College / Committee Logo Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-6 flex flex-col items-center gap-2 sm:flex-row sm:gap-3"
        >
          {identity.collegeLogoUrl ? (
            <img
              src={identity.collegeLogoUrl}
              alt={`${identity.eventName} by ${identity.organizingCommittee} Logo`}
              className="h-14 w-14 object-contain drop-shadow-[0_0_16px_rgba(255,31,61,0.55)]"
            />
          ) : (
            <div className="clip-corner-sm flex h-12 w-12 items-center justify-center border border-crimson-neon/50 bg-charcoal/90 font-display text-xs font-bold text-crimson-glow shadow-neon-sm">
              LOGO
            </div>
          )}
          <div className="text-center sm:text-left">
            <div className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-sm">
              {identity.collegeName}
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              {identity.organizingCommittee}
            </div>
          </div>
        </motion.div>

        {/* Edition Pill */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-crimson-glow"
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>
            {identity.edition} // {dates.durationLabel}
          </span>
        </motion.div>

        {/* Main Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-display text-4xl font-black uppercase leading-[1.06] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]"
        >
          <span className="block">{identity.eventName}</span>
          <span className="mt-1 block text-crimson-neon neon-text">{identity.year}</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-5 font-heading text-base font-bold uppercase tracking-[0.28em] text-white/95 sm:text-xl md:text-2xl"
        >
          {identity.tagline}
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base md:text-lg"
        >
          {identity.subtitle}
        </motion.p>

        {/* Date & Location Meta */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs sm:gap-5 sm:text-sm"
        >
          <div className="inline-flex items-center gap-2 rounded border border-white/10 bg-charcoal/70 px-3.5 py-2 font-mono text-white/90">
            <Calendar className="h-4 w-4 text-crimson-neon" />
            <span>{dates.displayDateRange}</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded border border-white/10 bg-charcoal/70 px-3.5 py-2 font-mono text-white/90">
            <MapPin className="h-4 w-4 text-crimson-neon" />
            <span>{identity.location}</span>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.44 }}
          className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <button
            type="button"
            onClick={onRegisterClick}
            className="btn-cyber-primary w-full px-8 py-4 text-sm sm:w-auto"
          >
            Register Now
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('problems')}
            className="btn-cyber-secondary w-full px-8 py-4 text-sm sm:w-auto"
          >
            Explore Problem Statements
            <ShieldAlert className="h-4 w-4 text-crimson-glow" />
          </button>
        </motion.div>

        {/* Live Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.52 }}
          className="mt-12 w-full"
        >
          <CountdownTimer startISO={dates.eventStartISO} endISO={dates.eventEndISO} />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          type="button"
          onClick={() => scrollToSection('about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          aria-label="Scroll to About section"
          className="mt-10 inline-flex flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted transition-colors hover:text-crimson-glow"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-crimson-neon" />
        </motion.button>
      </div>
    </section>
  );
}
