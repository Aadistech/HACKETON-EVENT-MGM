import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import SectionHeader from './SectionHeader';

export default function Rules() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleRule = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="rules" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="06"
          eyebrow="Protocol & Policies"
          title="Rules &"
          highlight="Guidelines"
          description="Mandatory policies governing team eligibility, development ethics, submissions, judging criteria, and code of conduct."
        />

        <div className="grid items-start gap-4 md:grid-cols-2">
          {eventConfig.rules.map((rule, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={rule.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 2) * 0.05 }}
                className={`glass-panel clip-corner-sm overflow-hidden transition-colors ${
                  isOpen ? 'border-crimson-neon/50' : 'hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleRule(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 font-mono text-sm font-bold text-crimson-neon">
                      {rule.number}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold uppercase tracking-wide text-white">
                        {rule.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted">{rule.summary}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-crimson-glow transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2.5 border-t border-white/10 bg-void/60 px-5 py-4 pl-12">
                        {rule.points.map((pt, pIdx) => (
                          <div key={pIdx} className="flex items-start gap-2.5 text-sm text-white/85">
                            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-crimson-neon" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
