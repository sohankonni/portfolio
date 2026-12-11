import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, CheckCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="Strong computer science and quantitative foundation specializing in Data Science."
        />

        <div className="relative space-y-8 pl-6 sm:pl-10">
          {/* Vertical timeline gradient line */}
          <div className="absolute left-2.5 top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b from-violet-600 via-indigo-500 to-cyan-400 sm:left-4" />

          {educationData.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline node */}
              <span className="absolute -left-[1.45rem] top-7 flex h-6 w-6 items-center justify-center rounded-full border-2 border-violet-500 bg-[#efe9fe] dark:bg-[#0d091c] shadow-glow sm:-left-[2.15rem]">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-gradient" />
              </span>

              <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="inline-flex items-center rounded-full border border-violet-300/80 bg-violet-100/80 px-3 py-0.5 font-mono text-[11px] font-medium text-violet-800 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
                        {edu.status}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-indigo-950 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-base font-medium text-violet-700 dark:text-cyan-300">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-slate-700 dark:text-violet-200/80 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 font-mono font-medium">
                      <Calendar className="h-3.5 w-3.5 text-violet-600 dark:text-cyan-400" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-indigo-600 dark:text-cyan-400" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                {edu.highlights?.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-violet-200/80 dark:border-violet-400/15 pt-5">
                    {edu.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-violet-100/85"
                      >
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-cyan-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
