import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader: React.FC = () => {
  const [done, setDone] = useState(() => {
    // Skip preloader on subsequent SPA navigations within the same session
    return sessionStorage.getItem('rnt-preloaded') === '1';
  });

  useEffect(() => {
    if (done) return;

    const timer = setTimeout(() => {
      setDone(true);
      sessionStorage.setItem('rnt-preloaded', '1');
    }, 900);

    return () => clearTimeout(timer);
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0C0C0C] pointer-events-none"
          aria-hidden="true"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.72, letterSpacing: '0.08em' }}
            animate={{ opacity: 1, scale: 1, letterSpacing: '0.22em' }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hero-heading font-black uppercase select-none"
            style={{ fontSize: 'clamp(3rem, 14vw, 8rem)' }}
          >
            RNT
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
