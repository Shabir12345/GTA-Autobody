import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export const FloatingActions = () => {
  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
      <motion.a 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={`https://wa.me/${BUSINESS_INFO.phone.replace(/-/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-500/20 group relative"
      >
        <MessageSquare className="h-6 w-6" />
        <span className="absolute right-full mr-4 bg-zinc-900 border border-zinc-800 text-white text-[10px] font-mono uppercase tracking-widest px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </motion.a>
      
      <motion.a 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={`tel:${BUSINESS_INFO.phone}`}
        className="w-14 h-14 bg-orange-500 text-black rounded-full flex items-center justify-center shadow-2xl shadow-orange-500/20 group relative"
      >
        <Phone className="h-6 w-6" />
        <span className="absolute right-full mr-4 bg-zinc-900 border border-zinc-800 text-white text-[10px] font-mono uppercase tracking-widest px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Call Experts
        </span>
      </motion.a>
    </div>
  );
};
