
import React from 'react';
import { SKILLS } from '../constants';

interface SkillsProps {
  onNavigateSkill?: (id: string) => void;
}

const Skills: React.FC<SkillsProps> = ({ onNavigateSkill }) => {
  return (
    <section id="skills" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Center-aligned Section Header */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-24 gap-4 md:gap-6">
          <div className="inline-block px-3 py-1 md:px-4 md:py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em]">Mastery</div>
          <h2 className="text-3xl md:text-8xl font-black text-white tracking-tighter">Strategic Impact</h2>
          <p className="text-slate-500 max-w-2xl text-sm md:text-xl font-light leading-relaxed">Multidisciplinary leadership bridging traditional Naga values with global 21st-century governance.</p>
        </div>

        {/* Responsive Grid: 2 columns on mobile, 3 on large screens */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
          {SKILLS.map((skill, index) => (
            <div 
              key={skill.id} 
              onClick={() => onNavigateSkill?.(skill.id)}
              className="group relative p-4 md:p-12 bg-black/40 border border-white/15 rounded-[1.5rem] md:rounded-[3.5rem] hover:bg-black/60 transition-all duration-700 overflow-hidden hover:border-white/20 hover:scale-[1.02] shadow-[0_15px_30px_-10px_rgba(0,0,0,0.8)] md:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] cursor-pointer"
            >
              <div className="absolute inset-0 bg-cyan-500/5 blur-[40px] md:blur-[80px] rounded-full group-hover:bg-cyan-500/10 transition-all duration-1000"></div>
              
              {/* Center-aligned Card Content */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="text-2xl md:text-5xl mb-4 md:mb-10 transform transition-all duration-700 group-hover:scale-125 group-hover:rotate-12 animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                  {skill.icon}
                </div>
                <p className="text-cyan-500 text-[7px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] mb-1 md:mb-4 opacity-80 group-hover:opacity-100 transition-opacity">{skill.category}</p>
                <h3 className="text-xs md:text-3xl font-black text-white mb-3 md:mb-8 tracking-tight group-hover:text-cyan-300 transition-colors leading-tight">
                  {skill.name}
                </h3>
                
                <div className="w-full h-[1px] md:h-[2.5px] bg-white/10 rounded-full overflow-hidden mb-3 md:mb-6">
                  <div className="h-full bg-gradient-to-r from-cyan-600 via-indigo-600 to-cyan-600 transition-all duration-[1.5s] ease-out animate-progress-loop" style={{ animationDelay: `${index * 0.4}s` }}></div>
                </div>
                
                <div className="flex items-center justify-center gap-1.5 md:gap-2 text-[7px] md:text-[9px] font-black text-slate-400 uppercase tracking-widest opacity-80 md:opacity-0 group-hover:opacity-100 transform translate-y-0 md:translate-y-1 md:group-hover:translate-y-0 transition-all duration-500">
                  <span className="hidden xs:inline">Read Insight</span>
                  <span className="xs:hidden">Details</span>
                  <svg className="w-3 h-3 md:w-4 md:h-4 text-cyan-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-8px) rotate(5deg); }
        }
        @keyframes progress-loop {
          0% { width: 10%; opacity: 0.3; }
          50% { width: 85%; opacity: 1; }
          100% { width: 10%; opacity: 0.3; }
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        .animate-progress-loop {
          animation: progress-loop 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Skills;
