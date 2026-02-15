
import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../constants';
import { ServiceCategory } from '../types';

export const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<ServiceCategory | 'All'>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredItems = filter === 'All' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  const categories = ['All', ...Object.values(ServiceCategory)];

  const toggleExpand = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="portfolio" className="py-32 px-6 md:px-12 bg-[#020202]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <h2 className="text-[10px] font-brand tracking-[0.5em] uppercase mb-6 text-[#F58220]">The Archive</h2>
            <h3 className="text-4xl md:text-6xl font-brand leading-tight">GEOMETRIC <br/>PRECISION.</h3>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat as any);
                  setExpandedId(null);
                }}
                className={`px-8 py-3 text-[10px] font-bold tracking-[0.4em] uppercase transition-all duration-300 ${
                  filter === cat 
                    ? 'bg-[#F58220] text-white' 
                    : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'
                }`}
                style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {filteredItems.map((item) => {
            const isExpanded = expandedId === item.id;
            
            return (
              <div 
                key={item.id} 
                className="group relative overflow-hidden aspect-[4/5] bg-zinc-950"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className={`w-full h-full object-cover transition-all duration-1000 ${
                    isExpanded ? 'scale-110 blur-md opacity-20' : 'grayscale group-hover:grayscale-0 group-hover:scale-105 opacity-50 group-hover:opacity-80'
                  }`}
                />
                
                {/* Visual grid lines overlay */}
                <div className="absolute inset-0 border border-white/5 pointer-events-none" />
                
                <div className={`absolute inset-0 p-10 flex flex-col justify-end transition-all duration-700 ${
                  isExpanded ? 'bg-[#F58220]/10 backdrop-blur-sm' : ''
                }`}>
                  <div className={`transition-all duration-500 ${isExpanded ? 'mb-4' : 'transform translate-y-8 group-hover:translate-y-0'}`}>
                    <p className="text-[10px] font-brand tracking-widest mb-3 text-[#F58220]">{item.category}</p>
                    <h4 className="text-3xl font-brand mb-6 leading-none">{item.title}</h4>
                    
                    <div className="relative overflow-hidden transition-all duration-500">
                        <p className={`text-xs font-light tracking-wide leading-relaxed transition-all duration-500 ${
                        isExpanded 
                            ? 'opacity-100 max-h-[400px]' 
                            : 'opacity-0 group-hover:opacity-100 line-clamp-2 max-w-xs'
                        }`}>
                        {item.description}
                        </p>
                        
                        <button 
                        onClick={(e) => toggleExpand(e, item.id)}
                        className={`mt-6 text-[10px] font-brand tracking-[0.3em] uppercase flex items-center gap-3 transition-colors ${
                            isExpanded ? 'text-white' : 'text-white/60 hover:text-[#F58220]'
                        }`}
                        >
                        {isExpanded ? (
                            <>[-] CLOSE VIEW</>
                        ) : (
                            <>[+] EXPAND PERSPECTIVE</>
                        )}
                        </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
