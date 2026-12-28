import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Mail,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';

const VALID_ACCOUNTS = {
  'tejas@zentech.in': { name: 'Tejas', role: 'Administrator' },
  'aditya@zentech.in': { name: 'Aditya', role: 'Administrator' },
  'parth@zentech.in': { name: 'Parth', role: 'Administrator' },
  'ppadmaj@zentech.in': { name: 'Padmaj', role: 'Administrator' },
};
const VALID_PASSWORD = 'admin@121';

const AUTH_STEPS = [
  'VERIFYING CREDENTIALS...',
  'ESTABLISHING SESSION...',
  'LOADING DASHBOARD...',
];

export default function LoginPage({
  currentUser,
  onLoginSuccess,
  onLogout,
  onBackHome,
  onGoDashboard,
}) {
  const { identity } = eventConfig;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // 'form' | 'loading' | 'success'
  const [stage, setStage] = useState(currentUser ? 'success' : 'form');
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  const timersRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    setStage(currentUser ? 'success' : 'form');
  }, [currentUser]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      setError('Please enter your email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    const matchedAccount = VALID_ACCOUNTS[trimmedEmail];
    if (!matchedAccount || password !== VALID_PASSWORD) {
      setError('Invalid email or password.');
      return;
    }

    setError('');
    setStage('loading');
    setProgress(0);
    setStepIndex(0);

    const start = performance.now();
    const duration = 2000;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.min(100, Math.round(eased * 100));

      setProgress(pct);
      setStepIndex(
        Math.min(AUTH_STEPS.length - 1, Math.floor((pct / 100) * AUTH_STEPS.length)),
      );

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        const doneTimer = window.setTimeout(() => {
          onLoginSuccess({
            email: trimmedEmail,
            name: matchedAccount.name,
            role: matchedAccount.role,
            remember,
          });
        }, 200);
        timersRef.current.push(doneTimer);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const handleLogoutClick = () => {
    onLogout();
    setPassword('');
    setError('');
    setProgress(0);
    setStage('form');
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-6">
      {/* Decorative HUD corner brackets */}
      <div
        className="pointer-events-none fixed top-6 left-6 hidden h-14 w-14 border-t-2 border-l-2 border-crimson-neon/40 sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed top-6 right-6 hidden h-14 w-14 border-t-2 border-r-2 border-crimson-neon/40 sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-6 left-6 hidden h-14 w-14 border-b-2 border-l-2 border-crimson-neon/40 sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-6 right-6 hidden h-14 w-14 border-b-2 border-r-2 border-crimson-neon/40 sm:block"
        aria-hidden="true"
      />

      {/* Ambient rings */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-crimson-neon/10 sm:h-[620px] sm:w-[620px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-crimson-neon/15 sm:h-[430px] sm:w-[430px]"
        aria-hidden="true"
      />

      {/* Top Back Button */}
      <button
        type="button"
        onClick={onBackHome}
        className="group mb-8 inline-flex items-center gap-2 self-center rounded border border-white/10 bg-charcoal/80 px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted transition-all hover:border-crimson-neon/50 hover:text-white sm:fixed sm:top-8 sm:left-8 sm:mb-0"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-crimson-neon transition-transform group-hover:-translate-x-0.5" />
        Back to Home
      </button>

      {/* Main Card */}
      <div className="glass-panel-red clip-corner relative w-full max-w-md overflow-hidden p-7 sm:p-9">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-crimson-neon to-transparent"
          aria-hidden="true"
        />

        <AnimatePresence mode="wait">
          {stage === 'form' && (
            <motion.div
              key="login-form"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              {/* Brand Lockup */}
              <div className="mb-7 flex flex-col items-center text-center">
                {identity.collegeLogoUrl ? (
                  <img
                    src={identity.collegeLogoUrl}
                    alt={`${identity.eventName} Logo`}
                    className="h-12 w-12 object-contain drop-shadow-[0_0_16px_rgba(255,31,61,0.55)]"
                  />
                ) : (
                  <div className="clip-corner-sm flex h-12 w-12 items-center justify-center border border-crimson-neon/60 bg-crimson-neon/10 font-display text-sm font-extrabold text-crimson-glow shadow-neon-sm">
                    {identity.eventLogoText}
                  </div>
                )}

                <h1 className="mt-4 font-display text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl">
                  {identity.eventName}{' '}
                  <span className="text-crimson-neon">{identity.year}</span>
                </h1>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  Login
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Email */}
                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-white/80"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-crimson-neon/80" />
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="you@example.com"
                      className="w-full rounded border border-white/15 bg-void/80 py-3 pl-10 pr-4 text-sm text-white placeholder-muted/60 outline-none transition-colors focus:border-crimson-neon focus:shadow-[0_0_16px_rgba(255,31,61,0.2)]"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="login-password"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-white/80"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-crimson-neon/80" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your password"
                      className="w-full rounded border border-white/15 bg-void/80 py-3 pl-10 pr-11 text-sm text-white placeholder-muted/60 outline-none transition-colors focus:border-crimson-neon focus:shadow-[0_0_16px_rgba(255,31,61,0.2)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-muted transition-colors hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember me */}
                <div className="flex items-center justify-between pt-0.5 text-xs">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-muted hover:text-white/90">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-3.5 w-3.5 rounded border-white/20 bg-void accent-[#ff1f3d]"
                    />
                    <span>Keep me signed in</span>
                  </label>
                </div>

                {/* Inline Error */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-2 rounded border border-crimson-neon/40 bg-crimson-neon/10 px-3 py-2.5 text-xs text-crimson-200"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-crimson-neon" />
                      <span>{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit CTA */}
                <button
                  type="submit"
                  className="btn-cyber-primary mt-2 w-full py-3.5 text-sm"
                >
                  Sign In
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          )}

          {stage === 'loading' && (
            <motion.div
              key="login-loading"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center py-6 text-center"
              role="status"
              aria-live="polite"
            >
              {/* Animated Orbital Loading Spinner */}
              <div className="relative mb-7 flex h-28 w-28 items-center justify-center">
                {/* Outer dashed rotating ring */}
                <svg
                  viewBox="0 0 120 120"
                  className="nx-spin-slow absolute inset-0 h-full w-full text-crimson-neon/45"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="6 6"
                  />
                </svg>

                {/* Counter-rotating hex frame */}
                <svg
                  viewBox="0 0 120 120"
                  className="nx-spin-reverse absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)] text-crimson-neon/65"
                >
                  <polygon
                    points="60,6 108,33 108,87 60,114 12,87 12,33"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>

                {/* Smooth spinning arc */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.95, ease: 'linear' }}
                  className="absolute inset-4 rounded-full border-2 border-transparent border-t-crimson-neon border-r-crimson-glow shadow-[0_0_20px_rgba(255,31,61,0.55)]"
                />

                {/* Pulsing core emblem */}
                <motion.div
                  animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                  className="clip-corner-sm relative flex h-12 w-12 items-center justify-center border border-crimson-neon/50 bg-crimson-neon/15 font-display text-sm font-extrabold tracking-widest text-white shadow-neon-md"
                >
                  {identity.eventLogoText || 'NX'}
                </motion.div>
              </div>

              <h2 className="font-display text-lg font-bold uppercase tracking-widest text-white">
                Signing You In
              </h2>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-crimson-glow">
                {AUTH_STEPS[stepIndex]}
              </p>

              {/* Progress Bar */}
              <div className="mt-6 w-full max-w-xs">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-void/90 ring-1 ring-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-crimson-deep via-crimson-neon to-crimson-glow shadow-[0_0_16px_rgba(255,31,61,0.85)] transition-[width] duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-2 text-right font-mono text-[11px] font-bold text-crimson-glow">
                  {progress}%
                </div>
              </div>
            </motion.div>
          )}

          {stage === 'success' && (
            <motion.div
              key="login-success"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center py-4 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/15 text-emerald-400 shadow-[0_0_28px_rgba(16,185,129,0.28)]"
              >
                <CheckCircle2 className="h-8 w-8" />
              </motion.div>

              <h2 className="font-display text-2xl font-bold uppercase text-white">
                Access Granted
              </h2>
              <p className="mt-2 text-sm text-muted">
                Signed in as{' '}
                <span className="font-mono font-semibold text-white">
                  {currentUser?.email || email.trim()}
                </span>
              </p>

              <div className="mt-5 w-full rounded border border-white/10 bg-void/75 px-4 py-3 text-left font-mono text-[11px] leading-relaxed text-muted">
                <span className="font-bold text-crimson-glow">Note:</span> Demo
                login preview. Connect your backend to enable live accounts.
              </div>

              <div className="mt-6 flex w-full flex-col gap-3">
                <button
                  type="button"
                  onClick={onGoDashboard || onBackHome}
                  className="btn-cyber-primary w-full py-3.5 text-sm"
                >
                  Open Dashboard
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="btn-cyber-secondary w-full py-3 text-xs"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
