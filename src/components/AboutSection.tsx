import React from 'react';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';

export const AboutSection: React.FC = () => {
  const bioText = "I'm Shoaib Pasha, a final-year Information Science and Engineering student with a strong passion for software development, cloud computing, and modern web technologies. I enjoy transforming ideas into real-world digital products through clean code, scalable architectures, and intuitive user experiences. My journey has taken me from building full-stack web applications to developing an RFID-based intelligent traffic clearance system designed to improve emergency response efficiency. I continuously explore emerging technologies, strengthen my problem-solving abilities, and strive to build solutions that create meaningful impact. My long-term goal is to become a software engineer who develops products used by millions of people around the world.";

  return (
    <section 
      id="about" 
      className="min-h-screen w-full flex flex-col justify-center items-center relative px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C] select-none"
    >
      {/* Absolute floating 3D elements in corners */}
      {/* Top-Left: Moon icon */}
      <FadeIn 
        delay={0.1} 
        x={-80} 
        y={0} 
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 pointer-events-none"
      >
        <img 
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" 
          alt="3D Moon"
          className="w-[90px] sm:w-[140px] md:w-[190px] lg:w-[210px] opacity-75 hover:opacity-100 transition-opacity duration-300 pointer-events-auto"
        />
      </FadeIn>

      {/* Bottom-Left: 3D object */}
      <FadeIn 
        delay={0.25} 
        x={-80} 
        y={0} 
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 pointer-events-none"
      >
        <img 
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" 
          alt="3D Torus Shape"
          className="w-[80px] sm:w-[120px] md:w-[160px] lg:w-[180px] opacity-70 hover:opacity-100 transition-opacity duration-300 pointer-events-auto"
        />
      </FadeIn>

      {/* Top-Right: Lego icon */}
      <FadeIn 
        delay={0.15} 
        x={80} 
        y={0} 
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 pointer-events-none"
      >
        <img 
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" 
          alt="3D Lego Block"
          className="w-[90px] sm:w-[140px] md:w-[190px] lg:w-[210px] opacity-75 hover:opacity-100 transition-opacity duration-300 pointer-events-auto"
        />
      </FadeIn>

      {/* Bottom-Right: 3D group */}
      <FadeIn 
        delay={0.3} 
        x={80} 
        y={0} 
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 pointer-events-none"
      >
        <img 
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" 
          alt="3D Sphere Set"
          className="w-[100px] sm:w-[140px] md:w-[190px] lg:w-[220px] opacity-70 hover:opacity-100 transition-opacity duration-300 pointer-events-auto"
        />
      </FadeIn>

      {/* Centered Contents */}
      <div className="flex flex-col items-center max-w-4xl text-center z-20 relative w-full">
        {/* About Me Heading */}
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[10vw] sm:text-[9vw] lg:text-[140px] mb-8 sm:mb-12 md:mb-14 select-none">
            About Me
          </h2>
        </FadeIn>

        {/* Character Scroll Reveal Paragraph */}
        <div className="w-full flex justify-center mb-16 sm:mb-20 md:mb-24 px-4 sm:px-8">
          <AnimatedText 
            text={bioText} 
            className="text-[#D7E2EA] font-medium text-center leading-relaxed text-base sm:text-lg md:text-xl lg:text-[1.35rem] max-w-[620px] justify-center"
          />
        </div>

        {/* Contact Me CTA Button */}
        <FadeIn delay={0.4} y={30}>
          <a
            href="#contact"
            className="inline-block text-center font-medium uppercase tracking-widest text-xs sm:text-sm md:text-base px-8 py-3.5 sm:px-10 sm:py-4 md:px-12 rounded-full text-white cursor-pointer transition-all duration-300 relative overflow-hidden border-2 border-white/20 active:scale-95 shadow-[0_0_30px_rgba(182,0,168,0.2)]"
            style={{
              background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
            }}
          >
            Contact Me
          </a>
        </FadeIn>
      </div>
    </section>
  );
};
