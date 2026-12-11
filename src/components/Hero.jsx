import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  MapPin,
  GraduationCap,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Hero() {
  const [interestIndex, setInterestIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const interests = profileData.animatedInterests;

  useEffect(() => {
    const currentPhrase = interests[interestIndex];
    const typingSpeed = isDeleting ? 32 : 58;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 1400);
        return;
      }

      if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setInterestIndex((prev) => (prev + 1) % interests.length);
        return;
      }

      setDisplayedText((prev) =>
        isDeleting
          ? currentPhrase.slice(0, prev.length - 1)
          : currentPhrase.slice(0, prev.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, interestIndex, interests]);

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Background grid & lavender-violet ambient glows */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-violet-400/30 blur-[120px] dark:bg-violet-600/25" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-indigo-400/25 blur-[120px] dark:bg-cyan-500/20" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7"
        >
          {/* Status badge */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-violet-300/80 bg-white/80 dark:border-violet-400/25 dark:bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-indigo-950 dark:text-violet-100 shadow-sm backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Open to Data Science &amp; ML Internships / Placements</span>
          </div>

          <p className="font-mono text-sm font-semibold uppercase tracking-[0.22em] text-violet-700 dark:text-cyan-300">
            Hello, I&apos;m
          </p>

          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-indigo-950 dark:text-white sm:text-5xl lg:text-6xl">
            <span className="text-gradient">{profileData.name}</span>
          </h1>

          <h2 className="mt-4 font-display text-lg font-semibold leading-snug text-indigo-900 dark:text-violet-100 sm:text-xl lg:text-2xl">
            {profileData.headline}
          </h2>

          {/* Animated Typing Interest Pill */}
          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-violet-200/90 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] px-4 py-3 backdrop-blur-md shadow-sm max-w-xl">
            <Terminal className="h-4.5 w-4.5 shrink-0 text-violet-600 dark:text-cyan-400" />
            <span className="font-mono text-xs sm:text-sm text-indigo-950 dark:text-violet-100">
              <span className="text-violet-500 dark:text-violet-300/70">focus: </span>
              <span className="font-semibold text-violet-700 dark:text-cyan-300">
                {displayedText}
              </span>
              <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-violet-600 dark:bg-cyan-400 align-middle" />
            </span>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-violet-200/85 sm:text-lg">
            {profileData.intro}
          </p>

          {/* Meta badges */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-700 dark:text-violet-200/80">
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-violet-600 dark:text-cyan-400" />
              B.Tech CSE (Data Science) • ANITS
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-indigo-600 dark:text-cyan-400" />
              {profileData.location}
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('#projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 font-display text-sm font-semibold text-white shadow-glow transition hover:shadow-glow-purple"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('#contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-300 dark:border-violet-400/25 bg-white/85 dark:bg-white/[0.06] px-6 py-3.5 font-display text-sm font-semibold text-indigo-950 dark:text-white backdrop-blur-md transition hover:border-violet-500 dark:hover:border-cyan-400/50"
            >
              <Mail className="h-4 w-4 text-violet-600 dark:text-cyan-400" />
              Contact Me
            </motion.button>
          </div>

          {/* Social row */}
          <div className="mt-8 flex items-center gap-3">
            <a
              href={profileData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-indigo-900 dark:text-violet-100 transition hover:border-violet-500/50 dark:hover:border-cyan-400/40"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={profileData.contact.linkedin || '#contact'}
              target={profileData.contact.linkedin ? '_blank' : undefined}
              rel={profileData.contact.linkedin ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (!profileData.contact.linkedin) {
                  e.preventDefault();
                  scrollToSection('#contact');
                }
              }}
              aria-label="LinkedIn Profile Placeholder"
              className="inline-flex items-center gap-2 rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-indigo-900 dark:text-violet-100 transition hover:border-violet-500/50 dark:hover:border-cyan-400/40"
            >
              <Linkedin className="h-4 w-4" />
              {profileData.contact.linkedin ? 'LinkedIn' : 'LinkedIn (Add Link)'}
            </a>

            <a
              href={`mailto:${profileData.contact.email}`}
              aria-label="Email Konni Sohan Babu"
              className="inline-flex items-center gap-2 rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-indigo-900 dark:text-violet-100 transition hover:border-violet-500/50 dark:hover:border-cyan-400/40"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>
        </motion.div>

        {/* Right Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="relative w-full max-w-sm">
            <div className="absolute -inset-1.5 rounded-[2rem] bg-brand-gradient opacity-45 blur-lg animate-pulse-slow" />

            <div className="relative overflow-hidden rounded-[1.85rem] border border-violet-200/90 dark:border-violet-400/20 bg-white/85 dark:bg-[#171130]/90 p-4 shadow-2xl backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-2xl bg-indigo-950">
                <img
                  src={profileData.profileImage}
                  alt="Konni Sohan Babu — Data Science & Machine Learning Portfolio Portrait"
                  className="aspect-[4/5] w-full object-cover object-top transition duration-500 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0d091c]/90 via-[#0d091c]/35 to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {profileData.name}
                    </p>
                    <p className="font-mono text-[11px] text-violet-200">
                      CSE • Data Science
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-300/35 bg-violet-500/25 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-md">
                    <Sparkles className="h-3 w-3" />
                    ANITS
                  </span>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
                {['Python & ML', 'Power BI', 'Flask Apps'].map((tag) => (
                  <div
                    key={tag}
                    className="rounded-xl border border-violet-200/80 dark:border-violet-400/15 bg-violet-50/90 dark:bg-white/[0.05] px-2 py-2 font-mono text-[11px] font-medium text-indigo-950 dark:text-violet-100"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
