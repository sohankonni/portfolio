import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Database, Sparkles, CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { aboutData, profileData } from '../data/portfolioData';

const PILLARS = [
  {
    icon: BrainCircuit,
    title: 'Data Science & AI',
    desc: 'Turning raw datasets into predictive models, clustering insights, and data-backed decisions.',
    accent: 'from-violet-600 to-purple-500',
  },
  {
    icon: Code2,
    title: 'Python & Web Apps',
    desc: 'Building clean Python pipelines and deploying ML solutions with Flask and Streamlit.',
    accent: 'from-indigo-500 to-cyan-500',
  },
  {
    icon: Database,
    title: 'Analytics & BI',
    desc: 'Designing interactive Power BI dashboards with DAX measures, slicers, and clear KPIs.',
    accent: 'from-cyan-500 to-teal-400',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Bridging Data Science, AI & Practical Software"
          subtitle="Focused on learning continuously, solving real-world problems, and building reliable end-to-end applications."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card glass-card-hover rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-violet-500/12 px-3.5 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              {profileData.careerGoal}
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-violet-100/85">
              {aboutData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {aboutData.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl border border-violet-200/80 dark:border-violet-400/15 bg-violet-50/75 dark:bg-white/[0.04] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-violet-600 dark:text-cyan-400" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-violet-600/80 dark:text-violet-300/70">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-indigo-950 dark:text-white">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Focus Pillars */}
          <div className="space-y-4 lg:col-span-5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="glass-card glass-card-hover group rounded-2xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${pillar.accent} text-white shadow-md transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-indigo-950 dark:text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-violet-200/80">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
