import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LOGOS } from '../assets/assetsConfig';
import { prefersReducedMotion } from '../animations/gsapConfig';

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(() => !prefersReducedMotion());
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 780;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFD200] px-6 border-b-[3px] border-[#131313]"
          aria-hidden="true"
        >
          <motion.img
            src={LOGOS.hero}
            alt="Regortz"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="h-12 sm:h-16 md:h-20 w-auto mb-8 select-none"
          />

          <div className="w-56 sm:w-72 h-3 bg-white border-2 border-[#131313] shadow-[3px_3px_0px_#131313] overflow-hidden">
            <div
              className="h-full bg-[#131313] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-4 font-ui text-xs font-bold tracking-[0.22em] uppercase text-[#131313]">
            Loading Creative Engine — {progress}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
