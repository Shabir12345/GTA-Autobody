import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  badge: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  badge, 
  title, 
  subtitle, 
  light = false,
  center = false 
}) => {
  return (
    <div className={`mb-16 ${center ? 'text-center' : ''}`}>
      <motion.span 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-[10px] font-mono text-orange-500 uppercase tracking-[0.4em] mb-4 block"
      >
        {badge}
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`text-4xl lg:text-5xl font-bold tracking-tight leading-tight ${light ? 'text-white' : 'text-white'}`}
      >
        {title.split(' ').map((word, i) => (
          word.includes('_') ? 
            <span key={i} className="text-zinc-500 italic font-serif"> {word.replace('_', '')} </span> : 
            <span key={i}>{word} </span>
        ))}
      </motion.h2>
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 mt-6 max-w-2xl text-lg font-light leading-relaxed mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
