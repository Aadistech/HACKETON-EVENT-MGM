import { motion } from "framer-motion";
import { Handshake } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import SectionHeader from "./SectionHeader";

export default function Sponsors() {
  return (
    <section id="sponsors" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="08"
          eyebrow="Backed By"
          title="Sponsors &"
          highlight="Partners"
          description="Official partners powering NEXUSHACK 2027. Additional sponsorship tiers are open. Update logos and names in eventConfig.sponsors as partners are confirmed."
        />

        <div className="space-y-10">
          {eventConfig.sponsors.map((group) => {
            const gridCols =
              group.items.length === 1
                ? "mx-auto max-w-md grid-cols-1"
                : group.items.length === 2
                  ? "grid-cols-1 sm:grid-cols-2"
                  : group.items.length === 3
                    ? "grid-cols-1 sm:grid-cols-3"
                    : "grid-cols-2 lg:grid-cols-4";

            return (
              <div key={group.tier}>
                <div className="mb-5 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-crimson-glow">
                  <span className="h-[1px] w-8 bg-crimson-neon/40 sm:w-12" />
                  <span>{group.tier}</span>
                  <span className="h-[1px] w-8 bg-crimson-neon/40 sm:w-12" />
                </div>

                <div className={`grid gap-4 sm:gap-5 ${gridCols}`}>
                  {group.items.map((partner) => (
                    <motion.div
                      key={partner.name}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      className="glass-panel clip-corner-sm group flex flex-col items-center justify-center p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-crimson-neon/50 hover:shadow-[0_12px_32px_rgba(255,31,61,0.12)] sm:p-8"
                    >
                      {partner.logoUrl ? (
                        <>
                          <div
                            className={`flex h-20 w-full max-w-[210px] items-center justify-center p-3 transition-transform duration-300 group-hover:scale-105 clip-corner-sm ${
                              partner.lightBadge
                                ? "bg-white/95 shadow-sm"
                                : "border border-white/10 bg-void/70"
                            }`}
                          >
                            <img
                              src={partner.logoUrl}
                              alt={partner.name}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div className="mt-4 font-display text-xs font-bold uppercase tracking-wider text-white/90 sm:text-sm">
                            {partner.name}
                          </div>
                          <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted">
                            {partner.tag}
                          </div>
                        </>
                      ) : (
                        <>
                          <Handshake className="h-7 w-7 text-crimson-neon/60 transition-colors group-hover:text-crimson-neon" />
                          <div className="mt-3 font-display text-xs font-bold uppercase tracking-wider text-white/90 sm:text-sm">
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
