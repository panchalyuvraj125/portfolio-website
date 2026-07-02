import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Copy, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { FadeIn } from '../components/ui/FadeIn';
import { Button } from '../components/ui/Button';

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('panchalyuvraj125@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    
    setLoading(true);
    
    // Replace with actual EmailJS keys when ready
    emailjs.sendForm(
      'YOUR_SERVICE_ID', 
      'YOUR_TEMPLATE_ID', 
      formRef.current, 
      'YOUR_PUBLIC_KEY'
    )
    .then(() => {
      alert("Message sent successfully!");
      formRef.current?.reset();
    })
    .catch((error) => {
      console.error("Failed to send message", error);
      alert("Failed to send message. Please try again or email directly.");
    })
    .finally(() => {
      setLoading(false);
    });
  };

  return (
    <section id="contact" className="w-full bg-[#0C0C0C] py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-10">
      <div className="container mx-auto max-w-6xl">
        <FadeIn y={40} className="w-full mb-16 sm:mb-20 text-center">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3rem,10vw,140px)]">
            Let's Talk
          </h2>
        </FadeIn>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Contact Info */}
          <div className="w-full lg:w-1/3 flex flex-col gap-10">
            <FadeIn delay={0.1}>
              <h3 className="text-2xl font-bold text-white uppercase tracking-wider mb-8">Contact Information</h3>
              
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center text-[#D7E2EA]">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold mb-1">Email</p>
                    <p className="text-white font-medium text-sm sm:text-base">panchalyuvraj125@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center text-[#D7E2EA]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold mb-1">Location</p>
                    <p className="text-white font-medium text-sm sm:text-base">Mumbai, India</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="flex gap-4 mt-4">
              <button 
                onClick={copyEmail}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#111] border border-white/10 hover:bg-[#1a1a1a] transition-colors text-xs font-bold uppercase tracking-widest text-[#D7E2EA]"
              >
                {copied ? <CheckCircle2 size={16} className="text-green-400" /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
              
              <a href="https://www.linkedin.com/in/yuvraj-panchal-92736a406" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-[#111] border border-white/10 hover:bg-[#1a1a1a] transition-colors text-[#D7E2EA]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="https://github.com/yuvrajpanchal" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-[#111] border border-white/10 hover:bg-[#1a1a1a] transition-colors text-[#D7E2EA]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              </a>
            </FadeIn>

            <FadeIn delay={0.3} className="mt-8">
              <button disabled className="w-full py-4 rounded-full border-2 border-white/10 text-white/30 font-bold uppercase tracking-widest cursor-not-allowed bg-[#111]">
                Download Resume (Coming Soon)
              </button>
            </FadeIn>
          </div>

          {/* Contact Form */}
          <FadeIn delay={0.2} className="w-full lg:w-2/3">
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6 p-8 sm:p-10 bg-[#111] border border-white/5 rounded-[40px]">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#D7E2EA]/50 ml-4">Name</label>
                <input 
                  type="text" 
                  name="user_name"
                  required
                  placeholder="Your Name"
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-white/20"
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#D7E2EA]/50 ml-4">Email</label>
                <input 
                  type="email" 
                  name="user_email"
                  required
                  placeholder="your.email@example.com"
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-white/20"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#D7E2EA]/50 ml-4">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={5}
                  placeholder="How can I help you?"
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-white/20 resize-none"
                />
              </div>

              <div className="mt-4 flex justify-end">
                <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
