import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  issuer: string;
  date?: string;
}

export function CertificateModal({ isOpen, onClose, title, issuer, date }: CertificateModalProps) {
  const certId = useMemo(() => Math.random().toString(36).substring(2, 14).toUpperCase(), [isOpen]);
  
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-[1000px] aspect-[1.35] max-h-[90vh] bg-[#f8f9fa] shadow-[0_0_50px_rgba(0,0,0,0.5)] pointer-events-auto overflow-hidden font-serif"
          >
            {/* Outer Thick Dark Gray Border */}
            <div className="absolute inset-0 bg-[#3a3a3a] p-[12px] sm:p-[16px]">
                {/* Certificate White Canvas */}
                <div className="relative w-full h-full bg-white flex">
                    
                    {/* Inner thin borders */}
                    <div className="absolute inset-3 sm:inset-4 border border-gray-300 pointer-events-none z-0">
                        <div className="absolute inset-1 border border-gray-300" />
                        
                        {/* Corner Squares */}
                        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border border-gray-300" />
                        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border border-gray-300" />
                        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border border-gray-300" />
                        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border border-gray-300" />
                    </div>

                    {/* Content Container */}
                    <div className="relative w-full h-full p-8 sm:p-12 md:p-16 flex flex-col justify-between z-10">
                        
                        <div className="flex w-full h-full">
                            {/* Left Column (Text) */}
                            <div className="flex-1 pr-4 sm:pr-12 flex flex-col pt-4 sm:pt-8">
                                {/* Coursera Logo */}
                                <div className="text-[#0056D2] font-sans font-bold text-3xl sm:text-5xl tracking-tighter lowercase mb-8 sm:mb-16">
                                    coursera
                                </div>

                                <p className="text-gray-500 text-[10px] sm:text-xs mb-4">
                                    {date}
                                </p>

                                <h1 className="text-black text-3xl sm:text-5xl md:text-6xl mb-4 font-normal tracking-wide">
                                    Yuvraj Vasant Panchal
                                </h1>

                                <p className="text-gray-600 text-[10px] sm:text-sm mb-3 font-normal">
                                    has successfully completed
                                </p>

                                <h2 className="text-gray-900 text-lg sm:text-2xl md:text-3xl font-bold mb-4 max-w-[85%] leading-tight">
                                    {title}
                                </h2>

                                <p className="text-gray-600 text-[9px] sm:text-[11px] leading-relaxed max-w-sm font-normal">
                                    an online non-credit course authorized by {issuer} and offered through Coursera
                                </p>

                                {/* Signature */}
                                <div className="mt-auto pb-4">
                                    <div style={{ fontFamily: "'Dancing Script', 'Brush Script MT', cursive" }} className="text-2xl sm:text-4xl text-black mb-1 -rotate-2">
                                        Betty Vandenbosch
                                    </div>
                                    <div className="w-32 sm:w-48 h-[1px] bg-gray-400 mb-2" />
                                    <p className="text-gray-800 text-[9px] sm:text-[10px]">Betty Vandenbosch</p>
                                    <p className="text-gray-500 text-[8px] sm:text-[9px]">Chief Content Officer</p>
                                </div>
                            </div>

                            {/* Right Column (Ribbon) */}
                            <div className="relative w-32 sm:w-48 md:w-56 h-[115%] -mt-16 mr-0 sm:mr-4 flex-shrink-0 z-20">
                                {/* The Ribbon Shape */}
                                <div 
                                    className="absolute inset-0 bg-[#f4f5f7] border-l border-r border-b border-gray-300 flex flex-col items-center pt-24 shadow-sm"
                                    style={{ clipPath: "polygon(0 0, 100% 0, 100% 88%, 50% 100%, 0 88%)" }}
                                >
                                    <h3 className="text-center text-gray-700 uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[10px] sm:text-sm leading-relaxed w-24 sm:w-28 mt-4 sm:mt-0">
                                        Course<br/>Certificate
                                    </h3>

                                    {/* Stamp */}
                                    <div className="mt-12 sm:mt-20 relative w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center rounded-full border border-gray-300 p-1 sm:p-2 bg-[#f4f5f7]">
                                        <div className="absolute inset-1 sm:inset-1.5 rounded-full border-[1.5px] border-dashed border-gray-400 flex items-center justify-center bg-white z-10">
                                            <span className="text-[#0056D2] font-sans font-bold text-[10px] sm:text-sm tracking-tighter lowercase">
                                                coursera
                                            </span>
                                        </div>
                                        <svg className="absolute inset-0 w-full h-full z-20 opacity-80" viewBox="0 0 100 100">
                                            <defs>
                                                <path id="circlePath" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" />
                                            </defs>
                                            <text fontSize="7.5" fill="#555" letterSpacing="1.2">
                                                <textPath href="#circlePath" startOffset="0%">
                                                    • EDUCATION FOR EVERYONE • COURSE CERTIFICATE 
                                                </textPath>
                                            </text>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Verify details bottom right */}
                        <div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-12 text-right z-30">
                            <p className="text-gray-700 text-[8px] sm:text-[9px] mb-1">
                                Verify at coursera.org/verify/{certId}
                            </p>
                            <p className="text-gray-500 text-[7px] sm:text-[8px] max-w-[150px] sm:max-w-[200px] ml-auto leading-relaxed">
                                Coursera has confirmed the identity of this individual and their participation in the course.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Close instruction outside border */}
            <div className="absolute top-0 right-2 sm:right-4 z-50">
               <button onClick={onClose} className="p-2 text-white hover:text-red-400 drop-shadow-md">
                  <X size={24} />
               </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
