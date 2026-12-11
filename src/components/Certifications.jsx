import { motion } from 'framer-motion';
import { Award, ExternalLink, Trophy, Calendar, Link2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { certificationsData } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Learning"
          title="Courses, Credentials & Hackathons"
          subtitle="Verified coursework and hackathon participation, with editable link placeholders for credential URLs."
        />

        {/* Certifications Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {certificationsData.items.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`glass-card glass-card-hover flex flex-col justify-between rounded-3xl p-6 ${
                cert.isTemplateSlot ? 'border-dashed border-violet-300 dark:border-violet-400/25' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-700 dark:text-cyan-300">
                        {cert.type}
                      </span>
                      <h3 className="font-display text-lg font-bold text-indigo-950 dark:text-white">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-700 dark:text-violet-200/80">
                  <span className="font-medium text-indigo-950 dark:text-violet-100">
                    Issuer: {cert.issuer}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-violet-600 dark:text-cyan-400" />
                    {cert.date}
                  </span>
                </div>

                <p className="mt-3 inline-block rounded-lg bg-violet-100/80 dark:bg-white/[0.06] px-3 py-1 font-mono text-xs font-medium text-violet-900 dark:text-cyan-200">
                  {cert.credentialDetail}
                </p>
              </div>

              <div className="mt-5 border-t border-violet-200/80 dark:border-violet-400/15 pt-4">
                {cert.certificateUrl ? (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-cyan-300 hover:underline"
                  >
                    View Certificate
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-violet-300/75">
                    <Link2 className="h-3.5 w-3.5 text-violet-600 dark:text-cyan-400" />
                    Certificate Link: [Editable Placeholder in portfolioData.js]
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hackathons & Technical Events */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card mt-8 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-indigo-950 dark:text-white">
                Hackathons, Contests &amp; Technical Events
              </h3>
              <p className="text-xs text-slate-600 dark:text-violet-200/75">
                Collaborative problem-solving &amp; competitive ML participation
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {certificationsData.events.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl border border-violet-200/80 dark:border-violet-400/15 bg-violet-50/75 dark:bg-white/[0.04] p-4"
              >
                <p className="font-display text-sm font-semibold text-indigo-950 dark:text-white">
                  {ev.title}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-violet-200/75">
                  {ev.organizer}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
