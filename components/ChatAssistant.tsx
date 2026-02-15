
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

interface ChatAssistantProps {
  onClose: () => void;
}

const ChatAssistant: React.FC<ChatAssistantProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Hello! I'm the Civiltech Solutions AI. How can I assist you with your construction or furnishing project today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [bgSrc, setBgSrc] = useState("https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=1200");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleImgError = () => {
    setBgSrc("https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200");
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    const currentHistory = [...messages];
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsLoading(true);

    const response = await getGeminiResponse(userMsg, currentHistory);
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-0 right-0 md:bottom-28 md:right-8 z-[200] w-full md:w-[420px] h-[90vh] md:h-[600px] bg-white rounded-t-[2.5rem] md:rounded-[2.5rem] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.4)] flex flex-col overflow-hidden border border-slate-200 animate-in fade-in slide-in-from-bottom-10 duration-300">
      <div className="bg-[#1a1f2c] p-5 md:p-6 flex justify-between items-center shrink-0 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#ea580c] rounded-xl flex items-center justify-center shadow-lg shadow-orange-900/40">
             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
             </svg>
          </div>
          <div>
            <h3 className="text-white font-bold leading-tight text-sm md:text-base">Project Consultant</h3>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-orange-500 text-[10px] font-bold uppercase tracking-widest">Online Assistant</span>
            </div>
          </div>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div 
        ref={scrollRef} 
        className="flex-1 overflow-y-auto p-5 md:p-6 space-y-6 scroll-smooth relative"
      >
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <img 
                src={bgSrc} 
                onError={handleImgError}
                alt="Architectural Blueprint" 
                className="w-full h-full object-cover opacity-10 saturate-0"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/70 to-white/95"></div>
        </div>

        <div className="relative z-10 space-y-6">
            {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-lg backdrop-blur-md ${
                msg.role === 'user' 
                    ? 'bg-[#ea580c] text-white rounded-tr-none border border-orange-500' 
                    : 'bg-white/80 text-slate-800 rounded-tl-none border border-slate-200/50'
                }`}>
                {msg.content}
                </div>
            </div>
            ))}
            {isLoading && (
            <div className="flex justify-start">
                <div className="bg-white/80 backdrop-blur-md px-5 py-3.5 rounded-2xl rounded-tl-none border border-slate-200/50 shadow-md flex gap-1.5">
                <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce delay-100"></div>
                <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce delay-200"></div>
                </div>
            </div>
            )}
        </div>
      </div>

      <div className="p-5 md:p-6 bg-white border-t border-slate-100 shrink-0 pb-10 md:pb-6 relative z-10">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about your building project..."
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 md:py-4 text-sm focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500/50 focus:bg-white transition-all outline-none"
            />
          </div>
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="bg-[#ea580c] text-white px-5 rounded-2xl hover:bg-[#d44d0b] transition-all disabled:opacity-50 shadow-lg shadow-orange-500/30 active:scale-95 flex items-center justify-center min-w-[56px]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <p className="text-center text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-[0.2em]">
            Engineering the Future
        </p>
      </div>
    </div>
  );
};

export default ChatAssistant;
