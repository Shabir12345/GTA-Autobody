import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { SERVICES } from '../data';

export const Services = () => {
  return (
    <section id="services" className="relative py-32 bg-black overflow-hidden">
      {/* Background radial gradient for depth */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-zinc-900)_0%,_transparent_70%)] opacity-20 pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading 
          badge="Our Expertise"
          title="Repair Services for _Every Impact._"
          subtitle="From cosmetic detailing to major structural restoration, our facility is equipped with factory-grade diagnostics and precision finishing booths."
          center
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-24">
          {SERVICES.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-8 border border-zinc-900 group-hover:border-orange-500/30 transition-all duration-700 shadow-2xl">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />
                
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="p-4 rounded-2xl bg-zinc-950/80 backdrop-blur-xl border border-zinc-800 flex items-center justify-center w-fit mb-4 group-hover:border-orange-500/50 transition-colors">
                    <service.icon className="h-6 w-6 text-orange-500" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">{service.title}</h4>
                </div>
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed px-2 font-light">{service.benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
