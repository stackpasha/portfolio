import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { TechStackSection } from './components/TechStackSection';
import { ContactSection } from './components/ContactSection';

const App: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-sans overflow-x-clip relative selection:bg-[#BBCCD7] selection:text-[#0C0C0C]">
      {/* Fixed border or subtle visual grid overlays can be added if needed, matching premium designs */}
      <div className="fixed inset-0 border-[6px] sm:border-[8px] md:border-[12px] border-[#0C0C0C] z-50 pointer-events-none"></div>

      {/* Main Page Layout Wrapper */}
      <div className="w-full flex flex-col items-center">
        {/* Navbar */}
        <Navbar />

        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Marquee Section */}
        <MarqueeSection />

        {/* 3. About Section */}
        <AboutSection />

        {/* 4. Skills & Services Section */}
        <ServicesSection />

        {/* 5. Featured Projects Section */}
        <ProjectsSection />

        {/* 6. Certifications Section */}
        <CertificationsSection />

        {/* 7. Tech Stack Section */}
        <TechStackSection />

        {/* 8. Contact Section */}
        <ContactSection />
      </div>
    </div>
  );
};

export default App;
