import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { FAQS } from '../data';

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-32 bg-black overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading 
          badge="Support"
          title="Critical _Inquiries._"
          center
        />

        <div className="space-y-4 mt-20">
          {FAQS.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`group border transition-all duration-700 rounded-3xl overflow-hidden ${
                openIndex === idx 
                ? 'border-orange-500/30 bg-zinc-900/40 backdrop-blur-xl shadow-2xl' 
                : 'border-zinc-900 bg-zinc-950/30 hover:border-zinc-800'
              }`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-8 text-left flex justify-between items-center group/btn"
              >
                <h4 className={`font-bold text-lg tracking-tight transition-all duration-500 ${
                  openIndex === idx ? 'text-orange-500 translate-x-2' : 'text-zinc-200 group-hover/btn:text-white'
                }`}>
                  {item.q}
                </h4>
                <div className={`p-2 rounded-full transition-all duration-500 ${
                  openIndex === idx ? 'bg-orange-500/20 rotate-180' : 'bg-zinc-900 group-hover/btn:bg-zinc-800'
                }`}>
                  <ChevronDown className={`h-4 w-4 transition-colors ${
                    openIndex === idx ? 'text-orange-500' : 'text-zinc-500'
                  }`} />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                  >
                    <div className="px-8 pb-8 text-zinc-400 leading-relaxed text-sm font-light border-t border-zinc-900/50 pt-8">
                      <p className="max-w-2xl">{item.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
