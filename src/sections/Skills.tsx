import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../components/ui/FadeIn';

const SKILLS = [
  {
    category: "Programming",
    items: ["C", "C++", "Python", "SQL"]
  },
  {
    category: "Artificial Intelligence",
    items: ["TensorFlow", "PyTorch", "Ollama", "OpenAI API", "Gemini API"]
  },
  {
    category: "Frontend",
    items: ["HTML", "CSS", "Tailwind CSS", "React", "Next.js"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Django", "Flask"]
  },
  {
    category: "Database",
    items: ["MySQL", "PostgreSQL", "Firebase"]
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Figma", "Antigravity"]
  },
  {
    category: "Cloud",
    items: ["AWS", "Google Cloud"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="w-full px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 bg-[#0C0C0C]">
      <div className="container mx-auto">
        <FadeIn y={40} className="w-full mb-16 sm:mb-20">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,10vw,140px)]">
            Skills
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SKILLS.map((skillGroup, idx) => (
            <FadeIn 
              key={skillGroup.category} 
              delay={idx * 0.1}
              className="bg-[#111111] border border-white/5 rounded-3xl p-8 hover:bg-[#151515] hover:border-white/10 transition-all duration-300 group"
            >
              <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wider group-hover:text-[#D7E2EA] transition-colors">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map(item => (
                  <span 
                    key={item} 
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-[#D7E2EA] group-hover:bg-white/10 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
