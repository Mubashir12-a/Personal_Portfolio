import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { SocialIcon } from '../ui/SocialIcons';
import { ParallaxScene } from '../cinema/ParallaxScene';
import { ParallaxLayer } from '../cinema/ParallaxLayer';

interface ToastState {
  type: 'success' | 'error';
  message: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const showToast = (nextToast: ToastState) => {
    setToast(nextToast);
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopied(true);
      showToast({
        type: 'success',
        message: 'Email copied to clipboard.',
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      showToast({
        type: 'error',
        message: 'Please fill in your name, email, subject, and message.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      showToast({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    const mailSubject = encodeURIComponent(`[Portfolio] ${trimmedSubject}`);
    const mailBody = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${mailSubject}&body=${mailBody}`;

    showToast({
      type: 'success',
      message: 'Message validated! Opening your default mail client.',
    });

    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <ParallaxScene
      id="contact"
      sceneNumber="07"
      chapterTitle="Epilogue"
      watermark="EPILOGUE"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Open-Canvas Invitation */}
        <ParallaxLayer offsetY={[20, -16]} className="lg:col-span-5">
          <h2 className="text-3xl sm:text-4xl font-bold theme-text-primary tracking-tight leading-tight">
            Let&apos;s build something enduring.
          </h2>
          <p className="mt-4 text-sm sm:text-base theme-text-secondary leading-relaxed">
            Interested in engineering discussions, technical collaborations,
            and exchanging ideas on modern web architecture and Core Java.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[#192120] px-3.5 py-1.5 text-xs font-mono theme-text-secondary">
            <MapPin className="h-3.5 w-3.5 theme-accent-text" />
            <span>{PORTFOLIO_DATA.profile.locationShort}</span>
          </div>

          <div className="mt-8 pt-8 border-t border-[var(--border-subtle)] space-y-6">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider theme-text-muted mb-2.5">
                Direct Email
              </p>
              <div className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[#192120] overflow-hidden max-w-full">
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-mono theme-text-primary hover:theme-accent-text transition-colors truncate"
                >
                  <Mail className="h-4 w-4 theme-accent-text shrink-0" />
                  <span className="truncate">{PORTFOLIO_DATA.profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-3.5 py-2.5 border-l border-[var(--border-subtle)] theme-text-secondary hover:theme-text-primary transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4 theme-accent-text" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider theme-text-muted mb-2.5">
                Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                {PORTFOLIO_DATA.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    title={social.label}
                    aria-label={social.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[#192120] px-3.5 py-2 text-xs font-mono theme-text-secondary hover:theme-text-primary hover:border-[var(--accent-border)] transition-colors"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4 theme-accent-text" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </ParallaxLayer>

        {/* Right Form Surface with Opposing Parallax */}
        <ParallaxLayer offsetY={[48, -30]} className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[#192120]/85 backdrop-blur-md p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono theme-text-muted mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[#0F1413]/80 px-4 py-2.5 text-sm theme-text-primary placeholder:text-[#7C8B87] focus:border-[#5E9E8E] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono theme-text-muted mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[#0F1413]/80 px-4 py-2.5 text-sm theme-text-primary placeholder:text-[#7C8B87] focus:border-[#5E9E8E] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono theme-text-muted mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project Collaboration / Technical Inquiry"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[#0F1413]/80 px-4 py-2.5 text-sm theme-text-primary placeholder:text-[#7C8B87] focus:border-[#5E9E8E] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono theme-text-muted mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about your project or message..."
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[#0F1413]/80 px-4 py-2.5 text-sm theme-text-primary placeholder:text-[#7C8B87] focus:border-[#5E9E8E] focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg theme-btn-primary px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </form>
        </ParallaxLayer>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            role="status"
            aria-live="polite"
            className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium shadow-2xl backdrop-blur-xl ${
              toast.type === 'success'
                ? 'border-[var(--accent-border)] bg-[#192120]/95 text-[#EDF1F0]'
                : 'border-[var(--espresso-border)] bg-[#192120]/95 text-[#B58E6B]'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 theme-accent-text shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 theme-espresso-text shrink-0" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </ParallaxScene>
  );
}
