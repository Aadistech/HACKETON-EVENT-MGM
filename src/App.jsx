import { Component, useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  GOOGLE_FORM_URL,
  eventConfig,
  isConfiguredUrl,
} from "./config/eventConfig";
import CyberBackground from "./components/CyberBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ProblemStatements from "./components/ProblemStatements";
import Registration from "./components/Registration";
import Schedule from "./components/Schedule";
import Prizes from "./components/Prizes";
import Rules from "./components/Rules";
import Downloads from "./components/Downloads";
import Sponsors from "./components/Sponsors";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LinkNoticeModal from "./components/LinkNoticeModal";
import LoadingScreen from "./components/LoadingScreen";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
import RankingPage from "./components/RankingPage";
import {
  RANKING_META_STORAGE_KEY,
  TEAMS_STORAGE_KEY,
  loadRankingMeta,
  loadTeams,
  saveRankingMeta,
  saveTeams,
} from "./config/teamStore";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-void p-6 text-center text-white">
          <h1 className="font-display text-2xl font-bold uppercase text-crimson-neon">
            Interface Recovery Mode
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted">
            Something unexpected occurred while rendering the hackathon portal.
            Please reload the page.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-cyber-primary mt-6 px-6 py-2.5 text-xs"
          >
            Reload Portal
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const STORAGE_KEY = "nexushack_demo_user";

function readStoredUser() {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function getRouteFromPath() {
  const path = window.location.pathname;
  if (path === "/login") return "login";
  if (path === "/dashboard") return "dashboard";
  if (path === "/ranking") return "ranking";
  return "home";
}

export default function App() {
  const [notice, setNotice] = useState(null);
  const [currentUser, setCurrentUser] = useState(() => readStoredUser());
  const [teams, setTeams] = useState(() => loadTeams());
  const [rankingMeta, setRankingMeta] = useState(() => loadRankingMeta());
  const [route, setRoute] = useState(() => getRouteFromPath());
  const [showIntro, setShowIntro] = useState(
    () => window.location.pathname === "/",
  );

  // Persist teams changes immediately for /dashboard <-> /ranking live sync
  useEffect(() => {
    saveTeams(teams);
  }, [teams]);

  // Persist ranking metadata (judges + lastEditedBy)
  useEffect(() => {
    saveRankingMeta(rankingMeta);
  }, [rankingMeta]);

  // Cross-tab sync when teams or ranking metadata change in another tab
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === TEAMS_STORAGE_KEY) {
        setTeams(loadTeams());
      }
      if (e.key === RANKING_META_STORAGE_KEY) {
        setRankingMeta(loadRankingMeta());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Sync browser back/forward buttons with /, /login, /dashboard, /ranking
  useEffect(() => {
    const onPopState = () => {
      setRoute(getRouteFromPath());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateTo = useCallback((target) => {
    const path =
      target === "login"
        ? "/login"
        : target === "dashboard"
          ? "/dashboard"
          : target === "ranking"
            ? "/ranking"
            : "/";
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Protect /dashboard: redirect unauthenticated visitors to /login
  useEffect(() => {
    if (route === "dashboard" && !currentUser) {
      navigateTo("login");
    }
  }, [route, currentUser, navigateTo]);

  const handleLoginSuccess = useCallback(
    ({ email, name, role, remember }) => {
      const user = { email, name, role };
      setCurrentUser(user);
      try {
        const store = remember ? window.localStorage : window.sessionStorage;
        store.setItem(STORAGE_KEY, JSON.stringify(user));
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      navigateTo("dashboard");
    },
    [navigateTo],
  );

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    navigateTo("login");
  }, [navigateTo]);

  // Sync document title from centralized configuration
  useEffect(() => {
    document.title = `${eventConfig.identity.eventName} ${eventConfig.identity.year} | ${eventConfig.identity.tagline}`;
  }, []);

  const openExternalOrNotice = useCallback(
    ({ title, url, configKey, message }) => {
      if (isConfiguredUrl(url)) {
        window.open(url, "_blank", "noopener,noreferrer");
        return;
      }
      setNotice({
        title: `${title} Link Not Configured Yet`,
        message:
          message ||
          `This button is wired to your central configuration file. Replace the placeholder value ("${url}") with the live URL to activate instant external redirection in a new tab.`,
        configKey,
      });
    },
    [],
  );

  const handleRegisterClick = useCallback(() => {
    openExternalOrNotice({
      title: "Team Registration (Google Form)",
      url: GOOGLE_FORM_URL,
      configKey: 'export const GOOGLE_FORM_URL = "ADD_GOOGLE_FORM_LINK_HERE";',
      message:
        "All Register buttons across this site point to the single centralized GOOGLE_FORM_URL constant. No fake form is submitted — once you paste your live Google Form link, every registration button will open it directly in a new tab.",
    });
  }, [openExternalOrNotice]);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        {route === "dashboard" && currentUser ? (
          <div className="relative min-h-screen bg-void text-white">
            <CyberBackground />
            <Dashboard
              currentUser={currentUser}
              teams={teams}
              onTeamsChange={setTeams}
              rankingMeta={rankingMeta}
              onRankingMetaChange={setRankingMeta}
              onLogout={handleLogout}
              onBackHome={() => navigateTo("home")}
              onOpenRanking={() => navigateTo("ranking")}
            />
          </div>
        ) : route === "ranking" ? (
          <div className="relative min-h-screen bg-void text-white">
            <CyberBackground />
            <RankingPage
              teams={teams}
              rankingMeta={rankingMeta}
              currentUser={currentUser}
              onBackHome={() => navigateTo("home")}
              onGoDashboard={() => navigateTo("dashboard")}
            />
          </div>
        ) : route === "login" ? (
          <div className="relative min-h-screen bg-void text-white">
            <CyberBackground />
            <LoginPage
              currentUser={currentUser}
              onLoginSuccess={handleLoginSuccess}
              onLogout={handleLogout}
              onBackHome={() => navigateTo("home")}
              onGoDashboard={() => navigateTo("dashboard")}
            />
            <LinkNoticeModal notice={notice} onClose={() => setNotice(null)} />
          </div>
        ) : (
          <>
            {showIntro && <LoadingScreen onComplete={handleIntroComplete} />}
            <div className="relative min-h-screen bg-void text-white">
              <CyberBackground />

              <Navbar
                onRegisterClick={handleRegisterClick}
                onLoginClick={() => navigateTo("login")}
                onDashboardClick={() => navigateTo("dashboard")}
                onRankingClick={() => navigateTo("ranking")}
                currentUser={currentUser}
              />

              <main className="relative z-10">
                <Hero onRegisterClick={handleRegisterClick} />

                <div className="section-divider mx-auto max-w-6xl" />
                <About />

                <div className="section-divider mx-auto max-w-6xl" />
                <ProblemStatements onRegisterClick={handleRegisterClick} />

                <div className="section-divider mx-auto max-w-6xl" />
                <Registration onRegisterClick={handleRegisterClick} />

                <div className="section-divider mx-auto max-w-6xl" />
                <Schedule />

                <div className="section-divider mx-auto max-w-6xl" />
                <Prizes />

                <div className="section-divider mx-auto max-w-6xl" />
                <Rules />

                <div className="section-divider mx-auto max-w-6xl" />
                <Downloads onResourceClick={openExternalOrNotice} />

                <div className="section-divider mx-auto max-w-6xl" />
                <Sponsors />

                <div className="section-divider mx-auto max-w-6xl" />
                <Gallery />

                <div className="section-divider mx-auto max-w-6xl" />
                <FAQ />

                <div className="section-divider mx-auto max-w-6xl" />
                <Contact onExternalLinkClick={openExternalOrNotice} />
              </main>

              <Footer
                onRegisterClick={handleRegisterClick}
                onExternalLinkClick={openExternalOrNotice}
              />

              <LinkNoticeModal
                notice={notice}
                onClose={() => setNotice(null)}
              />
            </div>
          </>
        )}
      </MotionConfig>
    </ErrorBoundary>
  );
}
