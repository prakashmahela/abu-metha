
import React from 'react';
import { EXPERIENCES } from '../constants';

interface ExperienceProps {
  onNavigateMilestone?: (id: string) => void;
}

const Experience: React.FC<ExperienceProps> = ({ onNavigateMilestone }) => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <div className="inline-block px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-500 text-[10px] font-black uppercase tracking-[0.3em]">Chronicle</div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter">Career Milestones</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-xl font-light leading-relaxed">The strategic evolution of a visionary leader.</p>
        </div>

        <div className="space-y-12 relative">
          {/* Animated Glowing Path */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/5 hidden md:block -translate-x-1/2 overflow-hidden">
             <div className="w-full h-full bg-gradient-to-b from-cyan-500/0 via-cyan-500/40 to-cyan-500/0 animate-scan-y"></div>
          </div>

          {EXPERIENCES.map((exp, index) => (
            <div key={exp.id} className={`flex flex-col md:flex-row items-center gap-4 md:gap-3 group ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              {/* Card Container Column */}
              <div className="flex-1 w-full flex justify-center md:justify-end group-even:md:justify-start">
                <div 
                  className="relative w-full max-w-[500px] cursor-pointer"
                  onClick={() => onNavigateMilestone?.(exp.id)}
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 rounded-[2.5rem] blur-xl opacity-30 animate-pulse-slow"></div>
                  
                  {/* Updated border from white/5 to white/15 for better visibility */}
                  <div className="relative p-10 md:p-12 bg-black/60 backdrop-blur-3xl border border-white/15 rounded-[2.5rem] transition-all duration-700 group-hover:bg-black/70 group-hover:border-cyan-500/40 group-hover:-translate-y-2 shadow-2xl h-full flex flex-col justify-center min-h-[300px] animate-float-subtle" style={{ animationDelay: `${index * 0.5}s` }}>
                    <span className="text-cyan-400 text-xs font-black uppercase tracking-[0.4em] mb-4 block opacity-80 group-hover:opacity-100 transition-opacity">{exp.period}</span>
                    <h3 className="text-3xl md:text-4xl font-black text-white group-hover:text-cyan-300 transition-colors mb-3 tracking-tight leading-[1.1]">
                      {exp.title}
                    </h3>
                    <p className="text-slate-400 text-base font-bold mb-6">{exp.organization}</p>
                    <p className="text-slate-500 leading-relaxed text-base md:text-lg font-light group-hover:text-slate-300 transition-colors mb-8">
                      {exp.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-3 mt-auto">
                      {exp.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:text-white group-hover:border-cyan-500/30 transition-all cursor-default backdrop-blur-sm">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="absolute top-10 right-10 opacity-40 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0 animate-bounce-horizontal">
                      <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Central Marker Column */}
              <div className="relative z-10 hidden md:flex items-center justify-center">
                <div className="w-16 h-16 bg-[#000105] border border-white/20 rounded-2xl flex items-center justify-center text-white transition-all duration-700 transform rotate-12 group-hover:rotate-0 group-hover:scale-110 group-hover:border-cyan-500/50 shadow-[0_0_30px_rgba(0,0,0,1)] ring-4 ring-[#000105] animate-spin-slow">
                  <span className="group-hover:text-cyan-400 transition-colors text-xl font-black -rotate-12 group-hover:rotate-0">{index + 1}</span>
                </div>
              </div>

              <div className="flex-1 hidden md:block"></div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes scan-y {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes float-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes bounce-horizontal {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(5px); }
        }
        @keyframes spin-slow {
          0% { transform: rotate(12deg); }
          50% { transform: rotate(18deg); }
          100% { transform: rotate(12deg); }
        }
        .animate-scan-y {
          animation: scan-y 12s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .animate-float-subtle {
          animation: float-subtle 6s ease-in-out infinite;
        }
        .animate-bounce-horizontal {
          animation: bounce-horizontal 2s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Experience;
