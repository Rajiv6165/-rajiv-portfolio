import React from 'react';
import { FadeIn } from './FadeIn';

interface ExperienceEntry {
  role: string;
  company: string;
  duration: string;
  description: string;
}

export const ExperienceSection: React.FC = () => {
  const entries: ExperienceEntry[] = [
    {
      role: 'Python Developer',
      company: 'Dream Viewer Infotech — Remote, India',
      duration: 'Jul 2025 – Dec 2025',
      description: 'Built and deployed Python-Django REST APIs with JWT authentication, PostgreSQL and AWS S3 integration for a production web application. Developed database schemas and ETL workflows for cloud file management, following Git version control and Agile sprint practices in a remote team environment.',
    },
    {
      role: 'Software Testing',
      company: 'Infotech Group — Remote, India',
      duration: 'Sep 2023 – Aug 2024',
      description: 'Performed manual and automated testing using Selenium across web and mobile applications. Designed test cases, tracked bugs via JIRA, and collaborated with developers in Agile teams delivering quality releases on schedule.',
    },
  ];

  return (
    <section
      id="experience"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-20"
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28 text-center">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Experience
          </h2>
        </FadeIn>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-[#D7E2EA]/15 ml-4 sm:ml-8 md:ml-12 pl-8 sm:pl-12 md:pl-16 space-y-12 sm:space-y-16 py-4">
          {entries.map((entry, index) => (
            <FadeIn
              key={index}
              delay={index * 0.15}
              y={30}
              className="relative text-left"
            >
              {/* Dot Marker: Large ring matching the visual weight of Skills numbering */}
              <div className="absolute -left-[25px] sm:-left-[33px] md:-left-[37px] top-1.5 flex items-center justify-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-[#D7E2EA] rounded-full flex items-center justify-center bg-[#0C0C0C] shadow-lg">
                  <div className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 bg-[#D7E2EA] rounded-full" />
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="font-black text-xl sm:text-2xl md:text-3xl uppercase tracking-wider text-[#D7E2EA]">
                  {entry.role}
                </h3>
                <div className="text-xs sm:text-sm font-light text-[#D7E2EA]/60 uppercase tracking-widest mt-1 sm:mt-2">
                  {entry.company} &bull; {entry.duration}
                </div>
                <p className="text-sm sm:text-base md:text-lg font-light leading-relaxed text-[#D7E2EA]/75 mt-4 max-w-3xl">
                  {entry.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
