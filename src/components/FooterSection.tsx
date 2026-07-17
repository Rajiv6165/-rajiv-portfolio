import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

export const FooterSection: React.FC = () => {
  return (
    <footer className="w-full bg-[#0C0C0C] border-t border-[#D7E2EA]/15 py-12 sm:py-16 px-6 md:px-10 z-20 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Wordmark */}
        <div className="text-sm font-light uppercase tracking-wider text-[#D7E2EA]/80 md:w-1/3 text-center md:text-left">
          Rajiv N Thakker
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center justify-center gap-6 md:w-1/3">
          <a
            href="https://github.com/Rajiv6165"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="text-[#D7E2EA] transition-opacity duration-300 hover:opacity-70"
          >
            <Github className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/rajiv-thakkar-6515a5240"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="text-[#D7E2EA] transition-opacity duration-300 hover:opacity-70"
          >
            <Linkedin className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
          </a>
          <a
            href="mailto:Rajivthakkar6165@gmail.com"
            aria-label="Email Contact"
            className="text-[#D7E2EA] transition-opacity duration-300 hover:opacity-70"
          >
            <Mail className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
          </a>
        </div>

        {/* Right: Copyright */}
        <div className="text-xs sm:text-sm font-light text-[#D7E2EA]/50 md:w-1/3 text-center md:text-right">
          &copy; 2026 Rajiv N Thakker. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
