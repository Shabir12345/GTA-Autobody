import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Camera, CheckCircle2, Loader2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export const ContactForm = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicle: '',
    details: '',
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
    else handleSubmit();
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl p-12 text-center"
      >
        <div className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-orange-500/20">
          <CheckCircle2 className="h-10 w-10 text-orange-500" />
        </div>
        <h3 className="text-3xl font-bold text-white mb-4">Request Received</h3>
        <p className="text-zinc-400 mb-8 max-w-sm mx-auto">
          Our estimators are reviewing your details. Expect a call or text at <span className="text-white font-medium">{formData.phone}</span> within 15 minutes.
        </p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="text-orange-500 font-mono text-[10px] uppercase tracking-widest hover:text-orange-400 transition-colors"
        >
          Send another request
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-zinc-900 rounded-3xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col lg:flex-row-reverse border-l-4 border-l-orange-500">
      <div className="lg:w-2/5 p-12 bg-black/50 backdrop-blur-xl border-l border-zinc-800 flex flex-col justify-between">
        <div>
          <h2 className="text-4xl font-semibold mb-6 text-white leading-tight">Get a <br/> <span className="text-zinc-500 italic font-serif">Guaranteed Quote.</span></h2>
          <p className="text-zinc-400 text-sm mb-12 max-w-sm font-light">Precision estimates for elite drivers. Your vehicle restoration starts with a single click.</p>
          
          <div className="space-y-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-mono transition-colors ${step >= s ? 'bg-orange-500 border-orange-500 text-black font-bold' : 'border-zinc-800 text-zinc-600'}`}>
                  {s}
                </div>
                <span className={`text-[10px] font-mono uppercase tracking-widest ${step === s ? 'text-white' : 'text-zinc-600'}`}>
                  {s === 1 ? 'Personal Info' : s === 2 ? 'Vehicle Specs' : 'Damage Details'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-zinc-800">
          <span className="text-[10px] text-zinc-600 font-mono tracking-widest uppercase">Response time: ~15 mins</span>
        </div>
      </div>

      <div className="lg:w-3/5 p-12 relative min-h-[500px]">
        <form onSubmit={handleNext} className="h-full flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-600">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-black border border-zinc-800 px-5 py-4 rounded-lg text-sm text-white focus:border-orange-500 focus:outline-none transition-all placeholder:text-zinc-800" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-600">Contact Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="(416) 000-0000" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-black border border-zinc-800 px-5 py-4 rounded-lg text-sm text-white focus:border-orange-500 focus:outline-none transition-all placeholder:text-zinc-800" 
                  />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-600">Vehicle Make / Model / Year</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. 2022 BMW X5" 
                    value={formData.vehicle}
                    onChange={(e) => setFormData({...formData, vehicle: e.target.value})}
                    className="w-full bg-black border border-zinc-800 px-5 py-4 rounded-lg text-sm text-white focus:border-orange-500 focus:outline-none transition-all placeholder:text-zinc-800" 
                  />
                </div>
                <div className="p-10 border border-dashed border-zinc-800 bg-zinc-950/30 rounded-lg flex flex-col items-center justify-center text-center hover:border-orange-500/50 transition-all group cursor-pointer">
                  <Camera className="h-6 w-6 text-zinc-700 group-hover:text-orange-500 mb-3 transition-colors" />
                  <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Optional: Add Photos</p>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-600">Damage Details</label>
                  <textarea 
                    required
                    rows={6} 
                    placeholder="Provide a brief description of the damage..." 
                    value={formData.details}
                    onChange={(e) => setFormData({...formData, details: e.target.value})}
                    className="w-full bg-black border border-zinc-800 px-5 py-4 rounded-lg text-sm text-white focus:border-orange-500 focus:outline-none transition-all resize-none placeholder:text-zinc-800" 
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-4 mt-12">
            {step > 1 && (
              <button 
                type="button"
                onClick={handleBack}
                className="px-6 py-4 rounded-lg font-bold text-white border border-zinc-800 hover:bg-zinc-900 transition-all flex items-center gap-2"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}
            <button 
              disabled={isSubmitting}
              type="submit" 
              className="flex-1 bg-orange-500 text-black py-4 rounded-lg font-bold hover:bg-orange-600 active:scale-[0.99] transition-all shadow-xl shadow-orange-500/10 flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  {step === 3 ? 'Submit Request' : 'Continue'}
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
