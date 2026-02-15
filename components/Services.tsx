
import React, { useState } from 'react';
import { Service } from '../types';

const servicesData: Service[] = [
  {
    id: '1',
    title: 'Bespoke Residential',
    description: 'We manage every phase from the first concrete pour to the final smart-home integration, building for the next century.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Urban Infrastructure',
    description: 'Leading heavy-duty road engineering and national grading projects using high-precision drainage and paving systems.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1533933192024-e82611a60061?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Turnkey Interiors',
    description: 'Our specialized furnishing division sources and sets up premium global materials so you only need to turn the key.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Civil Engineering',
    description: 'Master planning and structural site auditing by top-tier engineers to ensure long-term investment safety.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    title: 'Industrial Facilities',
    description: 'Steel-frame assembly and specialized heavy-load floor slab engineering for large scale warehouse solutions.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    title: 'Smart Renovation',
    description: 'Upgrading existing shells with modern architectural envelopes and high-performance engineering materials.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1449156001437-37c641cc7981?auto=format&fit=crop&q=80&w=800'
  }
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const [imgSrc, setImgSrc] = useState(service.image);
  const [retryCount, setRetryCount] = useState(0);
  
  const fallbacks = [
    "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
  ];

  const handleError = () => {
    if (retryCount < fallbacks.length) {
      setImgSrc(fallbacks[retryCount]);
      setRetryCount(prev => prev + 1);
    }
  };

  return (
    <div className="group glass-card rounded-[2.5rem] overflow-hidden hover:shadow-[0_40px_80px_-20px_rgba(234,88,12,0.3)] transition-all duration-700 hover:-translate-y-2 border border-white/5">
      <div className="h-56 overflow-hidden relative bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10 opacity-70"></div>
        <img 
          src={imgSrc} 
          onError={handleError}
          alt={service.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
        />
      </div>
      <div className="p-10 relative">
        <div className="absolute -top-10 left-10">
          <div className="bg-[#ea580c] text-white w-20 h-20 rounded-[1.5rem] flex items-center justify-center shadow-[0_15px_40px_-5px_rgba(234,88,12,0.6)] group-hover:scale-110 transition-all duration-500">
            {service.icon}
          </div>
        </div>
        <h3 className="text-2xl font-black text-white mb-4 mt-8 group-hover:text-[#ea580c] transition-colors tracking-tight">{service.title}</h3>
        <p className="text-slate-400 leading-relaxed text-sm group-hover:text-slate-200 transition-colors">
          {service.description}
        </p>
        <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
          <span className="text-[#ea580c] font-black text-[10px] uppercase tracking-[0.3em] group-hover:translate-x-3 transition-transform">Inquire Now</span>
          <svg className="w-5 h-5 text-[#ea580c]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
        </div>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
      {servicesData.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
};

export default Services;
