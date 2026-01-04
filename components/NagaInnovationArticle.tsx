
import React, { useEffect } from 'react';

interface NagaInnovationArticleProps {
  onBack: () => void;
}

const NagaInnovationArticle: React.FC<NagaInnovationArticleProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-[#000205] pb-24 animate-in fade-in slide-in-from-top-12 duration-1000">
      {/* Hero Header - No Images, Just Premium Gradients */}
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden flex flex-col items-center justify-center px-6">
        {/* Background Decorative Blurs */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full animate-pulse-slow [animation-delay:2s]"></div>
        
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl">
          <button 
            onClick={onBack}
            className="group mb-12 flex items-center gap-2.5 text-cyan-400 text-[9px] font-black uppercase tracking-[0.4em] hover:text-white transition-all bg-white/5 px-5 py-2 rounded-full border border-white/10 hover:border-cyan-500/50"
          >
            <span className="text-sm">←</span> Back to Journey
          </button>
          
          <div className="space-y-4 mb-8">
            <span className="text-cyan-500 text-[10px] md:text-xs font-black uppercase tracking-[0.6em] opacity-80">Strategic Vision</span>
            <h1 className="text-5xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-none">
              Naga Innovation
            </h1>
          </div>
          
          <p className="text-xl md:text-3xl text-slate-400 font-light max-w-2xl tracking-tight leading-relaxed">
            Architecting the next industrial revolution in the Northeast through digital sovereignty and local talent.
          </p>
        </div>
      </div>

      {/* Article Content - All Center Aligned */}
      <div className="max-w-4xl mx-auto px-6 mt-12 md:mt-24 space-y-20 text-center">
        
        {/* Introduction */}
        <div className="space-y-8">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase tracking-[0.1em]">The Digital Frontier</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            <p className="text-slate-400 text-lg md:text-2xl leading-relaxed font-light">
              In the heart of the mountains, a new pulse is beating. Under the visionary leadership of Abu Metha, Nagaland is not just witnessing change—it is architecting it. Naga Innovation is a comprehensive framework designed to bridge the gap between traditional wisdom and global technological standards.
            </p>
            <p className="text-slate-400 text-lg md:text-2xl leading-relaxed font-light">
              "The potential of our youth is our greatest untapped resource," Metha frequently notes. By establishing state-of-the-art incubation centers and partnering with global tech giants, the state is carving a niche for itself in the creative economy and software development.
            </p>
          </div>
        </div>

        {/* Highlighted Pillars Section - Removed Image-based layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="p-10 md:p-16 bg-white/5 border border-white/10 rounded-[3rem] space-y-6 group hover:border-cyan-500/30 transition-all flex flex-col items-center">
            <div className="w-20 h-20 bg-cyan-500/10 rounded-[2rem] flex items-center justify-center text-cyan-400 text-4xl font-black italic group-hover:scale-110 transition-transform">01</div>
            <h3 className="text-white font-black text-2xl md:text-3xl uppercase tracking-wider">Green Tech</h3>
            <p className="text-slate-500 text-base md:text-lg leading-relaxed font-medium">
              Leveraging our rich biodiversity to pioneer sustainable agricultural technologies and carbon-neutral solutions that respect our ancestry.
            </p>
          </div>
          
          <div className="p-10 md:p-16 bg-white/5 border border-white/10 rounded-[3rem] space-y-6 group hover:border-indigo-500/30 transition-all flex flex-col items-center">
            <div className="w-20 h-20 bg-indigo-500/10 rounded-[2rem] flex items-center justify-center text-indigo-400 text-4xl font-black italic group-hover:scale-110 transition-transform">02</div>
            <h3 className="text-white font-black text-2xl md:text-3xl uppercase tracking-wider">Creative Tech</h3>
            <p className="text-slate-500 text-base md:text-lg leading-relaxed font-medium">
              Fusing Naga artistry with digital media, animation, and game design to export our unique culture to the global digital stage.
            </p>
          </div>
        </div>

        {/* Quote Block */}
        <div className="space-y-10 py-20 border-y border-white/5 relative overflow-hidden">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-cyan-500/5 blur-3xl rounded-full opacity-20"></div>
           <blockquote className="text-3xl md:text-5xl text-white font-black italic tracking-tight leading-tight max-w-4xl mx-auto relative z-10">
             "We aren't just consumers of technology anymore; we are becoming creators. The mountains no longer isolate us; they inspire us to reach for the cloud."
           </blockquote>
           <div className="flex flex-col items-center space-y-2 relative z-10">
              <div className="w-12 h-0.5 bg-cyan-500"></div>
              <p className="text-cyan-500 font-black uppercase tracking-[0.5em] text-xs md:text-sm">ABU METHA, 2024 VISION SUMMIT</p>
           </div>
        </div>

        {/* Roadmap Final Chapter */}
        <div className="space-y-8 pb-12">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase tracking-[0.1em]">The 2030 Roadmap</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <p className="text-slate-400 text-lg md:text-2xl leading-relaxed font-light">
              The roadmap is clear: connectivity, education, and empowerment. By 2030, the aim is to have Kohima and Dimapur recognized as secondary tech hubs in the ASEAN region.
            </p>
            <p className="text-slate-400 text-lg md:text-2xl leading-relaxed font-light">
              Through policy shifts that favor startups and the 'Catch Them Young' initiative, the state is building a holistic ecosystem where innovation isn't just a buzzword, but a way of life for every citizen of Nagaland.
            </p>
          </div>
          
          <div className="pt-16">
            <button 
              onClick={onBack}
              className="px-12 py-5 bg-white text-black font-black text-xs md:text-sm uppercase tracking-[0.4em] rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_20px_40px_-10px_rgba(255,255,255,0.2)]"
            >
              Back to Portfolio
            </button>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default NagaInnovationArticle;
