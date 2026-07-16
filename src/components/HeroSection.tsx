import React from 'react';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ContactButton } from './ContactButton';
import developerPortrait from '../assets/developer_portrait.png';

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
      {/* 1. Navbar */}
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

      {/* 2. Hero Portrait - Centered Absolutely */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none z-10 overflow-hidden">
        <FadeIn
          delay={0.6}
          y={30}
          className="pointer-events-auto absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0"
        >
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px]"
          >
            <img
              src={developerPortrait}
              alt="Rajiv N Thakker Portrait"
              className="w-full h-auto object-contain select-none pointer-events-none"
              loading="eager"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* 3. Hero Heading */}
      <div className="w-full overflow-hidden mt-6 sm:mt-4 md:-mt-5 relative z-0 flex flex-col justify-center flex-grow">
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
