import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Code2, FileText, X } from 'lucide-react';

export default function ProblemModal({ problem, onClose, onRegisterClick }) {
  useEffect(() => {
    if (!problem) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [problem, onClose]);

  return (
    <AnimatePresence>
      {problem && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ps-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.22 }}
            className="glass-panel-red clip-corner relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-crimson-neon/25 bg-void/70 px-5 py-4 sm:px-8 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-crimson-neon/50 bg-crimson-neon/15 px-2.5 py-0.5 font-mono text-xs font-bold text-crimson-glow">
                    {problem.id}
                  </span>
                  <span className="rounded border border-white/15 bg-charcoal px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-white/90">
                    {problem.category}
                  </span>
                  <span className="rounded border border-white/10 bg-obsidian px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                    {problem.difficulty}
                  </span>
                  {problem.isSample && (
                    <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                      Sample Placeholder
                    </span>
                  )}
                </div>
                <h3
                  id="ps-modal-title"
                  className="mt-3 font-display text-xl font-bold leading-snug text-white sm:text-2xl"
                >
                  {problem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close problem statement details"
                className="shrink-0 rounded border border-white/10 bg-charcoal/80 p-2 text-muted transition-colors hover:border-crimson-neon/50 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="space-y-6 overflow-y-auto px-5 py-6 sm:px-8">
              <div>
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                  <FileText className="h-4 w-4" />
                  <span>Detailed Problem Description</span>
                </div>
                <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                  {problem.detailedDescription}
                </p>
              </div>

              <div className="rounded border border-crimson-neon/25 bg-void/75 p-4 sm:p-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Expected Solution</span>
                </div>
                <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                  {problem.expectedSolution}
                </p>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                  <Code2 className="h-4 w-4" />
                  <span>Suggested Technologies & Domains</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {problem.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/15 bg-charcoal px-3 py-1.5 font-mono text-xs text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-white/10 bg-void/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="btn-cyber-secondary px-5 py-2.5 text-xs"
              >
                Close Details
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRegisterClick();
                }}
                className="btn-cyber-primary px-6 py-2.5 text-xs"
              >
                Register For This Track
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
