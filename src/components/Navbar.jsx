import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { useActiveSection } from '../hooks/useActiveSection';

export default function Navbar({ onRegisterClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navIds = eventConfig.navigation.map((item) => item.id);
  const activeId = useActiveSection(navIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-crimson-neon/20 bg-void/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.7)]'
          : 'border-b border-white/5 bg-void/60 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Emblem */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`${eventConfig.identity.eventName} ${eventConfig.identity.year} Home`}
        >
          {eventConfig.identity.collegeLogoUrl ? (
            <img
              src={eventConfig.identity.collegeLogoUrl}
              alt={`${eventConfig.identity.collegeName} logo`}
              className="h-9 w-9 object-contain"
            />
          ) : (
            <div className="clip-corner-sm relative flex h-10 w-10 items-center justify-center border border-crimson-neon/60 bg-crimson-neon/10 font-display text-xs font-extrabold tracking-widest text-crimson-glow shadow-neon-sm transition-all group-hover:bg-crimson-neon/20 group-hover:shadow-neon-md">
              {eventConfig.identity.eventLogoText}
            </div>
          )}
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold uppercase tracking-[0.12em] text-white sm:text-base">
              {eventConfig.identity.eventName}
              <span className="ml-1.5 text-crimson-neon">{eventConfig.identity.year}</span>
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {eventConfig.identity.edition}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary navigation">
          {eventConfig.navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative px-3 py-2 font-heading text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isActive ? 'text-white' : 'text-muted hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-crimson-neon shadow-neon-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRegisterClick}
            className="hidden items-center gap-1.5 bg-crimson-neon px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-neon-sm transition-all hover:bg-crimson-glow hover:shadow-neon-md active:scale-[0.98] sm:inline-flex clip-corner-sm"
          >
            Register Now
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/10 bg-charcoal/80 text-white transition-colors hover:border-crimson-neon/50 hover:text-crimson-glow xl:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-crimson-neon/20 bg-obsidian/95 backdrop-blur-xl xl:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {eventConfig.navigation.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded px-3 py-3 font-heading text-sm font-semibold uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'border-l-2 border-crimson-neon bg-crimson-neon/10 text-white'
                        : 'text-muted hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-crimson-neon/70">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRegisterClick();
                }}
                className="btn-cyber-primary mt-3 w-full text-sm"
              >
                Register Now
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
