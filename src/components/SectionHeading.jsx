import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className="mx-auto mb-14 max-w-2xl text-center"
    >
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-300/80 bg-white/75 px-4 py-1 font-mono text-xs font-medium uppercase tracking-widest text-violet-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-cyan-400" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-indigo-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-violet-200/80">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
