import React from 'react';
import { FadeIn } from './FadeIn';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';

export const ContactSection: React.FC = () => {
  // Custom LinkedIn Icon SVG
  const LinkedInIcon = () => (
    <svg className="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );

  // Custom GitHub Icon SVG
  const GitHubIcon = () => (
    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );

  const contactDetails = [
    {
      label: 'Email',
      value: 'shoaibpasha.dev@gmail.com',
      href: 'mailto:shoaibpasha.dev@gmail.com',
      icon: <Mail className="w-5 h-5 text-purple-400" />,
    },
    {
      label: 'Phone',
      value: '+91 9110280442',
      href: 'tel:+919110280442',
      icon: <Phone className="w-5 h-5 text-cyan-400" />,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/shoaibpasha',
      href: 'https://linkedin.com/in/shoaibpasha',
      icon: <LinkedInIcon />,
    },
    {
      label: 'GitHub',
      value: 'github.com/stackpasha',
      href: 'https://github.com/stackpasha',
      icon: <GitHubIcon />,
    },
  ];

  return (
    <footer
      id="contact"
      className="bg-[#0C0C0C] pt-24 pb-12 px-6 md:px-10 z-20 relative w-full border-t border-[#D7E2EA]/10 select-none overflow-hidden"
    >
      {/* Background glowing gradient circle */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-gradient-to-t from-purple-900/10 via-cyan-900/5 to-transparent blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto w-full flex flex-col items-center">
        {/* Contact Heading */}
        <FadeIn delay={0} y={40} className="text-center space-y-4">
          <h2 className="hero-heading font-black uppercase tracking-tight text-[8vw] sm:text-[7vw] lg:text-[100px] leading-none mb-6">
            Let's Build Something Great
          </h2>
          <p className="text-[#D7E2EA]/60 font-light text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Open to software engineering opportunities, internships, collaborations, and innovative projects.
          </p>
        </FadeIn>

        {/* Large Animated Get In Touch CTA */}
        <FadeIn delay={0.25} y={30} className="mt-12 mb-16 sm:mb-20">
          <a
            href="mailto:shoaibpasha.dev@gmail.com"
            className="group flex items-center justify-center gap-4 text-center font-bold uppercase tracking-widest text-lg sm:text-xl md:text-2xl px-12 py-5 sm:px-16 sm:py-6 md:px-20 rounded-full text-white cursor-pointer transition-all duration-300 relative overflow-hidden border-2 border-white/20 active:scale-95 shadow-[0_0_50px_rgba(182,0,168,0.3)]"
            style={{
              background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              boxShadow: '0px 6px 6px rgba(181, 1, 167, 0.25), 4px 4px 16px #7721B1 inset',
            }}
          >
            Get In Touch
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </a>
        </FadeIn>

        {/* Contact Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full pt-12 border-t border-[#D7E2EA]/10">
          {contactDetails.map((detail, index) => (
            <FadeIn
              key={detail.label}
              delay={index * 0.1}
              y={20}
              className="flex"
            >
              <a
                href={detail.href}
                target={detail.label !== 'Phone' && detail.label !== 'Email' ? '_blank' : undefined}
                rel={detail.label !== 'Phone' && detail.label !== 'Email' ? 'noopener noreferrer' : undefined}
                className="w-full flex items-center gap-3.5 p-4 rounded-2xl border border-[#D7E2EA]/5 bg-white/[0.01] hover:bg-white/[0.04] hover:border-[#D7E2EA]/15 transition-all duration-200 group text-left"
              >
                <div className="p-2.5 bg-white/5 rounded-xl border border-[#D7E2EA]/5 group-hover:scale-110 transition-transform duration-200">
                  {detail.icon}
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider block mb-0.5">
                    {detail.label}
                  </span>
                  <span className="text-xs sm:text-sm text-[#D7E2EA] font-mono tracking-tight block truncate group-hover:text-white transition-colors">
                    {detail.value}
                  </span>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>

        {/* Footer Monogram and Copyright */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 mt-16 sm:mt-24 pt-8 border-t border-[#D7E2EA]/5 text-[#D7E2EA]/30 text-xs font-mono">
          <span>© {new Date().getFullYear()} Shoaib Pasha. All Rights Reserved.</span>
          <span className="tracking-widest hover:text-[#D7E2EA]/60 transition-colors cursor-pointer">
            SHOAIB PASHA — PORTFOLIO V3.0
          </span>
        </div>
      </div>
    </footer>
  );
};
