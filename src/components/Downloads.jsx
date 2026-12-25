import { motion } from 'framer-motion';
import { Download, FileText, Presentation } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import SectionHeader from './SectionHeader';

export default function Downloads({ onResourceClick }) {
  const { brochure, pptTemplate } = eventConfig.downloads;

  const items = [
    {
      key: 'brochure',
      configKey: 'eventConfig.downloads.brochure.url',
      Icon: FileText,
      ...brochure,
    },
    {
      key: 'pptTemplate',
      configKey: 'eventConfig.downloads.pptTemplate.url',
      Icon: Presentation,
      ...pptTemplate,
    },
  ];

  return (
    <section id="downloads" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="07"
          eyebrow="Official Resources"
          title="Brochure &"
          highlight="Templates"
          description="Grab the official event brochure and standardized proposal presentation deck required for preliminary screening."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-panel-red clip-corner flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded border border-crimson-neon/40 bg-crimson-neon/15 text-crimson-glow">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="text-right font-mono text-[11px] uppercase tracking-wider text-muted">
                      <div>{item.format}</div>
                      <div className="mt-0.5 text-crimson-glow">{item.size}</div>
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() =>
                      onResourceClick({
                        title: item.title,
                        url: item.url,
                        configKey: item.configKey,
                      })
                    }
                    className="btn-cyber-primary w-full px-6 py-3.5 text-xs sm:w-auto"
                  >
                    <Download className="h-4 w-4" />
                    Download {item.key === 'brochure' ? 'Brochure (PDF)' : 'PPT Template'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
