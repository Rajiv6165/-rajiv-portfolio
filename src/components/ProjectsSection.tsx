import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';

// Import major project screenshots
import sapflowPipeline from '../assets/sapflow_pipeline.png';
import sapflowPromotion from '../assets/sapflow_promotion.png';
import sapflowMonitoring from '../assets/sapflow_monitoring.png';

import devpulseKpi from '../assets/devpulse_kpi.png';
import devpulseIncident from '../assets/devpulse_incident.png';
import devpulseHealth from '../assets/devpulse_health.png';

import invoiceflowPos from '../assets/invoiceflow_pos.png';
import invoiceflowScanner from '../assets/invoiceflow_scanner.png';
import invoiceflowAnalytics from '../assets/invoiceflow_analytics.png';

import ghostgridDiagram from '../assets/ghostgrid_diagram.png';
import ghostgridCollab from '../assets/ghostgrid_collab.png';

import fraudnetFeed from '../assets/fraudnet_feed.png';
import fraudnetHeatmap from '../assets/fraudnet_heatmap.png';
import fraudnetGraph from '../assets/fraudnet_graph.png';

interface MajorProjectData {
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

interface MinorProjectData {
  name: string;
  description: string;
  techTags: string[];
  liveUrl: string;
  gitUrl: string;
}

const majorProjects: MajorProjectData[] = [
  {
    number: '01',
    name: 'SAPFlow',
    category: 'Personal Project',
    description: 'Enterprise-grade CI/CD automation pipeline for SAP S/4HANA transport management with real-time WebSocket monitoring dashboard and one-click DEV→QA→PROD promotion.',
    tech: 'Python, FastAPI, React, Next.js, TypeScript, PostgreSQL, Redis, Docker, AWS ECS, Terraform, GitHub Actions, SAP BTP',
    liveUrl: '',
    gitUrl: 'https://github.com/Rajiv6165/SAPFLOW',
    images: {
      leftTop: sapflowPipeline,
      leftBottom: sapflowPromotion,
      rightTall: sapflowMonitoring,
    },
  },
  {
    number: '02',
    name: 'DevPulse',
    category: 'Personal Project',
    description: 'AI-powered DevOps observability dashboard using ensemble ML (Z-Score, Isolation Forest, seasonal deviation) to detect anomalies before they become outages, with predictive alerting and plain-English explanations.',
    tech: 'Python, FastAPI, React, Scikit-learn, PostgreSQL, Redis, WebSockets, AWS S3, Docker, GitHub Actions',
    liveUrl: 'https://dev-pulse-kappa-mauve.vercel.app',
    gitUrl: 'https://github.com/Rajiv6165/DevPulse',
    images: {
      leftTop: devpulseKpi,
      leftBottom: devpulseIncident,
      rightTall: devpulseHealth,
    },
  },
  {
    number: '03',
    name: 'InvoiceFlow',
    category: 'Personal Project',
    description: 'Cloud-native multi-tenant Point of Sale and Billing SaaS platform for Indian retail businesses, built natively for Android with offline-first architecture and on-device ML barcode scanning.',
    tech: 'Kotlin, Jetpack Compose, Firebase (Auth, Firestore, Storage), Dagger Hilt, CameraX, Google ML Kit, MVVM Clean Architecture',
    liveUrl: '',
    gitUrl: 'https://github.com/Rajiv6165/InvoiceFlow',
    images: {
      leftTop: invoiceflowPos,
      leftBottom: invoiceflowScanner,
      rightTall: invoiceflowAnalytics,
    },
  },
  {
    number: '04',
    name: 'GhostGrid',
    category: 'Personal Project',
    description: 'AI-powered real-time system design whiteboard — type a prompt and get a full architecture diagram generated instantly, with multi-user real-time collaboration.',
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
    number: '05',
    name: 'FraudNet',
    category: 'Personal Project',
    description: 'SQL-native real-time fraud detection engine running velocity scoring & fraud-ring graph discovery inside PostgreSQL (triggers, window functions, recursive CTEs). Diagnosed & fixed exponential path-search CTE explosion and device/IP false-positive linking.',
    tech: 'PostgreSQL (PL/pgSQL), FastAPI, WebSockets, React, Docker',
    liveUrl: '',
    gitUrl: 'https://github.com/Rajiv6165/FraudNet',
    images: {
      leftTop: fraudnetFeed,
      leftBottom: fraudnetHeatmap,
      rightTall: fraudnetGraph,
    },
  },
];

const minorProjects: MinorProjectData[] = [
  {
    name: 'NeuroSketch',
    description: 'Draw any object and watch AI transform it into a real interactive 3D model in under 15 seconds, using Vision Transformer classification and Shap-E generation.',
    techTags: ['Next.js', 'FastAPI', 'PyTorch', 'Three.js', 'Celery'],
    liveUrl: 'https://neuro-sketch-chi.vercel.app',
    gitUrl: 'https://github.com/Rajiv6165/NeuroSketch',
  },
  {
    name: 'Cold Chain AI v2.0',
    description: 'Real-time cold chain logistics monitoring platform with a 3D globe, bilingual AI voice assistant, 5 ML prediction models, and blockchain delivery verification.',
    techTags: ['Next.js', 'Django', 'Flask', 'Gemini AI', 'Llama 3.3', 'Ethereum'],
    liveUrl: '',
    gitUrl: 'https://github.com/Rajiv6165/Cold-Chain-AI',
  },
  {
    name: 'CloudStore',
    description: 'Encrypted personal cloud file storage with AES-128-CBC encryption, Google OAuth, and 18+ modern UI features, built with Django.',
    techTags: ['Django', 'AWS S3', 'Cryptography', 'Tailwind CSS'],
    liveUrl: 'https://cloudstore-d5tg.onrender.com',
    gitUrl: 'https://github.com/Rajiv6165/Cloudstore',
  },
  {
    name: 'Cloud Blog CMS',
    description: 'AI-powered Django blog CMS with Claude API integration for writing assistance, auto-summarization, smart tagging, and a full monetization stack — zero npm, zero React.',
    techTags: ['Django 5', 'Claude API', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://cloud-blog-cms-production.up.railway.app',
    gitUrl: 'https://github.com/Rajiv6165/Cloud-Blog-CMS',
  },
  {
    name: 'Rolodex',
    description: 'A full-stack contact manager reimagined as a library card catalog, with multi-user accounts, tagging, photo uploads, and CSV/vCard export.',
    techTags: ['Flask', 'SQLAlchemy', 'SQLite', 'Vanilla JS'],
    liveUrl: '',
    gitUrl: 'https://github.com/Rajiv6165/contact-book-web',
  },
  {
    name: 'Smart Home Energy Optimizer',
    description: 'AI-powered IoT energy management platform that computes optimal 24-hour HVAC schedules using a thermal model, weather forecasts, and occupancy data, with real-time WebSocket updates and a Claude-powered chatbot assistant.',
    techTags: ['FastAPI', 'React', 'SQLModel', 'JWT', 'Claude AI', 'WebSocket'],
    liveUrl: '',
    gitUrl: 'https://github.com/Rajiv6165/smart-home-energy-optimizer',
  },
  {
    name: 'AI Resume vs JD Analyzer',
    description: 'AI tool that compares a resume against a job description, surfacing matched/missing skills, a match percentage, and an AI-generated fit verdict with reasoning.',
    techTags: ['React', 'Vite', 'FastAPI', 'Groq Llama 3.3'],
    liveUrl: 'https://resume-analyzer-gamma-ten.vercel.app',
    gitUrl: 'https://github.com/Rajiv6165/resume-analyzer',
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pb-32 pt-20 -mt-10 sm:-mt-12 md:-mt-14 z-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Main Heading */}
        <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28 text-center">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Projects
          </h2>
        </FadeIn>

        {/* PART 1: Major Projects Sticky-Stack Container (5 Cards) */}
        <div className="relative flex flex-col gap-[15vh]">
          {majorProjects.map((project, idx) => (
            <ProjectCard
              key={project.number}
              index={idx}
              project={project}
              totalCards={majorProjects.length}
            />
          ))}
        </div>

        {/* PART 2: Minor Projects Secondary Grid Section (7 Cards) */}
        <div className="mt-28 sm:mt-36 md:mt-44 pt-12 border-t border-[#D7E2EA]/10">
          <FadeIn delay={0} y={30} className="mb-12 sm:mb-16 text-center">
            <h3
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(2rem, 6vw, 80px)' }}
            >
              More Projects
            </h3>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {minorProjects.map((project, idx) => (
              <MinorProjectCard key={project.name} project={project} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  index: number;
  project: MajorProjectData;
  totalCards: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ index, project, totalCards }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Track scroll position of this card container
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  // Calculate target scale (accounts for 5 total cards)
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  // Set sticky top coordinates offset by 28px per index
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
            {/* Card Number */}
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
          <div className="w-[60%] h-full overflow-hidden rounded-[30px] sm:rounded-[40px] md:rounded-[50px] border border-[#D7E2EA]/10">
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

interface MinorProjectCardProps {
  project: MinorProjectData;
  index: number;
}

const MinorProjectCard: React.FC<MinorProjectCardProps> = ({ project, index }) => {
  const isLive = project.liveUrl !== '';

  return (
    <FadeIn delay={index * 0.1} y={30}>
      <div className="h-full rounded-3xl border border-[#D7E2EA]/20 bg-[#121212] p-6 md:p-8 flex flex-col justify-between hover:border-[#D7E2EA]/40 transition-colors duration-300 group">
        <div>
          <h4 className="font-bold uppercase text-xl text-[#D7E2EA] tracking-tight mb-3 group-hover:text-indigo-400 transition-colors">
            {project.name}
          </h4>
          <p className="font-light text-[#D7E2EA]/70 text-sm leading-relaxed mb-5 line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techTags.map((tag) => (
              <span
                key={tag}
                className="border border-[#D7E2EA]/30 rounded-full px-3 py-1 text-xs text-[#D7E2EA]/80 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-[#D7E2EA] font-medium pt-4 border-t border-[#D7E2EA]/10">
          {isLive && (
            <>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline hover:text-white transition-colors"
              >
                Live Demo
              </a>
              <span className="opacity-40">•</span>
            </>
          )}
          <a
            href={project.gitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </FadeIn>
  );
};
