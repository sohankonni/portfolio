import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Send,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profileData } from '../data/portfolioData';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.subject.trim() ||
      !formState.message.trim()
    ) {
      setError('Please fill in all fields before sending your message.');
      return;
    }

    setSubmitted(true);
  };

  const openMailClient = () => {
    const subject = encodeURIComponent(formState.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profileData.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect & Collaborate"
          subtitle="Open to Data Science internships, Machine Learning collaborations, and entry-level developer opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-card glass-card-hover rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-violet-700/80 dark:text-violet-300/75">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${profileData.contact.email}`}
                      className="mt-1 block break-all text-sm font-semibold text-indigo-950 dark:text-white hover:text-violet-700 dark:hover:text-cyan-300"
                    >
                      {profileData.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="rounded-lg border border-violet-200 dark:border-violet-400/20 p-2 text-slate-600 dark:text-violet-200 hover:text-violet-700 dark:hover:text-cyan-400"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href={profileData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-950 dark:bg-white/10 text-white">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-violet-700/80 dark:text-violet-300/75">
                    GitHub Profile
                  </p>
                  <p className="mt-1 text-sm font-semibold text-indigo-950 dark:text-white">
                    {profileData.contact.githubHandle}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-violet-500 dark:text-violet-300" />
            </a>

            {/* LinkedIn Editable Placeholder Card */}
            <div className="glass-card glass-card-hover rounded-2xl p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-700 dark:text-cyan-300">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-violet-700/80 dark:text-violet-300/75">
                      LinkedIn Profile
                    </p>
                    {profileData.contact.linkedin ? (
                      <a
                        href={profileData.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block text-sm font-semibold text-indigo-950 dark:text-white hover:underline"
                      >
                        {profileData.contact.linkedin}
                      </a>
                    ) : (
                      <p className="mt-1 font-mono text-xs text-slate-700 dark:text-violet-200/85">
                        {profileData.contact.linkedinPlaceholder}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-violet-700/80 dark:text-violet-300/75">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-indigo-950 dark:text-white">
                    {profileData.contact.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-indigo-950 dark:text-white">
                  Message Prepared!
                </h3>
                <p className="mt-2 max-w-md text-sm text-slate-700 dark:text-violet-200/85">
                  Thank you, <span className="font-semibold">{formState.name}</span>. Because this
                  is a static portfolio, click below to dispatch your message via your email client
                  or reset the form.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={openMailClient}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-glow"
                  >
                    <Mail className="h-4 w-4" />
                    Send via Email App
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="rounded-xl border border-violet-300 dark:border-violet-400/20 px-5 py-2.5 text-sm font-semibold text-indigo-950 dark:text-violet-100"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-indigo-900 dark:text-violet-200"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/85 dark:bg-white/[0.05] px-4 py-3 text-sm text-indigo-950 dark:text-white placeholder:text-slate-400 focus:border-violet-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-indigo-900 dark:text-violet-200"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/85 dark:bg-white/[0.05] px-4 py-3 text-sm text-indigo-950 dark:text-white placeholder:text-slate-400 focus:border-violet-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-indigo-900 dark:text-violet-200"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Internship / Collaboration / Recruitment"
                    className="w-full rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/85 dark:bg-white/[0.05] px-4 py-3 text-sm text-indigo-950 dark:text-white placeholder:text-slate-400 focus:border-violet-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-indigo-900 dark:text-violet-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full resize-none rounded-xl border border-violet-200 dark:border-violet-400/20 bg-white/85 dark:bg-white/[0.05] px-4 py-3 text-sm text-indigo-950 dark:text-white placeholder:text-slate-400 focus:border-violet-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </div>

                {error && (
                  <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-300">
                    {error}
                  </p>
                )}

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 font-display text-sm font-semibold text-white shadow-glow transition hover:shadow-glow-purple"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
