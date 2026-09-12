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
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Reveal } from './components/Reveal';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { INSURERS } from './data';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  useSmoothScroll();

  return (
    <div className="relative min-h-screen bg-black text-zinc-100 selection:bg-orange-500 selection:text-black">
      <Analytics />

      <a href="#main" className="sr-focusable">
        Skip to main content
      </a>

      {/*
        Film grain. Fixed and unblended, so it composites once instead of
        forcing a full-page repaint on every scroll frame.
      */}
      <div
        aria-hidden="true"
        className="grain pointer-events-none fixed inset-0 z-[9998] opacity-[0.035]"
      />

      <CustomCursor />
      <ScrollProgress />

      <Navbar />

      <main id="main">
        <Hero />

        {/*
          Insurer names are illustrative of the major Canadian carriers, and the
          heading claims coordination rather than a formal partnership or
          accreditation. Confirm the actual direct-billing list with the shop
          before strengthening this wording.
        */}
        <section
          aria-labelledby="insurers-heading"
          className="overflow-hidden border-y border-zinc-900 bg-black py-16"
        >
          <h2
            id="insurers-heading"
            className="mb-10 text-center font-mono text-[10px] uppercase tracking-[0.4em] text-zinc-400"
          >
            Claims coordinated with
          </h2>
          <div
            className="flex animate-infinite-scroll items-center gap-20 whitespace-nowrap opacity-75
                       grayscale transition-opacity duration-700 hover:opacity-100"
          >
            {/* Duplicated once so the marquee can loop without a visible seam. */}
            {[0, 1].map((group) => (
              <div
                key={group}
                aria-hidden={group === 1}
                className="flex min-w-full items-center justify-around gap-20 text-2xl font-black
                           tracking-[0.3em] text-zinc-300"
              >
                {INSURERS.map((insurer) => (
                  <span key={insurer}>{insurer}</span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <Services />
        <Portfolio />
        <Process />
        <FAQ />

        <section id="quote" className="border-t border-zinc-900 bg-black py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
