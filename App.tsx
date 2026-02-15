
import React from 'react';
import { Portfolio } from './components/Portfolio';
import { BookingSection } from './components/BookingSection';
import { AIChatAssistant } from './components/AIChatAssistant';

const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <svg viewBox="0 0 100 80" className="w-12 h-10 mb-1" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 5L95 75H5L50 5Z" stroke="#F58220" strokeWidth="4" />
      <circle cx="50" cy="50" r="12" stroke="#F58220" strokeWidth="2" />
      <path d="M50 38L58 45M58 45L55 55M55 55L45 55M45 55L42 45M42 45L50 38Z" stroke="#F58220" strokeWidth="1.5" />
      <path d="M50 38L62 38M58 45L65 52M55 55L55 65M45 55L35 60M42 45L35 40" stroke="#F58220" strokeWidth="1" />
    </svg>
    <div className="text-center">
      <div className="font-logo text-lg tracking-[0.2em] leading-none">ANGLES</div>
      <div className="text-[6px] tracking-[0.4em] opacity-60 uppercase">Creative Studios</div>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020202]">
      {/* Header */}
      <nav className="fixed top-0 left-0 w-full z-40 px-6 md:px-12 py-6 flex justify-between items-center pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-4">
          <Logo className="scale-75 origin-left" />
        </div>
        <div className="hidden md:flex gap-16 text-[10px] uppercase tracking-[0.4em] font-bold pointer-events-auto bg-white/5 backdrop-blur-3xl py-5 px-12 border border-white/10" style={{ clipPath: 'polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)' }}>
          <a href="#work" className="hover:text-[#F58220] transition-colors">Portfolio</a>
          <a href="#philosophy" className="hover:text-[#F58220] transition-colors">Philosophy</a>
          <a href="#book" className="text-[#F58220]">Book Session</a>
        </div>
        <div className="pointer-events-auto flex items-center gap-6">
          <a href="https://wa.me/263781606480" target="_blank" className="hidden lg:block text-[10px] font-bold tracking-widest text-zinc-400 hover:text-[#F58220] transition-colors">
            WHATSAPP US
          </a>
          <button className="md:hidden group">
            <div className="w-8 h-[2px] bg-white mb-2 group-hover:bg-[#F58220] transition-colors"></div>
            <div className="w-6 h-[2px] bg-white group-hover:bg-[#F58220] transition-colors"></div>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="h-screen relative overflow-hidden flex items-center justify-center angle-mask bg-[#050505]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1449156001533-cb39c7314260?q=80&w=1920&h=1080&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-30 grayscale hover:grayscale-0 transition-all duration-1000" 
            alt="Angles Studio"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#020202] via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 text-center max-w-6xl px-6">
          <p className="text-[10px] md:text-xs font-brand tracking-[0.8em] uppercase mb-12 text-[#F58220]">Linear / Structural / Cinematic</p>
          <h1 className="text-6xl md:text-[9vw] font-brand leading-[0.9] mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            A DIFFERENT <br/> PERSPECTIVE.
          </h1>
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center mt-12">
            <a href="#book" className="group relative px-16 py-6 overflow-hidden">
                <span className="relative z-10 text-xs font-bold uppercase tracking-[0.4em] text-black">Start Consultation</span>
                <div className="absolute inset-0 bg-white group-hover:bg-[#F58220] transition-colors" style={{ clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)' }} />
            </a>
            <a href="#work" className="text-[10px] uppercase tracking-[0.5em] font-bold border-b-2 border-white/20 pb-2 hover:border-[#F58220] transition-colors">
              Explore Archive
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="-mt-32 relative z-20">
        <section id="work">
            <Portfolio />
        </section>
        
        {/* Brand Philosophy Overlay */}
        <section id="philosophy" className="py-48 px-6 md:px-12 bg-white text-black angle-mask-reverse">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
            <div className="w-full md:w-1/2">
                <div className="relative">
                    <img src="https://images.unsplash.com/photo-1542641728-6ca359b085f4?q=80&w=800&h=1000&auto=format&fit=crop" className="w-full h-[600px] object-cover grayscale" style={{ clipPath: 'polygon(20% 0, 100% 0, 80% 100%, 0 100%)' }} />
                    <div className="absolute -bottom-10 -right-10 w-64 h-64 border-4 border-[#F58220] hidden md:block"></div>
                </div>
            </div>
            <div className="w-full md:w-1/2 space-y-10">
              <h2 className="text-[10px] font-brand tracking-[0.5em] uppercase text-[#F58220]">The Philosophy</h2>
              <h3 className="text-5xl md:text-7xl font-brand leading-tight">PRECISION OVER NOISE.</h3>
              <p className="text-xl text-zinc-600 font-light leading-relaxed">
                At Angles Creative Studios, we reject the generic. Every frame is a calculated intersection of light, shadow, and geometry. We believe that media shouldn't just be consumed; it should be navigated.
              </p>
              <div className="grid grid-cols-2 gap-12 pt-10">
                <div>
                  <h4 className="font-brand text-3xl mb-2">0.1s</h4>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">Shutter Accuracy</p>
                </div>
                <div>
                  <h4 className="font-brand text-3xl mb-2">8K</h4>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">Spatial Mastery</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
            <BookingSection />
        </section>
      </main>

      {/* Footer */}
      <footer className="py-32 px-6 md:px-12 bg-[#020202] border-t-2 border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="col-span-1 md:col-span-2">
            <Logo className="items-start mb-10 scale-125 origin-left" />
            <p className="text-zinc-600 max-w-sm text-sm leading-loose uppercase tracking-widest mt-6">
                Structural media house for the brave and the precise. Global operations from Zimbabwe & New York.
            </p>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-brand tracking-[0.4em] uppercase text-[#F58220]">Direct Line</h4>
            <ul className="space-y-4 text-xs font-bold tracking-widest uppercase">
              <li><a href="https://wa.me/263781606480" target="_blank" className="hover:text-[#F58220] transition-colors">+263 78 160 6480</a></li>
              <li><a href="https://wa.me/263787715386" target="_blank" className="hover:text-[#F58220] transition-colors">+263 78 771 5386</a></li>
              <li><a href="https://wa.me/263779910121" target="_blank" className="hover:text-[#F58220] transition-colors">+263 77 991 0121</a></li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-brand tracking-[0.4em] uppercase text-[#F58220]">Coordinate</h4>
            <p className="text-xs tracking-widest uppercase font-bold text-zinc-400">EMAIL</p>
            <p className="text-xs tracking-widest uppercase font-bold">anglescreativestudios@gmail.com</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <p className="text-[10px] uppercase tracking-[0.4em] opacity-20">EST. 2024 / ANGLES CREATIVE STUDIOS / ALL RIGHTS SECURED</p>
          <div className="flex gap-12 text-[10px] uppercase tracking-[0.4em] opacity-20">
            <a href="#" className="hover:opacity-100">Legal</a>
            <a href="#" className="hover:opacity-100">Cookie Protocol</a>
          </div>
        </div>
      </footer>

      {/* Floating AI Consultant */}
      <AIChatAssistant />
    </div>
  );
};

export default App;
