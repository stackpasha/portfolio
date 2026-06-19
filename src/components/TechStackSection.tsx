import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from './FadeIn';

interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'cloud' | 'tool' | 'language';
  glowColor: string;
}

export const TechStackSection: React.FC = () => {
  const skills: Skill[] = [
    { name: 'React', category: 'frontend', glowColor: 'hover:shadow-[0_0_20px_rgba(97,218,251,0.25)] hover:border-[#61DAFB]' },
    { name: 'TypeScript', category: 'frontend', glowColor: 'hover:shadow-[0_0_20px_rgba(49,120,198,0.25)] hover:border-[#3178C6]' },
    { name: 'JavaScript', category: 'frontend', glowColor: 'hover:shadow-[0_0_20px_rgba(247,223,30,0.25)] hover:border-[#F7DF1E]' },
    { name: 'HTML', category: 'frontend', glowColor: 'hover:shadow-[0_0_20px_rgba(227,79,38,0.25)] hover:border-[#E34F26]' },
    { name: 'CSS', category: 'frontend', glowColor: 'hover:shadow-[0_0_20px_rgba(21,114,182,0.25)] hover:border-[#1572B6]' },
    { name: 'Node.js', category: 'backend', glowColor: 'hover:shadow-[0_0_20px_rgba(51,153,51,0.25)] hover:border-[#339933]' },
    { name: 'REST APIs', category: 'backend', glowColor: 'hover:shadow-[0_0_20px_rgba(224,57,47,0.25)] hover:border-[#E0392F]' },
    { name: 'SQL', category: 'backend', glowColor: 'hover:shadow-[0_0_20px_rgba(0,117,143,0.25)] hover:border-[#00758F]' },
    { name: 'AWS', category: 'cloud', glowColor: 'hover:shadow-[0_0_20px_rgba(255,153,0,0.25)] hover:border-[#FF9900]' },
    { name: 'Java', category: 'language', glowColor: 'hover:shadow-[0_0_20px_rgba(83,130,161,0.25)] hover:border-[#5382A1]' },
    { name: 'C++', category: 'language', glowColor: 'hover:shadow-[0_0_20px_rgba(0,89,156,0.25)] hover:border-[#00599C]' },
    { name: 'Git', category: 'tool', glowColor: 'hover:shadow-[0_0_20px_rgba(240,80,50,0.25)] hover:border-[#F05032]' },
    { name: 'GitHub', category: 'tool', glowColor: 'hover:shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:border-white' },
  ];

  return (
    <section 
      id="tech-stack" 
      className="bg-[#0C0C0C] py-20 px-5 sm:px-8 md:px-10 z-20 relative select-none w-full border-t border-[#D7E2EA]/10 overflow-hidden"
    >
      {/* Absolute design accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-cyan-900/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-fuchsia-900/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto w-full text-center relative z-10">
        {/* Heading */}
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase text-[10vw] sm:text-[9vw] lg:text-[140px] leading-none mb-10 sm:mb-14">
            Tech Stack
          </h2>
        </FadeIn>

        {/* Skill Cloud Wrapper */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-8 max-w-3xl mx-auto">
          {skills.map((skill, index) => {
            // Apply slight random floating variations using static seeds based on index
            const floatDuration = 3 + (index % 3) * 0.8;
            const floatDelay = (index % 4) * 0.4;
            const yMovement = 4 + (index % 3) * 2;
            const xMovement = 3 + (index % 2) * 2;

            return (
              <FadeIn 
                key={skill.name} 
                delay={index * 0.05} 
                y={20}
                className="inline-block"
              >
                <motion.div
                  animate={{
                    y: [0, -yMovement, 0],
                    x: [0, xMovement, 0],
                  }}
                  transition={{
                    duration: floatDuration,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                    delay: floatDelay,
                  }}
                  whileHover={{ 
                    scale: 1.12, 
                    y: -10,
                    transition: { duration: 0.2, ease: 'easeOut' }
                  }}
                  className={`px-6 py-3.5 sm:px-8 sm:py-4 rounded-3xl border border-[#D7E2EA]/10 bg-white/[0.02] backdrop-blur-sm text-[#D7E2EA] font-mono text-sm sm:text-base md:text-lg cursor-pointer transition-all duration-300 font-medium ${skill.glowColor}`}
                >
                  <span className="text-gray-500 mr-1.5 font-sans">#</span>
                  {skill.name}
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};
