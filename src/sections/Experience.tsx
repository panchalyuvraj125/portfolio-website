import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../components/ui/FadeIn';
import { Briefcase, GraduationCap, Code, Trophy } from 'lucide-react';

const EXPERIENCE = [
  {
    type: "education",
    title: "Bachelor of Technology in Computer Science & Engineering",
    org: "SVKM's Shri Bhagubhai Mafatlal Polytechnic and College of Engineering",
    date: "Expected Graduation: 2029",
    desc: "Specializing in Artificial Intelligence & Machine Learning. Core focus on intelligent systems, neural networks, and modern software engineering practices.",
    icon: <GraduationCap className="w-6 h-6 text-white" />
  },
  {
    type: "experience",
    title: "College Projects & Development",
    org: "Academic & Personal",
    date: "Present",
    desc: "Building full-stack web applications, AI models, and software solutions using React, Node.js, and Python. Exploring LLM integrations and agentic workflows.",
    icon: <Code className="w-6 h-6 text-white" />
  },
  {
    type: "experience",
    title: "Open Source Contributions",
    org: "GitHub",
    date: "Ongoing",
    desc: "Contributing to various open-source repositories, learning collaborative development, version control, and best coding practices.",
    icon: <Briefcase className="w-6 h-6 text-white" />
  },
  {
    type: "achievement",
    title: "Hackathons & Competitions",
    org: "Various",
    date: "Continuous",
    desc: "Participating in competitive programming, AI challenges, and hackathons to solve real-world problems under pressure.",
    icon: <Trophy className="w-6 h-6 text-white" />
  }
];

export function Experience() {
  return (
    <section id="experience" className="w-full bg-[#0C0C0C] py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-10 relative">
      <div className="container mx-auto max-w-4xl">
        <FadeIn y={40} className="w-full mb-20 text-center">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(2.5rem,8vw,100px)]">
            Experience & Education
          </h2>
        </FadeIn>

        <div className="relative border-l border-white/10 ml-6 md:ml-0 md:border-none">
          {/* Central Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

          {EXPERIENCE.map((item, idx) => (
            <FadeIn key={idx} delay={idx * 0.15}>
              <div className={`relative flex flex-col md:flex-row gap-8 mb-16 items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Node */}
                <div className="absolute left-[-40px] md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#18011F] to-[#7621B0] border-4 border-[#0C0C0C] z-10 shadow-[0_0_15px_rgba(181,1,167,0.5)]">
                  {item.icon}
                </div>

                {/* Content Card */}
                <div className="w-full md:w-1/2 p-6 sm:p-8 bg-[#111] border border-white/5 rounded-3xl hover:bg-[#151515] hover:border-white/10 transition-colors">
                  <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-[#D7E2EA]/60 uppercase tracking-wider mb-4">
                    {item.date}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <h4 className="text-sm sm:text-base font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#646973] to-[#BBCCD7] uppercase tracking-wide mb-4">
                    {item.org}
                  </h4>
                  <p className="text-[#D7E2EA]/70 text-sm sm:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
