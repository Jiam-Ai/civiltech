
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const sectionId = id.startsWith('#') ? id.substring(1) : id;
    const element = document.getElementById(sectionId);
    if (element) {
      setIsMobileMenuOpen(false);
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-white shadow-lg py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <button onClick={() => scrollToSection('home')} className="flex items-center gap-2 md:gap-3 group">
            <div className="relative w-8 h-8 md:w-12 md:h-12 bg-orange-600 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-orange-600/20">
               <svg className="w-5 h-5 md:w-8 md:h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 11V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V11M2 11L12 3L22 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 21V12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               </svg>
            </div>
            <div className="flex flex-col text-left">
              <span className={`font-black text-lg md:text-2xl leading-tight uppercase transition-colors ${isScrolled || isMobileMenuOpen ? 'text-slate-900' : 'text-white'}`}>civiltech</span>
              <span className={`text-[8px] md:text-[10px] font-bold tracking-[0.2em] uppercase transition-colors ${isScrolled || isMobileMenuOpen ? 'text-orange-600' : 'text-orange-400'}`}>"ultimate reality"</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <button 
                key={item.name} 
                onClick={() => scrollToSection(item.href)}
                className={`text-xs font-bold uppercase tracking-widest hover:text-orange-500 transition-all relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-orange-500 after:transition-all hover:after:w-full ${isScrolled ? 'text-slate-700' : 'text-white'}`}
              >
                {item.name}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-orange-600 text-white px-8 py-3 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-orange-700 transition-all shadow-lg hover:shadow-orange-600/30 active:scale-95"
            >
              Get Quote
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg transition-colors relative z-[110]"
            aria-label="Toggle Menu"
          >
            <div className={`w-6 h-0.5 mb-1.5 transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2 bg-slate-900' : isScrolled ? 'bg-slate-900' : 'bg-white'}`}></div>
            <div className={`w-6 h-0.5 mb-1.5 transition-all ${isMobileMenuOpen ? 'opacity-0 bg-slate-900' : isScrolled ? 'bg-slate-900' : 'bg-white'}`}></div>
            <div className={`w-6 h-0.5 transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2 bg-slate-900' : isScrolled ? 'bg-slate-900' : 'bg-white'}`}></div>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div className={`fixed inset-0 z-[90] bg-white transition-all duration-500 md:hidden ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col h-full pt-32 px-8 pb-12 overflow-y-auto">
          <div className="flex flex-col gap-6">
            {navLinks.map((item) => (
              <button 
                key={item.name} 
                onClick={() => scrollToSection(item.href)}
                className="text-4xl font-black text-slate-900 hover:text-orange-600 transition-colors tracking-tight text-left"
              >
                {item.name}
              </button>
            ))}
          </div>
          
          <div className="mt-auto pt-12 border-t border-slate-100 space-y-8">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Direct Contact</span>
              <p className="text-xl font-bold text-slate-900">+232 (78) 810-810</p>
            </div>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full bg-orange-600 text-white text-center py-5 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl shadow-orange-600/20"
            >
              Get A Free Quote
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
