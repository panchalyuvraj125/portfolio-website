import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen({ onComplete, isVisible }: { onComplete: () => void, isVisible: boolean }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 10) + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete, isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#0C0C0C] flex flex-col items-center justify-center"
        >
          <div className="relative overflow-hidden">
            <motion.h1 
              className="hero-heading text-5xl md:text-8xl font-black tracking-tight uppercase"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              Yuvraj Panchal
            </motion.h1>
          </div>
          
          <div className="mt-12 flex flex-col items-center gap-4">
            <div className="text-[#D7E2EA] font-mono text-xl">{Math.min(progress, 100)}%</div>
            <div className="w-64 h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#646973] to-[#BBCCD7]"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
