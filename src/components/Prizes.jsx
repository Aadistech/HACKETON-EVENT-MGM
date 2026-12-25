import { motion } from 'framer-motion';
import { Award, Check, Crown, Gift, Medal, Sparkles, Trophy } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import SectionHeader from './SectionHeader';

const PODIUM_STYLES = {
  crimson: {
    border: 'border-crimson-neon/70',
    glow: 'shadow-[0_0_40px_rgba(255,31,61,0.2)]',
    badge: 'bg-crimson-neon text-white',
    iconColor: 'text-crimson-neon',
    Icon: Crown,
    heightClass: 'md:-mt-8 md:pb-10',
  },
  silver: {
    border: 'border-slate-300/40',
    glow: 'shadow-[0_0_25px_rgba(203,213,225,0.08)]',
    badge: 'bg-slate-200/15 text-slate-200 border border-slate-300/30',
    iconColor: 'text-slate-300',
    Icon: Trophy,
    heightClass: 'md:mt-4',
  },
  bronze: {
    border: 'border-amber-600/45',
    glow: 'shadow-[0_0_25px_rgba(217,119,6,0.08)]',
    badge: 'bg-amber-600/15 text-amber-300 border border-amber-500/30',
    iconColor: 'text-amber-400',
    Icon: Medal,
    heightClass: 'md:mt-8',
  },
};

export default function Prizes() {
  const { prizes } = eventConfig;

  return (
    <section id="prizes" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="05"
          eyebrow="Bounties & Recognition"
          title="Prizes &"
          highlight="Rewards"
          description={`Total Prize Pool: ${prizes.totalPool}. Top three teams take the podium alongside special awards, goodies, certificates, and partner credits.`}
        />

        {/* Podium Cards (2nd, 1st, 3rd on desktop; 1st first on mobile) */}
        <div className="mt-14 grid items-end gap-6 md:grid-cols-3">
          {prizes.podium.map((tier, idx) => {
            const style = PODIUM_STYLES[tier.accent] || PODIUM_STYLES.silver;
            const Icon = style.Icon;
            const mobileOrder =
              tier.rank === 1 ? 'order-1 md:order-2' : tier.rank === 2 ? 'order-2 md:order-1' : 'order-3';

            return (
              <motion.div
                key={tier.rank}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`${mobileOrder} ${style.heightClass}`}
              >
                <div
                  className={`glass-panel clip-corner relative flex flex-col overflow-hidden border p-6 text-center transition-transform duration-300 hover:-translate-y-1.5 sm:p-8 ${style.border} ${style.glow}`}
                >
                  {tier.rank === 1 && (
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-crimson-neon to-transparent"
                      aria-hidden="true"
                    />
                  )}

                  <div className="mx-auto mb-4 flex items-center justify-center">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest ${style.badge}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      #{tier.rank} • {tier.label}
                    </span>
                  </div>

                  <div className={`mx-auto my-2 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-void/80 ${style.iconColor}`}>
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mt-2 font-heading text-lg font-bold uppercase tracking-wider text-white">
                    {tier.title}
                  </h3>

                  <div
                    className={`mt-3 font-display font-black text-white ${
                      prizes.isComingSoon ? 'text-2xl sm:text-3xl text-crimson-glow' : 'text-3xl sm:text-4xl'
                    }`}
                  >
                    {tier.amount}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {prizes.isComingSoon ? '[To Be Announced Soon]' : '[Official Bounty]'}
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-left">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-2 text-sm text-white/85">
                        <Check className={`h-4 w-4 shrink-0 ${style.iconColor}`} />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Special Awards */}
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-crimson-glow">
            <Sparkles className="h-4 w-4" />
            <span>Special Category Awards</span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {prizes.specialAwards.map((award) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="glass-panel clip-corner-sm p-6 transition-colors hover:border-crimson-neon/45"
              >
                <Award className="h-5 w-5 text-crimson-neon" />
                <h4 className="mt-3 font-heading text-base font-bold uppercase text-white">
                  {award.title}
                </h4>
                <div className="mt-1 font-mono text-sm font-bold text-crimson-glow">
                  {award.reward}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{award.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* General Rewards (Goodies, Certificates, Sponsors) */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {prizes.generalRewards.map((reward) => (
            <div
              key={reward.title}
              className="flex items-start gap-3.5 rounded border border-white/10 bg-obsidian/80 p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-crimson-neon/30 bg-crimson-neon/10 text-crimson-glow">
                <Gift className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white">
                  {reward.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted">{reward.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
