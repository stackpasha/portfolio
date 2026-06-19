import React from 'react';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: 0,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="w-full flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 z-50 relative bg-transparent"
    >
      {/* Brand Logo / Monogram */}
      <a
        href="#"
        className="text-[#D7E2EA] font-bold tracking-tighter text-xl md:text-2xl hover:opacity-80 transition-opacity duration-200"
      >
        SP<span className="text-gray-500">.</span>
      </a>

      {/* Nav Links */}
      <div className="flex gap-4 sm:gap-6 md:gap-8 lg:gap-10">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-base lg:text-[1.2rem] hover:opacity-75 transition-all duration-200 relative group"
          >
            {link.label}
            {/* Subtle interactive underline indicator */}
            <span className="absolute left-0 bottom-[-4px] w-0 h-[1.5px] bg-[#BBCCD7] transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </div>
    </motion.nav>
  );
};
