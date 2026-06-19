import React from 'react';
import { FadeIn } from './FadeIn';

interface ServiceItem {
  num: string;
  title: string;
  desc: string;
}

export const ServicesSection: React.FC = () => {
  const services: ServiceItem[] = [
    {
      num: '01',
      title: 'Full Stack Development',
      desc: 'Building modern web applications using React, JavaScript, Node.js, HTML, CSS, REST APIs, and responsive design principles.',
    },
    {
      num: '02',
      title: 'Cloud Computing',
      desc: 'Working with AWS services including EC2, VPC, RDS, IAM, and cloud infrastructure deployment.',
    },
    {
      num: '03',
      title: 'Backend Engineering',
      desc: 'Developing scalable backend systems, authentication workflows, APIs, and database integrations.',
    },
    {
      num: '04',
      title: 'Frontend Engineering',
      desc: 'Designing user-centric interfaces focused on performance, usability, responsiveness, and accessibility.',
    },
    {
      num: '05',
      title: 'Problem Solving & DSA',
      desc: 'Applying algorithms, data structures, and logical thinking to solve complex engineering challenges efficiently.',
    },
  ];

  return (
    <section 
      id="skills" 
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-20 relative select-none"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Heading */}
        <FadeIn delay={0} y={40}>
          <h2 className="font-black uppercase text-center text-[#0C0C0C] text-[10vw] sm:text-[9vw] lg:text-[140px] leading-none mb-16 sm:mb-20 md:mb-28">
            Services
          </h2>
        </FadeIn>

        {/* Services List */}
        <div className="flex flex-col border-t border-[#0C0C0C]/15">
          {services.map((service, index) => (
            <FadeIn 
              key={service.num} 
              delay={index * 0.1} 
              y={30}
              className="group border-b border-[#0C0C0C]/15 py-8 sm:py-10 md:py-12 transition-colors duration-300 hover:bg-[#0C0C0C]/5"
            >
              <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-12 px-2">
                {/* Left side: Number */}
                <div className="font-black text-[#0C0C0C] text-[12vw] sm:text-[10vw] md:text-[100px] lg:text-[120px] leading-none tracking-tighter opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                  {service.num}
                </div>

                {/* Right side: Title & Description */}
                <div className="flex-grow text-left max-w-2xl flex flex-col justify-center">
                  <h3 className="font-semibold uppercase text-lg sm:text-xl md:text-2xl lg:text-[1.8rem] mb-2 text-[#0C0C0C] tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                    {service.title}
                  </h3>
                  <p className="font-light text-sm sm:text-base md:text-lg text-[#0C0C0C]/60 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
