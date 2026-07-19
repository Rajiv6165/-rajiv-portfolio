import React, { useRef, useState, useEffect } from 'react';

// Import project screenshots
import neurosketchCanvas from '../assets/neurosketch_canvas.png';
import neurosketchPrediction from '../assets/neurosketch_prediction.png';
import neurosketch3d from '../assets/neurosketch_3d.png';
import coldchainGlobe from '../assets/coldchain_globe.png';
import coldchainVoice from '../assets/coldchain_voice.png';
import coldchainDashboard from '../assets/coldchain_dashboard.png';
import ghostgridDiagram from '../assets/ghostgrid_diagram.png';
import ghostgridCollab from '../assets/ghostgrid_collab.png';
import cloudstoreDashboard from '../assets/cloudstore_dashboard.png';
import cloudstoreEncryption from '../assets/cloudstore_encryption.png';
import cloudstoreStorage from '../assets/cloudstore_storage.png';

// Helper to create beautiful, dark-themed glowing SVG badges for technologies
const makeLogoSvg = (name: string, color: string, svgContent: string) => {
  const filterId = `glow-${name.replace(/[^a-zA-Z0-9]/g, '')}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 270" width="420" height="270">
    <rect width="420" height="270" rx="24" fill="#0E0E10" stroke="#1F1F23" stroke-width="2"/>
    <defs>
      <filter id="${filterId}" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="0" stdDeviation="20" flood-color="${color}" flood-opacity="0.4" />
      </filter>
    </defs>
    <g transform="translate(210, 110)" filter="url(#${filterId})">
      ${svgContent}
    </g>
    <text x="210" y="215" text-anchor="middle" fill="#D7E2EA" font-family="'Kanit', sans-serif" font-weight="600" font-size="22" letter-spacing="3">${name.toUpperCase()}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

// SVG contents for tech logos
const reactLogo = makeLogoSvg('React.js', '#61DAFB', `
  <g transform="scale(1.8)" stroke="#61DAFB" stroke-width="1" fill="none">
    <ellipse rx="15" ry="5.5" transform="rotate(0)" />
    <ellipse rx="15" ry="5.5" transform="rotate(60)" />
    <ellipse rx="15" ry="5.5" transform="rotate(120)" />
    <circle cx="0" cy="0" r="3" fill="#61DAFB" />
  </g>
`);

const pythonLogo = makeLogoSvg('Python', '#3776AB', `
  <g transform="scale(2.2) translate(-10, -10)">
    <path d="M9.9 0C4.4 0 4.4 2.2 4.4 4.4v3.3h5.5v1.1H3.3C1.1 8.8 0 9.9 0 12.1v5.5C0 19.8 1.1 20.9 3.3 20.9h2.2v-2.2c0-2.2 2.2-4.4 4.4-4.4h5.5c1.1 0 2.2-1.1 2.2-2.2V4.4c0-2.2-1.1-4.4-5.5-4.4H9.9z" fill="#3776AB"/>
    <path d="M11 22c5.5 0 5.5-2.2 5.5-4.4v-3.3H11v-1.1h6.6c2.2 0 3.3-1.1 3.3-3.3V4.4C20.9 2.2 19.8 1.1 17.6 1.1h-2.2v2.2c0 2.2-2.2 4.4-4.4 4.4H5.5C4.4 12.1 3.3 13.2 3.3 15.4v5.5C3.3 19.8 4.4 20.9 8.8 20.9H11z" fill="#FFE873"/>
  </g>
`);

const djangoLogo = makeLogoSvg('Django', '#092E20', `
  <g transform="scale(1.8) translate(-15, -15)">
    <path d="M19.1 0h7.5v22.4c0 3.8-1.5 5.8-4.5 5.8-2.6 0-4.3-.8-5.3-2.6l4.2-2.4c.5.8 1.1 1.2 1.9 1.2 1.3 0 1.9-.9 1.9-2.9V19c-1.3 1.9-3.2 3-5.7 3-5.1 0-8.9-3.8-8.9-9.5S14 3 19.1 3c2.4 0 4.4 1.1 5.7 3V0h-5.7zm.8 6.4c-2.9 0-4.8 2.2-4.8 6.1s1.9 6.1 4.8 6.1 4.8-2.2 4.8-6.1-1.9-6.1-4.8-6.1z" fill="#092E20"/>
  </g>
`);

const awsLogo = makeLogoSvg('AWS Cloud', '#FF9900', `
  <g transform="scale(1.6) translate(-25, -25)">
    <path d="M22.2 34.3c-4.8 0-9.2-1.2-12.8-3.4-.6-.4-.6-.9 0-1.3l2-1.6c.4-.3.9-.2 1.4.1 2.8 1.7 6.1 2.6 9.4 2.6 7.4 0 12.3-4.1 12.3-10.4 0-4.9-3.3-8.2-9.7-11.4-8-4-13.8-8.5-13.8-16.7 0-9.4 7.9-15.6 18.7-15.6 4.7 0 8.7.9 11.8 2.4.6.3.6.9.1 1.3l-1.9 1.8c-.4.4-.9.3-1.4.1-2.4-1.2-5.4-1.9-8.6-1.9-7.2 0-11.2 3.7-11.2 9 0 4.9 3.5 7.6 10.2 10.9 8.2 4 13.5 9.1 13.5 17.1 0 10.6-8.2 17.1-19.7 17.1zm22.4 2.5c-.8.6-1.8.1-1.7-.8l1.4-12.2c.1-.8.9-1.2 1.6-.7l8.4 6.4c.7.5.6 1.6-.2 1.9l-9.5 5.4z" fill="#FF9900"/>
  </g>
`);

const dockerLogo = makeLogoSvg('Docker', '#2496ED', `
  <g transform="scale(1.7) translate(-25, -20)" fill="#2496ED">
    <path d="M47.8 15.3c-.3-.2-.8-.2-1.1 0l-3.3 2.1c-.2.1-.3.4-.3.6v4.6c0 .2.1.5.3.6l3.3 2.1c.3.2.8.2 1.1 0l3.3-2.1c.2-.1.3-.4.3-.6v-4.6c0-.2-.1-.5-.3-.6l-3.3-2.1zM37.8 15.3c-.3-.2-.8-.2-1.1 0l-3.3 2.1c-.2.1-.3.4-.3.6v4.6c0 .2.1.5.3.6l3.3 2.1c.3.2.8.2 1.1 0l3.3-2.1c.2-.1.3-.4.3-.6v-4.6c0-.2-.1-.5-.3-.6l-3.3-2.1zM37.8 5.3c-.3-.2-.8-.2-1.1 0l-3.3 2.1c-.2.1-.3.4-.3.6v4.6c0 .2.1.5.3.6l3.3 2.1c.3.2.8.2 1.1 0l3.3-2.1c.2-.1.3-.4.3-.6V8.6c0-.2-.1-.5-.3-.6l-3.3-2.1zM27.8 15.3c-.3-.2-.8-.2-1.1 0l-3.3 2.1c-.2.1-.3.4-.3.6v4.6c0 .2.1.5.3.6l3.3 2.1c.3.2.8.2 1.1 0l3.3-2.1c.2-.1.3-.4.3-.6v-4.6c0-.2-.1-.5-.3-.6l-3.3-2.1zM27.8 5.3c-.3-.2-.8-.2-1.1 0L23.4 7.4c-.2.1-.3.4-.3.6v4.6c0 .2.1.5.3.6l3.3 2.1c.3.2.8.2 1.1 0l3.3-2.1c.2-.1.3-.4.3-.6V8.6c0-.2-.1-.5-.3-.6L27.8 5.3zM17.8 15.3c-.3-.2-.8-.2-1.1 0l-3.3 2.1c-.2.1-.3.4-.3.6v4.6c0 .2.1.5.3.6l3.3 2.1c.3.2.8.2 1.1 0l3.3-2.1c.2-.1.3-.4.3-.6v-4.6c0-.2-.1-.5-.3-.6l-3.3-2.1zM48 29h-36c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h36c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2z"/>
    <path d="M49 32.5c-4.8 0-14.7.7-18.4 5-1.9 2.2-3 5.4-3.1 9.5H2c-1.1 0-2 .9-2 2s.9 2 2 2h36c3.2 0 6.6-1.5 8.7-3.9 3.2-3.7 8.3-5.6 13.3-5.6 1.1 0 2-.9 2-2v-3c0-2.2-1.8-4-4-4z"/>
  </g>
`);

const postgresLogo = makeLogoSvg('PostgreSQL', '#336791', `
  <g transform="scale(1.7) translate(-20, -20)" fill="#336791">
    <path d="M22.5 2c-3.1 0-6.1 1.2-8.5 3.3C11.5 3.2 8.5 2 5.4 2 2.4 2 0 4.4 0 7.4c0 6.1 4 10.6 8.7 13.4C7 22.3 5.3 24.3 4.2 26.6c-.6 1.3-.9 2.7-.9 4.1 0 1.2.3 2.4.9 3.4 1 1.7 2.8 2.8 4.8 2.8h22c2 0 3.8-1.1 4.8-2.8.6-1 .9-2.2.9-3.4 0-1.4-.3-2.8-.9-4.1-1.1-2.3-2.8-4.3-4.5-5.8 4.7-2.8 8.7-7.3 8.7-13.4 0-3-2.4-5.4-5.4-5.4-3.1 0-6.1 1.2-8.5 3.3-2.4-2.1-5.4-3.3-8.5-3.3zM8.5 6c.8 0 1.5.7 1.5 1.5S9.3 9 8.5 9 7 8.3 7 7.5 7.7 6 8.5 6zm23 0c.8 0 1.5.7 1.5 1.5S32.3 9 31.5 9 30 8.3 30 7.5 30.7 6 31.5 6z"/>
  </g>
`);

const redisLogo = makeLogoSvg('Redis', '#DC382D', `
  <g transform="scale(1.7) translate(-20, -20)" fill="#DC382D">
    <path d="M20 0L2 9.5 20 19l18-9.5L20 0z"/>
    <path d="M2 13v9.5L20 32v-9.5L2 13z"/>
    <path d="M38 13v9.5L20 32v-9.5L38 13z"/>
  </g>
`);

const tsLogo = makeLogoSvg('TypeScript', '#3178C6', `
  <g transform="scale(1.8) translate(-15, -15)">
    <rect width="30" height="30" rx="4" fill="#3178C6"/>
    <text x="26" y="25" fill="#FFFFFF" font-family="'Segoe UI', sans-serif" font-weight="bold" font-size="12" text-anchor="end">TS</text>
  </g>
`);

const fastapiLogo = makeLogoSvg('FastAPI', '#009688', `
  <g transform="scale(1.6) translate(-25, -25)">
    <path d="M25 0L6 28h14L12 50l32-33H30L44 0H25z" fill="#009688"/>
  </g>
`);

const websocketLogo = makeLogoSvg('WebSockets', '#010101', `
  <g transform="scale(1.7) translate(-20, -20)" stroke="#D7E2EA" stroke-width="2" fill="none">
    <circle cx="20" cy="20" r="18" stroke-dasharray="4,4"/>
    <path d="M12 20h16M20 12v16" stroke-width="3"/>
    <circle cx="20" cy="20" r="5" fill="#D7E2EA"/>
  </g>
`);

export const MarqueeSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const calculatedOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(calculatedOffset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger initially
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Row 1: 11 images with descriptive alt text
  const row1Items = [
    { src: neurosketchCanvas, alt: 'NeuroSketch drawing canvas interface' },
    { src: pythonLogo, alt: 'Python programming language logo' },
    { src: coldchainGlobe, alt: 'Cold Chain AI 3D globe tracking shipments' },
    { src: reactLogo, alt: 'React.js framework logo' },
    { src: ghostgridDiagram, alt: 'GhostGrid AI architecture diagram' },
    { src: dockerLogo, alt: 'Docker containerisation logo' },
    { src: cloudstoreDashboard, alt: 'CloudStore file management dashboard' },
    { src: postgresLogo, alt: 'PostgreSQL database logo' },
    { src: neurosketchPrediction, alt: 'NeuroSketch AI prediction results panel' },
    { src: redisLogo, alt: 'Redis in-memory data store logo' },
    { src: coldchainVoice, alt: 'Cold Chain AI bilingual voice assistant UI' },
  ];

  // Row 2: 10 images with descriptive alt text
  const row2Items = [
    { src: djangoLogo, alt: 'Django web framework logo' },
    { src: ghostgridCollab, alt: 'GhostGrid multi-user collaboration view' },
    { src: awsLogo, alt: 'Amazon Web Services cloud platform logo' },
    { src: cloudstoreEncryption, alt: 'CloudStore AES encryption feature view' },
    { src: tsLogo, alt: 'TypeScript language logo' },
    { src: neurosketch3d, alt: 'NeuroSketch 3D mesh rendered from sketch' },
    { src: fastapiLogo, alt: 'FastAPI Python web framework logo' },
    { src: coldchainDashboard, alt: 'Cold Chain AI analytics dashboard' },
    { src: websocketLogo, alt: 'WebSockets real-time communication icon' },
    { src: cloudstoreStorage, alt: 'CloudStore storage management view' },
  ];

  // Tripled lists for seamless scrolling illusion
  const row1Tripled = [...row1Items, ...row1Items, ...row1Items];
  const row2Tripled = [...row2Items, ...row2Items, ...row2Items];


  return (
    <section
      ref={containerRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden flex flex-col gap-6"
      aria-label="Scrolling showcase of projects and technologies"
    >
      {/* Row 1: Scrolls RIGHT (translates positive offset) */}
      <div className="w-full flex" aria-hidden="true">
        <div
          className="flex gap-3 whitespace-nowrap"
          style={{
            transform: `translate3d(${offset - 200}px, 0, 0)`,
            willChange: 'transform',
            transition: 'transform 0.1s linear',
          }}
        >
          {row1Tripled.map((item, i) => (
            <img
              key={`r1-${i}`}
              src={item.src}
              alt={item.alt}
              className="w-[420px] h-[270px] rounded-2xl object-cover flex-shrink-0 select-none border border-[#1a1a1a]"
              loading="lazy"
            />
          ))}
        </div>
      </div>

      {/* Row 2: Scrolls LEFT (translates negative offset) */}
      <div className="w-full flex" aria-hidden="true">
        <div
          className="flex gap-3 whitespace-nowrap"
          style={{
            transform: `translate3d(${-(offset - 200)}px, 0, 0)`,
            willChange: 'transform',
            transition: 'transform 0.1s linear',
          }}
        >
          {row2Tripled.map((item, i) => (
            <img
              key={`r2-${i}`}
              src={item.src}
              alt={item.alt}
              className="w-[420px] h-[270px] rounded-2xl object-cover flex-shrink-0 select-none border border-[#1a1a1a]"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
