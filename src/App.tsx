import React from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';

const App: React.FC = () => {
  return (
    <main className="w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] overflow-x-clip">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Marquee Section */}
      <MarqueeSection />

      {/* 3. About Section */}
      <AboutSection />

      {/* 4. Skills (Services) Section */}
      <ServicesSection />

      {/* 5. Projects Section */}
      <ProjectsSection />
    </main>
  );
};

export default App;
