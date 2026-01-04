
import React, { useEffect } from 'react';

interface LocationDetailProps {
  onBack: () => void;
}

const LocationDetail: React.FC<LocationDetailProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-24 md:pt-32 bg-[#020617] pb-24 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <button 
          onClick={onBack}
          className="group flex items-center gap-3 text-slate-500 hover:text-white transition-colors mb-16 uppercase text-[10px] font-black tracking-widest"
        >
          <svg className="w-5 h-5 transform group-hover:-translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Back to Profile
        </button>

        <div className="space-y-12 text-center">
          <div className="space-y-6 flex flex-col items-center">
            {/* Motivating Heading - Text Only, No Shape */}
            <div className="text-cyan-400 text-[10px] md:text-xs font-black uppercase tracking-[0.8em] opacity-80 mb-2">
              THE CENTER OF PROGRESSIVE POLICY
            </div>
            
            {/* Headline - Shape Removed */}
            <div className="w-full max-w-full overflow-hidden px-2 flex justify-center">
              <h1 className="text-[8vw] sm:text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tighter cursor-default transition-all group/h1 py-4 whitespace-nowrap flex items-center justify-center">
                Visit Kohima.
              </h1>
            </div>

            <p className="text-sm md:text-xl text-slate-400 font-light leading-relaxed max-w-2xl mx-auto">
              Our office is located in the heart of Nagaland's capital, where the future of our state is architected every day.
            </p>
          </div>

          {/* Real Google Maps Embed - Full Color */}
          <div className="relative w-full aspect-video rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl group bg-black">
             <iframe 
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57540.3807218683!2d94.07635292167969!3d25.669145600000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37462615456f966f%3A0xe6a8041d8e66e7!2sKohima%2C%20Nagaland!5e0!3m2!1sen!2sin!4v1709190000000!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full opacity-100 transition-all duration-700"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
             <div className="absolute inset-0 pointer-events-none border-[12px] border-black/20 rounded-[inherit]"></div>
          </div>

          <div className="flex justify-center pt-8">
            <a 
              href="https://maps.app.goo.gl/324Et1hPwwNdVomF8" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative px-10 py-5 md:px-12 md:py-6 bg-white text-black font-black text-[10px] md:text-xs uppercase tracking-[0.3em] rounded-full overflow-hidden transition-all duration-500 transform hover:scale-105 active:scale-95 shadow-[0_0_50px_rgba(255,255,255,0.15)] flex items-center gap-4"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-transparent to-indigo-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <span className="relative z-10">Open In Google Maps</span>
              <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationDetail;
