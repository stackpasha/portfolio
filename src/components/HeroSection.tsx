import React from 'react';
import { motion } from 'framer-motion';
import { Magnet } from './Magnet';
import { Server, Cloud } from 'lucide-react';

export const HeroSection: React.FC = () => {
  // SVG for React Icon
  const ReactIcon = () => (
    <svg className="w-5 h-5 md:w-6 md:h-6 text-[#61DAFB]" viewBox="-10.5 -9.45 21 18.9" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="0" cy="0" r="2" fill="currentColor" />
      <ellipse rx="11" ry="4.2" stroke="currentColor" strokeWidth="1" fill="none" />
      <ellipse rx="11" ry="4.2" stroke="currentColor" strokeWidth="1" fill="none" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" stroke="currentColor" strokeWidth="1" fill="none" transform="rotate(120)" />
    </svg>
  );

  // SVG for AWS Icon
  const AWSIcon = () => (
    <svg className="w-5 h-5 md:w-6 md:h-6 text-[#FF9900]" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z" />
    </svg>
  );

  // SVG for GitHub Icon
  const GitHubIcon = () => (
    <svg className="w-5 h-5 md:w-6 md:h-6 text-[#D7E2EA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );

  return (
    <section className="h-screen w-full flex flex-col justify-between relative overflow-hidden bg-[#0C0C0C]">
      {/* Background radial accent glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none z-0"></div>

      {/* Centered magnetic avatar container - Positioning matches original prompt */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.6,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-[40%] -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-none"
      >
        <Magnet className="pointer-events-auto w-full flex justify-center">
          <div className="relative w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] md:w-[390px] md:h-[390px] lg:w-[460px] lg:h-[460px] rounded-full border border-[#D7E2EA]/10 bg-gradient-to-b from-[#16171d]/60 to-[#0C0C0C] p-4 flex items-center justify-center overflow-visible">
            <div className="relative w-full h-full rounded-full overflow-hidden border border-[#D7E2EA]/20">
              <img
                src="/developer_avatar.png"
                alt="Shoaib Pasha"
                className="w-full h-full object-cover grayscale opacity-90 contrast-125 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Floating Tech Elements */}
            {/* React Icon */}
            <motion.div
              animate={{ y: [0, -12, 0], x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute top-[10%] left-[-5%] p-3 rounded-full bg-[#16171d]/85 border border-[#D7E2EA]/10 shadow-[0_0_20px_rgba(97,218,251,0.15)] flex items-center justify-center pointer-events-auto cursor-pointer hover:border-[#61DAFB]/40 transition-colors"
              title="React"
            >
              <ReactIcon />
            </motion.div>

            {/* AWS Icon */}
            <motion.div
              animate={{ y: [0, 10, 0], x: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 0.5 }}
              className="absolute top-[35%] right-[-8%] p-3 rounded-full bg-[#16171d]/85 border border-[#D7E2EA]/10 shadow-[0_0_20px_rgba(255,153,0,0.15)] flex items-center justify-center pointer-events-auto cursor-pointer hover:border-[#FF9900]/40 transition-colors"
              title="AWS"
            >
              <AWSIcon />
            </motion.div>

            {/* GitHub Icon */}
            <motion.div
              animate={{ y: [0, -8, 0], x: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut', delay: 1.0 }}
              className="absolute bottom-[20%] left-[-8%] p-3 rounded-full bg-[#16171d]/85 border border-[#D7E2EA]/10 shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center justify-center pointer-events-auto cursor-pointer hover:border-white/40 transition-colors"
              title="GitHub"
            >
              <GitHubIcon />
            </motion.div>

            {/* Cloud Icon */}
            <motion.div
              animate={{ y: [0, 12, 0], x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5.0, ease: 'easeInOut', delay: 1.5 }}
              className="absolute top-[-5%] right-[20%] p-3 rounded-full bg-[#16171d]/85 border border-[#D7E2EA]/10 shadow-[0_0_20px_rgba(59,130,246,0.15)] flex items-center justify-center pointer-events-auto cursor-pointer hover:border-blue-400/40 transition-colors"
              title="Cloud"
            >
              <Cloud className="w-5 h-5 md:w-6 md:h-6 text-[#3B82F6]" />
            </motion.div>

            {/* Database Icon (Server) */}
            <motion.div
              animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: 'easeInOut', delay: 2.0 }}
              className="absolute bottom-[8%] right-[5%] p-3 rounded-full bg-[#16171d]/85 border border-[#D7E2EA]/10 shadow-[0_0_20px_rgba(168,85,247,0.15)] flex items-center justify-center pointer-events-auto cursor-pointer hover:border-purple-400/40 transition-colors"
              title="Database"
            >
              <Server className="w-5 h-5 md:w-6 md:h-6 text-[#A855F7]" />
            </motion.div>

          </div>
        </Magnet>
      </motion.div>

      {/* Hero Headings wrapped in overflow-hidden containers for slide-up reveal */}
      <div className="w-full flex-grow flex items-center justify-center z-0 px-4 select-none mt-6 sm:mt-4 md:-mt-5">
        {/* Mobile Heading */}
        <div className="overflow-hidden w-full flex justify-center md:hidden">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="hero-heading font-black uppercase tracking-tight leading-none text-center whitespace-normal w-full text-[14vw] sm:text-[15vw]"
          >
            Hi, I'm Shoaib
          </motion.h1>
        </div>

        {/* Desktop Heading */}
        <div className="overflow-hidden w-full hidden md:flex justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="hero-heading font-black uppercase tracking-tight leading-none text-center whitespace-nowrap w-full text-[16vw] lg:text-[17.5vw] tracking-tighter"
          >
            SHOAIB
          </motion.h1>
        </div>
      </div>

      {/* Bottom Bar containing intro copy & CTAs - Padded at bottom per original guidelines */}
      <div className="w-full flex flex-col md:flex-row justify-between items-center md:items-end gap-6 md:gap-0 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 z-20 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/80 to-transparent">

        {/* Left Section: Intro Copy with specific delay and y transition */}
        <div className="overflow-hidden max-w-[160px] sm:max-w-[220px] md:max-w-[260px] lg:max-w-[340px] text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.35,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[10px] sm:text-xs md:text-sm lg:text-base"
          >
            A software engineer graduate passionate about building scalable Software applications, cloud solutions, and impactful digital experiences.
          </motion.p>
        </div>

        {/* Right Section: Interactive CTA Buttons with specific delay and y transition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.5,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center"
        >
          {/* Primary CTA: Let's Connect */}
          <a
            href="#contact"
            className="w-full sm:w-auto text-center font-medium uppercase tracking-widest text-xs sm:text-sm px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 rounded-full text-white cursor-pointer transition-all duration-300 relative overflow-hidden border-2 border-white/20 active:scale-95 shadow-[0_0_30px_rgba(182,0,168,0.2)]"
            style={{
              background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
            }}
          >
            Let's Connect
          </a>

          {/* Secondary CTA: View Projects */}
          <a
            href="#projects"
            className="w-full sm:w-auto text-center font-medium uppercase tracking-widest text-xs sm:text-sm px-8 py-3 sm:px-10 sm:py-3.5 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] cursor-pointer hover:bg-[#D7E2EA]/10 transition-colors duration-200 active:scale-95"
          >
            View Projects
          </a>
        </motion.div>

      </div>
    </section>
  );
};
