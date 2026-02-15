
import React from 'react';

const materials = [
  {
    name: "Architectural Marble",
    origin: "Premium Sourcing",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Smart Solar Glass",
    origin: "Eco-Tech",
    image: "https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Precision Steel",
    origin: "Structural Grade",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Bespoke Textiles",
    origin: "Luxury Interiors",
    image: "https://images.unsplash.com/photo-1616489953149-75573a1b5599?auto=format&fit=crop&q=80&w=800"
  }
];

const MaterialShowcase: React.FC = () => {
  return (
    <div className="overflow-hidden">
      <div className="container mx-auto px-4 mb-16">
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4 text-center">Premium <span className="text-[#ea580c]">Sourcing.</span></h2>
        <p className="text-slate-400 text-center max-w-xl mx-auto">We don't just build walls. We source the world's finest materials to furnish your "Ultimate Reality".</p>
      </div>
      
      <div className="flex gap-8 px-4 overflow-x-auto no-scrollbar pb-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">
        <div className="flex gap-8 min-w-max">
          {materials.map((mat, i) => (
            <div key={i} className="w-[300px] md:w-[450px] group relative h-[500px] rounded-[3rem] overflow-hidden border border-white/5 bg-slate-900/50">
              <img 
                src={mat.image} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110" 
                alt={mat.name} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10 w-full translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                <span className="text-[#ea580c] font-black uppercase text-[10px] tracking-[0.3em] mb-2 block">{mat.origin}</span>
                <h4 className="text-white text-3xl font-black tracking-tight">{mat.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MaterialShowcase;
