import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';

export interface DynamicIslandMedia {
  badge: string;
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt: string;
}

interface DynamicIslandModalProps {
  media: DynamicIslandMedia | null;
  onClose: () => void;
}

export function DynamicIslandModal({ media, onClose }: DynamicIslandModalProps) {
  useEffect(() => {
    if (!media) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [media, onClose]);

  return (
    <AnimatePresence>
      {media && (
        <>
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/65 backdrop-blur-sm"
          />

          {/* Dynamic Island Floating Container */}
          <div className="fixed inset-x-0 top-5 z-[70] flex justify-center px-4 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={media.title}
              initial={{
                opacity: 0,
                y: -24,
                scale: 0.45,
                borderRadius: 999,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                borderRadius: 28,
              }}
              exit={{
                opacity: 0,
                y: -20,
                scale: 0.5,
                borderRadius: 999,
              }}
              transition={{
                type: 'spring',
                stiffness: 340,
                damping: 28,
              }}
              className="pointer-events-auto w-full max-w-2xl overflow-hidden border border-[var(--border-strong)] theme-surface-strong shadow-2xl shadow-black/60 backdrop-blur-2xl"
            >
              {/* Island Top Bar */}
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0 animate-pulse"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider theme-accent-text">
                        {media.badge}
                      </span>
                      {media.subtitle && (
                        <span className="text-[11px] font-mono theme-text-muted truncate hidden sm:inline">
                          • {media.subtitle}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold theme-text-primary truncate">
                      {media.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={media.imageSrc}
                    target="_blank"
                    rel="noreferrer"
                    title="Open full image in new tab"
                    className="p-2 rounded-xl border theme-pill theme-text-secondary hover:theme-text-primary transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close preview"
                    className="p-2 rounded-xl border theme-pill theme-text-secondary hover:theme-text-primary transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Media Frame */}
              <div className="p-4 sm:p-5 bg-black/25">
                <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-black/40">
                  <img
                    src={media.imageSrc}
                    alt={media.imageAlt}
                    className="w-full max-h-[68vh] object-contain mx-auto"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
