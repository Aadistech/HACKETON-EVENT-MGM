import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Lock, MapPin, Search, ShieldAlert, Sparkles } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import SectionHeader from './SectionHeader';
import ProblemModal from './ProblemModal';

export default function ProblemStatements({ onRegisterClick }) {
  const problems = eventConfig.problemStatements;
  const reveal = eventConfig.problemReveal;
  const showClassified = reveal?.onSpotReveal || problems.length === 0;

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProblem, setSelectedProblem] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(problems.map((p) => p.category)));
    return ['All', ...unique];
  }, [problems]);

  const filteredProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return problems.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch =
        !q ||
        p.id.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [problems, activeCategory, searchQuery]);

  if (showClassified) {
    return (
      <section id="problems" className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="02"
            eyebrow="Encrypted Challenge Vault"
            title="Problem"
            highlight="Statements"
            description="Official challenge statements are kept strictly classified until kickoff — guaranteeing a fair, high-intensity on-campus build sprint."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel-red clip-corner relative overflow-hidden p-7 text-center sm:p-12"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-crimson-neon to-transparent"
              aria-hidden="true"
            />

            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-crimson-neon/50 bg-crimson-neon/15 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-crimson-glow">
              <Lock className="h-3.5 w-3.5" />
              <span>{reveal?.badge || 'CLASSIFIED // ON-SPOT REVEAL'}</span>
            </div>

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-crimson-neon/40 bg-void/90 text-crimson-neon shadow-neon-md">
              <ShieldAlert className="h-10 w-10" />
            </div>

            <h3 className="font-display text-2xl font-bold uppercase text-white sm:text-3xl md:text-4xl">
              {reveal?.headline || 'Problem Statements Unlock at the Venue'}
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              {reveal?.description}
            </p>

            {reveal?.venueLine && (
              <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded border border-white/15 bg-void/80 px-4 py-2.5 font-mono text-xs text-white/90">
                <MapPin className="h-4 w-4 shrink-0 text-crimson-neon" />
                <span>{reveal.venueLine}</span>
              </div>
            )}

            {/* Locked preview slots */}
            <div className="mt-10 grid gap-4 text-left md:grid-cols-3">
              {(reveal?.lockedSlots || []).map((slot) => (
                <div
                  key={slot.id}
                  className="clip-corner-sm relative overflow-hidden border border-white/10 bg-obsidian/90 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded border border-crimson-neon/40 bg-crimson-neon/10 px-2.5 py-0.5 font-mono text-xs font-bold text-crimson-glow">
                      {slot.id}
                    </span>
                    <Lock className="h-4 w-4 text-crimson-neon/60" />
                  </div>
                  <div className="mt-4 font-heading text-base font-bold uppercase tracking-wide text-white/90">
                    {slot.domain}
                  </div>
                  <div className="mt-2 h-2 w-4/5 rounded bg-white/10" aria-hidden="true" />
                  <div className="mt-1.5 h-2 w-3/5 rounded bg-white/5" aria-hidden="true" />
                  <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    [{slot.hint}]
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={onRegisterClick}
                className="btn-cyber-primary px-8 py-3.5 text-sm"
              >
                Register Now to Unlock at Event
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="problems" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="02"
          eyebrow="Challenge Tracks"
          title="Problem"
          highlight="Statements"
          description="Explore real-world engineering challenges across key technology domains. Currently populated with clearly marked sample tracks ready to be expanded or replaced."
        />

        {/* Sample Content Notice */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded border border-crimson-neon/25 bg-crimson-neon/5 px-4 py-3 text-xs text-white/85">
          <div className="flex items-center gap-2 font-mono">
            <Sparkles className="h-4 w-4 shrink-0 text-crimson-neon" />
            <span>
              SAMPLE CONTENT — Replace or add unlimited problem statements inside{' '}
              <code className="rounded bg-void px-1.5 py-0.5 text-crimson-glow">
                eventConfig.problemStatements
              </code>
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Showing {filteredProblems.length} / {problems.length}
          </span>
        </div>

        {/* Category Filter & Search Controls */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter problem statements by category"
          >
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`clip-corner-sm px-4 py-2 font-heading text-xs font-semibold uppercase tracking-wider transition-all ${
                    isSelected
                      ? 'bg-crimson-neon text-white shadow-neon-sm'
                      : 'border border-white/10 bg-charcoal/70 text-muted hover:border-crimson-neon/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search track, ID, or tech..."
              aria-label="Search problem statements"
              className="w-full rounded border border-white/10 bg-charcoal/80 py-2.5 pl-10 pr-4 font-mono text-xs text-white placeholder-muted/70 outline-none transition-colors focus:border-crimson-neon/60"
            />
          </div>
        </div>

        {/* Problem Statement Cards Grid */}
        {filteredProblems.length === 0 ? (
          <div className="glass-panel clip-corner p-12 text-center">
            <Layers className="mx-auto h-10 w-10 text-crimson-neon/60" />
            <h3 className="mt-4 font-heading text-lg font-bold uppercase text-white">
              No Matching Tracks
            </h3>
            <p className="mt-1 text-sm text-muted">
              Try clearing the search query or selecting a different category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="btn-cyber-secondary mt-5 px-5 py-2 text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProblems.map((ps, idx) => (
              <motion.article
                key={ps.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                className="glass-panel clip-corner group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-crimson-neon/50 hover:shadow-[0_14px_40px_rgba(255,31,61,0.12)]"
              >
                {/* Top accent bar */}
                <div
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-crimson-neon via-crimson-glow to-transparent opacity-60 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />

                {/* Card Header */}
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-crimson-neon/40 bg-crimson-neon/10 px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-crimson-glow">
                    {ps.id}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {ps.isSample && (
                      <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                        Sample
                      </span>
                    )}
                    <span className="rounded border border-white/15 bg-obsidian px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/85">
                      {ps.category}
                    </span>
                  </div>
                </div>

                {/* Title & Short Description */}
                <h3 className="mt-5 font-heading text-lg font-bold leading-snug text-white transition-colors group-hover:text-crimson-50 sm:text-xl">
                  {ps.title}
                </h3>

                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                  {ps.shortDescription}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {ps.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/10 bg-void/80 px-2 py-1 font-mono text-[10px] text-white/75"
                    >
                      {tech}
                    </span>
                  ))}
                  {ps.technologies.length > 4 && (
                    <span className="rounded border border-white/10 bg-void/80 px-2 py-1 font-mono text-[10px] text-crimson-glow">
                      +{ps.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Footer Action */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {ps.difficulty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProblem(ps)}
                    className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wider text-crimson-glow transition-colors hover:text-white"
                  >
                    View Details
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Dedicated Problem Details Modal */}
      <ProblemModal
        problem={selectedProblem}
        onClose={() => setSelectedProblem(null)}
        onRegisterClick={onRegisterClick}
      />
    </section>
  );
}
