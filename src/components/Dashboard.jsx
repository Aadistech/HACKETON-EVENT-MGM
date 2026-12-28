import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  ExternalLink,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  Mail,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Trash2,
  Trophy,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { sortTeamsByRank } from '../config/teamStore';

const SCHEDULE_STORAGE_KEY = 'nexushack_erp_schedule_v1';
const MAX_EXTRA_MEMBERS = 3;

const FEE_MAP = {
  Single: 100,
  Duo: 150,
  Quad: 200,
};

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', shortLabel: 'Home', icon: LayoutDashboard },
  { id: 'registrations', label: 'Registrations', shortLabel: 'Teams', icon: Users },
  { id: 'leaderboard', label: 'Leaderboard', shortLabel: 'Ranks', icon: Trophy },
  { id: 'checkin', label: 'Check-In Desk', shortLabel: 'Check-In', icon: ClipboardCheck },
  { id: 'coordinators', label: 'Coordinators', shortLabel: 'Coords', icon: UserCheck },
  { id: 'schedule', label: 'Schedule Ops', shortLabel: 'Ops', icon: CalendarClock },
  { id: 'settings', label: 'Settings', shortLabel: 'Settings', icon: Settings },
];

// 5 primary items fixed evenly across the mobile bottom bar
const MOBILE_BOTTOM_IDS = ['overview', 'registrations', 'leaderboard', 'checkin', 'schedule'];
// Remaining items live as compact icon buttons in the mobile top header
const MOBILE_HEADER_IDS = ['coordinators', 'settings'];

const PAYMENT_STYLES = {
  Paid: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  Pending: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  Refunded: 'border-crimson-neon/40 bg-crimson-neon/10 text-crimson-glow',
};

const MILESTONE_STYLES = {
  Completed: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  Ongoing: 'border-crimson-neon/60 bg-crimson-neon/20 text-crimson-glow',
  Upcoming: 'border-white/15 bg-white/5 text-muted',
};

function loadSchedule() {
  try {
    const raw = window.localStorage.getItem(SCHEDULE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : eventConfig.schedule;
  } catch {
    return eventConfig.schedule;
  }
}

export default function Dashboard({
  currentUser,
  teams,
  onTeamsChange,
  rankingMeta,
  onRankingMetaChange,
  onLogout,
  onBackHome,
  onOpenRanking,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [milestones, setMilestones] = useState(() => loadSchedule());

  const [searchQuery, setSearchQuery] = useState('');
  const [formatFilter, setFormatFilter] = useState('All');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [newJudgeName, setNewJudgeName] = useState('');

  // Draft ranking positions (confirmed via modal before updating /ranking)
  const [draftRanks, setDraftRanks] = useState({});
  const [confirmRankAction, setConfirmRankAction] = useState(null); // 'publish' | 'reset' | null

  // Team Details modal (click Registration ID)
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [newMemberInput, setNewMemberInput] = useState('');

  // Add Team modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTeam, setNewTeam] = useState({
    teamName: '',
    leader: '',
    email: '',
    phone: '',
    year: 'SY',
    format: 'Duo',
    seat: '',
    paymentStatus: 'Pending',
    member1: '',
    member2: '',
    member3: '',
  });
  const [formError, setFormError] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(milestones));
    } catch {
      // Ignore storage errors
    }
  }, [milestones]);

  // Keep draft ranks synced when teams list changes
  useEffect(() => {
    setDraftRanks((prev) => {
      const next = {};
      teams.forEach((t) => {
        next[t.id] = prev[t.id] ?? t.position ?? 1;
      });
      return next;
    });
  }, [teams]);

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2500);
  };

  const editorName = currentUser?.name || currentUser?.email?.split('@')[0] || 'Admin';

  const stampLastEdited = () => {
    if (!onRankingMetaChange) return;
    const timestamp = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
    onRankingMetaChange((prev) => ({
      ...prev,
      lastEditedBy: editorName,
      lastEditedAt: timestamp,
    }));
  };

  const selectedTeam = useMemo(
    () => teams.find((t) => t.id === selectedTeamId) || null,
    [teams, selectedTeamId],
  );

  // KPI Metrics
  const stats = useMemo(() => {
    const totalTeams = teams.length;
    const totalParticipants = teams.reduce((sum, t) => sum + Number(t.members || 0), 0);
    const paidTeams = teams.filter((t) => t.paymentStatus === 'Paid');
    const pendingTeams = teams.filter((t) => t.paymentStatus === 'Pending');
    const revenue = paidTeams.reduce((sum, t) => sum + Number(t.fee || 0), 0);
    const pendingRevenue = pendingTeams.reduce((sum, t) => sum + Number(t.fee || 0), 0);
    const checkedInCount = teams.filter((t) => t.checkedIn).length;
    const checkInPct = totalTeams ? Math.round((checkedInCount / totalTeams) * 100) : 0;

    const byFormat = {
      Single: teams.filter((t) => t.format === 'Single').length,
      Duo: teams.filter((t) => t.format === 'Duo').length,
      Quad: teams.filter((t) => t.format === 'Quad').length,
    };

    return {
      totalTeams,
      totalParticipants,
      paidCount: paidTeams.length,
      pendingCount: pendingTeams.length,
      revenue,
      pendingRevenue,
      checkedInCount,
      checkInPct,
      byFormat,
    };
  }, [teams]);

  const filteredTeams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return teams.filter((t) => {
      const matchesFormat = formatFilter === 'All' || t.format === formatFilter;
      const matchesPayment = paymentFilter === 'All' || t.paymentStatus === paymentFilter;
      const matchesSearch =
        !q ||
        t.id.toLowerCase().includes(q) ||
        t.teamName.toLowerCase().includes(q) ||
        t.leader.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q) ||
        String(t.seat || '').toLowerCase().includes(q);
      return matchesFormat && matchesPayment && matchesSearch;
    });
  }, [teams, searchQuery, formatFilter, paymentFilter]);

  const rankedTeams = useMemo(() => sortTeamsByRank(teams), [teams]);

  const filteredRankedTeams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rankedTeams;
    return rankedTeams.filter(
      (t) =>
        t.id.toLowerCase().includes(q) ||
        t.teamName.toLowerCase().includes(q) ||
        t.leader.toLowerCase().includes(q),
    );
  }, [rankedTeams, searchQuery]);

  const hasUnsavedRankChanges = useMemo(() => {
    return teams.some((t) => {
      const draft = draftRanks[t.id];
      if (draft === undefined) return false;
      return Number(draft) !== Number(t.position ?? 1);
    });
  }, [teams, draftRanks]);

  // Handlers
  const handleTogglePayment = (id) => {
    onTeamsChange((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        return { ...t, paymentStatus: t.paymentStatus === 'Paid' ? 'Pending' : 'Paid' };
      }),
    );
    showToast(`Updated payment status for ${id}`);
  };

  const handleToggleCheckIn = (id) => {
    onTeamsChange((prev) =>
      prev.map((t) => (t.id === id ? { ...t, checkedIn: !t.checkedIn } : t)),
    );
  };

  const handleDeleteTeam = (id) => {
    onTeamsChange((prev) => prev.filter((t) => t.id !== id));
    if (selectedTeamId === id) setSelectedTeamId(null);
    stampLastEdited();
    showToast(`Removed team ${id}`);
  };

  const handleAddMemberToSelected = (e) => {
    e.preventDefault();
    const name = newMemberInput.trim();
    if (!name || !selectedTeam) return;
    const current = Array.isArray(selectedTeam.memberNames) ? selectedTeam.memberNames : [];
    if (current.length >= MAX_EXTRA_MEMBERS) {
      showToast(`Maximum ${MAX_EXTRA_MEMBERS} members allowed`);
      return;
    }
    onTeamsChange((prev) =>
      prev.map((t) =>
        t.id === selectedTeam.id
          ? { ...t, memberNames: [...current, name].slice(0, MAX_EXTRA_MEMBERS) }
          : t,
      ),
    );
    setNewMemberInput('');
    stampLastEdited();
    showToast(`Added member: ${name}`);
  };

  const handleRemoveMemberFromSelected = (index) => {
    if (!selectedTeam) return;
    onTeamsChange((prev) =>
      prev.map((t) => {
        if (t.id !== selectedTeam.id) return t;
        const current = Array.isArray(t.memberNames) ? t.memberNames : [];
        return { ...t, memberNames: current.filter((_, i) => i !== index) };
      }),
    );
    stampLastEdited();
  };

  const handleUpdatePosition = (id, rawValue) => {
    const parsed = parseInt(rawValue, 10);
    const position = Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;
    setDraftRanks((prev) => ({ ...prev, [id]: position }));
  };

  const handleDiscardRankDraft = () => {
    const synced = {};
    teams.forEach((t) => {
      synced[t.id] = t.position ?? 1;
    });
    setDraftRanks(synced);
    showToast('Discarded unsaved ranking edits');
  };

  const handleConfirmRankUpdate = () => {
    if (confirmRankAction === 'reset') {
      onTeamsChange((prev) => prev.map((t) => ({ ...t, position: 1 })));
      setDraftRanks((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((id) => {
          next[id] = 1;
        });
        return next;
      });
      stampLastEdited();
      showToast('All team positions reset to #1 on /ranking');
    } else if (confirmRankAction === 'publish') {
      onTeamsChange((prev) =>
        prev.map((t) => {
          const draftPos = draftRanks[t.id];
          if (draftPos === undefined) return t;
          return { ...t, position: draftPos >= 1 ? draftPos : 1 };
        }),
      );
      stampLastEdited();
      showToast('Rankings published to /ranking');
    }
    setConfirmRankAction(null);
  };

  const handleAddJudge = (e) => {
    e.preventDefault();
    const name = newJudgeName.trim();
    if (!name || !onRankingMetaChange) return;
    const timestamp = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
    onRankingMetaChange((prev) => ({
      ...prev,
      judges: [...(prev.judges || []), name],
      lastEditedBy: editorName,
      lastEditedAt: timestamp,
    }));
    setNewJudgeName('');
    showToast(`Added judge: ${name}`);
  };

  const handleRemoveJudge = (index) => {
    if (!onRankingMetaChange) return;
    const timestamp = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
    onRankingMetaChange((prev) => ({
      ...prev,
      judges: (prev.judges || []).filter((_, i) => i !== index),
      lastEditedBy: editorName,
      lastEditedAt: timestamp,
    }));
  };

  const handleAddTeam = (e) => {
    e.preventDefault();
    if (!newTeam.teamName.trim() || !newTeam.leader.trim()) {
      setFormError('Team name and leader name are required.');
      return;
    }
    const members = newTeam.format === 'Single' ? 1 : newTeam.format === 'Duo' ? 2 : 4;
    const nextNum =
      teams.reduce((max, t) => {
        const n = parseInt(String(t.id).replace(/\D/g, ''), 10);
        return Number.isNaN(n) ? max : Math.max(max, n);
      }, 100) + 1;

    const memberNames = [newTeam.member1, newTeam.member2, newTeam.member3]
      .map((m) => m.trim())
      .filter(Boolean)
      .slice(0, MAX_EXTRA_MEMBERS);

    const record = {
      id: `NX-${nextNum}`,
      teamName: newTeam.teamName.trim(),
      leader: newTeam.leader.trim(),
      memberNames,
      email: newTeam.email.trim() || '-',
      phone: newTeam.phone.trim() || '-',
      year: newTeam.year,
      format: newTeam.format,
      members,
      fee: FEE_MAP[newTeam.format] || 150,
      paymentStatus: newTeam.paymentStatus,
      checkedIn: false,
      seat: newTeam.seat.trim() || `L2-${String(nextNum - 100).padStart(2, '0')}`,
      position: 1,
      registeredAt: new Date().toISOString().slice(0, 10),
    };

    onTeamsChange((prev) => [record, ...prev]);
    stampLastEdited();
    setShowAddModal(false);
    setFormError('');
    setNewTeam({
      teamName: '',
      leader: '',
      email: '',
      phone: '',
      year: 'SY',
      format: 'Duo',
      seat: '',
      paymentStatus: 'Pending',
      member1: '',
      member2: '',
      member3: '',
    });
    showToast(`Added ${record.teamName} (${record.id}) at Rank #1`);
  };

  const handleCycleMilestone = (id) => {
    const order = ['Upcoming', 'Ongoing', 'Completed'];
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const nextIdx = (order.indexOf(m.status) + 1) % order.length;
        return { ...m, status: order[nextIdx] };
      }),
    );
  };

  const handleExportCsv = () => {
    const headers = [
      'Position',
      'ID',
      'Team Name',
      'Leader',
      'Members (up to 3)',
      'Email',
      'Phone',
      'Year',
      'Format',
      'Fee (INR)',
      'Payment Status',
      'Checked In',
      'Seat',
      'Registered At',
    ];
    const rows = rankedTeams.map((t) => [
      t.position ?? 1,
      t.id,
      t.teamName,
      t.leader,
      (t.memberNames || []).join(' | '),
      t.email,
      t.phone,
      t.year,
      t.format,
      t.fee,
      t.paymentStatus,
      t.checkedIn ? 'Yes' : 'No',
      t.seat,
      t.registeredAt,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nexushack-2027-registrations.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported CSV report');
  };

  const handleClearAllTeams = () => {
    onTeamsChange([]);
    setSelectedTeamId(null);
    setMilestones(eventConfig.schedule);
    stampLastEdited();
    showToast('All team records cleared to 0');
  };

  const activeNav = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];
  const mobileBottomItems = MOBILE_BOTTOM_IDS.map((id) =>
    NAV_ITEMS.find((item) => item.id === id),
  ).filter(Boolean);
  const mobileHeaderItems = MOBILE_HEADER_IDS.map((id) =>
    NAV_ITEMS.find((item) => item.id === id),
  ).filter(Boolean);

  const openTeamDetails = (id) => {
    setSelectedTeamId(id);
    setNewMemberInput('');
  };

  return (
    <div className="relative z-10 flex min-h-screen bg-void/80 text-white">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-crimson-neon/20 bg-obsidian/95 backdrop-blur-xl lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-between">
          <div>
            {/* Brand */}
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
              {eventConfig.identity.collegeLogoUrl ? (
                <img
                  src={eventConfig.identity.collegeLogoUrl}
                  alt="NEXUSHACK"
                  className="h-9 w-9 object-contain"
                />
              ) : (
                <div className="clip-corner-sm flex h-9 w-9 items-center justify-center border border-crimson-neon/60 bg-crimson-neon/10 font-display text-xs font-extrabold text-crimson-glow">
                  NX
                </div>
              )}
              <div className="leading-tight">
                <div className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  {eventConfig.identity.eventName}{' '}
                  <span className="text-crimson-neon">{eventConfig.identity.year}</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Event ERP
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="mt-4 space-y-1 px-3" aria-label="Dashboard navigation">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex w-full items-center gap-3 px-3.5 py-2.5 font-heading text-xs font-semibold uppercase tracking-wider transition-all clip-corner-sm ${
                      isActive
                        ? 'border border-crimson-neon/50 bg-crimson-neon/15 text-white shadow-neon-sm'
                        : 'border border-transparent text-muted hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-crimson-neon' : 'text-muted'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom User Block */}
          <div className="border-t border-white/10 p-4">
            <div className="mb-3 rounded border border-white/10 bg-void/70 px-3 py-2.5">
              <div className="truncate font-heading text-xs font-bold text-white">
                {editorName}
              </div>
              <div className="truncate font-mono text-[10px] text-muted">
                {currentUser?.email}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={onOpenRanking}
                className="flex w-full items-center justify-center gap-2 rounded border border-white/10 bg-charcoal/80 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-crimson-glow transition-colors hover:border-crimson-neon/50 hover:text-white"
              >
                <Trophy className="h-3.5 w-3.5" />
                Open /ranking
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="flex w-full items-center justify-center gap-2 rounded border border-white/10 bg-charcoal/80 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-white/80 transition-colors hover:border-crimson-neon/50 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Main Site
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="flex w-full items-center justify-center gap-2 rounded border border-crimson-neon/40 bg-crimson-neon/10 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-crimson-glow transition-colors hover:bg-crimson-neon/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-crimson-neon/20 bg-obsidian/90 px-3 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="min-w-0">
            <h1 className="truncate font-display text-sm font-bold uppercase tracking-wider text-white sm:text-lg">
              {activeNav.label}
            </h1>
            <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:block">
              {eventConfig.identity.location}
            </p>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Mobile-only header icons for items not in bottom bar */}
            <div className="flex items-center gap-1.5 lg:hidden">
              {mobileHeaderItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    title={item.label}
                    aria-label={item.label}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded border transition-colors ${
                      isActive
                        ? 'border-crimson-neon bg-crimson-neon/20 text-white'
                        : 'border-white/10 bg-charcoal text-muted hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                );
              })}
              <button
                type="button"
                onClick={onOpenRanking}
                title="Open /ranking"
                aria-label="Open /ranking"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-charcoal text-crimson-glow hover:border-crimson-neon/50"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onBackHome}
                title="Main Site"
                aria-label="Main Site"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-charcoal text-white/80 hover:border-crimson-neon/50"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onLogout}
                title="Sign Out"
                aria-label="Sign Out"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-crimson-neon/40 bg-crimson-neon/10 text-crimson-glow hover:bg-crimson-neon/20"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="hidden items-center gap-1.5 border border-white/15 bg-charcoal px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-white/85 transition-colors hover:border-crimson-neon/50 hover:text-white sm:inline-flex clip-corner-sm"
            >
              <Download className="h-3.5 w-3.5 text-crimson-neon" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              aria-label="Add Team"
              className="btn-cyber-primary px-2.5 py-2 text-xs sm:px-3.5"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Add Team</span>
            </button>
          </div>
        </header>

        {/* Body (extra bottom padding on mobile for fixed bottom bar) */}
        <main className="flex-1 p-4 pb-24 sm:p-6 lg:p-8 lg:pb-8">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    label: 'Registered Teams',
                    value: stats.totalTeams,
                    sub: `${stats.totalParticipants} total participants`,
                    icon: Users,
                  },
                  {
                    label: 'Collected Revenue',
                    value: `₹${stats.revenue}`,
                    sub: `₹${stats.pendingRevenue} pending`,
                    icon: IndianRupee,
                  },
                  {
                    label: 'Paid Verified',
                    value: `${stats.paidCount} / ${stats.totalTeams}`,
                    sub: `${stats.pendingCount} awaiting verification`,
                    icon: CheckCircle2,
                  },
                  {
                    label: 'Lab 2 Check-In',
                    value: `${stats.checkInPct}%`,
                    sub: `${stats.checkedInCount} teams checked in`,
                    icon: ClipboardCheck,
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="glass-panel clip-corner-sm relative overflow-hidden p-5"
                    >
                      <div className="flex items-start justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                          {card.label}
                        </span>
                        <Icon className="h-4 w-4 text-crimson-neon" />
                      </div>
                      <div className="mt-3 font-display text-3xl font-extrabold text-white">
                        {card.value}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-muted">{card.sub}</div>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-6 xl:grid-cols-12">
                <div className="glass-panel-red clip-corner p-6 xl:col-span-4">
                  <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                    Squad Format Mix
                  </h2>
                  <div className="mt-5 space-y-4">
                    {[
                      { label: 'Single (Solo)', count: stats.byFormat.Single, fee: '₹100' },
                      { label: 'Duo Team', count: stats.byFormat.Duo, fee: '₹150' },
                      { label: 'Quad Team', count: stats.byFormat.Quad, fee: '₹200' },
                    ].map((row) => {
                      const pct = stats.totalTeams
                        ? Math.round((row.count / stats.totalTeams) * 100)
                        : 0;
                      return (
                        <div key={row.label}>
                          <div className="mb-1.5 flex items-center justify-between text-xs">
                            <span className="font-semibold text-white">
                              {row.label}{' '}
                              <span className="font-mono text-muted">({row.fee})</span>
                            </span>
                            <span className="font-mono text-crimson-glow">
                              {row.count} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-void/90">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-crimson-deep via-crimson-neon to-crimson-glow transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-muted">
                      Check-In Progress
                    </h3>
                    <div className="mt-2 flex items-center justify-between font-mono text-xs text-white">
                      <span>{stats.checkedInCount} Checked In</span>
                      <span className="text-crimson-glow">{stats.checkInPct}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-void/90">
                      <div
                        className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                        style={{ width: `${stats.checkInPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="glass-panel clip-corner overflow-hidden xl:col-span-8">
                  <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                    <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                      Recent Registrations
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('registrations')}
                      className="font-mono text-[11px] uppercase tracking-wider text-crimson-glow hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[540px] text-left text-xs">
                      <thead className="border-b border-white/10 bg-void/60 font-mono text-[10px] uppercase tracking-wider text-muted">
                        <tr>
                          <th className="px-5 py-3">ID</th>
                          <th className="px-5 py-3">Team</th>
                          <th className="px-5 py-3">Format</th>
                          <th className="px-5 py-3">Rank</th>
                          <th className="px-5 py-3">Fee</th>
                          <th className="px-5 py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {teams.slice(0, 5).map((team) => (
                          <tr key={team.id} className="hover:bg-white/[0.03]">
                            <td className="px-5 py-3.5">
                              <button
                                type="button"
                                onClick={() => openTeamDetails(team.id)}
                                className="font-mono font-semibold text-crimson-glow underline-offset-2 hover:underline"
                              >
                                {team.id}
                              </button>
                            </td>
                            <td className="px-5 py-3.5">
                              <div className="font-semibold text-white">{team.teamName}</div>
                              <div className="text-[11px] text-muted">{team.leader}</div>
                            </td>
                            <td className="px-5 py-3.5 text-white/85">{team.format}</td>
                            <td className="px-5 py-3.5 font-mono text-crimson-glow">
                              #{team.position ?? 1}
                            </td>
                            <td className="px-5 py-3.5 font-mono text-white">₹{team.fee}</td>
                            <td className="px-5 py-3.5">
                              <span
                                className={`inline-block rounded border px-2 py-0.5 font-mono text-[10px] uppercase ${
                                  PAYMENT_STYLES[team.paymentStatus] || PAYMENT_STYLES.Pending
                                }`}
                              >
                                {team.paymentStatus}
                              </span>
                            </td>
                          </tr>
                        ))}
                        {teams.length === 0 && (
                          <tr>
                            <td colSpan={6} className="px-5 py-12 text-center text-muted">
                              No teams added yet. Click{' '}
                              <button
                                type="button"
                                onClick={() => setShowAddModal(true)}
                                className="font-semibold text-crimson-neon hover:underline"
                              >
                                + Add Team
                              </button>{' '}
                              to register your first team.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* REGISTRATIONS */}
          {activeTab === 'registrations' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="relative w-full md:max-w-sm">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search team, leader, ID, or seat..."
                    className="w-full rounded border border-white/10 bg-charcoal/80 py-2.5 pl-10 pr-4 font-mono text-xs text-white placeholder-muted/70 outline-none focus:border-crimson-neon/60"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={formatFilter}
                    onChange={(e) => setFormatFilter(e.target.value)}
                    className="rounded border border-white/10 bg-charcoal px-3 py-2 font-mono text-xs text-white outline-none focus:border-crimson-neon/60"
                  >
                    <option value="All">All Formats</option>
                    <option value="Single">Single</option>
                    <option value="Duo">Duo</option>
                    <option value="Quad">Quad</option>
                  </select>
                  <select
                    value={paymentFilter}
                    onChange={(e) => setPaymentFilter(e.target.value)}
                    className="rounded border border-white/10 bg-charcoal px-3 py-2 font-mono text-xs text-white outline-none focus:border-crimson-neon/60"
                  >
                    <option value="All">All Payments</option>
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>

              <p className="font-mono text-[11px] text-muted">
                Tip: Click any Registration ID to view or manage team members (up to 3).
              </p>

              <div className="glass-panel clip-corner overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left text-xs">
                    <thead className="border-b border-white/10 bg-void/70 font-mono text-[10px] uppercase tracking-wider text-muted">
                      <tr>
                        <th className="px-5 py-3.5">ID</th>
                        <th className="px-5 py-3.5">Team &amp; Leader</th>
                        <th className="px-5 py-3.5">Contact</th>
                        <th className="px-5 py-3.5">Year / Format</th>
                        <th className="px-5 py-3.5">Fee</th>
                        <th className="px-5 py-3.5">Payment</th>
                        <th className="px-5 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredTeams.map((team) => (
                        <tr key={team.id} className="hover:bg-white/[0.03]">
                          <td className="px-5 py-3.5">
                            <button
                              type="button"
                              onClick={() => openTeamDetails(team.id)}
                              className="rounded border border-crimson-neon/35 bg-crimson-neon/10 px-2.5 py-1 font-mono text-[11px] font-bold text-crimson-glow transition-colors hover:border-crimson-neon hover:bg-crimson-neon/20"
                            >
                              {team.id}
                            </button>
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="font-semibold text-white">{team.teamName}</div>
                            <div className="text-[11px] text-muted">{team.leader}</div>
                          </td>
                          <td className="px-5 py-3.5 font-mono text-[11px] text-white/80">
                            <div>{team.email}</div>
                            <div className="text-muted">{team.phone}</div>
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="font-mono text-white">{team.year}</span>
                            <span className="mx-1.5 text-muted">•</span>
                            <span className="text-white/80">
                              {team.format} ({team.members})
                            </span>
                          </td>
                          <td className="px-5 py-3.5 font-mono font-semibold text-white">
                            ₹{team.fee}
                          </td>
                          <td className="px-5 py-3.5">
                            <button
                              type="button"
                              onClick={() => handleTogglePayment(team.id)}
                              title="Click to toggle Paid/Pending"
                              className={`rounded border px-2.5 py-1 font-mono text-[10px] uppercase transition-opacity hover:opacity-80 ${
                                PAYMENT_STYLES[team.paymentStatus] || PAYMENT_STYLES.Pending
                              }`}
                            >
                              {team.paymentStatus}
                            </button>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteTeam(team.id)}
                              aria-label={`Delete ${team.teamName}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/10 bg-void/60 text-muted transition-colors hover:border-crimson-neon/50 hover:text-crimson-glow"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredTeams.length === 0 && (
                        <tr>
                          <td colSpan={7} className="px-5 py-12 text-center text-muted">
                            {teams.length === 0
                              ? 'No teams registered yet. Click "+ Add Team" to add your first team.'
                              : 'No teams match the current search or filters.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* LEADERBOARD (Ranking only — no score) */}
          {activeTab === 'leaderboard' && (
            <div className="space-y-5">
              <div className="glass-panel-red clip-corner flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                    Leaderboard Manager
                  </h2>
                  <p className="mt-1 font-mono text-xs text-muted">
                    Update positions below and click{' '}
                    <span className="text-crimson-glow">Update Rankings</span> to confirm and
                    publish to /ranking.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {hasUnsavedRankChanges && (
                    <button
                      type="button"
                      onClick={handleDiscardRankDraft}
                      className="rounded border border-white/15 bg-charcoal px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-white"
                    >
                      Discard
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setConfirmRankAction('reset')}
                    disabled={teams.length === 0}
                    className="btn-cyber-secondary px-4 py-2 text-xs disabled:opacity-40"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset All to #1
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmRankAction('publish')}
                    disabled={!hasUnsavedRankChanges}
                    className="btn-cyber-primary px-4 py-2 text-xs disabled:opacity-40"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Update Rankings
                  </button>
                </div>
              </div>

              {/* Evaluation Judges Manager */}
              <div className="glass-panel clip-corner p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                      Evaluation Judges (Shown on /ranking)
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      Last Edited By:{' '}
                      <span className="text-crimson-glow">
                        {rankingMeta?.lastEditedBy || 'Not edited yet'}
                      </span>
                    </p>
                  </div>
                </div>

                <form onSubmit={handleAddJudge} className="mb-4 flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    value={newJudgeName}
                    onChange={(e) => setNewJudgeName(e.target.value)}
                    placeholder="Enter judge name..."
                    className="flex-1 rounded border border-white/15 bg-void/80 px-3.5 py-2 text-sm text-white placeholder-muted/60 outline-none focus:border-crimson-neon"
                  />
                  <button type="submit" className="btn-cyber-primary px-5 py-2 text-xs">
                    <Plus className="h-3.5 w-3.5" />
                    Add Judge
                  </button>
                </form>

                {(rankingMeta?.judges || []).length === 0 ? (
                  <p className="font-mono text-xs text-muted">No judges added yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {rankingMeta.judges.map((judge, idx) => (
                      <li
                        key={`${judge}-${idx}`}
                        className="flex items-center justify-between rounded border border-white/10 bg-void/70 px-4 py-2.5"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold text-crimson-neon">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm font-semibold text-white">{judge}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveJudge(idx)}
                          aria-label={`Remove ${judge}`}
                          className="rounded border border-white/10 p-1 text-muted hover:border-crimson-neon/50 hover:text-crimson-glow"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {teams.length > 0 && (
                <div className="relative w-full max-w-sm">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search team name or leader..."
                    className="w-full rounded border border-white/10 bg-charcoal/80 py-2.5 pl-10 pr-4 font-mono text-xs text-white placeholder-muted/70 outline-none focus:border-crimson-neon/60"
                  />
                </div>
              )}

              <div className="glass-panel clip-corner overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] text-left text-xs">
                    <thead className="border-b border-white/10 bg-void/70 font-mono text-[10px] uppercase tracking-wider text-muted">
                      <tr>
                        <th className="px-5 py-3.5">Position (#)</th>
                        <th className="px-5 py-3.5">Team Name</th>
                        <th className="px-5 py-3.5">Leader</th>
                        <th className="px-5 py-3.5">Category</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredRankedTeams.map((team) => (
                        <tr key={team.id} className="hover:bg-white/[0.03]">
                          <td className="px-5 py-3.5">
                            <input
                              type="number"
                              min={1}
                              value={draftRanks[team.id] ?? team.position ?? 1}
                              onChange={(e) => handleUpdatePosition(team.id, e.target.value)}
                              aria-label={`Position for ${team.teamName}`}
                              className="w-20 rounded border border-crimson-neon/40 bg-void/90 px-3 py-1.5 font-mono text-sm font-bold text-crimson-glow outline-none focus:border-crimson-neon"
                            />
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="font-heading text-sm font-bold text-white">
                              {team.teamName}
                            </div>
                            <button
                              type="button"
                              onClick={() => openTeamDetails(team.id)}
                              className="font-mono text-[10px] text-crimson-glow hover:underline"
                            >
                              {team.id}
                            </button>
                          </td>
                          <td className="px-5 py-3.5 text-white/85">{team.leader}</td>
                          <td className="px-5 py-3.5 font-mono text-muted">
                            {team.year} • {team.format}
                          </td>
                        </tr>
                      ))}
                      {filteredRankedTeams.length === 0 && (
                        <tr>
                          <td colSpan={4} className="px-5 py-12 text-center text-muted">
                            {teams.length === 0
                              ? 'Leaderboard is empty. Teams you add will appear here automatically at position #1.'
                              : 'No teams match your search.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* CHECK-IN DESK */}
          {activeTab === 'checkin' && (
            <div className="space-y-5">
              <div className="glass-panel-red clip-corner flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                    Lab 2 Check-In Progress
                  </h2>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {stats.checkedInCount} of {stats.totalTeams} teams checked in ({stats.checkInPct}%)
                  </p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Find team or seat..."
                    className="w-full rounded border border-white/10 bg-void/80 py-2 pl-10 pr-4 font-mono text-xs text-white placeholder-muted/70 outline-none focus:border-crimson-neon/60"
                  />
                </div>
              </div>

              {filteredTeams.length === 0 ? (
                <div className="glass-panel clip-corner p-12 text-center text-sm text-muted">
                  {teams.length === 0
                    ? 'No teams registered yet. Add teams to start check-in.'
                    : 'No teams match your search.'}
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredTeams.map((team) => (
                    <div
                      key={team.id}
                      className={`glass-panel clip-corner-sm p-5 transition-colors ${
                        team.checkedIn ? 'border-emerald-500/40' : 'border-white/10'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => openTeamDetails(team.id)}
                            className="font-mono text-[11px] font-bold text-crimson-glow hover:underline"
                          >
                            {team.id} • {team.seat}
                          </button>
                          <h3 className="mt-1 font-heading text-base font-bold text-white">
                            {team.teamName}
                          </h3>
                          <p className="text-xs text-muted">
                            {team.leader} ({team.year} • {team.format})
                          </p>
                        </div>
                        <span
                          className={`rounded border px-2 py-0.5 font-mono text-[10px] uppercase ${
                            PAYMENT_STYLES[team.paymentStatus] || PAYMENT_STYLES.Pending
                          }`}
                        >
                          {team.paymentStatus}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleCheckIn(team.id)}
                        className={`mt-4 flex w-full items-center justify-center gap-2 py-2.5 font-heading text-xs font-bold uppercase tracking-wider transition-all clip-corner-sm ${
                          team.checkedIn
                            ? 'border border-emerald-500/45 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                            : 'border border-crimson-neon/50 bg-crimson-neon/10 text-white hover:bg-crimson-neon/20'
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {team.checkedIn ? 'Checked In' : 'Mark Checked In'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* COORDINATORS */}
          {activeTab === 'coordinators' && (
            <div className="space-y-6">
              <div>
                <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                  Faculty Coordinators
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {eventConfig.contact.facultyCoordinators.map((person) => (
                    <div key={person.name} className="glass-panel clip-corner-sm p-5">
                      <h3 className="font-heading text-base font-bold text-white">{person.name}</h3>
                      <p className="mt-0.5 text-xs text-crimson-glow/90">{person.role}</p>
                      <p className="text-[11px] text-muted">{person.department}</p>
                      <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 font-mono text-xs">
                        {person.email && (
                          <a
                            href={`mailto:${person.email}`}
                            className="flex items-center gap-2 text-white/80 hover:text-crimson-glow"
                          >
                            <Mail className="h-3.5 w-3.5 text-crimson-neon" />
                            {person.email}
                          </a>
                        )}
                        {person.phone && (
                          <a
                            href={`tel:${person.phone.replace(/[^\d+]/g, '')}`}
                            className="flex items-center gap-2 text-white/80 hover:text-crimson-glow"
                          >
                            <Phone className="h-3.5 w-3.5 text-crimson-neon" />
                            {person.phone}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                  Student Coordinators
                </h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {eventConfig.contact.studentCoordinators.map((person) => (
                    <div key={person.name} className="glass-panel clip-corner-sm p-5">
                      <h3 className="font-heading text-base font-bold text-white">{person.name}</h3>
                      <p className="mt-0.5 text-xs text-crimson-glow/90">{person.role}</p>
                      <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 font-mono text-xs">
                        {person.email && (
                          <a
                            href={`mailto:${person.email}`}
                            className="flex items-center gap-2 text-white/80 hover:text-crimson-glow"
                          >
                            <Mail className="h-3.5 w-3.5 text-crimson-neon" />
                            {person.email}
                          </a>
                        )}
                        {person.phone && (
                          <a
                            href={`tel:${person.phone.replace(/[^\d+]/g, '')}`}
                            className="flex items-center gap-2 text-white/80 hover:text-crimson-glow"
                          >
                            <Phone className="h-3.5 w-3.5 text-crimson-neon" />
                            {person.phone}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {eventConfig.contact.admins?.length > 0 && (
                <div>
                  <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                    Admin
                  </h2>
                  <div className="grid gap-4 md:grid-cols-3">
                    {eventConfig.contact.admins.map((person) => (
                      <div key={person.name} className="glass-panel clip-corner-sm p-5">
                        <h3 className="font-heading text-base font-bold text-white">{person.name}</h3>
                        <p className="mt-0.5 text-xs text-crimson-glow/90">{person.role}</p>
                        <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 font-mono text-xs">
                          {person.email && (
                            <a
                              href={`mailto:${person.email}`}
                              className="flex items-center gap-2 text-white/80 hover:text-crimson-glow"
                            >
                              <Mail className="h-3.5 w-3.5 text-crimson-neon" />
                              {person.email}
                            </a>
                          )}
                          {person.phone && (
                            <a
                              href={`tel:${person.phone.replace(/[^\d+]/g, '')}`}
                              className="flex items-center gap-2 text-white/80 hover:text-crimson-glow"
                            >
                              <Phone className="h-3.5 w-3.5 text-crimson-neon" />
                              {person.phone}
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SCHEDULE OPS */}
          {activeTab === 'schedule' && (
            <div className="glass-panel clip-corner divide-y divide-white/10 overflow-hidden">
              {milestones.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                      <span className="text-crimson-glow">{item.id}</span>
                      <span className="text-muted">• {item.phase}</span>
                      <span className="inline-flex items-center gap-1 text-muted">
                        <Clock className="h-3 w-3 text-crimson-neon" />
                        {item.time}
                      </span>
                    </div>
                    <h3 className="mt-1 font-heading text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">{item.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCycleMilestone(item.id)}
                    title="Click to cycle status"
                    className={`shrink-0 rounded border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-opacity hover:opacity-80 ${
                      MILESTONE_STYLES[item.status] || MILESTONE_STYLES.Upcoming
                    }`}
                  >
                    {item.status}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="glass-panel clip-corner p-6">
                <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                  Event Configuration Summary
                </h2>
                <dl className="mt-4 divide-y divide-white/10 text-xs">
                  <div className="py-2.5">
                    <dt className="font-mono text-[10px] uppercase text-muted">Event</dt>
                    <dd className="mt-0.5 font-semibold text-white">
                      {eventConfig.identity.eventName} {eventConfig.identity.year}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="font-mono text-[10px] uppercase text-muted">Venue</dt>
                    <dd className="mt-0.5 text-white/85">{eventConfig.dates.venue}</dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="font-mono text-[10px] uppercase text-muted">Fee Structure</dt>
                    <dd className="mt-0.5 font-mono text-crimson-glow">
                      {eventConfig.registration.fee}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="font-mono text-[10px] uppercase text-muted">Signed In As</dt>
                    <dd className="mt-0.5 font-mono text-white">{currentUser?.email}</dd>
                  </div>
                </dl>
              </div>

              <div className="glass-panel-red clip-corner p-6">
                <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                  Data Controls
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Export your registrations &amp; rankings to CSV, or clear all team records
                  back to zero.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="btn-cyber-primary px-5 py-2.5 text-xs"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                  <button
                    type="button"
                    onClick={handleClearAllTeams}
                    className="btn-cyber-secondary px-5 py-2.5 text-xs"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Clear All Teams (0)
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Mobile dashboard navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-crimson-neon/25 bg-obsidian/95 backdrop-blur-xl lg:hidden"
      >
        {mobileBottomItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-heading font-semibold uppercase tracking-wide transition-colors ${
                isActive ? 'text-white' : 'text-muted'
              }`}
            >
              {isActive && (
                <span className="absolute inset-x-3 top-0 h-[2px] bg-crimson-neon shadow-neon-sm" />
              )}
              <Icon className={`h-4 w-4 ${isActive ? 'text-crimson-neon' : 'text-muted'}`} />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Team Details Popup (Click Registration ID) */}
      <AnimatePresence>
        {selectedTeam && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTeamId(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="glass-panel-red clip-corner relative z-10 max-h-[90vh] w-full max-w-md overflow-y-auto p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded border border-crimson-neon/40 bg-crimson-neon/10 px-2.5 py-0.5 font-mono text-xs font-bold text-crimson-glow">
                    {selectedTeam.id}
                  </span>
                  <h2 className="mt-2.5 font-display text-xl font-bold uppercase text-white">
                    {selectedTeam.teamName}
                  </h2>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    Rank #{selectedTeam.position ?? 1} • {selectedTeam.year} •{' '}
                    {selectedTeam.format} • Seat {selectedTeam.seat}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTeamId(null)}
                  aria-label="Close team details"
                  className="rounded border border-white/10 p-1.5 text-muted hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Leader */}
              <div className="mt-5 rounded border border-white/10 bg-void/75 p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-crimson-glow">
                  Team Leader
                </div>
                <div className="mt-1 font-heading text-base font-bold text-white">
                  {selectedTeam.leader}
                </div>
                <div className="mt-1.5 space-y-0.5 font-mono text-[11px] text-muted">
                  <div>{selectedTeam.email}</div>
                  <div>{selectedTeam.phone}</div>
                </div>
              </div>

              {/* Members (Max 3) */}
              <div className="mt-5">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-crimson-glow">
                    Team Members
                  </span>
                  <span className="font-mono text-[10px] text-muted">
                    {(selectedTeam.memberNames || []).length} / {MAX_EXTRA_MEMBERS} max
                  </span>
                </div>

                {(selectedTeam.memberNames || []).length === 0 ? (
                  <p className="rounded border border-white/10 bg-void/60 px-3 py-3 text-center font-mono text-xs text-muted">
                    No additional members added yet.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {(selectedTeam.memberNames || []).map((name, idx) => (
                      <li
                        key={`${name}-${idx}`}
                        className="flex items-center justify-between rounded border border-white/10 bg-void/70 px-3.5 py-2.5"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-crimson-neon">
                            {idx + 1}.
                          </span>
                          <span className="text-sm font-semibold text-white">{name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveMemberFromSelected(idx)}
                          aria-label={`Remove ${name}`}
                          className="rounded border border-white/10 p-1 text-muted hover:border-crimson-neon/50 hover:text-crimson-glow"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Add Member Input (capped strictly at 3) */}
                {(selectedTeam.memberNames || []).length < MAX_EXTRA_MEMBERS ? (
                  <form onSubmit={handleAddMemberToSelected} className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={newMemberInput}
                      onChange={(e) => setNewMemberInput(e.target.value)}
                      placeholder="Add member name..."
                      className="flex-1 rounded border border-white/15 bg-void/80 px-3 py-2 text-xs text-white placeholder-muted/60 outline-none focus:border-crimson-neon"
                    />
                    <button
                      type="submit"
                      className="btn-cyber-primary px-3.5 py-2 text-xs"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      Add
                    </button>
                  </form>
                ) : (
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                    Maximum limit of 3 members reached.
                  </p>
                )}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedTeamId(null)}
                  className="btn-cyber-secondary px-5 py-2 text-xs"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Team Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="glass-panel-red clip-corner relative z-10 max-h-[90vh] w-full max-w-md overflow-y-auto p-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold uppercase text-white">
                  Add Team Entry
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded border border-white/10 p-1.5 text-muted hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-crimson-glow">
                Auto-added to /ranking at Position #1
              </p>

              <form onSubmit={handleAddTeam} className="mt-4 space-y-3">
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase text-muted">
                    Team Name *
                  </label>
                  <input
                    type="text"
                    value={newTeam.teamName}
                    onChange={(e) => setNewTeam({ ...newTeam, teamName: e.target.value })}
                    className="w-full rounded border border-white/15 bg-void/80 px-3 py-2 text-sm text-white outline-none focus:border-crimson-neon"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase text-muted">
                    Leader Name *
                  </label>
                  <input
                    type="text"
                    value={newTeam.leader}
                    onChange={(e) => setNewTeam({ ...newTeam, leader: e.target.value })}
                    className="w-full rounded border border-white/15 bg-void/80 px-3 py-2 text-sm text-white outline-none focus:border-crimson-neon"
                  />
                </div>

                {/* Optional up to 3 extra member names */}
                <div className="rounded border border-white/10 bg-void/50 p-3">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                    Team Members (Optional, up to 3)
                  </div>
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Member 1 name"
                      value={newTeam.member1}
                      onChange={(e) => setNewTeam({ ...newTeam, member1: e.target.value })}
                      className="w-full rounded border border-white/10 bg-void/90 px-3 py-1.5 text-xs text-white placeholder-muted/50 outline-none focus:border-crimson-neon"
                    />
                    <input
                      type="text"
                      placeholder="Member 2 name"
                      value={newTeam.member2}
                      onChange={(e) => setNewTeam({ ...newTeam, member2: e.target.value })}
                      className="w-full rounded border border-white/10 bg-void/90 px-3 py-1.5 text-xs text-white placeholder-muted/50 outline-none focus:border-crimson-neon"
                    />
                    <input
                      type="text"
                      placeholder="Member 3 name"
                      value={newTeam.member3}
                      onChange={(e) => setNewTeam({ ...newTeam, member3: e.target.value })}
                      className="w-full rounded border border-white/10 bg-void/90 px-3 py-1.5 text-xs text-white placeholder-muted/50 outline-none focus:border-crimson-neon"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase text-muted">
                      Email
                    </label>
                    <input
                      type="email"
                      value={newTeam.email}
                      onChange={(e) => setNewTeam({ ...newTeam, email: e.target.value })}
                      className="w-full rounded border border-white/15 bg-void/80 px-3 py-2 text-xs text-white outline-none focus:border-crimson-neon"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase text-muted">
                      Phone
                    </label>
                    <input
                      type="text"
                      value={newTeam.phone}
                      onChange={(e) => setNewTeam({ ...newTeam, phone: e.target.value })}
                      className="w-full rounded border border-white/15 bg-void/80 px-3 py-2 text-xs text-white outline-none focus:border-crimson-neon"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase text-muted">
                      Seat (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. L2-01"
                      value={newTeam.seat}
                      onChange={(e) => setNewTeam({ ...newTeam, seat: e.target.value })}
                      className="w-full rounded border border-white/15 bg-void/80 px-3 py-2 text-xs text-white placeholder-muted/50 outline-none focus:border-crimson-neon"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase text-muted">
                      Year
                    </label>
                    <select
                      value={newTeam.year}
                      onChange={(e) => setNewTeam({ ...newTeam, year: e.target.value })}
                      className="w-full rounded border border-white/15 bg-void/80 px-2.5 py-2 text-xs text-white outline-none focus:border-crimson-neon"
                    >
                      <option value="FY">FY</option>
                      <option value="SY">SY</option>
                      <option value="TY">TY</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase text-muted">
                      Format
                    </label>
                    <select
                      value={newTeam.format}
                      onChange={(e) => setNewTeam({ ...newTeam, format: e.target.value })}
                      className="w-full rounded border border-white/15 bg-void/80 px-2.5 py-2 text-xs text-white outline-none focus:border-crimson-neon"
                    >
                      <option value="Single">Single (₹100)</option>
                      <option value="Duo">Duo (₹150)</option>
                      <option value="Quad">Quad (₹200)</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase text-muted">
                      Payment
                    </label>
                    <select
                      value={newTeam.paymentStatus}
                      onChange={(e) => setNewTeam({ ...newTeam, paymentStatus: e.target.value })}
                      className="w-full rounded border border-white/15 bg-void/80 px-2.5 py-2 text-xs text-white outline-none focus:border-crimson-neon"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Paid">Paid</option>
                    </select>
                  </div>
                </div>

                {formError && <p className="text-xs text-crimson-300">{formError}</p>}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="btn-cyber-secondary px-4 py-2 text-xs"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-cyber-primary px-5 py-2 text-xs">
                    Save Team
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirm Leaderboard Update Modal */}
      <AnimatePresence>
        {confirmRankAction && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmRankAction(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="glass-panel-red clip-corner relative z-10 w-full max-w-md p-6 text-center sm:p-7"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-crimson-neon/45 bg-crimson-neon/15 text-crimson-neon">
                <Trophy className="h-6 w-6" />
              </div>
              <h2 className="font-display text-xl font-bold uppercase text-white">
                {confirmRankAction === 'reset'
                  ? 'Reset All Rankings?'
                  : 'Confirm Ranking Update'}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                {confirmRankAction === 'reset'
                  ? 'Are you sure you want to reset every team position back to #1 on /ranking?'
                  : 'Are you sure you want to confirm and publish these leaderboard changes to /ranking?'}
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={() => setConfirmRankAction(null)}
                  className="btn-cyber-secondary px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmRankUpdate}
                  className="btn-cyber-primary px-6 py-2.5 text-xs"
                >
                  {confirmRankAction === 'reset' ? 'Yes, Reset to #1' : 'Yes, Update'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed right-4 bottom-20 z-50 rounded border border-crimson-neon/50 bg-obsidian/95 px-4 py-2.5 font-mono text-xs text-white shadow-neon-md lg:right-5 lg:bottom-5"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
