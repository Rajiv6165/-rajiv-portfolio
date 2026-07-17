import React from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { FooterSection } from './components/FooterSection';

const App: React.FC = () => {
  return (
    <main className="w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] overflow-x-clip">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Marquee Section */}
      <MarqueeSection />

      {/* 3. About Section */}
      <AboutSection />

      {/* 4. Experience Section */}
      <ExperienceSection />

      {/* 5. Skills (Services) Section */}
      <ServicesSection />

      {/* 6. Projects Section */}
      <ProjectsSection />

      {/* 7. Contact Section */}
      <ContactSection />

      {/* 8. Footer Section */}
      <FooterSection />
    </main>
  );
};

export default App;
