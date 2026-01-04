
import React, { useEffect, useState } from 'react';

interface HeroProps {
  onExplore?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.mask-reveal, .fade-reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 md:pt-44 pb-20 overflow-hidden">
      {/* Cinematic Ambient Atmosphere - Deepened for better contrast */}
      <div className="absolute inset-0 z-0 bg-[#000103]">
        <div className="absolute top-[-10%] left-[-20%] w-[100vw] h-[100vw] bg-cyan-900/10 blur-[160px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-20%] w-[100vw] h-[100vw] bg-indigo-900/10 blur-[160px] rounded-full animate-pulse-slow [animation-delay:3s]"></div>
      </div>

      {/* Extreme Scale Watermark - Mobile Optimized */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <h2 className="text-[40vw] md:text-[26vw] font-black text-white/[0.01] tracking-[-0.08em] uppercase leading-none transform rotate-90 md:rotate-0 opacity-40">
          NAGA
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col items-center">
        
        {/* Top Badges - Smaller & More Refined */}
        <div className="flex flex-col items-center gap-4 text-center mb-8 md:mb-12">
          <div className="fade-reveal scale-90 md:scale-100">
            <div className="px-4 py-1.5 bg-white/[0.03] border border-white/10 rounded-full backdrop-blur-3xl flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></span>
              <span className="text-white text-[9px] font-black uppercase tracking-[0.3em] opacity-80">Vision 2030 Roadmap</span>
            </div>
          </div>
        </div>

        {/* Main Component: Massive Editorial Headline */}
        <div className={`relative w-full flex flex-col items-center perspective-2000 ${isMounted ? 'headline-active' : ''}`}>
          <div className="headline-container flex flex-col items-center w-full">
            {/* Line 1 */}
            <h1 className="headline-text text-[20vw] md:text-[9vw] font-black text-white leading-[0.85] tracking-[-0.06em] uppercase flex flex-col items-center">
              <span className="block translate-z-100">Shaping</span>
              {/* Line 2 with Shimmer */}
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-400 to-cyan-600 animate-headline-shimmer bg-[length:100%_200%] mt-[-0.1em] drop-shadow-[0_20px_50px_rgba(6,182,212,0.3)]">
                Today<span className="text-white">.</span>
              </span>
            </h1>
          </div>
          
          {/* Sub-headline integrated into the text flow */}
          <div className="mask-reveal mt-6 md:mt-8">
            <span className="text-slate-500 text-[10px] md:text-sm font-black tracking-[0.8em] uppercase opacity-60">
              Architecting the Future
            </span>
          </div>
        </div>

        {/* Action & Description Group */}
        <div className="flex flex-col items-center w-full mt-12 md:mt-24 gap-10">
          {/* Refined Description */}
          <div className="max-w-md mx-auto text-center fade-reveal [transition-delay:0.4s]">
            <p className="text-slate-400 text-[12px] md:text-lg font-medium tracking-tight leading-relaxed px-8 opacity-70">
              Abu Metha is building a <span className="text-white font-black border-b-2 border-cyan-500/50 pb-0.5">sustainable legacy</span> through visionary leadership and cultural excellence for the Naga people.
            </p>
          </div>

          {/* Hero Action Button - Premium Centered Width */}
          <div className="w-full flex justify-center fade-reveal [transition-delay:0.6s]">
            <button 
              onClick={onExplore}
              className="group relative px-10 md:px-14 py-4 md:py-6 bg-white text-black font-black text-[11px] md:text-sm uppercase tracking-[0.4em] rounded-full overflow-hidden transition-all duration-700 hover:scale-110 active:scale-95 shadow-[0_30px_60px_-15px_rgba(255,255,255,0.2)] w-[70%] md:w-auto premium-shimmer"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                Explore Vision 
                <svg className="w-4 h-4 transition-transform duration-700 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* High-End Floating Portrait - Better integrated for Mobile */}
        <div className="w-full max-w-sm px-6 mt-16 md:mt-24 fade-reveal [transition-delay:0.8s]">
          <div className="relative group aspect-[3/4] rounded-[3rem] md:rounded-[4rem] overflow-hidden border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] hover:border-cyan-500/30 transition-all duration-700">
            <img 
              src="https://i.ibb.co/0jXvG6SN/metha.jpg" 
              alt="Abu Metha Portrait" 
              className="w-full h-full object-cover brightness-[0.5] group-hover:brightness-[0.9] transition-all duration-[3s] scale-110 group-hover:scale-100 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
            
            <div className="absolute bottom-10 left-10 right-10 text-left">
              <span className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.4em] mb-2 block animate-pulse">Leadership</span>
              <h3 className="text-white text-2xl md:text-4xl font-black tracking-tighter leading-none">The Architect of Reform.</h3>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 12s ease-in-out infinite;
        }

        @keyframes headline-shimmer {
          0% { background-position: center 0%; }
          100% { background-position: center 200%; }
        }
        .animate-headline-shimmer {
          animation: headline-shimmer 6s ease-in-out infinite;
        }

        /* Luxury Headline Reveal */
        .headline-container {
          clip-path: polygon(0 0, 100% 0, 100% 0, 0 0);
          transition: clip-path 2.4s cubic-bezier(0.19, 1, 0.22, 1);
          transform-origin: top;
          overflow: visible;
        }
        .headline-active .headline-container {
          clip-path: polygon(0 0, 100% 0, 100% 150%, 0 150%);
        }
        .headline-text {
          transform: translateY(30%) scale(1.1) rotateX(20deg);
          filter: blur(20px);
          opacity: 0;
          transition: transform 2.8s cubic-bezier(0.19, 1, 0.22, 1),
                      filter 2s ease-out,
                      opacity 1.8s ease-out;
        }
        .headline-active .headline-text {
          transform: translateY(0) scale(1) rotateX(0deg);
          filter: blur(0);
          opacity: 1;
        }
        
        .perspective-2000 {
          perspective: 2000px;
        }
        .translate-z-100 {
          transform: translateZ(100px);
        }
      `}</style>
    </section>
  );
};

export default Hero;
