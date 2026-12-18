import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { SocialIcon } from '../ui/SocialIcons';
import { HeroPortraitStage } from './HeroPortraitStage';

export function HeroSection() {
  const [emailCopied, setEmailCopied] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Opposing multi-layer scroll parallax for Opening Title Sequence
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const stripY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}`;
    }
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center py-12 lg:py-16 overflow-hidden"
    >
      {/* Atmospheric Gorge Glow (Zero-cost radial gradient) */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[560px] w-[560px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(74, 124, 111, 0.14) 0%, transparent 70%)',
        }}
      />

      <div className="mx-auto max-w-6xl w-full px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Opening Credits Column */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div
              className="inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-mono mb-6"
              style={{
                backgroundColor: 'var(--espresso-soft)',
                borderColor: 'var(--espresso-border)',
                color: 'var(--espresso-light)',
              }}
            >
              <span
                className="h-2 w-2 rounded-full animate-pulse"
                style={{ backgroundColor: 'var(--espresso-light)' }}
              />
              <span>{PORTFOLIO_DATA.profile.liveBadge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-tight theme-text-primary leading-[1.03]">
              {PORTFOLIO_DATA.profile.name}
            </h1>

            <p className="mt-3 text-base sm:text-lg font-display font-medium theme-accent-text">
              {PORTFOLIO_DATA.profile.role}
            </p>

            <p className="mt-5 text-sm sm:text-base theme-text-secondary leading-relaxed max-w-xl">
              {PORTFOLIO_DATA.profile.bioSummary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg theme-btn-primary px-5 py-3 text-sm font-semibold transition-colors"
              >
                View Featured Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PORTFOLIO_DATA.profile.resumeUrl}
                title="Resume PDF placeholder link"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[#192120]/80 px-4 py-3 text-sm font-medium theme-text-primary hover:border-[var(--accent-border)] transition-colors"
              >
                <Download className="h-4 w-4 theme-accent-text" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="px-3 py-3 text-sm font-medium theme-text-secondary hover:text-[#EDF1F0] transition-colors"
              >
                Get In Touch →
              </a>
            </div>
          </motion.div>

          {/* Right Interactive Portrait Stage with Opposing Parallax */}
          <motion.div
            style={{ y: portraitY, scale: portraitScale }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-5"
          >
            <HeroPortraitStage />
          </motion.div>
        </div>

        {/* Bottom Architectural Credits Strip */}
        <motion.div
          style={{ y: stripY }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono theme-text-secondary">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 theme-accent-text" />
              {PORTFOLIO_DATA.profile.location}
            </span>

            <div className="inline-flex items-center gap-2">
              <a
                href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                className="inline-flex items-center gap-1.5 theme-text-primary hover:theme-accent-text transition-colors"
              >
                <Mail className="h-3.5 w-3.5 theme-accent-text" />
                {PORTFOLIO_DATA.profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-1 rounded border border-[var(--border-subtle)] hover:border-[var(--accent-border)] transition-colors cursor-pointer"
              >
                {emailCopied ? (
                  <Check className="h-3 w-3 theme-accent-text" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PORTFOLIO_DATA.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                title={social.label}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[#131918] px-3 py-1.5 text-xs font-mono theme-text-secondary hover:theme-text-primary hover:border-[var(--accent-border)] transition-colors"
              >
                <SocialIcon id={social.id} className="h-3.5 w-3.5 theme-accent-text" />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
      {/* Subtle Glacial River Teal Shimmer at Base of Hero */}
      <div
        aria-hidden="true"
        className="animate-river-shimmer pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 h-52 w-[85%] max-w-5xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(74, 124, 111, 0.14) 0%, transparent 72%)',
        }}
      />
    </section>
  );
}
