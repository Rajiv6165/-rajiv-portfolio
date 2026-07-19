import React from 'react';
import { FadeIn } from './FadeIn';
import { BadgeCheck } from 'lucide-react';

interface CertEntry {
  name: string;
  issuer: string;
}

export const CertificationsSection: React.FC = () => {
  const certs: CertEntry[] = [
    { name: 'AWS Cloud Practitioner Essentials', issuer: 'Amazon Web Services' },
    { name: 'Cloud Computing', issuer: 'NPTEL' },
    { name: 'Python Programming', issuer: 'Google' },
    { name: 'Computer Networking', issuer: 'Cisco' },
  ];

  return (
    <section
      id="certifications"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 pb-20 sm:pb-24 md:pb-28 z-20"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-12 sm:mb-16 text-center">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(2.5rem, 10vw, 130px)' }}
          >
            Certifications
          </h2>
        </FadeIn>

        {/* Cards: horizontal scroll on mobile, 2×2 grid on md+ */}
        <div
          className="
            flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory
            md:grid md:grid-cols-2 md:overflow-visible md:pb-0 md:gap-5
            lg:grid-cols-4 lg:gap-6
          "
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          aria-label="Certifications list"
        >
          {certs.map((cert, i) => (
            <FadeIn
              key={i}
              delay={i * 0.1}
              y={30}
              className="
                flex-shrink-0 w-[78vw] sm:w-[58vw] md:w-auto
                snap-center
                border border-[rgba(215,226,234,0.15)] rounded-2xl p-6
                flex flex-col gap-4
                bg-[#0E0E10]
                transition-all duration-300
                hover:border-[rgba(215,226,234,0.35)] hover:-translate-y-1
              "
            >
              {/* Badge icon */}
              <div className="w-9 h-9 rounded-xl bg-[rgba(215,226,234,0.07)] flex items-center justify-center flex-shrink-0">
                <BadgeCheck className="w-5 h-5 text-[#D7E2EA]/70" aria-hidden="true" />
              </div>

              {/* Text */}
              <div>
                <p className="font-medium uppercase tracking-wide text-sm sm:text-base text-[#D7E2EA] leading-snug">
                  {cert.name}
                </p>
                <p className="font-light text-xs sm:text-sm text-[#D7E2EA]/55 mt-1.5 uppercase tracking-widest">
                  {cert.issuer}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
