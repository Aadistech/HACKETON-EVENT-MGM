import { eventConfig } from './eventConfig';

export const TEAMS_STORAGE_KEY = 'nexushack_erp_teams_v2';
export const RANKING_META_STORAGE_KEY = 'nexushack_ranking_meta_v2';
const LEGACY_TEAMS_KEY = 'nexushack_erp_teams_v1';
const LEGACY_META_KEY = 'nexushack_ranking_meta_v1';

export const DEFAULT_JUDGES = eventConfig.contact.facultyCoordinators.map(
  (person) => person.name,
);

export const DEFAULT_RANKING_META = {
  judges: DEFAULT_JUDGES,
  lastEditedBy: '',
  lastEditedAt: '',
};

export function loadTeams() {
  try {
    // Clear legacy seeded sample data once so ERP starts clean at 0
    if (window.localStorage.getItem(LEGACY_TEAMS_KEY) !== null) {
      window.localStorage.removeItem(LEGACY_TEAMS_KEY);
    }
    const raw = window.localStorage.getItem(TEAMS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((team) => ({
      ...team,
      position:
        typeof team.position === 'number' && team.position >= 1
          ? team.position
          : 1,
      memberNames: Array.isArray(team.memberNames)
        ? team.memberNames.slice(0, 3)
        : [],
    }));
  } catch {
    return [];
  }
}

export function saveTeams(teams) {
  try {
    window.localStorage.setItem(TEAMS_STORAGE_KEY, JSON.stringify(teams));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function loadRankingMeta() {
  try {
    if (window.localStorage.getItem(LEGACY_META_KEY) !== null) {
      window.localStorage.removeItem(LEGACY_META_KEY);
    }
    const raw = window.localStorage.getItem(RANKING_META_STORAGE_KEY);
    if (!raw) return DEFAULT_RANKING_META;
    const parsed = JSON.parse(raw);
    const judges =
      Array.isArray(parsed.judges) && parsed.judges.length > 0
        ? parsed.judges
        : DEFAULT_JUDGES;
    return {
      judges,
      lastEditedBy:
        typeof parsed.lastEditedBy === 'string' ? parsed.lastEditedBy : '',
      lastEditedAt:
        typeof parsed.lastEditedAt === 'string' ? parsed.lastEditedAt : '',
    };
  } catch {
    return DEFAULT_RANKING_META;
  }
}

export function saveRankingMeta(meta) {
  try {
    window.localStorage.setItem(RANKING_META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function sortTeamsByRank(teams) {
  return [...teams].sort((a, b) => {
    const posA = typeof a.position === 'number' && a.position >= 1 ? a.position : 1;
    const posB = typeof b.position === 'number' && b.position >= 1 ? b.position : 1;
    if (posA !== posB) return posA - posB;
    return String(a.teamName || '').localeCompare(String(b.teamName || ''));
  });
}
