import { motion } from 'framer-motion';
import {
  Building2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Share2,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import SectionHeader from './SectionHeader';
import SocialIcon from './SocialIcon';

function formatTelHref(phone) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export default function Contact({ onExternalLinkClick }) {
  const { contact } = eventConfig;

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="11"
          eyebrow="Comms Channel"
          title="Organizers &"
          highlight="Contact"
          description="Connect with the organizing department, faculty conveners, and student coordinators for registration or logistics assistance."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Institution & Direct Contact */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel-red clip-corner flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                <Building2 className="h-4 w-4" />
                <span>Organizing Body</span>
              </div>

              <h3 className="font-display text-xl font-bold uppercase text-white">
                {contact.collegeName}
              </h3>
              <p className="mt-1 font-heading text-sm font-semibold text-white/90">
                {contact.departmentName}
              </p>
              <p className="text-xs font-mono uppercase tracking-wider text-crimson-glow/90">
                {contact.committeeName}
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson-neon" />
                  <span className="text-white/80">{contact.address}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-crimson-neon" />
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all font-mono text-white transition-colors hover:text-crimson-glow"
                  >
                    {contact.email}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-crimson-neon" />
                  <div className="flex flex-col gap-1 font-mono">
                    <a
                      href={formatTelHref(contact.phonePrimary)}
                      className="text-white transition-colors hover:text-crimson-glow"
                    >
                      {contact.phonePrimary}
                    </a>
                    <a
                      href={formatTelHref(contact.phoneSecondary)}
                      className="text-white/80 transition-colors hover:text-crimson-glow"
                    >
                      {contact.phoneSecondary}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-crimson-neon" />
                  <span className="text-xs text-muted">{contact.officeHours}</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                <Share2 className="h-3.5 w-3.5 text-crimson-neon" />
                <span>Social Channels</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/15 bg-void/75 text-white/85 transition-all hover:border-crimson-neon/60 hover:bg-crimson-neon/10 hover:text-crimson-glow"
                  >
                    <SocialIcon name={social.name} className="h-[18px] w-[18px]" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Coordinators */}
          <div className="space-y-6 lg:col-span-7">
            {/* Faculty Coordinators */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="glass-panel clip-corner p-6"
            >
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                <UserCheck className="h-4 w-4" />
                <span>Faculty Coordinators</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {contact.facultyCoordinators.map((person) => (
                  <div
                    key={person.name}
                    className="rounded border border-white/10 bg-obsidian/80 p-4 transition-colors hover:border-crimson-neon/35"
                  >
                    <h4 className="font-heading text-sm font-bold text-white">{person.name}</h4>
                    <p className="mt-0.5 text-xs text-crimson-glow/90">{person.role}</p>
                    <p className="text-[11px] text-muted">{person.department}</p>
                    <div className="mt-3 space-y-1 border-t border-white/10 pt-2.5 font-mono text-[11px]">
                      {person.email && (
                        <a
                          href={`mailto:${person.email}`}
                          className="flex items-center gap-1.5 text-white/80 hover:text-crimson-glow"
                        >
                          <Mail className="h-3 w-3 shrink-0 text-crimson-neon" />
                          <span className="truncate">{person.email}</span>
                        </a>
                      )}
                      {person.phone && (
                        <a
                          href={formatTelHref(person.phone)}
                          className="flex items-center gap-1.5 text-white/80 hover:text-crimson-glow"
                        >
                          <Phone className="h-3 w-3 shrink-0 text-crimson-neon" />
                          <span>{person.phone}</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Student Coordinators */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08 }}
              className="glass-panel clip-corner p-6"
            >
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                <Users className="h-4 w-4" />
                <span>Student Coordinators</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {contact.studentCoordinators.map((person) => (
                  <div
                    key={person.name}
                    className="rounded border border-white/10 bg-obsidian/80 p-4 transition-colors hover:border-crimson-neon/35"
                  >
                    <h4 className="font-heading text-sm font-bold text-white">{person.name}</h4>
                    <p className="mt-0.5 text-xs text-crimson-glow/90">{person.role}</p>
                    <div className="mt-3 space-y-1 border-t border-white/10 pt-2.5 font-mono text-[11px]">
                      {person.email && (
                        <a
                          href={`mailto:${person.email}`}
                          className="flex items-center gap-1.5 text-white/80 hover:text-crimson-glow"
                        >
                          <Mail className="h-3 w-3 shrink-0 text-crimson-neon" />
                          <span className="truncate">{person.email}</span>
                        </a>
                      )}
                      {person.phone && (
                        <a
                          href={formatTelHref(person.phone)}
                          className="flex items-center gap-1.5 text-white/80 hover:text-crimson-glow"
                        >
                          <Phone className="h-3 w-3 shrink-0 text-crimson-neon" />
                          <span>{person.phone}</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Admin */}
            {contact.admins?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.14 }}
                className="glass-panel clip-corner p-6"
              >
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-crimson-glow">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Admin</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {contact.admins.map((person) => (
                    <div
                      key={person.name}
                      className="rounded border border-white/10 bg-obsidian/80 p-4 transition-colors hover:border-crimson-neon/35"
                    >
                      <h4 className="font-heading text-sm font-bold text-white">{person.name}</h4>
                      <p className="mt-0.5 text-xs text-crimson-glow/90">{person.role}</p>
                      <div className="mt-3 space-y-1 border-t border-white/10 pt-2.5 font-mono text-[11px]">
                        {person.email && (
                          <a
                            href={`mailto:${person.email}`}
                            className="flex items-center gap-1.5 text-white/80 hover:text-crimson-glow"
                          >
                            <Mail className="h-3 w-3 shrink-0 text-crimson-neon" />
                            <span className="truncate">{person.email}</span>
                          </a>
                        )}
                        {person.phone && (
                          <a
                            href={formatTelHref(person.phone)}
                            className="flex items-center gap-1.5 text-white/80 hover:text-crimson-glow"
                          >
                            <Phone className="h-3 w-3 shrink-0 text-crimson-neon" />
                            <span>{person.phone}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
