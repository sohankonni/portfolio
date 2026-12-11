import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Brain,
  BarChart3,
  Globe,
  Wrench,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { skillCategories } from '../data/portfolioData';

const CATEGORY_ICONS = {
  programming: Code2,
  'ds-ml': Brain,
  visualization: BarChart3,
  web: Globe,
  tools: Wrench,
};

const STORAGE_KEY = 'ksb_editable_skill_levels_v1';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [editMode, setEditMode] = useState(false);
  const [customLevels, setCustomLevels] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customLevels));
    } catch {
      // Ignore storage quota errors
    }
  }, [customLevels]);

  const handleLevelChange = (skillId, value) => {
    setCustomLevels((prev) => ({
      ...prev,
      [skillId]: Number(value),
    }));
  };

  const resetCustomLevels = () => {
    setCustomLevels({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, Languages & ML Stack"
          subtitle="Organized across programming, machine learning, analytics, web development, and engineering tooling. Proficiency indicators remain editable without invented scores."
        />

        {/* Controls Bar: Category Filter + Editable Proficiency Toggle */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 lg:flex-row">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === 'all'
                  ? 'bg-brand-gradient text-white shadow-glow'
                  : 'border border-violet-200/90 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] text-indigo-950 dark:text-violet-100 hover:border-violet-400'
              }`}
            >
              All Categories
            </button>

            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat.id
                    ? 'bg-brand-gradient text-white shadow-glow'
                    : 'border border-violet-200/90 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] text-indigo-950 dark:text-violet-100 hover:border-violet-400'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                editMode
                  ? 'border-violet-500 bg-violet-500/15 text-violet-800 dark:text-cyan-300'
                  : 'border-violet-200/90 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] text-indigo-950 dark:text-violet-100 hover:border-violet-400'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {editMode ? 'Done Editing Levels' : 'Customize Levels'}
            </button>

            {Object.keys(customLevels).length > 0 && (
              <button
                type="button"
                onClick={resetCustomLevels}
                title="Reset custom skill levels"
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200/90 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] px-3 py-2 text-xs font-medium text-slate-700 dark:text-violet-200 hover:text-rose-500"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: catIdx * 0.06 }}
                className={`glass-card glass-card-hover rounded-3xl p-6 sm:p-7 ${
                  visibleCategories.length % 2 === 1 && catIdx === visibleCategories.length - 1
                    ? 'md:col-span-2'
                    : ''
                }`}
              >
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-md`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-indigo-950 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="font-mono text-[11px] text-violet-700/80 dark:text-violet-300/75">
                        {category.skills.length} skills
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`grid gap-4 ${
                    visibleCategories.length % 2 === 1 && catIdx === visibleCategories.length - 1
                      ? 'sm:grid-cols-2 lg:grid-cols-3'
                      : 'sm:grid-cols-2'
                  }`}
                >
                  {category.skills.map((skill, skillIdx) => {
                    const effectiveLevel =
                      customLevels[skill.id] !== undefined ? customLevels[skill.id] : skill.level;
                    const hasNumericLevel =
                      typeof effectiveLevel === 'number' && !Number.isNaN(effectiveLevel);

                    return (
                      <motion.div
                        key={skill.id}
                        whileHover={{ y: -2 }}
                        className="rounded-2xl border border-violet-200/80 dark:border-violet-400/15 bg-violet-50/75 dark:bg-white/[0.04] p-4 transition-colors hover:border-violet-400/70 dark:hover:border-cyan-400/40"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-indigo-950 dark:text-white">
                            {skill.name}
                          </span>
                          <span className="rounded-full bg-violet-200/70 dark:bg-white/10 px-2 py-0.5 font-mono text-[10px] font-medium text-violet-900 dark:text-cyan-300">
                            {hasNumericLevel ? `${effectiveLevel}%` : skill.levelLabel}
                          </span>
                        </div>

                        <div className="relative mt-3 h-2 w-full overflow-hidden rounded-full bg-violet-200/80 dark:bg-white/10">
                          {hasNumericLevel ? (
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${effectiveLevel}%` }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.75,
                                delay: skillIdx * 0.04,
                                ease: 'easeOut',
                              }}
                              className={`h-full rounded-full bg-gradient-to-r ${category.accent}`}
                            />
                          ) : (
                            <div className="relative h-full w-full overflow-hidden rounded-full bg-violet-200/90 dark:bg-white/10">
                              <div
                                className={`animate-shimmer h-full w-1/2 rounded-full bg-gradient-to-r ${category.accent} opacity-75`}
                              />
                            </div>
                          )}
                        </div>

                        {editMode && (
                          <div className="mt-3 flex items-center gap-2">
                            <input
                              type="range"
                              min="10"
                              max="100"
                              step="5"
                              value={hasNumericLevel ? effectiveLevel : 50}
                              onChange={(e) => handleLevelChange(skill.id, e.target.value)}
                              aria-label={`Set proficiency for ${skill.name}`}
                              className="h-1.5 w-full cursor-pointer accent-violet-600 dark:accent-cyan-400"
                            />
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
