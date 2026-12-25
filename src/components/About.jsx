import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Clock, Code2, Cpu, Target, Trophy, Users } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import SectionHeader from './SectionHeader';

const STAT_ICONS = {
  participants: Users,
  teams: Cpu,
  problems: Code2,
  prizePool: Trophy,
  duration: Clock,
};

function AnimatedStat({ stat, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState(0);
  const isText = Boolean(stat.textValue);

  useEffect(() => {
    if (!inView || isText) return;
    const duration = 1200;
    const startTime = performance.now();

    let raf;
    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(stat.value * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);

    return () => cancelAnimationFrame(raf);
  }, [inView, isText, stat.value]);

  const Icon = STAT_ICONS[stat.id] || Target;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="glass-panel clip-corner-sm group relative overflow-hidden p-5 transition-all duration-300 hover:border-crimson-neon/45"
    >
      <div className="absolute right-3 top-3 text-crimson-neon/25 transition-colors group-hover:text-crimson-neon/60">
        <Icon className="h-5 w-5" />
      </div>
      <div
        className={`font-display font-extrabold tabular-nums text-white ${
          isText ? 'text-2xl sm:text-3xl text-crimson-glow' : 'text-3xl sm:text-4xl'
        }`}
      >
        {isText ? (
          stat.textValue
        ) : (
          <>
            {stat.prefix || ''}
            {displayValue}
            <span className="text-crimson-neon">{stat.suffix || ''}</span>
          </>
        )}
      </div>
      <div className="mt-2 font-heading text-xs font-semibold uppercase tracking-wider text-white/90">
        {stat.label}
      </div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted/80">
        [{stat.note}]
      </div>
    </motion.div>
  );
}

export default function About() {
  const { about, identity } = eventConfig;

  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="01"
          eyebrow="System Briefing"
          title="About The"
          highlight="Hackathon"
          description="An overview of our mission, event format, eligibility, and organizing committee. All metrics below are configurable placeholders."
        />

        {/* Overview + Participation Matrix */}
        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel clip-corner p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
              <span className="h-2 w-2 bg-crimson-neon" />
              <span>Mission Overview</span>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-white/85">
              {about.overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Objectives */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {about.objectives.map((obj, idx) => (
                <div
                  key={obj.title}
                  className="rounded border border-white/10 bg-obsidian/70 p-4 transition-colors hover:border-crimson-neon/40"
                >
                  <div className="font-mono text-[11px] font-bold text-crimson-neon">
                    0{idx + 1}.
                  </div>
                  <h3 className="mt-1.5 font-heading text-sm font-bold uppercase tracking-wide text-white">
                    {obj.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{obj.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Participation & Organizers Snapshot */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel-red clip-corner flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                <Building2 className="h-4 w-4" />
                <span>Event Snapshot</span>
              </div>

              <dl className="divide-y divide-white/10">
                {about.participationDetails.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-1 font-heading text-sm font-semibold text-white">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 rounded border border-crimson-neon/25 bg-void/70 p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-crimson-glow">
                Host Institution
              </div>
              <div className="mt-1 font-heading text-sm font-bold text-white">
                {identity.collegeName}
              </div>
              <div className="mt-0.5 text-xs text-muted">
                {identity.departmentName} • {identity.organizingCommittee}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {about.stats.map((stat, index) => (
            <AnimatedStat key={stat.id} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
