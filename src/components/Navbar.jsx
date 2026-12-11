import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Internship', href: '#internship' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.querySelector(NAV_LINKS[i].href);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#f4effe]/85 dark:bg-[#0d091c]/85 backdrop-blur-xl border-b border-violet-200/80 dark:border-violet-400/15 shadow-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient font-display text-sm font-bold text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
            {profileData.shortMark}
          </span>
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-bold tracking-wide text-indigo-950 dark:text-white">
              {profileData.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-violet-700 dark:text-cyan-300">
              Data Science &amp; ML
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 rounded-full border border-violet-200/90 dark:border-violet-400/15 bg-white/75 dark:bg-white/[0.04] px-2 py-1.5 backdrop-blur-lg shadow-sm">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'text-white'
                    : 'text-slate-700 hover:text-violet-800 dark:text-violet-200 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-brand-gradient shadow-glow"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to lavender light mode' : 'Switch to dark lavender mode'}
            title={isDark ? 'Switch to lavender light mode' : 'Switch to dark lavender mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200/90 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.06] text-violet-800 dark:text-violet-200 transition hover:border-violet-500/50 dark:hover:border-cyan-400/50"
          >
            {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>

          <a
            href={profileData.cvUrl}
            download={profileData.cvFilename}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-brand-gradient px-4 py-2.5 text-xs font-semibold text-white shadow-glow transition hover:opacity-95"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200/90 dark:border-violet-400/20 bg-white/80 dark:bg-white/[0.06] text-indigo-950 dark:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-violet-200/80 dark:border-violet-400/15 bg-[#f4effe]/95 dark:bg-[#0d091c]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const active = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'bg-brand-gradient text-white shadow-glow'
                        : 'text-slate-700 hover:bg-violet-200/50 dark:text-violet-200 dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <a
                href={profileData.cvUrl}
                download={profileData.cvFilename}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-4 py-2.5 text-xs font-semibold text-white shadow-glow"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
