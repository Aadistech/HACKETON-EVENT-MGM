import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
import { eventConfig } from "../config/eventConfig";
import SocialIcon from "./SocialIcon";

export default function Footer({ onRegisterClick, onExternalLinkClick }) {
  const { identity, navigation, contact, footer } = eventConfig;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-crimson-neon/20 bg-obsidian/95">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              {identity.collegeLogoUrl ? (
                <img
                  src={identity.collegeLogoUrl}
                  alt={identity.collegeName}
                  className="h-10 w-10 object-contain"
                />
              ) : (
                <div className="clip-corner-sm flex h-10 w-10 items-center justify-center border border-crimson-neon/60 bg-crimson-neon/10 font-display text-xs font-extrabold text-crimson-glow">
                  {identity.eventLogoText}
                </div>
              )}
              <div>
                <div className="font-display text-lg font-bold uppercase text-white">
                  {identity.eventName}{" "}
                  <span className="text-crimson-neon">{identity.year}</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {identity.collegeName}
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              {footer.blurb}
            </p>

            <button
              type="button"
              onClick={onRegisterClick}
              className="btn-cyber-primary mt-6 px-5 py-2.5 text-xs"
            >
              Register Now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-crimson-glow">
              Navigation
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-muted transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-crimson-glow">
              Connect
            </h4>
            <div className="mt-4 space-y-2.5 font-mono text-xs">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 text-white/85 transition-colors hover:text-crimson-glow"
              >
                <Mail className="h-3.5 w-3.5 text-crimson-neon" />
                {contact.email}
              </a>
              <a
                href={`tel:${contact.phonePrimary.replace(/[^\d+]/g, "")}`}
                className="flex items-center gap-2 text-white/85 transition-colors hover:text-crimson-glow"
              >
                <Phone className="h-3.5 w-3.5 text-crimson-neon" />
                {contact.phonePrimary}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {contact.socials.map((social) => (
                <button
                  key={social.name}
                  type="button"
                  title={social.name}
                  aria-label={social.name}
                  onClick={() =>
                    onExternalLinkClick({
                      title: social.name,
                      url: social.url,
                      configKey: `eventConfig.contact.socials (${social.name})`,
                    })
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-white/15 bg-charcoal text-muted transition-all hover:border-crimson-neon/60 hover:bg-crimson-neon/10 hover:text-crimson-glow"
                >
                  <SocialIcon name={social.name} className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[11px] text-muted">{footer.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {footer.developedBy?.name && (
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                <span>{footer.developedBy.label}</span>
                <a
                  href={footer.developedBy.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-crimson-neon transition-colors hover:text-crimson-glow hover:underline"
                >
                  {footer.developedBy.name}
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-charcoal px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/80 transition-colors hover:border-crimson-neon/60 hover:text-crimson-glow"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
