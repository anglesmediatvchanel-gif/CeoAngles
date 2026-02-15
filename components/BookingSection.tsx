
import React, { useState } from 'react';
import { SERVICE_PACKAGES } from '../constants';
import { SessionPackage } from '../types';

export const BookingSection: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<SessionPackage | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="book" className="py-48 px-6 md:px-12 bg-[#020202]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <h2 className="text-[10px] font-brand tracking-[0.5em] uppercase mb-6 text-[#F58220]">The Exchange</h2>
          <h3 className="text-4xl md:text-6xl font-brand">COMMENCE <br/>PROJECT.</h3>
        </div>

        <div className="grid lg:grid-cols-12 gap-1 gap-y-24">
          {/* Packages */}
          <div className="lg:col-span-7 space-y-1">
            {SERVICE_PACKAGES.map((pkg) => (
              <div 
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg)}
                className={`group p-10 border transition-all cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center ${
                  selectedPackage?.id === pkg.id 
                    ? 'border-[#F58220] bg-[#F58220]/5' 
                    : 'border-white/5 bg-zinc-950 hover:border-white/20'
                }`}
              >
                <div className="space-y-2 mb-6 md:mb-0">
                  <p className="text-[10px] font-brand tracking-tighter text-[#F58220]">{pkg.category}</p>
                  <h5 className="text-2xl font-brand">{pkg.name}</h5>
                  <div className="flex items-center gap-4 text-[10px] font-mono opacity-40">
                    <span>DUR: {pkg.duration}</span>
                    <span>TYPE: ARCHIVAL</span>
                  </div>
                </div>
                
                <div className="text-right">
                    <p className="text-3xl font-brand mb-4">{pkg.price}</p>
                    <div className={`w-8 h-8 ml-auto border-2 flex items-center justify-center transition-colors ${selectedPackage?.id === pkg.id ? 'border-[#F58220] bg-[#F58220]' : 'border-white/10'}`}>
                        {selectedPackage?.id === pkg.id && <div className="w-2 h-2 bg-white" />}
                    </div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-5 bg-white text-black p-10 md:p-16 h-fit relative">
            {/* Design detail */}
            <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-[#F58220]"></div>
            
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-black text-[#F58220] flex items-center justify-center mb-10" style={{ clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)' }}>
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h4 className="text-3xl font-brand mb-4 uppercase tracking-tighter">COORDINATES RECEIVED.</h4>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest leading-loose">The studio will analyze your request and transmit a response within 24 hours.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-12 text-[10px] font-brand tracking-widest border-b-2 border-black pb-1 hover:text-[#F58220] hover:border-[#F58220] transition-colors"
                >
                  NEW TRANSMISSION
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-brand uppercase tracking-widest opacity-40 italic">IDENTIFIER</label>
                    <input required type="text" className="w-full bg-transparent border-b-2 border-black/10 py-3 text-sm font-bold placeholder:text-black/20 focus:outline-none focus:border-[#F58220] transition-colors" placeholder="Full Name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-brand uppercase tracking-widest opacity-40 italic">CHANNEL</label>
                    <input required type="email" className="w-full bg-transparent border-b-2 border-black/10 py-3 text-sm font-bold placeholder:text-black/20 focus:outline-none focus:border-[#F58220] transition-colors" placeholder="Email Address" />
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] font-brand uppercase tracking-widest opacity-40 italic">TEMPORAL</label>
                        <input required type="date" className="w-full bg-transparent border-b-2 border-black/10 py-3 text-sm font-bold focus:outline-none focus:border-[#F58220] transition-colors" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-brand uppercase tracking-widest opacity-40 italic">FOCUS</label>
                        <select className="w-full bg-transparent border-b-2 border-black/10 py-3 text-sm font-bold focus:outline-none focus:border-[#F58220] transition-colors appearance-none">
                            <option>Photography</option>
                            <option>Videography</option>
                            <option>Branding</option>
                        </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-brand uppercase tracking-widest opacity-40 italic">THE VISION</label>
                    <textarea rows={3} className="w-full bg-transparent border-b-2 border-black/10 py-3 text-sm font-bold placeholder:text-black/20 focus:outline-none focus:border-[#F58220] transition-colors" placeholder="Describe the geometric vision..."></textarea>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-black text-white font-brand py-6 uppercase tracking-[0.4em] text-[10px] hover:bg-[#F58220] transition-all disabled:opacity-50 flex items-center justify-center gap-4"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white/20 border-t-white animate-spin" />
                      PROCESSING...
                    </>
                  ) : 'TRANSMIT REQUEST'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
