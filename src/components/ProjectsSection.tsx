import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';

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

interface ProjectData {
  number: string;
  name: string;
  category: string;
  description: string;
  tech: string;
  liveUrl: string;
  gitUrl: string;
  images: {
    leftTop: string;
    leftBottom: string;
    rightTall: string;
  };
}

const projects: ProjectData[] = [
  {
    number: '01',
    name: 'NeuroSketch',
    category: 'Personal AI Project',
    description: 'AI-powered sketch-to-3D model generator -- drawings are classified by a Vision Transformer (345 categories) and converted into real 3D meshes with OpenAI Shap-E, rendered live with Three.js.',
    tech: 'Next.js 14, FastAPI, PyTorch (ViT), OpenAI Shap-E, Three.js, Celery, Redis, PostgreSQL, AWS S3, Docker',
    liveUrl: 'https://neuro-sketch-chi.vercel.app',
    gitUrl: 'https://github.com/Rajiv6165/NeuroSketch',
    images: {
      leftTop: neurosketchCanvas,
      leftBottom: neurosketchPrediction,
      rightTall: neurosketch3d,
    },
  },
  {
    number: '02',
    name: 'Cold Chain AI v2.0',
    category: 'MCA Final Year Project (Solo)',
    description: 'Real-time cold chain logistics monitoring platform with a 3D WebGL globe tracking 85+ shipments across 15 global hubs, a bilingual (Hindi/English) AI voice assistant, 5 ML prediction models, and Ethereum blockchain delivery verification.',
    tech: 'Next.js 15, Django 5, Django Channels, Flask, Gemini 2.0 Flash, Llama 3.3 70B (Groq), LangChain, Ethereum Sepolia, Docker',
    liveUrl: '',
    gitUrl: 'https://github.com/Rajiv6165/Cold-Chain-AI',
    images: {
      leftTop: coldchainGlobe,
      leftBottom: coldchainVoice,
      rightTall: coldchainDashboard,
    },
  },
  {
    number: '03',
    name: 'GhostGrid',
    category: 'Personal Collaboration Project',
    description: 'AI-powered real-time system design whiteboard -- type a prompt like "design a Netflix clone" and get a full architecture diagram generated instantly, with multi-user real-time collaboration.',
    tech: 'Next.js 14, Django 5, Django Channels, WebSockets, Redis Pub/Sub, Google Gemini Flash, PostgreSQL, Docker',
    liveUrl: 'https://ghostgrid-delta.vercel.app',
    gitUrl: 'https://github.com/Rajiv6165/GHOSTGRID',
    images: {
      leftTop: ghostgridDiagram,
      leftBottom: ghostgridCollab,
      rightTall: ghostgridDiagram,
    },
  },
  {
    number: '04',
    name: 'CloudStore',
    category: 'Personal Cloud Storage Project',
    description: 'Encrypted personal cloud storage with AES-128-CBC encryption, Google OAuth, AWS S3, and 18+ features, built with Django.',
    tech: 'Django, Python, AES-128-CBC, AWS S3, Google OAuth, PostgreSQL, Docker',
    liveUrl: 'https://cloudstore-d5tg.onrender.com',
    gitUrl: 'https://github.com/Rajiv6165/Cloudstore',
    images: {
      leftTop: cloudstoreDashboard,
      leftBottom: cloudstoreEncryption,
      rightTall: cloudstoreStorage,
    },
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pb-32 pt-20 -mt-10 sm:-mt-12 md:-mt-14 z-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28 text-center">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Projects
          </h2>
        </FadeIn>

        {/* Stacking Cards Container */}
        <div className="relative flex flex-col gap-[15vh]">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.number}
              index={idx}
              project={project}
              totalCards={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  index: number;
  project: ProjectData;
  totalCards: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ index, project, totalCards }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Track the scroll of this specific card container to scale it down as we scroll past it
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  // Calculate target scale (index 0 scales down the most, index 3 stays at 1.0)
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  // Set sticky top coordinates (stacked card overlap offset)
  const stickyTop = 96 + index * 28; 

  const isLive = project.liveUrl !== '';

  return (
    <div
      ref={cardRef}
      className="sticky w-full h-[85vh] flex justify-center items-start"
      style={{
        top: `${stickyTop}px`,
      }}
    >
      <motion.div
        style={{ scale }}
        className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between shadow-2xl overflow-hidden"
      >
        {/* Top Row: Meta & Links */}
        <div className="flex justify-between items-start w-full border-b border-[#D7E2EA]/15 pb-4 md:pb-6 flex-shrink-0">
          <div className="flex items-center gap-4 sm:gap-6 text-left">
            {/* Huge Card Number */}
            <span
              className="font-black text-[#D7E2EA] opacity-30 leading-none select-none"
              style={{ fontSize: 'clamp(2rem, 6vw, 100px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="font-light text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">
                {project.category}
              </span>
              <h3 className="font-bold text-[#D7E2EA] text-lg sm:text-2xl md:text-3xl lg:text-4xl uppercase tracking-tight mt-1">
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex-shrink-0">
            <LiveProjectButton
              href={isLive ? project.liveUrl : project.gitUrl}
              label={isLive ? 'Live Project' : 'View Code'}
            />
          </div>
        </div>

        {/* Middle Row: Tech details */}
        <div className="text-left py-3 px-1 flex-shrink-0">
          <p className="text-[#D7E2EA]/85 text-xs sm:text-sm md:text-base leading-relaxed mb-1.5 font-light">
            {project.description}
          </p>
          <p className="text-xs sm:text-xs md:text-xs text-indigo-400 font-mono tracking-wider font-semibold">
            TECH: {project.tech}
          </p>
        </div>

        {/* Bottom Row: Two-Column Image Grid */}
        <div className="flex gap-4 md:gap-6 flex-grow h-0 min-h-0 w-full overflow-hidden">
          {/* Left Column (40% width): 2 stacked images */}
          <div className="w-[40%] flex flex-col gap-4 md:gap-6 h-full justify-between">
            <div className="w-full flex-grow h-0 min-h-0 overflow-hidden rounded-[25px] sm:rounded-[35px] md:rounded-[45px] border border-[#D7E2EA]/10">
              <img
                src={project.images.leftTop}
                alt={`${project.name} preview top`}
                className="w-full h-full object-cover select-none pointer-events-none"
                loading="lazy"
              />
            </div>
            <div className="w-full flex-grow h-0 min-h-0 overflow-hidden rounded-[25px] sm:rounded-[35px] md:rounded-[45px] border border-[#D7E2EA]/10">
              <img
                src={project.images.leftBottom}
                alt={`${project.name} preview bottom`}
                className="w-full h-full object-cover select-none pointer-events-none"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column (60% width): 1 tall image */}
          <div className="w-[66%] h-full overflow-hidden rounded-[30px] sm:rounded-[40px] md:rounded-[50px] border border-[#D7E2EA]/10">
            <img
              src={project.images.rightTall}
              alt={`${project.name} preview tall`}
              className="w-full h-full object-cover select-none pointer-events-none"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
