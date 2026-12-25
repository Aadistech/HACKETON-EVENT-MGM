import { motion } from 'framer-motion';
import { Handshake } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import SectionHeader from './SectionHeader';

export default function Sponsors() {
  return (
    <section id="sponsors" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="08"
          eyebrow="Backed By"
          title="Sponsors &"
          highlight="Partners"
          description="Official partner slots are currently placeholders. Replace logos and names in eventConfig.sponsors once sponsorships are finalized."
        />

        <div className="space-y-10">
          {eventConfig.sponsors.map((group) => {
            const isTitle = group.tier.toLowerCase().includes('title');
            const gridCols = isTitle
              ? 'max-w-md mx-auto grid-cols-1'
              : group.items.length === 3
                ? 'grid-cols-1 sm:grid-cols-3'
                : 'grid-cols-2 lg:grid-cols-4';

            return (
              <div key={group.tier}>
                <div className="mb-4 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-crimson-glow">
                  <span className="h-[1px] w-8 bg-crimson-neon/40" />
                  <span>{group.tier}</span>
                  <span className="h-[1px] w-8 bg-crimson-neon/40" />
                </div>

                <div className={`grid gap-4 ${gridCols}`}>
                  {group.items.map((partner) => (
                    <motion.div
                      key={partner.name}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      className={`glass-panel clip-corner-sm group flex flex-col items-center justify-center text-center transition-all hover:border-crimson-neon/50 ${
                        isTitle ? 'p-8 sm:p-10' : 'p-6'
                      }`}
                    >
                      {partner.logoUrl ? (
                        <img
                          src={partner.logoUrl}
                          alt={partner.name}
                          className={`object-contain opacity-90 transition-opacity group-hover:opacity-100 ${
                            isTitle ? 'h-16' : 'h-11'
                          }`}
                        />
                      ) : (
                        <>
                          <Handshake
                            className={`text-crimson-neon/60 transition-colors group-hover:text-crimson-neon ${
                              isTitle ? 'h-9 w-9' : 'h-6 w-6'
                            }`}
                          />
                          <div
                            className={`mt-3 font-display font-bold uppercase tracking-wider text-white/90 ${
                              isTitle ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'
                            }`}
                          >
                            {partner.name}
                          </div>
                          <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted">
                            {partner.tag}
                          </div>
                        </>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
