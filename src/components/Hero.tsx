import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import { Magnetic } from './Magnetic';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Image with Parallax effect */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          src="/images/hero.png" 
          alt="Luxury Car detailing" 
          className="w-full h-full object-cover grayscale transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-mono tracking-widest uppercase mb-8 w-fit">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500"></span>
              </span>
              Premium Collision Center
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold tracking-tight text-white leading-[0.9] mb-8">
              Your accident <br /> 
              <span className="text-zinc-600 font-serif italic">wasn't planned.</span> <br /> 
              Your recovery <span className="text-orange-500">should be.</span>
            </h1>

            <p className="text-xl text-zinc-400 mb-12 max-w-xl leading-relaxed font-light">
              Elite collision repair for GTA drivers who demand perfection. From structural restoration to factory-grade finishing, we restore more than just your vehicle—we restore your peace of mind.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <Magnetic>
                <a href="#quote" className="w-full sm:w-auto bg-orange-500 text-black px-10 py-5 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-orange-600 transition-all group active:scale-95 shadow-2xl shadow-orange-500/20">
                  Get My Free Estimate
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#work" className="w-full sm:w-auto px-10 py-5 rounded-xl font-bold text-white border border-zinc-800 hover:bg-zinc-900 transition-all flex items-center justify-center gap-3 active:scale-95">
                  Explore Our Work
                </a>
              </Magnetic>
            </div>

            <div className="mt-20 flex flex-wrap gap-12 items-center">
              <div className="flex items-center gap-4">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-orange-500 text-orange-500" />)}
                </div>
                <div className="h-8 w-px bg-zinc-800" />
                <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">4.9 Google Rating</p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-2xl font-bold text-white">15+</div>
                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest leading-tight">Years of <br/> Excellence</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Side scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
      >
        <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-orange-500 to-transparent" />
      </motion.div>
    </section>
  );
};
