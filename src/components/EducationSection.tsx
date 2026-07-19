import React from 'react';
import { FadeIn } from './FadeIn';
import { GraduationCap } from 'lucide-react';

interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  duration: string;
}

export const EducationSection: React.FC = () => {
  const entries: EducationEntry[] = [
    {
      degree: 'M.C.A. Cloud Computing',
      institution: 'Galgotias University',
      location: 'Greater Noida, India',
      duration: 'Sep 2024 – Jun 2026',
    },
    {
      degree: 'B.C.A. Computer Science',
      institution: 'Hemchand Yadav Vishwavidyalaya',
      location: 'Bhilai, India',
      duration: 'Aug 2021 – Jun 2024',
    },
  ];

  return (
    <section
      id="education"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 pb-20 sm:pb-24 md:pb-32 z-20"
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-24 text-center">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Education
          </h2>
        </FadeIn>

        {/* Entries */}
        <div className="flex flex-col gap-8 sm:gap-10">
          {entries.map((entry, index) => (
            <FadeIn
              key={index}
              delay={index * 0.15}
              y={30}
              className="relative border border-[rgba(215,226,234,0.1)] rounded-2xl p-6 sm:p-8 flex items-start gap-5 sm:gap-7 transition-colors duration-300 hover:border-[rgba(215,226,234,0.25)]"
            >
              {/* Icon */}
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#D7E2EA]/20 flex items-center justify-center bg-[#D7E2EA]/5 mt-0.5">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-[#D7E2EA]/70" />
              </div>

              {/* Content */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between w-full gap-2">
                <div>
                  <h3 className="font-black text-lg sm:text-xl md:text-2xl uppercase tracking-wide text-[#D7E2EA]">
                    {entry.degree}
                  </h3>
                  <p className="text-sm sm:text-base font-light text-[#D7E2EA]/60 mt-1">
                    {entry.institution} &mdash; {entry.location}
                  </p>
                </div>
                <span className="text-xs sm:text-sm font-light text-[#D7E2EA]/50 uppercase tracking-widest whitespace-nowrap flex-shrink-0 sm:mt-1">
                  {entry.duration}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
