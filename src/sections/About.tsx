import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code, Cpu, Database } from 'lucide-react';
import { FadeIn } from '../components/ui/FadeIn';
import { AnimatedText } from '../components/ui/AnimatedText';

export function About() {
  return (
    <section id="about" className="relative min-h-screen w-full px-5 sm:px-8 md:px-10 py-20 flex flex-col items-center justify-center overflow-hidden">
      
      {/* Decorative Floating Elements */}
      <FadeIn delay={0.1} x={-80} duration={0.9} className="absolute top-[10%] left-[5%] text-[#D7E2EA]/20 hidden sm:block">
        <motion.div animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
          <Brain size={120} strokeWidth={1} />
        </motion.div>
      </FadeIn>

      <FadeIn delay={0.25} x={-80} duration={0.9} className="absolute bottom-[10%] left-[8%] text-[#D7E2EA]/20 hidden sm:block">
        <motion.div animate={{ y: [10, -10, 10], rotate: [0, -5, 5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
          <Code size={100} strokeWidth={1} />
        </motion.div>
      </FadeIn>

      <FadeIn delay={0.15} x={80} duration={0.9} className="absolute top-[12%] right-[5%] text-[#D7E2EA]/20 hidden sm:block">
        <motion.div animate={{ y: [-15, 15, -15], rotate: [0, 10, -10, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
          <Cpu size={110} strokeWidth={1} />
        </motion.div>
      </FadeIn>

      <FadeIn delay={0.3} x={80} duration={0.9} className="absolute bottom-[12%] right-[8%] text-[#D7E2EA]/20 hidden sm:block">
        <motion.div animate={{ y: [15, -15, 15], rotate: [0, -10, 10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
          <Database size={90} strokeWidth={1} />
        </motion.div>
      </FadeIn>

      <div className="z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16 w-full max-w-4xl">
        <FadeIn y={40} className="w-full">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)]">
            About me
          </h2>
        </FadeIn>

        <div className="w-full text-center">
          <AnimatedText 
            text="I am a first-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at SVKM's Shri Bhagubhai Mafatlal Polytechnic and College of Engineering, Mumbai. I enjoy learning new programming languages, exploring cutting-edge technologies, and staying updated with the latest innovations in AI. My goal is to become an AI Engineer who develops intelligent systems capable of solving real-world challenges while continuously learning and contributing to the future of technology."
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[800px] mx-auto text-[clamp(1rem,2vw,1.35rem)] justify-center"
          />
        </div>
      </div>
    </section>
  );
}
