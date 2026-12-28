import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Crown,
  Medal,
  Search,
  Trophy,
  UserCheck,
  UserPen,
  Users,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import {
  DEFAULT_RANKING_META,
  RANKING_META_STORAGE_KEY,
  TEAMS_STORAGE_KEY,
  loadRankingMeta,
  loadTeams,
  sortTeamsByRank,
} from '../config/teamStore';

const RANK_STYLES = {
  1: {
    border: 'border-crimson-neon/70',
    badge: 'bg-crimson-neon text-white shadow-neon-sm',
    iconColor: 'text-crimson-neon',
    Icon: Crown,
  },
  2: {
    border: 'border-slate-300/45',
    badge: 'border border-slate-300/35 bg-slate-200/15 text-slate-200',
    iconColor: 'text-slate-300',
    Icon: Trophy,
  },
  3: {
    border: 'border-amber-500/45',
    badge: 'border border-amber-500/35 bg-amber-600/15 text-amber-300',
    iconColor: 'text-amber-400',
    Icon: Medal,
  },
};

export default function RankingPage({
  teams: teamsProp,
  rankingMeta: metaProp,
  onBackHome,
  currentUser,
  onGoDashboard,
}) {
  const [teams, setTeams] = useState(() => teamsProp ?? loadTeams());
  const [meta, setMeta] = useState(() => metaProp ?? loadRankingMeta());
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (Array.isArray(teamsProp)) {
      setTeams(teamsProp);
    }
  }, [teamsProp]);

  useEffect(() => {
    if (metaProp) {
      setMeta(metaProp);
    }
  }, [metaProp]);

  // Cross-tab live sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === TEAMS_STORAGE_KEY) {
        setTeams(loadTeams());
      }
      if (e.key === RANKING_META_STORAGE_KEY) {
        setMeta(loadRankingMeta());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const rankedTeams = useMemo(() => sortTeamsByRank(teams), [teams]);
  const isSearching = searchQuery.trim().length > 0;

  const podiumTop3 = isSearching ? [] : rankedTeams.slice(0, 3);
  const tableTeams = useMemo(() => {
    if (isSearching) {
      const q = searchQuery.trim().toLowerCase();
      return rankedTeams.filter(
        (t) =>
          String(t.teamName || '').toLowerCase().includes(q) ||
          String(t.leader || '').toLowerCase().includes(q) ||
          String(t.id || '').toLowerCase().includes(q) ||
          String(t.format || '').toLowerCase().includes(q),
      );
    }
    return rankedTeams.slice(3);
  }, [rankedTeams, searchQuery, isSearching]);

  const judges = meta?.judges ?? DEFAULT_RANKING_META.judges;
  const lastEditedBy = meta?.lastEditedBy || '';
  const lastEditedAt = meta?.lastEditedAt || '';

  return (
    <div className="relative z-10 min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="group inline-flex items-center gap-2 rounded border border-white/10 bg-charcoal/80 px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted transition-all hover:border-crimson-neon/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-crimson-neon transition-transform group-hover:-translate-x-0.5" />
            Back to Home
          </button>

          {currentUser && (
            <button
              type="button"
              onClick={onGoDashboard}
              className="btn-cyber-secondary px-4 py-2 text-xs"
            >
              Manage Rankings
            </button>
          )}
        </div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-crimson-glow">
            <span className="inline-block h-[1px] w-6 bg-crimson-neon" />
            <span>
              {eventConfig.identity.eventName} {eventConfig.identity.year}
            </span>
            <span className="inline-block h-[1px] w-6 bg-crimson-neon" />
          </div>

          <h1 className="font-display text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
            Official <span className="text-crimson-neon neon-text-subtle">Rankings</span>
          </h1>
        </motion.div>

        {/* 70% Leaderboard / 30% Evaluation Panel */}
        <div className="grid items-start gap-6 lg:grid-cols-[7fr_3fr]">
          {/* LEFT 70%: Top 3 Podium + Remaining Teams Table */}
          <div className="min-w-0 space-y-6">
            {rankedTeams.length === 0 ? (
              <div className="glass-panel-red clip-corner px-6 py-16 text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-crimson-neon/40 bg-void/80 text-crimson-neon shadow-neon-sm">
                  <Trophy className="h-8 w-8" />
                </div>
                <h2 className="font-display text-xl font-bold uppercase text-white sm:text-2xl">
                  No Teams Ranked Yet
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                  Rankings will appear here automatically once teams are added.
                </p>
              </div>
            ) : (
              <>
                {/* Top 3 Podium Cards */}
                {podiumTop3.length > 0 && (
                  <div className="grid gap-4 sm:grid-cols-3">
                    {podiumTop3.map((team, idx) => {
                      const style = RANK_STYLES[team.position] || RANK_STYLES[idx + 1] || RANK_STYLES[3];
                      const Icon = style.Icon;
                      const orderClass =
                        podiumTop3.length === 3
                          ? idx === 0
                            ? 'order-1 sm:order-2 sm:-mt-3'
                            : idx === 1
                              ? 'order-2 sm:order-1 sm:mt-2'
                              : 'order-3 sm:mt-4'
                          : '';

                      return (
                        <motion.div
                          key={team.id}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.06 }}
                          className={`${orderClass} glass-panel clip-corner border p-5 text-center ${style.border}`}
                        >
                          <div className="mb-3 flex justify-center">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${style.badge}`}
                            >
                              <Icon className="h-3 w-3" />
                              Rank #{team.position}
                            </span>
                          </div>
                          <h2 className="font-display text-lg font-bold uppercase text-white">
                            {team.teamName}
                          </h2>
                          <p className="mt-1 text-xs text-muted">
                            {team.leader} • {team.year} • {team.format}
                          </p>
                          <div className="mt-3 font-mono text-xs text-crimson-glow">
                            {team.id}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}

                {/* Search + Count */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative w-full sm:max-w-xs">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search team or leader..."
                      className="w-full rounded border border-white/10 bg-charcoal/80 py-2.5 pl-10 pr-4 font-mono text-xs text-white placeholder-muted/70 outline-none focus:border-crimson-neon/60"
                    />
                  </div>

                  <div className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                    <Users className="h-4 w-4 text-crimson-neon" />
                    <span>
                      {rankedTeams.length} Team{rankedTeams.length === 1 ? '' : 's'} Total
                    </span>
                  </div>
                </div>

                {/* Remaining Teams Table (or filtered results) */}
                {(tableTeams.length > 0 || isSearching) && (
                  <div className="glass-panel clip-corner overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[520px] text-left text-sm">
                        <thead className="border-b border-white/10 bg-void/70 font-mono text-[10px] uppercase tracking-wider text-muted">
                          <tr>
                            <th className="px-5 py-3.5">Position</th>
                            <th className="px-5 py-3.5">Team</th>
                            <th className="px-5 py-3.5">Leader</th>
                            <th className="px-5 py-3.5">Category</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {tableTeams.map((team) => {
                            const style = RANK_STYLES[team.position];
                            return (
                              <tr
                                key={team.id}
                                className="transition-colors hover:bg-white/[0.03]"
                              >
                                <td className="px-5 py-3.5">
                                  <span
                                    className={`inline-flex items-center rounded px-2.5 py-0.5 font-mono text-xs font-bold ${
                                      style
                                        ? style.badge
                                        : 'border border-white/15 bg-void/80 text-white'
                                    }`}
                                  >
                                    #{team.position}
                                  </span>
                                </td>
                                <td className="px-5 py-3.5">
                                  <div className="font-heading text-sm font-bold text-white">
                                    {team.teamName}
                                  </div>
                                  <div className="font-mono text-[10px] text-crimson-glow">
                                    {team.id}
                                  </div>
                                </td>
                                <td className="px-5 py-3.5 text-xs text-white/85">
                                  {team.leader}
                                </td>
                                <td className="px-5 py-3.5 font-mono text-xs text-muted">
                                  {team.year} • {team.format}
                                </td>
                              </tr>
                            );
                          })}
                          {tableTeams.length === 0 && (
                            <tr>
                              <td colSpan={4} className="px-5 py-10 text-center text-xs text-muted">
                                No teams match your search.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* RIGHT 30%: Evaluation Judges + Last Edited By */}
          <aside className="space-y-5">
            <div className="glass-panel-red clip-corner p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-crimson-glow">
                <UserCheck className="h-4 w-4 text-crimson-neon" />
                <span>Evaluation Judges</span>
              </div>

              {judges.length === 0 ? (
                <p className="rounded border border-white/10 bg-void/60 px-4 py-4 text-center font-mono text-xs text-muted">
                  To be announced
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {judges.map((judge, idx) => {
                    const matched = eventConfig.contact.facultyCoordinators.find(
                      (p) => p.name.toLowerCase() === String(judge).toLowerCase(),
                    );
                    return (
                      <li
                        key={`${judge}-${idx}`}
                        className="flex items-start gap-3 rounded border border-white/10 bg-void/70 px-4 py-3"
                      >
                        <span className="mt-0.5 font-mono text-[11px] font-bold text-crimson-neon">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <div className="font-heading text-sm font-semibold text-white">
                            {judge}
                          </div>
                          {matched?.role && (
                            <div className="mt-0.5 text-[11px] text-muted">
                              {matched.role}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="glass-panel clip-corner-sm p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <UserPen className="h-3.5 w-3.5 text-crimson-neon" />
                <span>Last Edited By</span>
              </div>
              <div className="mt-2 font-heading text-base font-bold text-white">
                {lastEditedBy || 'Not edited yet'}
              </div>
              {lastEditedAt && (
                <div className="mt-1 font-mono text-[10px] text-muted">
                  {lastEditedAt}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
