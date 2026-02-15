
import React, { useState } from 'react';

const blueprintItems = [
  {
    title: "Master Site Plan",
    type: "Civil Engineering",
    image: "https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=800",
    description: "Full-scale topographic layout and zoning for urban development projects."
  },
  {
    title: "Structural Elevation",
    type: "Architectural",
    image: "https://images.unsplash.com/photo-1449156001437-37c641cc7981?auto=format&fit=crop&q=80&w=800",
    description: "Precision-engineered facade detailing using advanced seismic modeling."
  },
  {
    title: "Internal Systems",
    type: "MEP Planning",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800",
    description: "Integrated mechanical, electrical, and plumbing backbone design."
  }
];

const BlueprintCard: React.FC<{ item: typeof blueprintItems[0] }> = ({ item }) => {
  const [imgSrc, setImgSrc] = useState(item.image);
  const fallbacks = [
    "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=800"
  ];

  const handleError = () => {
    setImgSrc(fallbacks[0]);
  };

  return (
    <div className="group relative rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/50">
      <div className="h-64 overflow-hidden relative">
        <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>
        <img 
          src={imgSrc} 
          onError={handleError}
          alt={item.title} 
          className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" 
        />
        <div className="absolute top-6 left-6">
          <span className="bg-[#ea580c] text-white text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full shadow-lg">
            {item.type}
          </span>
        </div>
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-black text-white mb-3 tracking-tight group-hover:text-[#ea580c] transition-colors">{item.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
        <div className="mt-6 flex items-center gap-3">
          <div className="w-8 h-[2px] bg-[#ea580c]/50 group-hover:w-16 transition-all duration-500"></div>
          <span className="text-orange-500 font-bold uppercase text-[10px] tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Technical Data Available</span>
        </div>
      </div>
    </div>
  );
};

const Blueprints: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center mb-20">
        <div className="inline-block px-5 py-2 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] mb-6">
          Technical Design
        </div>
        <h2 className="text-5xl md:text-7xl font-[900] text-white mb-8 tracking-tighter leading-none">
          The Blueprint <br />
          <span className="text-[#ea580c]">Of Reality.</span>
        </h2>
        <p className="text-slate-400 text-lg md:text-xl font-medium leading-relaxed">
          Our architectural division utilizes BIM (Building Information Modeling) and VR previews to ensure zero error margins before the first shovel hits the ground.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blueprintItems.map((item, idx) => (
          <BlueprintCard key={idx} item={item} />
        ))}
      </div>

      <div className="mt-20 p-10 rounded-[3rem] border border-white/5 bg-white/5 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-orange-600/20 flex items-center justify-center border border-orange-600/30">
            <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
          </div>
          <div>
            <h4 className="text-white text-xl font-black">Request a Custom Draft?</h4>
            <p className="text-slate-400 text-sm">Schedule a virtual consultation with our design lead.</p>
          </div>
        </div>
        <button className="bg-white text-[#020617] px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all shadow-xl shadow-white/5 active:scale-95">
          Consult Design Team
        </button>
      </div>
    </div>
  );
};

export default Blueprints;
