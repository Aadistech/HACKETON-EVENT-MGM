import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, FileCode2, X } from 'lucide-react';

export default function LinkNoticeModal({ notice, onClose }) {
  useEffect(() => {
    if (!notice) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [notice, onClose]);

  return (
    <AnimatePresence>
      {notice && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="link-notice-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.2 }}
            className="glass-panel-red clip-corner relative z-10 w-full max-w-lg p-6 sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notice"
              className="absolute right-4 top-4 rounded p-1.5 text-muted transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded border border-crimson-neon/40 bg-crimson-neon/15 text-crimson-glow">
              <AlertTriangle className="h-6 w-6" />
            </div>

            <h3
              id="link-notice-title"
              className="font-display text-lg font-bold uppercase tracking-wide text-white sm:text-xl"
            >
              {notice.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-white/80">{notice.message}</p>

            {notice.configKey && (
              <div className="mt-4 flex items-start gap-2.5 rounded border border-white/10 bg-void/90 p-3 font-mono text-xs text-muted">
                <FileCode2 className="mt-0.5 h-4 w-4 shrink-0 text-crimson-neon" />
                <div className="break-all">
                  <div className="text-white/90">src/config/eventConfig.js</div>
                  <div className="mt-1 text-crimson-glow">{notice.configKey}</div>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button type="button" onClick={onClose} className="btn-cyber-primary px-5 py-2.5 text-xs">
                Got It
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
