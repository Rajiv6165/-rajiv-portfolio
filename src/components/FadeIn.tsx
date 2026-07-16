import React from 'react';
import { motion } from 'framer-motion';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: string;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
}) => {
  // Framer Motion allows creating dynamic elements using motion(element) or motion.create(element)
  // We resolve the tag safely.
  const MotionComponent = React.useMemo(() => {
    try {
      if ((motion as any).create) {
        return (motion as any).create(as);
      }
      if (typeof (motion as any)[as] !== 'undefined') {
        return (motion as any)[as];
      }
      return (motion as any).div;
    } catch {
      return motion.div;
    }
  }, [as]);

  return (
    <MotionComponent
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        delay,
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
};
