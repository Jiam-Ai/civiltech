
import React, { useState } from 'react';
import { Project } from '../types';

const projectsData: Project[] = [
  {
    id: '1',
    title: 'Luxury Hill Station Villa',
    category: 'Residential',
    description: 'A 5-bedroom modern villa with solar-smart technology.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Lungi Access Road',
    category: 'Infrastructure',
    description: 'High-durability asphalt road serving the airport corridor.',
    image: 'https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Aberdeen Smart Apartments',
    category: 'Commercial',
    description: 'Modern beach-front living with fully automated furnishing.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Eco-Friendly Office Park',
    category: 'Commercial',
    description: 'sustainable workplace solution for the digital age.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
  }
];

const ProjectItem: React.FC<{ project: Project }> = ({ project }) => {
  const [imgSrc, setImgSrc] = useState(project.image);
  const [retry, setRetry] = useState(0);
  const fallbacks = [
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=800"
  ];

  const handleError = () => {
    if (retry < fallbacks.length) {
      setImgSrc(fallbacks[retry]);
      setRetry(prev => prev + 1);
    }
  };

  return (
    <div className="group relative h-[350px] md:h-[400px] rounded-2xl md:rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500">
      <img 
        src={imgSrc} 
        onError={handleError}
        alt={project.title} 
        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-8 text-left md:translate-y-4 group-hover:translate-y-0">
        <span className="text-orange-500 font-bold uppercase tracking-[0.2em] text-[10px] mb-2">{project.category}</span>
        <h4 className="text-white text-lg md:text-xl font-bold mb-2 md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{project.title}</h4>
        <p className="text-slate-300 text-xs md:text-sm leading-relaxed md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">{project.description}</p>
      </div>
    </div>
  );
};

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Residential', 'Infrastructure', 'Commercial'];

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <div className="space-y-8 md:space-y-12">
      <div className="flex overflow-x-auto pb-4 md:pb-0 md:justify-center gap-3 no-scrollbar -mx-4 px-4">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`whitespace-nowrap px-6 md:px-8 py-2.5 md:py-3 rounded-full font-bold transition-all text-sm md:text-base border ${filter === cat ? 'bg-orange-600 text-white border-orange-600 shadow-lg shadow-orange-600/30' : 'bg-white text-slate-600 border-slate-200 hover:border-orange-600 hover:text-orange-600'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {filteredProjects.map(project => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
