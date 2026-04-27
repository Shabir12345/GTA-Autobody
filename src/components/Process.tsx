import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { PROCESS } from '../data';

export const Process = () => {
  return (
    <section id="process" className="py-32 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          badge="Our Workflow"
          title="Seamless from _Impact to Ignition._"
          subtitle="We’ve engineered a streamlined process that minimizes your downtime and maximizes the quality of your vehicle's restoration."
          center
        />

        <div className="relative mt-32">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 lg:gap-8">
            {PROCESS.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative z-10 text-center group"
              >
                <div className="mx-auto w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xl font-bold text-zinc-600 transition-all duration-500 group-hover:border-orange-500 group-hover:text-orange-500 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.2)] mb-8">
                  {item.step}
                </div>
                <h4 className="text-lg font-bold text-white mb-4 tracking-tight group-hover:text-orange-500 transition-colors">{item.title}</h4>
                <p className="text-[11px] text-zinc-500 px-4 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
