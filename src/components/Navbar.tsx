import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, Car } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-zinc-800/50 py-4' : 'bg-transparent py-8'}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="bg-orange-500 p-2 rounded-lg shadow-lg shadow-orange-500/20">
            <Car className="h-5 w-5 text-black" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase">GTA <span className="text-zinc-600">Autobody</span></span>
        </motion.div>
        
        <div className="hidden md:flex items-center gap-12 text-[10px] font-mono uppercase tracking-[0.3em]">
          <a href="#services" className="text-zinc-400 hover:text-orange-500 transition-colors">Services</a>
          <a href="#work" className="text-zinc-400 hover:text-orange-500 transition-colors">Portfolio</a>
          <a href="#process" className="text-zinc-400 hover:text-orange-500 transition-colors">Process</a>
          <a href="#faq" className="text-zinc-400 hover:text-orange-500 transition-colors">Information</a>
          <a 
            href={`tel:${BUSINESS_INFO.phone}`} 
            className="flex items-center gap-3 bg-white text-black px-8 py-3 rounded-full hover:bg-orange-500 hover:text-black transition-all font-bold tracking-normal active:scale-95 shadow-xl"
          >
            <Phone className="h-4 w-4" />
            {BUSINESS_INFO.phone}
          </a>
        </div>

        <button className="md:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-950 border-b border-zinc-900 overflow-hidden"
          >
            <div className="px-4 py-12 flex flex-col gap-8 text-center uppercase font-mono tracking-widest text-sm">
              <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#work" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
              <a href="#process" onClick={() => setIsMenuOpen(false)}>Process</a>
              <a href="#faq" onClick={() => setIsMenuOpen(false)}>Information</a>
              <a href={`tel:${BUSINESS_INFO.phone}`} className="text-orange-500 font-bold">{BUSINESS_INFO.phone}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
