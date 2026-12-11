import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ArrowUpRight, CheckCircle2, X, Layers } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ProjectVisual from './ProjectVisual';
import { projectsData } from '../data/portfolioData';

const FILTERS = ['All', 'Machine Learning', 'Data Mining', 'Data Visualization'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="My Projects"
          title="Featured Data Science & Engineering Projects"
          subtitle="Practical solutions spanning machine learning, unsupervised traffic clustering, and interactive Power BI analytics."
        />

        {/* Filter Pills */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeFilter === filter
                  ? 'bg-brand-gradient text-white shadow-glow'
                  : 'border border-violet-200/90 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] text-indigo-950 dark:text-violet-100 hover:border-violet-400'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card glass-card-hover group flex flex-col justify-between rounded-3xl p-5 sm:p-6"
            >
              <div>
                <ProjectVisual type={project.visualType} />

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-violet-300/80 bg-violet-100/80 px-3 py-1 font-mono text-[11px] font-semibold text-violet-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-cyan-300">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-indigo-950 dark:text-white group-hover:text-violet-700 dark:group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-violet-100/85">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {project.highlights.slice(0, 2).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-violet-200/75"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-cyan-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-violet-200/80 dark:border-violet-400/15 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-violet-100/80 dark:bg-white/[0.07] px-2.5 py-1 font-mono text-[11px] font-medium text-violet-900 dark:text-violet-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-cyan-300 hover:underline"
                  >
                    View Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={project.repoHint}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-indigo-950 dark:text-white transition hover:border-violet-500/50 dark:hover:border-cyan-400/40"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-violet-200 dark:border-violet-400/20 bg-[#faf7ff] dark:bg-[#171130] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-violet-200 dark:border-violet-400/20 text-indigo-900 dark:text-violet-200 hover:bg-violet-100 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="rounded-full border border-violet-300/80 bg-violet-100/80 px-3 py-1 font-mono text-xs font-semibold text-violet-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-cyan-300">
                {selectedProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-3 pr-10 font-display text-2xl font-bold text-indigo-950 dark:text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-violet-700/80 dark:text-violet-300/75">
                {selectedProject.tagline}
              </p>

              <div className="mt-5">
                <ProjectVisual type={selectedProject.visualType} />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-violet-100/85 sm:text-base">
                {selectedProject.summary}
              </p>

              <div className="mt-5">
                <h4 className="font-display text-sm font-semibold text-indigo-950 dark:text-white">
                  Key Implementation Highlights
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-violet-100/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-violet-200/80 dark:border-violet-400/15 pt-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-violet-700/80 dark:text-violet-300/75">
                    <Layers className="h-3.5 w-3.5" />
                    Stack:
                  </span>
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-violet-100/80 dark:bg-violet-500/15 px-2.5 py-1 font-mono text-xs font-medium text-violet-900 dark:text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex justify-end">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-glow"
                  >
                    <Github className="h-4 w-4" />
                    Open GitHub Profile
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
