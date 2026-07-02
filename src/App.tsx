import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { LoadingScreen } from './components/layout/LoadingScreen';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Services } from './sections/Services';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Certifications } from './sections/Certifications';
import { Github } from './sections/Github';
import { Contact } from './sections/Contact';
import { Chatbot } from './components/ai/Chatbot';
import { CustomCursor } from './components/ui/CustomCursor';
import { Terminal } from './components/ui/Terminal';

function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-sans selection:bg-[#BBCCD7] selection:text-[#0C0C0C] overflow-x-hidden">
      <CustomCursor />
      <Terminal />
      <LoadingScreen isVisible={!loadingComplete} onComplete={() => setLoadingComplete(true)} />
      
      {loadingComplete && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Services />
            <Projects />
            <Experience />
            <Certifications />
            <Github />
            <Contact />
          </main>
          <Chatbot />
          
          <footer className="w-full bg-[#0a0a0a] border-t border-white/5 py-8 text-center mt-auto">
            <p className="text-[#D7E2EA]/40 text-sm font-medium uppercase tracking-widest">
              © {new Date().getFullYear()} Yuvraj Vasant Panchal. All rights reserved.
            </p>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
