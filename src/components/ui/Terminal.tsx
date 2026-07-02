import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Terminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState<{ command: string; output: React.ReactNode }[]>([
    { command: '', output: 'Welcome to Yuvraj OS v1.0.0. Type "help" to see available commands.' }
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, history]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    let output: React.ReactNode = '';

    switch (trimmedCmd) {
      case 'help':
        output = (
          <div className="flex flex-col gap-1">
            <span>Available commands:</span>
            <span>  help    - Show this message</span>
            <span>  whoami  - Print current user identity</span>
            <span>  skills  - List technical skills</span>
            <span>  contact - Get contact information</span>
            <span>  clear   - Clear terminal output</span>
            <span>  sudo    - ???</span>
          </div>
        );
        break;
      case 'whoami':
        output = 'Yuvraj Vasant Panchal - AI & Machine Learning Student, Developer, Innovator.';
        break;
      case 'skills':
        output = 'React, TypeScript, Python, TailwindCSS, Firebase, SQL, Framer Motion, AI/ML... (See Skills Section)';
        break;
      case 'contact':
        output = 'Email: yuvrajpanchal125@gmail.com | LinkedIn: /in/yuvraj-panchal-92736a406';
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'sudo':
        output = <span className="text-red-500">Permission denied. This incident will be reported.</span>;
        break;
      case '':
        output = '';
        break;
      default:
        output = `Command not found: ${trimmedCmd}. Type "help" for available commands.`;
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: '-100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          className="fixed top-0 left-0 w-full h-[50vh] bg-black/80 backdrop-blur-md border-b border-[#00FF00]/30 z-[100] font-mono p-4 sm:p-8 text-[#00FF00] overflow-y-auto shadow-[0_20px_50px_rgba(0,255,0,0.1)]"
        >
          <div className="max-w-4xl mx-auto flex flex-col gap-2 pb-8">
            {history.map((entry, i) => (
              <div key={i} className="flex flex-col gap-1">
                {entry.command && (
                  <div className="flex items-center gap-2">
                    <span className="text-white/50">visitor@yuvraj-os:~$</span>
                    <span>{entry.command}</span>
                  </div>
                )}
                <div>{entry.output}</div>
              </div>
            ))}
            <form onSubmit={onSubmit} className="flex items-center gap-2 mt-2">
              <span className="text-white/50">visitor@yuvraj-os:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-[#00FF00] caret-[#00FF00]"
                autoComplete="off"
                spellCheck="false"
              />
            </form>
            <div ref={endRef} />
          </div>
          
          <div className="absolute top-4 right-4 text-xs opacity-50 text-white/50">
            Press `~` to close
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
