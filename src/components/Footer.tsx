import React from 'react';
import { Car, Phone, MapPin, Clock, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-black text-zinc-500 pt-32 pb-16 border-t border-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-10">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Car className="h-5 w-5 text-black" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white uppercase">GTA <span className="text-zinc-700">Autobody</span></span>
            </div>
            <p className="text-sm leading-relaxed font-light mb-10 text-zinc-500 max-w-xs">
              Setting the standard in Toronto collision repair since 2011. Factory standards. Direct billing. Excellence guaranteed on every restoration.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-10 uppercase tracking-widest text-[10px]">Navigation</h4>
            <ul className="space-y-5 text-sm">
              <li><a href="#services" className="hover:text-orange-500 transition-colors">Services</a></li>
              <li><a href="#work" className="hover:text-orange-500 transition-colors">Case Studies</a></li>
              <li><a href="#process" className="hover:text-orange-500 transition-colors">Our Process</a></li>
              <li><a href="#faq" className="hover:text-orange-500 transition-colors">Information</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-10 uppercase tracking-widest text-[10px]">Service Area</h4>
            <ul className="grid grid-cols-2 gap-y-5 gap-x-4 text-xs font-mono">
              {BUSINESS_INFO.areas.map(area => (
                <li key={area} className="text-zinc-700 hover:text-white transition-colors cursor-default uppercase tracking-tighter">{area}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-10 uppercase tracking-widest text-[10px]">Contact Nexus</h4>
            <div className="space-y-6 text-sm">
              <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-4 hover:text-orange-500 transition-colors group">
                <div className="w-10 h-10 rounded-full border border-zinc-900 flex items-center justify-center group-hover:border-orange-500/30 transition-colors">
                  <Phone className="h-4 w-4" />
                </div>
                {BUSINESS_INFO.phone}
              </a>
              <div className="flex items-start gap-4 leading-relaxed group">
                <div className="w-10 h-10 rounded-full border border-zinc-900 flex items-center justify-center group-hover:border-orange-500/30 transition-colors shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                {BUSINESS_INFO.address}
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full border border-zinc-900 flex items-center justify-center group-hover:border-orange-500/30 transition-colors">
                  <Clock className="h-4 w-4" />
                </div>
                {BUSINESS_INFO.hours}
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-10">
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-800 italic">
            © 2026 GTA AUTOBODY LIMITED. ELITE AUTOMOTIVE RESTORATION.
          </p>
          
          <div className="flex gap-12 text-[10px] font-mono uppercase tracking-widest text-zinc-700">
            <a href="#" className="hover:text-white transition-colors">Legal Notice</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>

          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-zinc-900 hover:border-zinc-700 transition-all active:scale-90"
          >
            <ArrowUp className="h-4 w-4 text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
};
