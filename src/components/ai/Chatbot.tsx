import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import kb from '../../data/knowledgeBase.json';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: kb.hello }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    const handleFallback = () => {
      setTimeout(() => {
        const lowerInput = userMessage.toLowerCase();
        
        const intents = [
          { keys: ['about', 'who', 'yuvraj', 'background', 'intro', 'yourself'], response: kb.about },
          { keys: ['skill', 'tech', 'stack', 'language', 'framework', 'tool', 'know', 'can you do'], response: kb.skills },
          { keys: ['project', 'work', 'portfolio', 'built', 'made', 'create', 'experience'], response: kb.projects },
          { keys: ['education', 'college', 'study', 'degree', 'university', 'school', 'graduate'], response: kb.education },
          { keys: ['contact', 'email', 'reach', 'hire', 'phone', 'message', 'social', 'talk'], response: kb.contact },
          { keys: ['certif', 'course', 'google', 'ibm', 'coursera', 'badge'], response: kb.certifications },
          { keys: ['roadmap', 'learn', 'career', 'path', 'future', 'guide'], response: kb.roadmap },
          { keys: ['idea', 'suggest', 'help me', 'build', 'create something'], response: kb.project_ideas },
          { keys: ['hello', 'hi', 'hey', 'greetings', 'morning', 'afternoon', 'sup'], response: kb.hello },
        ];

        let response = kb.default;
        for (const intent of intents) {
          if (intent.keys.some(key => lowerInput.includes(key))) {
            response = intent.response;
            break;
          }
        }

        setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      }, 600);
    };

    if (apiKey) {
      try {
        const systemInstruction = `You are the AI assistant for Yuvraj Vasant Panchal's portfolio website. 
Answer questions based on the following knowledge base: 
${JSON.stringify(kb)}. 
Keep answers concise, professional, and friendly. Never hallucinate skills or projects not mentioned here.`;

        // Format history for Gemini
        const history = messages.slice(1).map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        }));

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemInstruction }] },
            contents: [
              ...history,
              { role: 'user', parts: [{ text: userMessage }] }
            ]
          })
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error?.message || `HTTP ${res.status}`);
        }

        const data = await res.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't process that.";
        
        setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
      } catch (error: any) {
        console.error("Gemini API Error:", error);
        // Silently fallback to offline logic if API key is invalid
        handleFallback();
      }
    } else {
      // Offline fallback logic
      handleFallback();
    }
  };

  return (
    <>
      {/* FAB Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-br from-[#18011F] to-[#7621B0] text-white shadow-[0_0_20px_rgba(181,1,167,0.4)] hover:shadow-[0_0_30px_rgba(181,1,167,0.6)] transition-shadow ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare size={28} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] max-w-[380px] h-[550px] max-h-[80vh] bg-[#0C0C0C] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-[#111] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#18011F] to-[#7621B0] flex items-center justify-center border-2 border-[#0C0C0C]">
                  <Bot size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm uppercase tracking-wider">AI Assistant</h3>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[#D7E2EA]/60 text-xs">Online (Local)</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-[#D7E2EA]/60 hover:text-white p-2">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 custom-scrollbar">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                  <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-[#222]' : 'bg-gradient-to-br from-[#18011F] to-[#7621B0]'}`}>
                    {msg.role === 'user' ? <User size={14} className="text-[#D7E2EA]" /> : <Bot size={14} className="text-white" />}
                  </div>
                  <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[#222] text-[#D7E2EA] rounded-tr-sm' 
                      : 'bg-[#111] border border-white/5 text-[#D7E2EA] rounded-tl-sm'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-[#111] flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 bg-[#0a0a0a] border border-white/10 rounded-full px-4 py-2 text-white text-sm focus:outline-none focus:border-white/30"
              />
              <button 
                type="submit" 
                disabled={!input.trim()}
                className="w-10 h-10 rounded-full bg-[#222] border border-white/10 flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#333] transition-colors"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
