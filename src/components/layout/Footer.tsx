import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] py-10 px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono theme-text-muted">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span className="theme-text-primary font-medium">
            © 2026 {PORTFOLIO_DATA.profile.name}
          </span>
          <span className="hidden sm:inline opacity-40">•</span>
          <span>Built with React, TypeScript, Tailwind CSS &amp; Three.js</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:theme-text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}

          <motion.a
            href="#top"
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-1.5 rounded-full border theme-pill px-3 py-1.5 theme-text-primary hover:opacity-85 transition-opacity"
          >
            <Rocket className="h-3.5 w-3.5 theme-accent-text" />
            <span>Launch Top</span>
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
