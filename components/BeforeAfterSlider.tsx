
import React, { useState, useRef, useEffect } from 'react';

const projects = [
  {
    id: 0,
    title: "Foundation to Furnished",
    before: "https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=1600", 
    after: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600",
    labelBefore: "Raw Site",
    labelAfter: "Final Luxury"
  },
  {
    id: 1,
    title: "Civil Infrastructure",
    before: "https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&q=80&w=1600", 
    after: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=1600",
    labelBefore: "Excavation",
    labelAfter: "Modern Highway"
  }
];

const BeforeAfterSlider: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [activeProject]);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPos(percent);
  };

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const onGlobalMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX);
    };
    const onGlobalTouchMove = (e: TouchEvent) => {
      if (isDragging) handleMove(e.touches[0].clientX);
    };
    const onGlobalEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onGlobalMove);
      window.addEventListener('touchmove', onGlobalTouchMove);
      window.addEventListener('mouseup', onGlobalEnd);
      window.addEventListener('touchend', onGlobalEnd);
    }

    return () => {
      window.removeEventListener('mousemove', onGlobalMove);
      window.removeEventListener('touchmove', onGlobalTouchMove);
      window.removeEventListener('mouseup', onGlobalEnd);
      window.removeEventListener('touchend', onGlobalEnd);
    };
  }, [isDragging]);

  const current = projects[activeProject];

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-10">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#ea580c]/10 border border-[#ea580c]/20 text-[#ea580c] text-[10px] font-black uppercase tracking-[0.3em]">
          Interactive Showcase
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
          Structural <span className="text-[#ea580c] italic">Evolution.</span>
        </h2>
        
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setActiveProject(p.id);
                setSliderPos(50);
              }}
              className={`px-6 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all ${
                activeProject === p.id 
                ? 'bg-[#ea580c] text-white shadow-lg' 
                : 'bg-white/5 text-slate-400 hover:bg-white/10 border border-white/5'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>

      <div 
        ref={containerRef}
        className="relative max-w-5xl mx-auto aspect-[16/10] md:aspect-[21/9] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-white/10 shadow-2xl select-none group touch-none"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        {/* Under Layer (Before) */}
        <div className="absolute inset-0 z-0">
          <img 
            src={current.before} 
            alt="Before" 
            className="w-full h-full object-cover grayscale brightness-50"
          />
          <div className="absolute bottom-6 right-8 pointer-events-none">
            <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em]">{current.labelBefore}</span>
          </div>
        </div>

        {/* Top Layer (After) - Clipped */}
        <div 
          className="absolute inset-0 z-10 overflow-hidden pointer-events-none border-r border-white/30"
          style={{ width: `${sliderPos}%` }}
        >
          <img 
            src={current.after} 
            alt="After" 
            className="absolute top-0 left-0 h-full object-cover max-w-none"
            style={{ width: containerWidth }}
          />
          <div className="absolute bottom-6 left-8">
            <span className="text-white bg-[#ea580c] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.4em] shadow-lg">
              {current.labelAfter}
            </span>
          </div>
        </div>

        {/* Handle */}
        <div 
          className="absolute top-0 bottom-0 w-0.5 bg-white/50 z-20 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(234,88,12,0.5)] border-2 border-[#ea580c]">
            <div className="flex gap-1">
              <div className="w-1 h-3 bg-[#ea580c] rounded-full"></div>
              <div className="w-1 h-3 bg-[#ea580c] rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Drag Hint */}
        <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-700 ${isDragging ? 'opacity-0' : 'opacity-100'}`}>
          <div className="bg-black/40 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
            <p className="text-white text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">Drag to Compare</p>
          </div>
        </div>
      </div>

      <p className="text-center mt-8 text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em]">
        Move slider to toggle between structural phase and turnkey reality
      </p>
    </div>
  );
};

export default BeforeAfterSlider;
