import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { PORTFOLIO } from '../data';

export const Portfolio = () => {
  return (
    <section id="work" className="py-32 bg-black border-y border-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          badge="Case Studies"
          title="Restored to _Showroom Specs._"
          subtitle="View our high-precision restoration portfolio. We don't just fix cars—we restore their factory identity through meticulous craftsmanship."
          center
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-24">
          {PORTFOLIO.map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="space-y-8"
            >
              <BeforeAfterSlider 
                before={item.before}
                after={item.after}
              />
              <div className="flex justify-between items-end px-4">
                <div>
                  <h4 className="text-xl font-bold text-white tracking-tight">{item.type}</h4>
                  <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest mt-2">Restoration Timeline: {item.time}</p>
                </div>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
