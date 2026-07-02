import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../components/ui/FadeIn';

const SERVICES = [
  {
    num: "01",
    title: "AI Application Development",
    desc: "Building intelligent applications powered by modern LLMs, neural networks, and machine learning models to solve complex business problems."
  },
  {
    num: "02",
    title: "Full Stack Web Development",
    desc: "Creating robust, scalable, and beautifully designed web applications from the frontend UI to the backend architecture and database."
  },
  {
    num: "03",
    title: "AI Agents",
    desc: "Developing autonomous AI agents capable of reasoning, planning, and executing complex workflows without human intervention."
  },
  {
    num: "04",
    title: "Chatbot Development",
    desc: "Designing conversational interfaces and AI-driven chatbots for customer support, engagement, and internal knowledge bases."
  },
  {
    num: "05",
    title: "Portfolio Website Development",
    desc: "Crafting premium, high-performance, and visually stunning personal portfolio websites to showcase your brand and achievements."
  },
  {
    num: "06",
    title: "Machine Learning Solutions",
    desc: "Implementing custom machine learning pipelines for data classification, regression, clustering, and predictive analytics."
  },
  {
    num: "07",
    title: "Data Analytics",
    desc: "Transforming raw data into actionable insights through statistical analysis, visualization, and intelligent reporting."
  }
];

export function Services() {
  return (
    <section id="services" className="w-full bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 -mt-6 sm:-mt-8 md:-mt-10 relative z-20">
      <div className="container mx-auto">
        <FadeIn y={40} className="w-full mb-16 sm:mb-20 md:mb-28">
          <h2 className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)]">
            Services
          </h2>
        </FadeIn>

        <div className="max-w-5xl mx-auto flex flex-col">
          {SERVICES.map((service, idx) => (
            <FadeIn key={service.num} delay={idx * 0.1}>
              <div className="flex flex-col md:flex-row md:items-center py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 group hover:bg-gray-50/50 transition-colors px-4 rounded-2xl">
                <div className="text-[#0C0C0C] font-black text-[clamp(3rem,10vw,140px)] leading-none md:w-1/3 mb-4 md:mb-0 group-hover:scale-105 origin-left transition-transform duration-500">
                  {service.num}
                </div>
                <div className="md:w-2/3 flex flex-col gap-2">
                  <h3 className="text-[#0C0C0C] font-medium uppercase text-[clamp(1rem,2.2vw,2.1rem)] tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-[#0C0C0C]/60 font-light leading-relaxed max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)]">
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
}
