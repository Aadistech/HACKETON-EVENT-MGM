import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import SectionHeader from './SectionHeader';

const STATUS_STYLES = {
  Completed: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  Ongoing: 'border-crimson-neon/70 bg-crimson-neon/20 text-crimson-glow animate-pulse',
  Upcoming: 'border-white/15 bg-white/5 text-muted',
};

export default function Schedule() {
  const milestones = eventConfig.schedule;

  return (
    <section id="schedule" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="04"
          eyebrow="Mission Timeline"
          title="Event"
          highlight="Schedule"
          description="Key milestones from registration launch through the grand finale and winner announcements. All dates and times are editable in eventConfig.js."
        />

        <div className="relative">
          {/* Vertical Spine */}
          <div
            className="absolute top-0 bottom-0 left-[15px] w-[2px] bg-gradient-to-b from-crimson-neon via-crimson-neon/40 to-transparent md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-6 md:space-y-8">
            {milestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const statusClass = STATUS_STYLES[item.status] || STATUS_STYLES.Upcoming;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
                >
                  {/* Node Dot */}
                  <div
                    className={`absolute left-[7px] top-6 z-10 h-[18px] w-[18px] rounded-full border-2 border-crimson-neon bg-void shadow-neon-sm md:left-1/2 md:-translate-x-1/2 ${
                      item.status === 'Ongoing' ? 'scale-125 bg-crimson-neon' : ''
                    }`}
                    aria-hidden="true"
                  />

                  {/* Card wrapper positioned alternating on desktop */}
                  <div
                    className={`pl-10 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:pr-8 md:text-right' : 'md:col-start-2 md:pl-8 md:text-left'
                    }`}
                  >
                    <div className="glass-panel clip-corner-sm group p-5 transition-all duration-300 hover:border-crimson-neon/45">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-crimson-glow">
                          {item.phase}
                        </span>
                        <span
                          className={`rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${statusClass}`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-heading text-lg font-bold text-white transition-colors group-hover:text-crimson-50">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>

                      <div
                        className={`mt-4 flex flex-wrap items-center gap-4 border-t border-white/10 pt-3 font-mono text-xs text-white/80 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-crimson-neon" />
                          {item.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-crimson-neon" />
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
