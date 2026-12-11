import { Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-violet-200/80 dark:border-violet-400/15 bg-white/65 dark:bg-[#0b0818]/90 py-10 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-indigo-950 dark:text-white">
            Designed &amp; Developed by <span className="text-gradient">{profileData.name}</span>
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-violet-300/75">
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3 sm:mr-14">
          <a
            href={profileData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] text-indigo-900 dark:text-violet-200 transition hover:border-violet-500/50 dark:hover:border-cyan-400/40"
          >
            <Github className="h-4.5 w-4.5" />
          </a>

          <a
            href={profileData.contact.linkedin || '#contact'}
            target={profileData.contact.linkedin ? '_blank' : undefined}
            rel={profileData.contact.linkedin ? 'noopener noreferrer' : undefined}
            aria-label="LinkedIn"
            title={
              profileData.contact.linkedin
                ? 'LinkedIn Profile'
                : 'LinkedIn URL placeholder — configure in src/data/portfolioData.js'
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] text-indigo-900 dark:text-violet-200 transition hover:border-violet-500/50 dark:hover:border-cyan-400/40"
          >
            <Linkedin className="h-4.5 w-4.5" />
          </a>

          <a
            href={`mailto:${profileData.contact.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.05] text-indigo-900 dark:text-violet-200 transition hover:border-violet-500/50 dark:hover:border-cyan-400/40"
          >
            <Mail className="h-4.5 w-4.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
