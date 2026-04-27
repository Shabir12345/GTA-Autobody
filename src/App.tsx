import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValue, useTransform } from 'framer-motion';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { FAQ } from './components/FAQ';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { Analytics } from "@vercel/analytics/react"

// --- Custom Cursor ---
const CustomCursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);
  
  const cursorX = useTransform(x, (val) => val - 16);
  const cursorY = useTransform(y, (val) => val - 16);

  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'drag'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const dragEl = target.closest('[data-cursor="drag"]');
      const clickableEl = target.closest('a, button, [role="button"], input, select, textarea, .cursor-pointer');
      
      if (dragEl) setCursorType('drag');
      else if (clickableEl) setCursorType('pointer');
      else setCursorType('default');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', () => setIsVisible(false));
    document.addEventListener('mouseenter', () => setIsVisible(true));

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div 
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-orange-500 z-[9999] pointer-events-none mix-blend-difference hidden lg:flex items-center justify-center overflow-hidden"
      style={{ 
        x: cursorX, 
        y: cursorY,
        scale: cursorType !== 'default' ? 2.5 : 1,
        backgroundColor: cursorType !== 'default' ? 'rgba(249, 115, 22, 0.2)' : 'rgba(249, 115, 22, 0)',
        borderWidth: cursorType === 'drag' ? 0 : 1
      }}
    >
      {cursorType === 'drag' && (
        <motion.span 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-[4px] font-black uppercase tracking-tighter text-orange-500"
        >
          Drag
        </motion.span>
      )}
    </motion.div>
  );
};

// --- Schema Markup Component ---
const SchemaMarkup = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoBodyShop",
    "name": "GTA Autobody",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "9 Tangiers Rd",
      "addressLocality": "North York",
      "addressRegion": "ON",
      "postalCode": "M3J 2B1",
      "addressCountry": "CA"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 43.7656,
      "longitude": -79.4891
    },
    "telephone": "+1-416-474-1615",
    "url": "https://gtaautobody.ca",
    "image": "https://gtaautobody.ca/images/hero.png",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "14:00"
      }
    ]
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-zinc-100 selection:bg-orange-500 selection:text-black">
      <Analytics />
      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9998] opacity-[0.03] mix-blend-overlay">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150" />
      </div>

      <SchemaMarkup />
      <CustomCursor />
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-orange-500 origin-left z-[100]" 
        style={{ scaleX }} 
      />

      <Navbar />
      
      <main>
        <Hero />
        
        {/* Trust Strip */}
        <section className="py-16 border-y border-zinc-900 bg-black overflow-hidden">
          <div className="flex whitespace-nowrap animate-infinite-scroll gap-20 items-center opacity-30 grayscale hover:opacity-100 transition-opacity duration-1000">
             {[1, 2].map((group) => (
               <div key={group} className="flex gap-20 items-center min-w-full justify-around font-black text-2xl tracking-[0.3em] text-zinc-500">
                  <span>AVIVA</span>
                  <span>INTACT</span>
                  <span>DESJARDINS</span>
                  <span>TD INSURANCE</span>
                  <span>CO-OPERATORS</span>
                  <span>ALLSTATE</span>
               </div>
             ))}
          </div>
        </section>

        <Services />
        <Portfolio />
        <Process />
        <FAQ />
        
        {/* Quote Section */}
        <section id="quote" className="py-32 bg-black border-t border-zinc-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
