import React, { useState } from 'react';
import { FadeIn } from '../components/ui/FadeIn';
import { Award, ExternalLink } from 'lucide-react';
import { CertificateModal } from '../components/ui/CertificateModal';

const CERTIFICATES = [
  { id: 1, issuer: "Google", category: "AI & ML", title: "AI & Machine Learning", date: "August 14, 2023" },
  { id: 2, issuer: "Google", category: "Data", title: "Data Analytics", date: "November 02, 2023" },
  { id: 3, issuer: "Google", category: "Security", title: "Cybersecurity", date: "February 28, 2024" },
  { id: 4, issuer: "IBM", category: "Gen AI", title: "Generative AI", date: "May 15, 2024" },
];

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<{title: string; issuer: string; date: string} | null>(null);

  return (
    <section id="certifications" className="w-full bg-[#111111] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-10 relative z-20">
      <div className="container mx-auto">
        <FadeIn y={40} className="w-full mb-16 text-center flex flex-col items-center">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(2.5rem,8vw,100px)] mb-4">
            Certifications
          </h2>
          <p className="text-[#D7E2EA]/60 max-w-2xl text-center uppercase tracking-widest text-sm font-medium">
            Professional achievements and continuous learning
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-16 max-w-6xl mx-auto">
          {CERTIFICATES.map((cert, idx) => (
            <FadeIn key={cert.id} delay={idx * 0.1}>
              <div className="group relative w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[16/9] lg:aspect-[21/9] bg-[#0C0C0C] rounded-3xl border border-white/5 overflow-hidden p-6 sm:p-8 flex flex-col justify-between hover:border-white/10 transition-colors">
                
                {/* Background glow */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br from-[#7621B0] to-transparent rounded-full blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity" />

                <div className="relative z-10 flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                      <Award size={20} className="text-[#D7E2EA]" />
                    </div>
                    <span className="text-[#D7E2EA] font-bold uppercase tracking-wider">{cert.issuer}</span>
                  </div>
                  <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-widest text-[#D7E2EA]/50">
                    {cert.category}
                  </span>
                </div>

                <div className="relative z-10 w-full flex items-center justify-center py-6 text-center">
                  <span className="text-white font-black uppercase tracking-widest text-xl sm:text-2xl">
                    {cert.title}
                  </span>
                </div>

                <div className="relative z-10 flex justify-between items-end border-t border-white/5 pt-4">
                  <button 
                    onClick={() => setSelectedCert({ title: cert.title, issuer: cert.issuer, date: cert.date })}
                    className="w-full flex justify-between items-center opacity-70 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <span className="text-xs uppercase tracking-widest font-medium text-[#D7E2EA]">View Certificate</span>
                    <ExternalLink size={16} className="text-[#D7E2EA]" />
                  </button>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <CertificateModal 
        isOpen={!!selectedCert} 
        onClose={() => setSelectedCert(null)} 
        title={selectedCert?.title || ''} 
        issuer={selectedCert?.issuer || ''}
        date={selectedCert?.date || ''}
      />
    </section>
  );
}
