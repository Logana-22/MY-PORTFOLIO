import { AnimatePresence, motion } from 'framer-motion';

interface LoadingCurtainProps {
  visible: boolean;
}

export function LoadingCurtain({ visible }: LoadingCurtainProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101116]"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F2EDE4]/15 bg-[#191C24] font-display text-lg font-semibold text-[#F2EDE4]">
                L.
              </span>
              <div className="text-left">
                <p className="font-display text-sm font-medium tracking-[0.18em] text-[#F2EDE4]">
                  LOGANA
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2A675]">
                  Web & AI Developer
                </p>
              </div>
            </div>

            <div className="h-[1.5px] w-44 overflow-hidden rounded-full bg-[#F2EDE4]/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#6B8499] via-[#C2A675] to-[#768C7B]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
