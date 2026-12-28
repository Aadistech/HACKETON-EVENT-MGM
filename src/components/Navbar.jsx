import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, LayoutDashboard, LogIn, Menu, X } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { useActiveSection } from '../hooks/useActiveSection';

const PRIMARY_IDS = ['home', 'about'];

export default function Navbar({
  onRegisterClick,
  onLoginClick,
  onDashboardClick,
  onRankingClick,
  currentUser,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navIds = eventConfig.navigation.map((item) => item.id);
  const activeId = useActiveSection(navIds);

  const primaryLinks = eventConfig.navigation.filter((item) => PRIMARY_IDS.includes(item.id));
  const dropdownLinks = eventConfig.navigation.filter((item) => !PRIMARY_IDS.includes(item.id));
  const isDropdownActive = dropdownLinks.some((item) => item.id === activeId);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setDropdownOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    setDropdownOpen(false);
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
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary navigation">
          {primaryLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative px-3.5 py-2 font-heading text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isActive ? 'text-white' : 'text-muted hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-crimson-neon shadow-neon-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}

          {/* Single-word dropdown holding the remaining sections */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 font-heading text-xs font-semibold uppercase tracking-wider transition-colors ${
                dropdownOpen || isDropdownActive ? 'text-white' : 'text-muted hover:text-white'
              }`}
            >
              <span>Explore</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-crimson-glow transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
              {isDropdownActive && (
                <motion.span
                  layoutId="nav-active-indicator"
                  className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-crimson-neon shadow-neon-sm"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  role="menu"
                  className="glass-panel-red clip-corner-sm absolute left-1/2 top-full z-50 mt-2 w-60 -translate-x-1/2 overflow-hidden p-2 shadow-[0_16px_40px_rgba(0,0,0,0.85)]"
                >
                  {dropdownLinks.map((item, idx) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        role="menuitem"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`flex items-center justify-between rounded-sm px-3 py-2.5 font-heading text-xs font-semibold uppercase tracking-wider transition-colors ${
                          isActive
                            ? 'bg-crimson-neon/15 text-white'
                            : 'text-muted hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[10px] text-crimson-neon/70">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={onRankingClick}
            className="relative px-3.5 py-2 font-heading text-xs font-semibold uppercase tracking-wider text-crimson-glow transition-colors hover:text-white"
          >
            Rankings
          </button>
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          {currentUser ? (
            <button
              type="button"
              onClick={onDashboardClick}
              title={`Open Dashboard (${currentUser.email})`}
              className="hidden items-center gap-1.5 border border-crimson-neon/45 bg-crimson-neon/10 px-3.5 py-2.5 font-heading text-xs font-semibold uppercase tracking-wider text-white transition-all hover:border-crimson-neon hover:bg-crimson-neon/20 sm:inline-flex clip-corner-sm"
            >
              <LayoutDashboard className="h-3.5 w-3.5 text-crimson-glow" />
              Dashboard
            </button>
          ) : (
            <button
              type="button"
              onClick={onLoginClick}
              className="hidden items-center gap-1.5 border border-crimson-neon/50 bg-crimson-neon/5 px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-white transition-all hover:border-crimson-neon hover:bg-crimson-neon/15 active:scale-[0.98] sm:inline-flex clip-corner-sm"
            >
              <LogIn className="h-3.5 w-3.5 text-crimson-glow" />
              Login
            </button>
          )}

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
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/10 bg-charcoal/80 text-white transition-colors hover:border-crimson-neon/50 hover:text-crimson-glow lg:hidden"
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
            className="overflow-hidden border-t border-crimson-neon/20 bg-obsidian/95 backdrop-blur-xl lg:hidden"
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
                  onRankingClick();
                }}
                className="flex items-center justify-between rounded px-3 py-3 font-heading text-sm font-semibold uppercase tracking-wider text-crimson-glow transition-colors hover:bg-white/5 hover:text-white"
              >
                <span>Rankings</span>
                <span className="font-mono text-[11px] text-crimson-neon/70">
                  LIVE
                </span>
              </button>

              {currentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onDashboardClick();
                  }}
                  className="btn-cyber-secondary mt-3 w-full text-sm"
                >
                  <LayoutDashboard className="h-4 w-4 text-crimson-glow" />
                  Dashboard
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLoginClick();
                  }}
                  className="btn-cyber-secondary mt-3 w-full text-sm"
                >
                  <LogIn className="h-4 w-4 text-crimson-glow" />
                  Login
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRegisterClick();
                }}
                className="btn-cyber-primary mt-2.5 w-full text-sm"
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
