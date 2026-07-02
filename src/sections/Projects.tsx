import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../components/ui/Button';

const PROJECTS = [
  {
    num: "01",
    category: "Web Application",
    name: "TryCatch75",
    link: "https://github.com/panchalyuvraj125/TryCatch75",
    image: "/trycatch_mockup.png",
    features: [
      "Cyberpunk Attendance Tracker & Smart Bunk Planner",
      "Interactive Timetable & Logbook History",
      "Daily Briefings & Shareable Schedules"
    ]
  },
  {
    num: "02",
    category: "Productivity Application",
    name: "VoxRemind ProMax",
    link: "https://github.com/panchalyuvraj125/VoxReminder",
    image: "/voxremind_mockup.png",
    features: [
      "Bilingual NLP Engine (English & Hindi)",
      "Deep Work Zen Environment & Pomodoro",
      "Day Architect Visual Timeline",
      "100% Local-First Architecture"
    ]
  },
  {
    num: "03",
    category: "Machine Learning",
    name: "Coming Soon",
  }
];

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section 
      id="projects" 
      ref={containerRef}
      className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-30 pt-24 md:pt-32 pb-32"
    >
      <div className="container mx-auto px-5 sm:px-8 md:px-10">
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)] mb-20">
          Projects
        </h2>

        <div className="relative mt-20" style={{ height: `${PROJECTS.length * 100}vh` }}>
          {PROJECTS.map((project, idx) => {
            const targetScale = 1 - (PROJECTS.length - 1 - idx) * 0.03;
            const rangeStart = idx / PROJECTS.length;
            const rangeEnd = (idx + 1) / PROJECTS.length;
            
            const scale = useTransform(
              scrollYProgress,
              [rangeStart, rangeEnd],
              [1, targetScale]
            );

            return (
              <motion.div
                key={project.num}
                className="sticky top-24 md:top-32 h-[85vh] w-full flex items-center justify-center origin-top"
                style={{
                  top: `calc(6rem + ${idx * 28}px)`, // Stacking offset
                  scale,
                }}
              >
                <div className="w-full h-full max-h-[800px] max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-[#D7E2EA]/20 bg-[#0C0C0C] p-6 sm:p-8 md:p-10 flex flex-col shadow-2xl shadow-black/50">
                  
                  {/* Top Row */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8 md:mb-12">
                    <div className="flex items-center gap-6 md:gap-10">
                      <span className="text-white font-black text-5xl sm:text-7xl md:text-8xl leading-none">
                        {project.num}
                      </span>
                      <div>
                        <p className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm font-medium mb-1">
                          {project.category}
                        </p>
                        <h3 className="text-white font-black uppercase tracking-wide text-2xl sm:text-3xl md:text-4xl">
                          {project.name}
                        </h3>
                      </div>
                    </div>
                    {project.link ? (
                      <Button href={project.link} target="_blank" variant="ghost" className="whitespace-nowrap">
                        Live Project
                      </Button>
                    ) : (
                      <Button variant="ghost" className="whitespace-nowrap opacity-50 cursor-not-allowed">
                        Live Project
                      </Button>
                    )}
                  </div>

                  {/* Bottom Row - Dynamic Content */}
                  <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-6 min-h-0">
                    <div className="md:col-span-2 flex flex-col gap-4 sm:gap-6 justify-center">
                      {project.features ? (
                        <div className="w-full flex-1 bg-[#111111] border border-white/5 rounded-[30px] sm:rounded-[40px] p-6 sm:p-8 flex flex-col justify-center gap-4 group hover:border-white/10 transition-colors">
                          <h4 className="text-white font-black uppercase tracking-widest text-xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#646973] to-[#BBCCD7]">Key Features</h4>
                          <ul className="flex flex-col gap-4">
                            {project.features.map((feature, i) => (
                              <li key={i} className="text-[#D7E2EA]/80 font-medium text-sm md:text-base flex items-start gap-3">
                                <span className="text-[#BBCCD7] mt-[2px] opacity-70 group-hover:opacity-100 transition-opacity">✦</span>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <>
                          <div className="w-full flex-1 bg-[#111111] border border-white/5 rounded-[30px] sm:rounded-[40px] flex items-center justify-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]" />
                            <span className="relative z-10 text-white/20 font-black uppercase tracking-widest text-xl">Coming Soon</span>
                          </div>
                          <div className="w-full h-[40%] bg-[#111111] border border-white/5 rounded-[30px] sm:rounded-[40px] flex items-center justify-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-tl from-[#1a1a1a] to-[#0a0a0a]" />
                            <span className="relative z-10 text-white/20 font-black uppercase tracking-widest text-xl">Coming Soon</span>
                          </div>
                        </>
                      )}
                    </div>
                    
                    <div className="md:col-span-3 w-full h-full bg-[#111111] border border-white/5 rounded-[30px] sm:rounded-[40px] flex items-center justify-center relative overflow-hidden group">
                      {project.image ? (
                        <img src={project.image} alt={project.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 rounded-[30px] sm:rounded-[40px]" />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-tr from-[#1a1a1a] to-[#0a0a0a]" />
                          <span className="relative z-10 text-white/20 font-black uppercase tracking-widest text-3xl">Coming Soon</span>
                        </>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
