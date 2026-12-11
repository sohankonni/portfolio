import { motion } from 'framer-motion';
import { Briefcase, Calendar, Cpu, CheckCircle2, Layers } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { internshipData } from '../data/portfolioData';

export default function Internship() {
  return (
    <section id="internship" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Internship Experience"
          title="Applied Industry & ML Experience"
          subtitle="Hands-on predictive maintenance engineering bridging sensor telemetry, machine learning, and web deployment."
        />

        <div className="space-y-8">
          {internshipData.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="glass-card glass-card-hover relative overflow-hidden rounded-3xl p-7 sm:p-10"
            >
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-violet-500/20 via-indigo-400/15 to-cyan-400/20 blur-3xl" />

              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Briefcase className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/80 bg-violet-100/80 px-3 py-0.5 font-mono text-xs font-semibold text-violet-700 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-300">
                      IBM Internship
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-indigo-950 dark:text-white">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-violet-700 dark:text-cyan-300">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-violet-200 dark:border-violet-400/20 bg-violet-50/90 dark:bg-white/[0.05] px-4 py-2 font-mono text-xs font-semibold text-indigo-950 dark:text-violet-100">
                  <Calendar className="h-4 w-4 text-violet-600 dark:text-cyan-400" />
                  {item.duration}
                </div>
              </div>

              <div className="relative mt-7 rounded-2xl border border-violet-200/80 dark:border-violet-400/15 bg-violet-50/75 dark:bg-white/[0.04] p-5 sm:p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-cyan-300">
                  <Cpu className="h-4 w-4" />
                  Project Built
                </div>
                <h4 className="mt-1.5 font-display text-lg font-bold text-indigo-950 dark:text-white">
                  {item.projectTitle}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-violet-100/85 sm:text-base">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.deliverables.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-violet-100/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-cyan-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-6 flex flex-wrap items-center gap-2">
                <span className="mr-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-violet-700/80 dark:text-violet-300/75">
                  <Layers className="h-3.5 w-3.5" />
                  Technologies:
                </span>
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-violet-200 dark:border-violet-400/20 bg-violet-100/80 dark:bg-violet-500/15 px-3 py-1 font-mono text-xs font-medium text-violet-900 dark:text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
