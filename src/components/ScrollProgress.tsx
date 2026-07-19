import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();

  // Spring-smooth the raw scroll progress for a buttery feel
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 35,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none"
      style={{
        scaleX,
        transformOrigin: 'left',
        background:
          'linear-gradient(90deg, #18011F 0%, #B600A8 35%, #7621B0 70%, #BE4C00 100%)',
      }}
    />
  );
};
