
import React, { useState, useEffect } from 'react';

interface ContactDetailProps {
  onBack: () => void;
}

const ContactDetail: React.FC<ContactDetailProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: 'Policy Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', reason: 'Policy Inquiry', message: '' });
    }, 1500);
  };

  const reasons = [
    'Policy Inquiry',
    'Youth Empowerment Program',
    'Cultural Partnership',
    'Sports & Athletic Excellence',
    'Press & Media',
    'General Consultation'
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-32 bg-[#020617] pb-24 relative overflow-hidden">
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full -z-10"></div>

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="space-y-6">
              <div className="inline-block px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em]">
                Direct Communication
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tighter py-2">
                Connect with the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-500">Vision.</span>
              </h1>
              <p className="text-xl text-slate-400 font-light leading-relaxed">
                Directly engage with our leadership for inquiries regarding Nagaland's roadmap and progressive policies.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] group">
              <h3 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-4">Official Email</h3>
              <p className="text-2xl font-black text-indigo-400 mb-2">contact@abumetha.com</p>
              <p className="text-slate-500 text-sm">Monitored daily by our communications team.</p>
            </div>
          </div>

          <div className="animate-in fade-in slide-in-from-right-8 duration-700">
            {submitted ? (
              <div className="h-full bg-slate-900/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] p-12 flex flex-col items-center justify-center text-center space-y-6 shadow-2xl">
                <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h2 className="text-3xl font-black text-white">Message Dispatched</h2>
                <p className="text-slate-400 leading-relaxed">Thank you for your inquiry. We prioritize every communication related to our state's growth.</p>
                <button onClick={() => setSubmitted(false)} className="px-10 py-4 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:scale-105 transition-transform">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-slate-900/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] p-8 md:p-12 space-y-8 shadow-2xl">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Your Identity</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-indigo-500/50 transition-all font-light" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Email Contact</label>
                  <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="email@address.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-indigo-500/50 transition-all font-light" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Inquiry Domain</label>
                  <select value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-indigo-500/50 transition-all font-bold appearance-none cursor-pointer">
                    {reasons.map(r => <option key={r} value={r} className="bg-slate-900 text-white">{r}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Detailed Message</label>
                  <textarea required rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} placeholder="How can we collaborate on the vision?" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-indigo-500/50 transition-all font-light resize-none" />
                </div>

                <button disabled={isSubmitting} className="w-full py-5 bg-indigo-500 text-white font-black text-xs uppercase tracking-[0.3em] rounded-2xl flex items-center justify-center gap-3 hover:bg-indigo-400 transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 shadow-xl shadow-indigo-500/20">
                  {isSubmitting ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span> : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetail;
