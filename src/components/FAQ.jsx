import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import SectionHeader from './SectionHeader';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="10"
          eyebrow="Knowledge Base"
          title="Frequently Asked"
          highlight="Questions"
          description="Quick answers covering eligibility, teams, registration, fees, logistics, and evaluation criteria."
        />

        <div className="space-y-3">
          {eventConfig.faq.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 5) * 0.03 }}
                className={`glass-panel clip-corner-sm overflow-hidden transition-colors ${
                  isOpen ? 'border-crimson-neon/50' : 'hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs font-bold text-crimson-neon">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-heading text-sm font-bold text-white sm:text-base">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border transition-colors ${
                      isOpen
                        ? 'border-crimson-neon bg-crimson-neon/20 text-crimson-glow'
                        : 'border-white/15 bg-charcoal text-muted'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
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
                      <div className="border-t border-white/10 bg-void/60 px-5 py-4 pl-12 text-sm leading-relaxed text-white/80 sm:px-6 sm:pl-14">
                        {item.answer}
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
