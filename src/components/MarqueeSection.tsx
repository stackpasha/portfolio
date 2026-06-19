import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Terminal, ShieldCheck, Database, Layout, 
  GitBranch, Code2, Activity, Server, ArrowRightLeft 
} from 'lucide-react';

interface CardProps {
  type: string;
}

const MarqueeCard: React.FC<CardProps> = ({ type }) => {
  const renderCardContent = () => {
    switch (type) {
      case 'portfolio':
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#121318] to-[#1C1E24] p-5 flex flex-col justify-between border border-[#D7E2EA]/10">
            <div className="flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60"></span>
              </div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#D7E2EA]/40">portfolio.dev</span>
            </div>
            <div className="my-auto text-left space-y-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 font-mono">React + TS</span>
              <h4 className="text-xl font-bold tracking-tight text-[#D7E2EA]">Shoaib Pasha Portfolio</h4>
              <p className="text-xs text-[#D7E2EA]/50">Awwwards-level interactive design with motion rules.</p>
            </div>
            <div className="flex justify-between items-center text-[#D7E2EA]/30">
              <Layout className="w-5 h-5" />
              <span className="text-[9px] font-mono">v2.0.26</span>
            </div>
          </div>
        );
      case 'rfid':
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#0c1c16] to-[#102a20] p-5 flex flex-col justify-between border border-emerald-500/10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-semibold">Active Priority</span>
              <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            </div>
            <div className="my-auto text-left space-y-2">
              <h4 className="text-lg font-bold tracking-tight text-[#D7E2EA] font-sans">RFID Traffic Clearance</h4>
              <div className="flex gap-2">
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/40 text-emerald-300 font-mono">RFID Reader</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/40 text-emerald-300 font-mono">IoT Node</span>
              </div>
              <p className="text-xs text-[#D7E2EA]/60">Automated prioritization clearance for emergency vehicles.</p>
            </div>
            <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-400 w-3/4 rounded-full animate-pulse"></div>
            </div>
          </div>
        );
      case 'aws':
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#1b1207] to-[#30200d] p-5 flex flex-col justify-between border border-[#FF9900]/10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#FF9900]">AWS Cloud Architecture</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF9900] animate-ping"></span>
            </div>
            <div className="my-auto text-left space-y-3 font-mono">
              <div className="border border-dashed border-[#FF9900]/30 rounded p-2 bg-black/30">
                <div className="text-[10px] text-[#FF9900]/80">VPC Class B (10.0.0.0/16)</div>
                <div className="flex justify-between mt-1 text-[9px] text-[#D7E2EA]/60">
                  <span>EC2 Instances</span>
                  <span className="text-[#FF9900]">Running (3)</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center text-[#D7E2EA]/30">
              <Database className="w-5 h-5 text-[#FF9900]/70" />
              <span className="text-[9px] font-mono">Multi-AZ RDS Active</span>
            </div>
          </div>
        );
      case 'auth':
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#111c2a] to-[#0a1523] p-5 flex flex-col justify-between border border-blue-500/10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-blue-400">AWS IAM Security</span>
              <ShieldCheck className="w-5 h-5 text-blue-400" />
            </div>
            <div className="my-auto text-left">
              <div className="text-xs text-[#D7E2EA]/50 font-mono mb-1">USER AUTH SYSTEM</div>
              <h4 className="text-lg font-bold tracking-tight text-[#D7E2EA]">Employee Authentication</h4>
              <p className="text-xs text-[#D7E2EA]/60 mt-1">Multi-factor tokens & secure database queries.</p>
            </div>
            <div className="text-[9px] font-mono text-blue-300 bg-blue-950/40 p-1.5 rounded border border-blue-900/30">
              Token hash: f47bc8a9b2... verified
            </div>
          </div>
        );
      case 'gym':
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#180a1d] to-[#24112c] p-5 flex flex-col justify-between border border-fuchsia-500/10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-fuchsia-400">Gym Management App</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-fuchsia-500/20 text-fuchsia-300">Live Client</span>
            </div>
            <div className="my-auto text-left space-y-1">
              <h4 className="text-xl font-bold tracking-tight text-[#D7E2EA]">PulseFitness DBMS</h4>
              <p className="text-xs text-[#D7E2EA]/60">Membership registration, workout stats, billing flows.</p>
            </div>
            <div className="flex gap-1.5 items-end h-8">
              <div className="w-full bg-fuchsia-600/30 h-4 rounded-sm"></div>
              <div className="w-full bg-fuchsia-600/50 h-6 rounded-sm"></div>
              <div className="w-full bg-fuchsia-600 h-8 rounded-sm"></div>
              <div className="w-full bg-fuchsia-600/40 h-5 rounded-sm"></div>
              <div className="w-full bg-fuchsia-600/70 h-7 rounded-sm"></div>
            </div>
          </div>
        );
      case 'react':
        return (
          <div className="w-full h-full bg-[#121315] p-5 flex flex-col justify-between border border-cyan-500/10 font-mono text-left">
            <div className="flex items-center justify-between border-b border-[#D7E2EA]/10 pb-2">
              <span className="text-[10px] text-cyan-400">useScrollPhysics.ts</span>
              <Code2 className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-[10.5px] leading-tight my-auto text-slate-400 space-y-1">
              <div><span className="text-purple-400">const</span> <span className="text-blue-400">scrollProgress</span> = <span className="text-yellow-400">useScroll</span>()</div>
              <div><span className="text-purple-400">const</span> <span className="text-blue-400">xOffset</span> = <span className="text-yellow-400">useTransform</span>(</div>
              <div className="pl-4"><span className="text-blue-400">scrollProgress</span>,</div>
              <div className="pl-4">[<span className="text-orange-400">0</span>, <span className="text-orange-400">1</span>],</div>
              <div className="pl-4">[-<span className="text-orange-400">200</span>, <span className="text-orange-400">200</span>]</div>
              <div>)</div>
            </div>
            <span className="text-[9px] text-cyan-500/40">Framer Motion Hardware Acceleration Enabled</span>
          </div>
        );
      case 'cloud':
        return (
          <div className="w-full h-full bg-[#101114] p-5 flex flex-col justify-between border border-[#D7E2EA]/10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-indigo-400">Datacenter Stacks</span>
              <Server className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="space-y-2 my-auto">
              <div className="flex items-center gap-3 bg-black/40 p-1.5 rounded border border-indigo-950/40">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[11px] font-mono text-slate-300">AWS-EC2-US-EAST-1</span>
              </div>
              <div className="flex items-center gap-3 bg-black/40 p-1.5 rounded border border-indigo-950/40">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[11px] font-mono text-slate-300">RDS-POSTGRES-MAIN</span>
              </div>
            </div>
            <div className="text-[9px] font-mono text-indigo-400/50 text-right">99.99% SLA Guaranteed</div>
          </div>
        );
      case 'github':
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#0e0f11] to-[#1c1e22] p-4 flex flex-col justify-between border border-[#D7E2EA]/10">
            <div className="flex justify-between items-center text-[#D7E2EA]/50">
              <span className="text-[10px] font-mono">github.com/its-shub1</span>
              <GitBranch className="w-4 h-4" />
            </div>
            {/* Grid for Contributions */}
            <div className="my-auto">
              <div className="text-[10px] text-left text-slate-500 font-mono mb-1.5">342 Contributions this year</div>
              <div className="grid grid-cols-12 gap-1 w-full">
                {Array.from({ length: 36 }).map((_, idx) => {
                  const levels = ['bg-zinc-800', 'bg-emerald-900', 'bg-emerald-700', 'bg-emerald-500', 'bg-emerald-400'];
                  const level = levels[Math.floor(Math.random() * levels.length)];
                  return <div key={idx} className={`aspect-square w-full rounded-sm ${level}`}></div>;
                })}
              </div>
            </div>
            <div className="text-[9px] font-mono text-emerald-400/60 text-left">Commit status: Master pipeline passing</div>
          </div>
        );
      case 'code':
        return (
          <div className="w-full h-full bg-[#0E1012] p-5 flex flex-col justify-between border border-amber-500/10 font-mono text-left">
            <div className="flex items-center justify-between border-b border-[#D7E2EA]/10 pb-2">
              <span className="text-[10px] text-amber-400">authController.js</span>
              <Terminal className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-[10.5px] leading-tight my-auto text-slate-400 space-y-1">
              <div><span className="text-purple-400">export const</span> <span className="text-blue-400">loginUser</span> = <span className="text-purple-400">async</span> (req, res) =&gt; &#123;</div>
              <div className="pl-4"><span className="text-purple-400">const</span> &#123; email, password &#125; = req.body;</div>
              <div className="pl-4"><span className="text-purple-400">const</span> user = <span className="text-purple-400">await</span> User.<span className="text-yellow-400">findOne</span>(&#123; email &#125;);</div>
              <div className="pl-4"><span className="text-purple-400">if</span> (!user) <span className="text-purple-400">throw new</span> <span className="text-red-400">AuthError</span>();</div>
              <div>&#125;</div>
            </div>
            <span className="text-[9px] text-amber-500/40">Secure salted PBKDF2 cryptography layer</span>
          </div>
        );
      case 'api':
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#1c1214] to-[#2d1b1d] p-5 flex flex-col justify-between border border-rose-500/10">
            <div className="flex justify-between items-center text-rose-400">
              <span className="text-[10px] font-mono">REST API Gateway</span>
              <ArrowRightLeft className="w-4 h-4 text-rose-400" />
            </div>
            <div className="my-auto space-y-2 text-left font-mono">
              <div className="flex items-center justify-between text-xs bg-black/30 p-1 rounded border border-rose-950/40">
                <span className="text-emerald-400 font-bold">GET</span>
                <span className="text-slate-300">/api/v1/projects</span>
                <span className="text-slate-500">200 OK</span>
              </div>
              <div className="flex items-center justify-between text-xs bg-black/30 p-1 rounded border border-rose-950/40">
                <span className="text-blue-400 font-bold">POST</span>
                <span className="text-slate-300">/api/v1/auth/login</span>
                <span className="text-slate-500">201</span>
              </div>
            </div>
            <span className="text-[9px] font-mono text-rose-400/40">Cross-Origin Resource Sharing (CORS) Active</span>
          </div>
        );
      default:
        return <div className="w-full h-full bg-[#121318]"></div>;
    }
  };

  return (
    <div className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl relative select-none">
      {renderCardContent()}
    </div>
  );
};

export const MarqueeSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Connect to scroll positions
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Dual-row scroll reactive transformations
  const xRow1 = useTransform(scrollYProgress, [0, 1], [-250, 250]);
  const xRow2 = useTransform(scrollYProgress, [0, 1], [250, -250]);

  // Card types for first row (tripled for seamless looping feel)
  const row1Types = ['portfolio', 'rfid', 'aws', 'auth', 'react', 'portfolio', 'rfid', 'aws', 'auth', 'react', 'portfolio', 'rfid', 'aws', 'auth', 'react'];
  
  // Card types for second row (tripled for seamless looping feel)
  const row2Types = ['gym', 'cloud', 'github', 'code', 'api', 'gym', 'cloud', 'github', 'code', 'api', 'gym', 'cloud', 'github', 'code', 'api'];

  return (
    <section 
      ref={containerRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden w-full relative z-20 flex flex-col gap-3.5"
    >
      {/* Row 1: moves RIGHT on scroll */}
      <div className="w-full flex">
        <motion.div 
          style={{ x: xRow1 }}
          className="flex gap-3.5 marquee-container"
        >
          {row1Types.map((type, idx) => (
            <MarqueeCard key={`r1-${idx}`} type={type} />
          ))}
        </motion.div>
      </div>

      {/* Row 2: moves LEFT on scroll */}
      <div className="w-full flex">
        <motion.div 
          style={{ x: xRow2 }}
          className="flex gap-3.5 marquee-container"
        >
          {row2Types.map((type, idx) => (
            <MarqueeCard key={`r2-${idx}`} type={type} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
