
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';
import Stats from './components/Stats';
import ProjectRoadmap from './components/ProjectRoadmap';
import MaterialShowcase from './components/MaterialShowcase';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import Blueprints from './components/Blueprints';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-200 overflow-x-hidden">
      <Header />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        {/* Dynamic Transparent Stats Strip */}
        <section className="relative z-20 -mt-24 md:-mt-32">
          <div className="container mx-auto px-4">
            <Stats />
          </div>
        </section>

        <section id="roadmap" className="py-20 md:py-32 scroll-mt-20">
          <ProjectRoadmap />
        </section>

        <section id="blueprints" className="py-20 md:py-32 bg-[#020617] scroll-mt-20 relative overflow-hidden">
          <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full"></div>
          <Blueprints />
        </section>

        <section id="transformations" className="py-20 md:py-32 bg-[#0b1221] border-y border-white/5 relative overflow-hidden">
          <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-[#ea580c]/5 blur-[100px] rounded-full"></div>
          <BeforeAfterSlider />
        </section>

        <section id="services" className="py-20 md:py-32 scroll-mt-20 overflow-hidden relative">
          <div className="absolute -left-64 top-1/2 w-[600px] h-[600px] bg-[#ea580c]/5 blur-[120px] rounded-full"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-20">
              <div className="inline-block px-5 py-2 rounded-full bg-[#ea580c]/10 border border-[#ea580c]/20 text-[#ea580c] text-[10px] font-black uppercase tracking-[0.4em] mb-6 shadow-[0_0_30px_rgba(234,88,12,0.1)]">
                Our Core Expertise
              </div>
              <h2 className="text-5xl md:text-7xl font-[900] text-white mb-8 italic tracking-tight leading-none">Engineering <span className="text-[#ea580c]">The Future.</span></h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-medium">
                Civiltech Solutions delivers high-performance residential complexes, critical roads, and advanced turnkey interiors across Sierra Leone.
              </p>
            </div>
            <Services />
          </div>
        </section>

        <section id="materials" className="py-20 bg-[#020617]">
          <MaterialShowcase />
        </section>

        <section id="portfolio" className="py-20 md:py-32 bg-[#0b1221] scroll-mt-20 border-y border-white/5 relative">
          <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full"></div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
             <div className="max-w-3xl mx-auto mb-20">
               <h2 className="text-5xl md:text-7xl font-[900] text-white mb-8 tracking-tighter leading-none">Elite <span className="text-[#ea580c]">Portfolio</span></h2>
               <p className="text-slate-400 text-lg md:text-xl font-medium">Landmarks of structural integrity and visionary design that define the modern skyline.</p>
             </div>
             <Portfolio />
          </div>
        </section>

        <section id="contact" className="py-20 md:py-40 bg-[#020617] text-white scroll-mt-20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#ea580c] to-transparent opacity-30"></div>
          <Contact />
        </section>
      </main>

      <Footer />

      {/* Action Buttons */}
      <div className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-50 flex flex-col gap-6 items-end">
        {showBackToTop && (
          <button 
            onClick={scrollToTop}
            className="bg-[#1a1f2c]/80 backdrop-blur-2xl text-white p-5 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center border border-white/10 hover:border-[#ea580c]/50 group"
            aria-label="Back to Top"
          >
            <svg className="w-6 h-6 group-hover:text-[#ea580c] transition-colors" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
          </button>
        )}

        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`group relative bg-[#ea580c] text-white w-16 h-16 md:w-20 md:h-20 rounded-[2rem] shadow-[0_30px_70px_-10px_rgba(234,88,12,0.7)] hover:bg-orange-700 transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center ${isChatOpen ? 'rotate-90 opacity-0 scale-0 pointer-events-none' : 'scale-100 opacity-100'}`}
          aria-label="Open AI Assistant"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-orange-500 animate-ping opacity-20"></div>
          <svg className="w-8 h-8 md:w-10 md:h-10 relative z-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </button>
      </div>

      {isChatOpen && <ChatAssistant onClose={() => setIsChatOpen(false)} />}
    </div>
  );
};

export default App;
