import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../components/ui/FadeIn';
import { Magnet } from '../components/ui/Magnet';
import { Button } from '../components/ui/Button';

import { NeuralNetwork } from '../components/3d/NeuralNetwork';

export function Hero() {
  return (
    <section id="home" className="relative w-full h-screen flex flex-col justify-between overflow-x-clip pt-24 md:pt-32 pb-10 px-6 md:px-10">
      <NeuralNetwork />
      <div className="flex-1 flex flex-col items-center justify-center relative z-10 w-full mt-[-5vh]">
        <div className="overflow-hidden w-full flex justify-center">
          <FadeIn delay={0.15} y={40} className="w-full text-center">
            <h1 className="hero-heading font-black uppercase tracking-tighter leading-none whitespace-nowrap text-[12.5vw] sm:text-[12.5vw] md:text-[13vw] lg:text-[13.5vw]">
              Hi, I'm Yuvraj
            </h1>
          </FadeIn>
        </div>
      </div>

      <div className="relative z-20 flex flex-col sm:flex-row justify-between items-end gap-6 sm:gap-0 mt-auto">
        <FadeIn delay={0.35} y={20} className="max-w-[260px] md:max-w-[320px]">
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-sm md:text-base lg:text-lg">
            AI & Machine Learning Student driven by crafting intelligent and unforgettable software
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <Button href="#contact" variant="primary">
            Contact Me
          </Button>
        </FadeIn>
      </div>

      <FadeIn delay={0.6} y={30} className="absolute left-1/2 top-1/2 sm:top-auto sm:bottom-0 -translate-x-1/2 -translate-y-1/2 sm:translate-y-0 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] flex justify-center pointer-events-auto">
        <Magnet strength={3} padding={150} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
          <motion.img 
            initial={{ scale: 0, rotate: -20, y: 50 }}
            animate={{ scale: 1, rotate: 0, y: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 15, 
              delay: 0.8 
            }}
            whileHover={{ scale: 1.05, rotate: 2 }}
            src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png" 
            alt="AI Moving Face"
            className="w-full h-auto object-contain drop-shadow-[0_0_40px_rgba(181,1,167,0.3)] cursor-pointer"
          />
        </Magnet>
      </FadeIn>
    </section>
  );
}
