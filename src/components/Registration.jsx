import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  FileText,
  Users,
} from 'lucide-react';
import { GOOGLE_FORM_URL, eventConfig, isConfiguredUrl } from '../config/eventConfig';
import SectionHeader from './SectionHeader';

export default function Registration({ onRegisterClick }) {
  const { registration } = eventConfig;
  const isLive = isConfiguredUrl(GOOGLE_FORM_URL);

  const infoCards = [
    { icon: Users, label: 'Team Size', value: registration.teamSize },
    { icon: CalendarClock, label: 'Registration Deadline', value: registration.deadline },
    { icon: CreditCard, label: 'Participation Fee', value: registration.fee },
  ];

  return (
    <section id="registration" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="03"
          eyebrow="Team Enrollment"
          title="Register Your"
          highlight="Squad"
          description="Official team registration is handled externally through our centralized Google Form. Review eligibility and instructions before submitting."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-panel-red clip-corner relative overflow-hidden p-6 sm:p-10"
        >
          {/* Decorative top glow line */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-crimson-neon to-transparent"
            aria-hidden="true"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Info */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded border border-crimson-neon/40 bg-crimson-neon/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-crimson-glow">
                <span className="h-2 w-2 rounded-full bg-crimson-neon animate-pulse" />
                <span>
                  {isLive ? 'Google Form Live' : 'Google Form Placeholder Configured'}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold uppercase text-white sm:text-3xl">
                Official Team Registration Portal
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                {registration.eligibility} {registration.individualAllowed}
              </p>

              {/* Key Specs */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {infoCards.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded border border-white/10 bg-void/75 p-4"
                    >
                      <Icon className="h-4 w-4 text-crimson-neon" />
                      <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                        {item.label}
                      </div>
                      <div className="mt-1 font-heading text-xs font-bold text-white sm:text-sm">
                        {item.value}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Fee Tiers Breakdown */}
              {registration.feeTiers && registration.feeTiers.length > 0 && (
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {registration.feeTiers.map((tier) => (
                    <div
                      key={tier.format}
                      className="clip-corner-sm relative overflow-hidden border border-crimson-neon/35 bg-obsidian/90 p-4 transition-colors hover:border-crimson-neon"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-crimson-glow">
                          {tier.tag}
                        </span>
                        <span className="font-mono text-[10px] text-muted">{tier.members}</span>
                      </div>
                      <div className="mt-1.5 font-heading text-sm font-bold uppercase text-white">
                        {tier.format}
                      </div>
                      <div className="mt-1 font-display text-2xl font-extrabold text-white">
                        {tier.fee}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onRegisterClick}
                  className="btn-cyber-primary px-8 py-4 text-sm"
                >
                  {registration.buttonLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href={registration.guidelinesAnchor}
                  className="btn-cyber-secondary px-7 py-4 text-sm"
                >
                  <FileText className="h-4 w-4 text-crimson-glow" />
                  Registration Guidelines
                </a>
              </div>

              {/* Explicit URL transparency line */}
              <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-muted">
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-crimson-neon/80" />
                <span className="break-all">
                  Target URL:{' '}
                  <code className="text-crimson-glow">
                    {isLive ? GOOGLE_FORM_URL : 'GOOGLE_FORM_URL = "ADD_GOOGLE_FORM_LINK_HERE"'}
                  </code>
                </span>
              </div>
            </div>

            {/* Right Instructions Checklist */}
            <div className="lg:col-span-5">
              <div className="rounded border border-white/10 bg-obsidian/90 p-5 sm:p-6">
                <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                  Important Instructions
                </h4>
                <ul className="mt-4 space-y-3">
                  {registration.instructions.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-white/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-crimson-neon" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
