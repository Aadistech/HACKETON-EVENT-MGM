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

export default function App() {
  const [notice, setNotice] = useState(null);
  const [showIntro, setShowIntro] = useState(true);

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
        {showIntro && <LoadingScreen onComplete={handleIntroComplete} />}
        <div className="relative min-h-screen bg-void text-white">
          <CyberBackground />

          <Navbar onRegisterClick={handleRegisterClick} />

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

          <LinkNoticeModal notice={notice} onClose={() => setNotice(null)} />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
