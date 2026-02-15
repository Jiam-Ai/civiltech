
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-white/5 pb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 11V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V11M2 11L12 3L22 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                 </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-2xl leading-tight uppercase">civiltech</span>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-orange-500">"ultimate reality"</span>
              </div>
            </div>
            <p className="text-slate-400 max-w-sm text-sm leading-relaxed">
              Pioneering modern construction in Sierra Leone. We build more than structures; we build the future of our nation, brick by brick.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#home" className="hover:text-orange-500 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-orange-500 transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-orange-500 transition-colors">Our Work</a></li>
              <li><a href="#contact" className="hover:text-orange-500 transition-colors">Get Started</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500">Office Hour</h4>
            <div className="space-y-2 text-sm text-slate-400">
              <p>Mon - Fri: 08:00 - 18:00</p>
              <p>Saturday: 09:00 - 15:00</p>
              <p className="text-orange-500 font-bold mt-4 underline">+232 (78) 810-810</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 text-xs font-medium">
            © {new Date().getFullYear()} Civiltech Solutions. All rights reserved. Registered in Sierra Leone.
          </p>
          <div className="flex gap-4">
            {['Twitter', 'LinkedIn', 'Instagram', 'Facebook'].map(social => (
              <a 
                key={social} 
                href="#" 
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-orange-500 hover:bg-orange-500 transition-all"
              >
                <span className="sr-only">{social}</span>
                <div className="w-5 h-5 bg-current rounded-sm opacity-20"></div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
