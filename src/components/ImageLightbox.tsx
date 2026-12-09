import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, X } from 'lucide-react';

export interface LightboxPayload {
  title: string;
  subtitle?: string;
  imageUrl: string;
  downloadName?: string;
}

interface ImageLightboxProps {
  payload: LightboxPayload | null;
  onClose: () => void;
}

export function ImageLightbox({ payload, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!payload) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [payload, onClose]);

  return (
    <AnimatePresence>
      {payload && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={payload.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0D0E12]/90 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#F2EDE4]/15 bg-[#191C24] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#F2EDE4]/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2A675]">
                  {payload.subtitle ?? 'Verified Record'}
                </p>
                <h3 className="truncate font-display text-base font-medium text-[#F2EDE4] sm:text-lg">
                  {payload.title}
                </h3>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {payload.downloadName && (
                  <a
                    href={payload.imageUrl}
                    download={payload.downloadName}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-[#566F82] px-3.5 py-2 font-mono text-xs font-medium text-[#F2EDE4] transition-colors hover:bg-[#647F94]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-[#F2EDE4]/15 bg-[#121318] text-[#B7B0A4] transition-colors hover:border-[#C2A675] hover:text-[#F2EDE4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-auto bg-[#121318] p-3 sm:p-5">
              <img
                src={payload.imageUrl}
                alt={payload.title}
                className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
