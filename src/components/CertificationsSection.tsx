import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { Award, Database, CloudLightning } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  desc: string;
  icon: React.ReactNode;
  status?: string;
  glowColor: string;
}

export const CertificationsSection: React.FC = () => {
  const certifications: Certification[] = [
    {
      title: 'IBM AI Fundamentals',
      issuer: 'IBM SkillsBuild',
      desc: 'Foundational concepts of artificial intelligence, machine learning, neural networks, and prompt engineering.',
      icon: <Award className="w-8 h-8 text-cyan-400" />,
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] group-hover:border-cyan-400/40',
    },
    {
      title: 'Youth Skill Building',
      issuer: 'Ethnus & IBM Foundation',
      desc: 'Trained in multiple domains including programming, AI and ML fundamentals.',
      icon: <Database className="w-8 h-8 text-fuchsia-400" />,
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(217,70,239,0.25)] group-hover:border-fuchsia-400/40',
    },
    {
      title: 'AWS Fundamentals',
      issuer: 'Magic Bus Foundation',
      desc: 'Got exposure to cloud computing platforms, core services, security, architecture, pricing, and support models.',
      icon: <CloudLightning className="w-8 h-8 text-amber-400" />,
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] group-hover:border-amber-400/40',
    },
  ];

  return (
    <section
      id="certifications"
      className="bg-[#0C0C0C] py-24 sm:py-32 px-5 sm:px-8 md:px-10 z-20 relative select-none w-full border-t border-[#D7E2EA]/10"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Heading */}
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase text-center text-[10vw] sm:text-[9vw] lg:text-[140px] leading-none mb-16 sm:mb-20">
            Credentials
          </h2>
        </FadeIn>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full mt-8">
          {certifications.map((cert, index) => (
            <FadeIn
              key={cert.title}
              delay={index * 0.15}
              y={30}
              className="flex"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={`group w-full flex flex-col justify-between p-6 sm:p-8 rounded-[30px] border border-[#D7E2EA]/10 bg-white/[0.03] backdrop-blur-md transition-all duration-300 ${cert.glowColor} relative`}
              >
                {/* Background decorative grid/glow */}
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/5 blur-2xl pointer-events-none group-hover:bg-white/10 transition-colors"></div>

                <div className="text-left space-y-4">
                  {/* Icon & Issuer */}
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-white/5 rounded-2xl border border-[#D7E2EA]/5">
                      {cert.icon}
                    </div>
                    {cert.status && (
                      <span className="text-[10px] font-mono uppercase bg-amber-500/10 border border-amber-500/35 text-amber-300 px-3 py-1 rounded-full animate-pulse">
                        {cert.status}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <span className="text-xs uppercase font-mono tracking-widest text-[#D7E2EA]/40">
                      {cert.issuer}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#D7E2EA] tracking-tight uppercase leading-tight">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-[#D7E2EA]/60 leading-relaxed font-light">
                      {cert.desc}
                    </p>
                  </div>
                </div>

                <div className="text-left mt-6 pt-4 border-t border-[#D7E2EA]/5 flex items-center justify-between text-[#D7E2EA]/30">
                  <span className="text-[10px] font-mono tracking-wider">VERIFIED SECURITY</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
