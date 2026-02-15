
import React, { useState } from 'react';

const Hero: React.FC = () => {
  const primaryImage = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop";
  const fallbacks = [
    "https://images.unsplash.com/photo-1541976590-713941681591?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
  ];

  const [bgSrc, setBgSrc] = useState(primaryImage);
  const [fallbackIndex, setFallbackIndex] = useState(0);

  const handleImgError = () => {
    if (fallbackIndex < fallbacks.length) {
      setBgSrc(fallbacks[fallbackIndex]);
      setFallbackIndex(prev => prev + 1);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative h-screen min-h-[850px] w-full flex items-center overflow-hidden bg-[#020617]">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src={bgSrc} 
          onError={handleImgError}
          alt="Premium Civil Engineering" 
          className="w-full h-full object-cover animate-ken-burns scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/85 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-[#020617]/20"></div>
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-[#ea580c]/10 blur-[150px] rounded-full animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-5xl space-y-10">
          <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-2xl border border-white/10 text-white px-6 py-2.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.4em] shadow-[0_0_30px_rgba(255,255,255,0.05)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c] shadow-[0_0_15px_#ea580c] animate-pulse"></span>
            Visionary Engineering & Design
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl md:text-[7rem] font-[900] text-white leading-[0.9] tracking-tight drop-shadow-2xl">
              Engineering <br />
              <span className="relative inline-block">
                <span className="text-[#ea580c] italic font-black">Ultimate</span> Reality.
                <div className="absolute -bottom-4 md:-bottom-6 left-0 w-full h-1.5 md:h-2 bg-gradient-to-r from-[#ea580c] via-[#ea580c]/80 to-transparent rounded-full shadow-[0_4px_12px_rgba(234,88,12,0.4)]"></div>
              </span>
            </h1>
            
            <div className="pt-12 max-w-2xl">
               <p className="text-slate-300 text-lg md:text-2xl leading-relaxed font-medium border-l-4 border-[#ea580c]/60 pl-8 drop-shadow-md">
                Sierra Leone's premier construction partner. We build lasting legacies from bespoke luxury villas to critical urban infrastructure.
               </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-6 pt-10">
            <button 
              onClick={() => scrollToSection('services')}
              className="group relative bg-[#ea580c] text-white px-10 py-5 rounded-3xl font-black text-lg transition-all shadow-[0_20px_60px_-10px_rgba(234,88,12,0.6)] hover:shadow-[0_25px_80px_-10px_rgba(234,88,12,0.8)] hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-4 overflow-hidden"
            >
              <span className="relative z-10">Explore Expertise</span>
              <svg className="w-5 h-5 relative z-10 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            <button 
              onClick={() => scrollToSection('blueprints')}
              className="group bg-white/10 backdrop-blur-3xl text-white border border-white/20 px-10 py-5 rounded-3xl font-black text-lg transition-all hover:bg-[#ea580c] hover:border-[#ea580c] shadow-lg flex items-center justify-center gap-4 active:scale-95"
            >
              <svg className="w-5 h-5 text-orange-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 4L9 7" /></svg>
              View Plans
            </button>
            
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="group bg-white/5 backdrop-blur-3xl text-white border border-white/10 px-10 py-5 rounded-3xl font-black text-lg transition-all hover:bg-white/10 hover:border-white/20 text-center flex items-center justify-center gap-4"
            >
              Our Work
              <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#ea580c] transition-all duration-300">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ken-burns {
          0% { transform: scale(1.1); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1.1); }
        }
        .animate-ken-burns {
          animation: ken-burns 30s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;
