import React from 'react';
import { FadeIn } from './FadeIn';

export const PublicationsSection: React.FC = () => {
  return (
    <section
      id="publications"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-20 flex flex-col justify-center items-center"
    >
      <div className="max-w-4xl w-full mx-auto flex flex-col items-center">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-24 w-full text-center">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Research
          </h2>
        </FadeIn>

        {/* Publication Card */}
        <FadeIn delay={0.15} y={30} className="w-full">
          <div className="rounded-[40px] sm:rounded-[50px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-8 md:p-12 w-full flex flex-col items-center text-center">
            
            {/* Badge */}
            <div className="rounded-full border border-[#D7E2EA]/40 px-4 py-1 text-xs uppercase tracking-widest text-[#D7E2EA] mb-6 inline-block">
              IEEE Xplore
            </div>

            {/* Paper Title */}
            <h3 className="font-bold text-2xl md:text-3xl text-[#D7E2EA] mb-4">
              Machine Learning Model for Shipment Delay Prediction
            </h3>

            {/* Conference Line */}
            <p className="font-light opacity-70 text-base text-[#D7E2EA] mb-2">
              Presented at ICCPCT 2026 — 9th International Conference on Circuit, Power & Computing Technologies, held at Baselios Mathews II College of Engineering, Kollam, Kerala
            </p>

            {/* Co-authors Line */}
            <p className="font-light opacity-60 text-sm text-[#D7E2EA] mb-10">
              Co-authors: Pranjul Vishwari, Sumit Verma · Guide: Dr. Alok Singh Chauhan
            </p>

            {/* Read Button */}
            <a
              href="https://ieeexplore.ieee.org/search/searchresult.jsp?newsearch=true&contentType=conferences&queryText=iccpct%202026"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest text-center transition-all duration-300 hover:bg-[#D7E2EA]/10 active:scale-95 px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base"
            >
              Read on IEEE Xplore
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
