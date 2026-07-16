import React from 'react';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';

export const HeroSection: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col justify-between overflow-x-clip bg-[#0C0C0C]">
      {/* 1. Subtle Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Pulsing subtle gradient blob */}
        <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[450px] md:w-[600px] lg:w-[750px] h-[300px] sm:h-[450px] md:h-[600px] lg:h-[750px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.06)_0%,rgba(168,85,247,0.02)_60%,rgba(0,0,0,0)_100%)] blur-[40px] md:blur-[60px] animate-[pulse_10s_ease-in-out_infinite]" />
        
        {/* Modern faint grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f12_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f12_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />
        
        {/* Floating abstract code symbols */}
        <div className="absolute top-[30%] left-[8%] opacity-[0.03] select-none text-[7vw] font-mono tracking-tighter text-[#D7E2EA] animate-[bounce_15s_ease-in-out_infinite]">
          &lt;/&gt;
        </div>
        <div className="absolute bottom-[30%] right-[10%] opacity-[0.03] select-none text-[6vw] font-mono tracking-tighter text-[#D7E2EA] animate-[bounce_18s_ease-in-out_infinite] [animation-delay:3s]">
          {`{ ... }`}
        </div>
      </div>

      {/* 2. Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="w-full z-20">
        <div className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
          <div className="text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider text-[#D7E2EA]">
            <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="transition-opacity duration-200 hover:opacity-70 mr-4 md:mr-8">
              About
            </a>
            <a href="#skills" onClick={(e) => scrollToSection(e, 'skills')} className="transition-opacity duration-200 hover:opacity-70 mr-4 md:mr-8">
              Skills
            </a>
            <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className="transition-opacity duration-200 hover:opacity-70 mr-4 md:mr-8">
              Projects
            </a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'about')} className="transition-opacity duration-200 hover:opacity-70">
              Contact
            </a>
          </div>
          <div className="text-sm md:text-lg lg:text-[1.4rem] font-bold uppercase tracking-widest text-[#D7E2EA]">
            RNT
          </div>
        </div>
      </FadeIn>

      {/* 3. Hero Heading */}
      <div className="w-full overflow-hidden relative z-10 flex flex-col justify-center flex-grow py-12 md:py-16">
        <FadeIn delay={0.15} y={40} className="w-full">
          <h1 className="hero-heading text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] font-black uppercase tracking-tight leading-none text-center whitespace-nowrap w-full">
            Hi, i&apos;m rajiv
          </h1>
        </FadeIn>
      </div>

      {/* 4. Bottom Bar */}
      <div className="w-full flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 z-20 mt-auto">
        <FadeIn delay={0.35} y={20} className="max-w-[160px] sm:max-w-[220px] md:max-w-[260px]">
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-left" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
            a full-stack developer driven by building scalable, secure, and production-ready systems
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton label="Contact Me" />
        </FadeIn>
      </div>
    </section>
  );
};
