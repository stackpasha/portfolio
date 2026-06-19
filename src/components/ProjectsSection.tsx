import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Compass, Aperture, Lock, ListTodo } from 'lucide-react';

interface Project {
  num: string;
  category: string;
  title: string;
  tech: string[];
  buttonText: string;
  link: string;
  type: 'interiors' | 'film' | 'storage' | 'todo';
}

export const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const projects: Project[] = [
    {
      num: '01',
      category: 'Web Application',
      title: 'AMANO Interiors',
      tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'],
      buttonText: 'Live Site',
      link: 'https://amanointeriors.vercel.app',
      type: 'interiors',
    },
    {
      num: '02',
      category: 'Mobile & Web App',
      title: 'Event Film App',
      tech: ['JavaScript', 'Tailwind CSS', 'Vite', 'Vercel', 'WebRTC'],
      buttonText: 'View Project',
      link: 'https://github.com/stackpasha/event_film_app',
      type: 'film',
    },
    {
      num: '03',
      category: 'Blockchain Project',
      title: 'Blockchain File Storage',
      tech: ['Python', 'Flask', 'Blockchain', 'Cryptography', 'HTML/CSS'],
      buttonText: 'Live Demo',
      link: 'https://github.com/stackpasha/File_Storage',
      type: 'storage',
    },
    {
      num: '04',
      category: 'Personal Project',
      title: 'To-Do List',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
      buttonText: 'View Project',
      link: 'https://github.com/stackpasha/To-Do-List',
      type: 'todo',
    },
  ];

  return (
    <section
      id="projects"
      ref={containerRef}
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-24 pb-32 px-4 sm:px-6 md:px-8 relative z-30 select-none border-t border-[#D7E2EA]/10"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Heading */}
        <div className="flex justify-center mb-16 sm:mb-20 md:mb-24">
          <h2 className="hero-heading font-black uppercase text-center text-[10vw] sm:text-[9vw] lg:text-[140px] leading-none">
            Projects
          </h2>
        </div>

        {/* Stacking Cards Container */}
        <div className="flex flex-col gap-[10vh] md:gap-[15vh]">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.num}
              project={project}
              index={idx}
              totalCards={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface CardComponentProps {
  project: Project;
  index: number;
  totalCards: number;
}

const ProjectCard: React.FC<CardComponentProps> = ({ project, index, totalCards }) => {
  const cardContainerRef = useRef<HTMLDivElement>(null);

  // Set up scroll linked scale effect
  const { scrollYProgress } = useScroll({
    target: cardContainerRef,
    offset: ['start start', 'end start'],
  });

  // Calculate target scale based on index so it shrinks as later cards cover it
  const targetScale = 1 - (totalCards - 1 - index) * 0.025;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  // Dynamic offset positions
  const topOffset = 80 + index * 24;

  const renderVisuals = () => {
    switch (project.type) {
      case 'interiors':
        return (
          <>
            {/* Left Column (2 Stacked) */}
            <div className="col-span-12 md:col-span-5 flex flex-col gap-4">
              {/* Box 1: Design Metrics */}
              <div className="h-[140px] sm:h-[180px] rounded-[30px] sm:rounded-[40px] border border-amber-500/20 bg-amber-950/5 p-4 flex flex-col justify-between overflow-hidden relative">
                <div className="flex justify-between items-center text-amber-400">
                  <span className="text-[10px] font-mono tracking-widest uppercase">Space Layout config</span>
                  <Compass className="w-4 h-4 text-amber-400 animate-spin-slow" />
                </div>
                <div className="relative w-full h-16 flex flex-col items-center justify-center text-center font-mono">
                  <span className="text-2xl font-bold text-amber-400">KITCHEN_L_SHAPE</span>
                  <span className="text-[10px] text-[#D7E2EA]/50 mt-1">3.2m x 4.8m | H: 2.8m</span>
                </div>
                <div className="text-[9px] font-mono text-[#D7E2EA]/40 text-left">RENDER ENGINE: RAYTRACED</div>
              </div>
              {/* Box 2: Materials & Finishes Console */}
              <div className="h-[160px] sm:h-[220px] rounded-[30px] sm:rounded-[40px] border border-[#D7E2EA]/10 bg-black/40 p-5 flex flex-col justify-between overflow-hidden font-mono text-left">
                <span className="text-[9px] text-[#D7E2EA]/30 uppercase tracking-wider">Materials & Finishes Console</span>
                <div className="text-[10.5px] text-amber-400/80 space-y-1.5 mt-2 overflow-hidden">
                  <div>&gt; Loading material: Natural Oak Veneer</div>
                  <div className="text-[#D7E2EA]/60">&gt; Finish: Matte Satin Lacquer</div>
                  <div>&gt; Hardware: Brushed Brass Handles</div>
                  <div className="text-orange-400">&gt; Countertop: Calacatta Gold Quartz</div>
                  <div className="text-blue-400 animate-pulse">&gt; Ready to export specs</div>
                </div>
              </div>
            </div>
            {/* Right Column (1 Tall) */}
            <div className="col-span-12 md:col-span-7 h-[320px] md:h-auto rounded-[30px] sm:rounded-[40px] border border-[#D7E2EA]/10 bg-gradient-to-br from-[#121316] to-[#0A0B0D] p-6 flex flex-col justify-between overflow-hidden">
              <div className="flex justify-between items-center text-[#D7E2EA]/40">
                <span className="text-[10px] uppercase font-mono tracking-widest">AMANO Premium Configurator</span>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 font-mono">Vercel Live</span>
              </div>
              <div className="my-auto space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/30 p-4 rounded-2xl border border-[#D7E2EA]/5 text-left">
                    <div className="text-[11px] font-mono text-slate-500">AVG DESIGN TIME</div>
                    <div className="text-2xl sm:text-3xl font-bold font-sans text-amber-400 mt-1">5 Days <span className="text-xs text-slate-500 font-light">-20%</span></div>
                  </div>
                  <div className="bg-black/30 p-4 rounded-2xl border border-[#D7E2EA]/5 text-left">
                    <div className="text-[11px] font-mono text-slate-500">EST. PROJECT BUDGET</div>
                    <div className="text-2xl sm:text-3xl font-bold font-sans text-blue-400 mt-1">$8,450</div>
                  </div>
                </div>
                {/* 3D Blueprint Bars */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>LAYOUT BLUEPRINT CHECKLIST</span>
                    <span>VALIDATED</span>
                  </div>
                  <div className="space-y-1.5 text-xs font-mono text-left">
                    <div className="flex items-center justify-between text-emerald-400">
                      <span>✔ 1. Ergonometric triangle analysis</span>
                      <span>100%</span>
                    </div>
                    <div className="flex items-center justify-between text-[#D7E2EA]/75">
                      <span>✔ 2. Custom wardrobe carcass spacing</span>
                      <span>98%</span>
                    </div>
                    <div className="flex items-center justify-between text-[#D7E2EA]/40">
                      <span>✔ 3. Lighting & electrical outlets</span>
                      <span>Passed</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[9px] font-mono text-slate-500 text-left border-t border-[#D7E2EA]/5 pt-3">
                Tech Stack: React 18 + Vite + Tailwind CSS + Framer Motion + Vercel
              </div>
            </div>
          </>
        );
      case 'film':
        return (
          <>
            {/* Left Column (2 Stacked) */}
            <div className="col-span-12 md:col-span-5 flex flex-col gap-4">
              <div className="h-[140px] sm:h-[180px] rounded-[30px] sm:rounded-[40px] border border-rose-500/20 bg-rose-950/5 p-4 flex flex-col justify-between overflow-hidden relative">
                <div className="flex justify-between items-center text-rose-400">
                  <span className="text-[10px] font-mono tracking-widest uppercase">Retro Analog Status</span>
                  <Aperture className="w-4 h-4 text-rose-400 animate-pulse" />
                </div>
                <div className="text-left font-mono">
                  <div className="text-xs text-slate-500">ISO 400 | f/2.8 | 1/125s</div>
                  <div className="text-xl sm:text-2xl font-bold text-rose-300 mt-1">PORTRA 400 FILM</div>
                </div>
                <div className="text-[9px] font-mono text-slate-500 text-left">EXPOSURES: 24/36 SHOT</div>
              </div>
              <div className="h-[160px] sm:h-[220px] rounded-[30px] sm:rounded-[40px] border border-[#D7E2EA]/10 bg-black/40 p-5 flex flex-col justify-between overflow-hidden font-mono text-left">
                <span className="text-[9px] text-[#D7E2EA]/30 uppercase tracking-wider">Active Roll Photo Stream</span>
                <div className="text-[10.5px] text-rose-400/80 space-y-1.5 mt-2 overflow-hidden">
                  <div>&gt; Peer connected: User_7a2b</div>
                  <div className="text-[#D7E2EA]/60">&gt; Uploading: raw_frame_24.nef</div>
                  <div>&gt; Filter: Vintage Portra 400 applied</div>
                  <div className="text-emerald-400">&gt; Consensus: Image verified</div>
                  <div className="text-slate-500">&gt; WebSocket: Streaming active</div>
                </div>
              </div>
            </div>
            {/* Right Column (1 Tall) */}
            <div className="col-span-12 md:col-span-7 h-[320px] md:h-auto rounded-[30px] sm:rounded-[40px] border border-[#D7E2EA]/10 bg-gradient-to-br from-[#121316] to-[#0A0B0D] p-6 flex flex-col justify-between overflow-hidden">
              <div className="flex justify-between items-center text-[#D7E2EA]/40">
                <span className="text-[10px] uppercase font-mono tracking-widest">Event Film Roll Dashboard</span>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 font-mono">Developed 86%</span>
              </div>
              <div className="my-auto space-y-4 max-w-sm mx-auto w-full border border-rose-500/25 bg-black/50 p-6 rounded-3xl">
                <div className="text-left font-sans">
                  <div className="text-lg font-bold text-[#D7E2EA]">Join Event Roll</div>
                  <div className="text-xs text-slate-500">Capture memories together in analog style</div>
                </div>
                <div className="space-y-3">
                  <div className="h-10 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between px-3 text-xs text-slate-400 font-mono">
                    <span>ROOM ID</span>
                    <span className="text-rose-400 font-bold tracking-widest">FILM-924</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 h-8 rounded bg-slate-800/80 border border-slate-700 flex items-center justify-center text-[10px] text-slate-300 font-mono">
                      [o] Frame 01
                    </div>
                    <div className="flex-1 h-8 rounded bg-slate-800/80 border border-slate-700 flex items-center justify-center text-[10px] text-slate-300 font-mono">
                      [o] Frame 02
                    </div>
                    <div className="flex-1 h-8 rounded bg-slate-800/80 border border-slate-700 flex items-center justify-center text-[10px] text-slate-300 font-mono">
                      [o] Frame 03
                    </div>
                  </div>
                </div>
                <button className="w-full h-10 rounded-xl bg-rose-600 hover:bg-rose-700 transition-colors text-white font-medium text-xs font-sans">
                  Sync Camera Roll
                </button>
              </div>
              <div className="text-[9px] font-mono text-slate-500 text-left border-t border-[#D7E2EA]/5 pt-3">
                Tech Stack: ES6 JavaScript + HTML5 + Tailwind CSS + WebSockets + Vercel
              </div>
            </div>
          </>
        );
      case 'storage':
        return (
          <>
            {/* Left Column (2 Stacked) */}
            <div className="col-span-12 md:col-span-5 flex flex-col gap-4">
              <div className="h-[140px] sm:h-[180px] rounded-[30px] sm:rounded-[40px] border border-indigo-500/20 bg-indigo-950/5 p-4 flex flex-col justify-between overflow-hidden relative">
                <div className="flex justify-between items-center text-indigo-400">
                  <span className="text-[10px] font-mono tracking-widest uppercase">Secure Ledger Node</span>
                  <Lock className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-left font-mono">
                  <div className="text-xs text-slate-500">CRYPTOGRAPHIC CIPHER</div>
                  <div className="text-xl sm:text-2xl font-bold text-[#D7E2EA] mt-1">AES_256_GCM</div>
                </div>
                <div className="text-[9px] font-mono text-slate-500 text-left">KEY: sha256_f982...</div>
              </div>
              <div className="h-[160px] sm:h-[220px] rounded-[30px] sm:rounded-[40px] border border-[#D7E2EA]/10 bg-black/40 p-5 flex flex-col justify-between overflow-hidden font-mono text-left">
                <span className="text-[9px] text-[#D7E2EA]/30 uppercase tracking-wider">Blockchain Event Ledger</span>
                <div className="text-[10.5px] text-indigo-400/80 space-y-1.5 mt-2 overflow-hidden">
                  <div>&gt; Init Flask blockchain node...</div>
                  <div className="text-[#D7E2EA]/60">&gt; Verifying hash block #0921a</div>
                  <div>&gt; Hash: 0000x82f91ab772...</div>
                  <div className="text-emerald-400">&gt; File uploaded: confidential.pdf</div>
                  <div className="text-slate-500">&gt; Replicated to 5 active nodes</div>
                </div>
              </div>
            </div>
            {/* Right Column (1 Tall) */}
            <div className="col-span-12 md:col-span-7 h-[320px] md:h-auto rounded-[30px] sm:rounded-[40px] border border-[#D7E2EA]/10 bg-gradient-to-br from-[#121316] to-[#0A0B0D] p-6 flex flex-col justify-between overflow-hidden">
              <div className="flex justify-between items-center text-[#D7E2EA]/40">
                <span className="text-[10px] uppercase font-mono tracking-widest">Secure Upload & Retrieval Console</span>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 font-mono">Storage Active</span>
              </div>
              <div className="my-auto space-y-4 text-left font-sans">
                <div className="text-lg font-bold text-[#D7E2EA]">Decrypted Registry</div>
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center bg-black/30 p-2.5 rounded-xl border border-[#D7E2EA]/5 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span>
                      <span className="font-mono">ledger_wallet_key.pem</span>
                    </div>
                    <span className="font-mono text-slate-500">2.1 KB</span>
                  </div>
                  <div className="flex justify-between items-center bg-black/30 p-2.5 rounded-xl border border-[#D7E2EA]/5 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      <span className="font-mono">confidential_report.pdf</span>
                    </div>
                    <span className="font-mono text-slate-500">14.8 MB</span>
                  </div>
                  <div className="flex justify-between items-center bg-black/30 p-2.5 rounded-xl border border-[#D7E2EA]/5 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-zinc-600"></span>
                      <span className="font-mono">identity_backup.key</span>
                    </div>
                    <span className="font-mono text-slate-500">512 B</span>
                  </div>
                </div>
              </div>
              <div className="text-[9px] font-mono text-slate-500 text-left border-t border-[#D7E2EA]/5 pt-3">
                Tech Stack: Python + Flask + Cryptography + Blockchain ledger + HTML5 + CSS3
              </div>
            </div>
          </>
        );
      case 'todo':
        return (
          <>
            {/* Left Column (2 Stacked) */}
            <div className="col-span-12 md:col-span-5 flex flex-col gap-4">
              <div className="h-[140px] sm:h-[180px] rounded-[30px] sm:rounded-[40px] border border-cyan-500/20 bg-cyan-950/5 p-4 flex flex-col justify-between overflow-hidden relative">
                <div className="flex justify-between items-center text-cyan-400">
                  <span className="text-[10px] font-mono tracking-widest uppercase">Task Tracker Stats</span>
                  <ListTodo className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-left font-mono">
                  <div className="text-xs text-slate-500">DAILY COMPLETION RATE</div>
                  <div className="text-2xl sm:text-3xl font-bold text-cyan-300 mt-1">18 / 22 Tasks</div>
                </div>
                <div className="text-[9px] font-mono text-slate-500 text-left">STREAK: 5 DAYS 🔥</div>
              </div>
              <div className="h-[160px] sm:h-[220px] rounded-[30px] sm:rounded-[40px] border border-[#D7E2EA]/10 bg-black/40 p-5 flex flex-col justify-between overflow-hidden font-mono text-left">
                <span className="text-[9px] text-[#D7E2EA]/30 uppercase tracking-wider">LocalStorage Cache Log</span>
                <div className="text-[10.5px] text-cyan-400/80 space-y-1.5 mt-2 overflow-hidden">
                  <div>&gt; Read LocalStorage: 'tasks_v1'</div>
                  <div className="text-[#D7E2EA]/60">&gt; Serialized JSON size: 1.2 KB</div>
                  <div>&gt; Event: task_reordered [idx: 2 -&gt; 0]</div>
                  <div className="text-purple-400">&gt; Event: window.onbeforeunload</div>
                  <div className="text-[#D7E2EA]/40">&gt; State persisted successfully</div>
                </div>
              </div>
            </div>
            {/* Right Column (1 Tall) */}
            <div className="col-span-12 md:col-span-7 h-[320px] md:h-auto rounded-[30px] sm:rounded-[40px] border border-[#D7E2EA]/10 bg-gradient-to-br from-[#121316] to-[#0A0B0D] p-6 flex flex-col justify-between overflow-hidden">
              <div className="flex justify-between items-center text-[#D7E2EA]/40">
                <span className="text-[10px] uppercase font-mono tracking-widest">Personal Planner UI</span>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 font-mono">Clean design</span>
              </div>
              <div className="my-auto text-left font-mono text-[11px] text-slate-400 space-y-2 bg-black/30 p-5 rounded-2xl border border-[#D7E2EA]/5">
                <div className="flex items-center gap-2 text-slate-500 line-through">
                  <span>✔</span>
                  <span>Deploy portfolio website to Vercel</span>
                </div>
                <div className="flex items-center gap-2 text-cyan-300">
                  <span className="animate-pulse">➔</span>
                  <span>Optimize spring physics and card gestures</span>
                </div>
                <div className="flex items-center gap-2 text-[#D7E2EA]/75">
                  <span>☐</span>
                  <span>Review PRs for collaborative board</span>
                </div>
                <div className="flex items-center gap-2 text-[#D7E2EA]/40">
                  <span>☐</span>
                  <span>Set up integration with Webhooks</span>
                </div>
              </div>
              <div className="text-[9px] font-mono text-slate-500 text-left border-t border-[#D7E2EA]/5 pt-3">
                Tech Stack: HTML5 + CSS3 + Vanilla JavaScript + LocalStorage + GitHub Pages
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div
      ref={cardContainerRef}
      className="min-h-[70vh] sm:min-h-[80vh] md:min-h-[85vh] flex items-start justify-center sticky"
      style={{ top: `${topOffset}px` }}
    >
      <motion.div
        style={{ scale }}
        className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-7 md:p-10 flex flex-col justify-between gap-6 sm:gap-8 shadow-2xl relative"
      >
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 w-full border-b border-[#D7E2EA]/10 pb-6 sm:pb-8">
          <div className="flex items-center gap-4">
            <span className="font-black text-[#D7E2EA] text-5xl sm:text-6xl md:text-7xl leading-none">
              {project.num}
            </span>
            <div className="text-left">
              <span className="text-[10px] sm:text-xs uppercase font-mono tracking-widest text-[#D7E2EA]/40 block mb-0.5">
                {project.category}
              </span>
              <h3 className="font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl text-[#D7E2EA] tracking-tight uppercase">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Ghost Action Button */}
          <a
            href={project.link}
            className="w-full sm:w-auto text-center font-medium uppercase tracking-widest text-xs sm:text-sm px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] cursor-pointer hover:bg-[#D7E2EA]/10 transition-colors duration-200 flex items-center justify-center gap-2 active:scale-95"
          >
            {project.buttonText}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Bottom Row: 2-Column Grid */}
        <div className="grid grid-cols-12 gap-4 w-full">
          {renderVisuals()}
        </div>

        {/* Tech Badges Footer */}
        <div className="flex flex-wrap gap-2 w-full mt-4 justify-start">
          {project.tech.map((techItem) => (
            <span
              key={techItem}
              className="text-[9px] sm:text-xs uppercase font-mono px-3 py-1 rounded-full border border-[#D7E2EA]/15 text-[#D7E2EA]/60 bg-[#D7E2EA]/5"
            >
              {techItem}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
