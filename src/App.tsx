import React from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { PublicationsSection } from './components/PublicationsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { FooterSection } from './components/FooterSection';
import { BackToTop } from './components/BackToTop';
import { ScrollProgress } from './components/ScrollProgress';
import { Preloader } from './components/Preloader';

const App: React.FC = () => {
  return (
    <>
      {/* Page load animation — fires once per session */}
      <Preloader />

      {/* Scroll progress indicator — thin gradient bar at top of viewport */}
      <ScrollProgress />

      <main className="w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] overflow-x-clip">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Marquee Section */}
        <MarqueeSection />

        {/* 3. About Section */}
        <AboutSection />

        {/* 3.5 Publications Section */}
        <PublicationsSection />

        {/* 4. Experience Section */}
        <ExperienceSection />

        {/* 5. Education Section */}
        <EducationSection />

        {/* 6. Certifications Section */}
        <CertificationsSection />

        {/* 7. Skills (Services) Section */}
        <ServicesSection />

        {/* 8. Projects Section */}
        <ProjectsSection />

        {/* 9. Contact Section */}
        <ContactSection />

        {/* 10. Footer Section */}
        <FooterSection />
      </main>

      {/* Back-to-top — fixed bottom-right, appears after scrolling past hero */}
      <BackToTop />
    </>
  );
};

export default App;
