
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'vision' | 'journey' | 'expertise' | 'chat') => void;
  currentView: 'home' | 'vision' | 'journey' | 'expertise' | 'chat';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = `fixed top-0 w-full z-[100] transition-all duration-1000 ${
    isScrolled 
    ? 'bg-[#000103]/90 backdrop-blur-3xl border-b border-white/5 py-4' 
    : 'bg-transparent py-8 md:py-10'
  }`;

  const navItems = [
    { label: 'VISION', value: 'vision' },
    { label: 'JOURNEY', value: 'journey' },
    { label: 'EXPERTISE', value: 'expertise' },
  ];

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        {/* Minimalist Logo */}
        <button 
          onClick={() => onNavigate('home')}
          className="group flex items-center gap-5 outline-none"
        >
          <div className="relative w-10 h-10 border border-white/10 rounded-xl flex items-center justify-center transition-all duration-700 group-hover:rotate-45 group-hover:border-cyan-500 bg-white/5">
            <span className="text-[11px] font-black text-white group-hover:-rotate-45 transition-transform duration-700">AM</span>
          </div>
          <div className="flex flex-col items-start">
            <h1 className="text-xl font-black text-white tracking-tighter leading-none mb-0.5">
              ABU <span className="text-slate-600">METHA</span>
            </h1>
            <span className="text-[7px] font-black uppercase tracking-[0.5em] text-cyan-500/50">Legacy</span>
          </div>
        </button>

        {/* Center Navigation Links */}
        <div className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => (
            <button 
              key={item.value}
              onClick={() => onNavigate(item.value as any)} 
              className={`text-[10px] font-black tracking-[0.4em] transition-all relative py-2 ${currentView === item.value ? 'text-white' : 'text-slate-500 hover:text-white'}`}
            >
              {item.label}
              <span className={`absolute bottom-0 left-0 h-[1.5px] bg-cyan-500 transition-all duration-700 ${currentView === item.value ? 'w-full' : 'w-0'}`}></span>
            </button>
          ))}
        </div>

        {/* Right Call to Action */}
        <div className="flex-1 flex justify-end md:flex-initial">
          <button 
            onClick={() => onNavigate('chat')}
            className="px-8 py-3 bg-white text-black text-[9px] font-black uppercase tracking-[0.3em] rounded-full transition-all duration-500 hover:scale-105 hover:bg-cyan-50 shadow-xl"
          >
            Consult AI
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
