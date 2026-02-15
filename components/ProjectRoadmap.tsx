
import React, { useState } from 'react';

const phases = [
  {
    title: "Discovery & Site Analysis",
    description: "Geotechnical surveying and civil feasibility studies to ensure foundation integrity.",
    icon: "01"
  },
  {
    title: "Structural Engineering",
    description: "Architectural blueprints developed with advanced BIM (Building Information Modeling).",
    icon: "02"
  },
  {
    title: "Core Construction",
    description: "Precision shell development, high-grade concrete pouring, and seismic reinforcement.",
    icon: "03"
  },
  {
    title: "Smart Infrastructure",
    description: "Integrating solar energy grids, advanced drainage, and fiber-optic backbone.",
    icon: "04"
  },
  {
    title: "Turnkey Furnishing",
    description: "Bespoke interior execution, premium sourcing, and full white-glove setup.",
    icon: "05"
  }
];

const ProjectRoadmap: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="text-left">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">Your Journey <br/><span className="text-[#ea580c]">From Site to Sofa.</span></h2>
            <p className="text-slate-400 max-w-md">Our integrated approach eliminates the middle-man. We engineer the land and furnish the living room.</p>
          </div>
          <div className="flex gap-4">
            {phases.map((_, i) => (
              <button 
                key={i}
                onClick={() => setActiveStep(i)}
                className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center font-black transition-all duration-500 border-2 ${activeStep === i ? 'bg-[#ea580c] border-[#ea580c] text-white shadow-[0_0_30px_rgba(234,88,12,0.4)]' : 'bg-[#ea580c]/10 border-[#ea580c]/20 text-[#ea580c] hover:bg-[#ea580c]/20'}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="relative group p-10 md:p-16 rounded-[3rem] border border-[#ea580c]/20 bg-[#ea580c]/10 backdrop-blur-3xl overflow-hidden transition-all duration-700 min-h-[300px] flex flex-col justify-center">
          <div className="absolute top-0 right-0 p-10 opacity-10 font-[900] text-[15rem] leading-none select-none text-[#ea580c]">
            {phases[activeStep].icon}
          </div>
          
          <div className="relative z-10 max-w-2xl animate-in fade-in slide-in-from-left-8 duration-700">
            <h3 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
              {phases[activeStep].title}
            </h3>
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-medium">
              {phases[activeStep].description}
            </p>
            <div className="mt-10 flex items-center gap-4">
              <div className="h-1 w-24 bg-[#ea580c] rounded-full"></div>
              <span className="text-[#ea580c] font-black uppercase text-xs tracking-widest">Engineering Excellence</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectRoadmap;
