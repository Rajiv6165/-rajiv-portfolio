import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '', style }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const characters = text.split('');
  const total = characters.length;

  return (
    <p
      ref={containerRef}
      className={`relative flex flex-wrap justify-center whitespace-normal select-none ${className}`}
      style={style}
    >
      {characters.map((char, index) => (
        <Character
          key={index}
          char={char}
          index={index}
          total={total}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
};

interface CharacterProps {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const Character: React.FC<CharacterProps> = ({ char, index, total, progress }) => {
  // Distribute the character fade trigger relative to the overall scroll progress
  // We add a tiny buffer for character fade transitions so they feel smooth and natural
  const start = index / total;
  const end = Math.min(1, (index + 2.5) / total); 

  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      {/* Invisible placeholder to maintain layout space and wrapping */}
      <span className="opacity-0 pointer-events-none">{char === ' ' ? '\u00A0' : char}</span>
      {/* Absolute positioned animated span */}
      <motion.span
        style={{ opacity }}
        className="absolute top-0 left-0 select-text"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
};
