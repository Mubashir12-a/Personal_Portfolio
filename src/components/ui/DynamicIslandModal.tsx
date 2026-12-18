import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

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

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {media && (
        <>
          {/* Transparent click-outside layer (no translucent black overlay) */}
          <div
            onClick={onClose}
            className="fixed inset-0 z-[60]"
          />

          {/* Centered Floating Image Container */}
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={media.title}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 340, damping: 28 }}
              className="pointer-events-auto relative max-w-3xl w-fit overflow-hidden rounded-2xl border border-[var(--border-strong)] shadow-2xl shadow-black/70"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-10 p-2 rounded-full border border-white/20 bg-[#0F1413]/80 backdrop-blur-md text-[#EDF1F0] hover:border-[#5E9E8E] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={media.imageSrc}
                alt={media.imageAlt}
                className="block max-w-full max-h-[82vh] w-auto h-auto object-contain"
              />
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
