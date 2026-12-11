import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#efe9fe] dark:bg-[#0d091c]"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-violet-500/30 via-indigo-400/20 to-cyan-400/25 blur-3xl" />

          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="relative flex flex-col items-center gap-5"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-300/80 dark:border-violet-400/20 bg-white/85 dark:bg-[#171130]/90 shadow-glow">
              <span className="font-display text-2xl font-bold tracking-wider text-gradient">
                KSB
              </span>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
                className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-violet-500 border-r-cyan-400"
              />
            </div>

            <div className="flex flex-col items-center gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-800/80 dark:text-violet-300/80">
                Initializing Data Science Portfolio
              </p>
              <div className="h-1 w-48 overflow-hidden rounded-full bg-violet-200 dark:bg-white/10">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
                  className="h-full w-1/2 rounded-full bg-brand-gradient"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
