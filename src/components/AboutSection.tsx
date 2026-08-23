import React from 'react';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { Code2, Terminal, Cloud, Cpu } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const paragraphText =
    "With 1.5+ years of experience across full-stack development and software testing, i build production-grade systems spanning cloud infrastructure, real-time applications, DevOps automation, and AI integration. I enjoy taking projects from architecture to deployment, and i'm always shipping something new — and I'm the co-author of a published IEEE research paper on ML-based logistics prediction.";

  return (
    <section
      id="about"
      className="relative min-h-screen bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Corner Decorative Glowing Icons */}
      
      {/* 1. Top-Left Icon: Code Brackets */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 pointer-events-none select-none"
      >
        <div className="w-[120px] sm:w-[160px] md:w-[210px] aspect-square flex items-center justify-center rounded-3xl bg-neutral-900/40 border border-neutral-800/50 backdrop-blur-sm p-4 sm:p-6 md:p-8"
             style={{ boxShadow: '0 0 40px rgba(99, 102, 241, 0.15)' }}>
          <Code2 className="w-full h-full text-indigo-400 opacity-60" />
        </div>
      </FadeIn>

      {/* 2. Bottom-Left Icon: Terminal */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 pointer-events-none select-none"
      >
        <div className="w-[100px] sm:w-[140px] md:w-[180px] aspect-square flex items-center justify-center rounded-3xl bg-neutral-900/40 border border-neutral-800/50 backdrop-blur-sm p-4 sm:p-5 md:p-6"
             style={{ boxShadow: '0 0 40px rgba(16, 185, 129, 0.15)' }}>
          <Terminal className="w-full h-full text-emerald-400 opacity-60" />
        </div>
      </FadeIn>

      {/* 3. Top-Right Icon: Cloud Server */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 pointer-events-none select-none"
      >
        <div className="w-[120px] sm:w-[160px] md:w-[210px] aspect-square flex items-center justify-center rounded-3xl bg-neutral-900/40 border border-neutral-800/50 backdrop-blur-sm p-4 sm:p-6 md:p-8"
             style={{ boxShadow: '0 0 40px rgba(6, 182, 212, 0.15)' }}>
          <Cloud className="w-full h-full text-cyan-400 opacity-60" />
        </div>
      </FadeIn>

      {/* 4. Bottom-Right Icon: CPU/AI Chip */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 pointer-events-none select-none"
      >
        <div className="w-[130px] sm:w-[170px] md:w-[220px] aspect-square flex items-center justify-center rounded-3xl bg-neutral-900/40 border border-neutral-800/50 backdrop-blur-sm p-4 sm:p-6 md:p-8"
             style={{ boxShadow: '0 0 40px rgba(236, 72, 153, 0.15)' }}>
          <Cpu className="w-full h-full text-pink-400 opacity-60" />
        </div>
      </FadeIn>

      {/* Content wrapper */}
      <div className="flex flex-col items-center z-20 max-w-4xl text-center">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-10 sm:mb-14 md:mb-16">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        {/* Scroll-reveal Paragraph */}
        <div className="mb-16 sm:mb-20 md:mb-24 px-4 w-full flex justify-center">
          <AnimatedText
            text={paragraphText}
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[560px] text-center"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' } as any}
          />
        </div>

        {/* Contact Button */}
        <FadeIn delay={0.2} y={20}>
          <ContactButton label="Let's Connect" />
        </FadeIn>
      </div>
    </section>
  );
};
