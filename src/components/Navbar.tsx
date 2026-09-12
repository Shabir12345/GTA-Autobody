import { useEffect, useRef, useState } from 'react';
import { Phone, Menu, X, Car } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, telHref } from '../data';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const next = window.scrollY > 20;
      // Only re-render when the boundary is actually crossed, instead of
      // calling setState on every scroll event.
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? 'border-b border-zinc-800/50 bg-black/80 py-4 backdrop-blur-xl'
          : 'bg-transparent py-8'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#main" className="flex items-center gap-3" aria-label={`${BUSINESS_INFO.name} home`}>
          <span className="rounded-lg bg-orange-500 p-2 shadow-lg shadow-orange-500/20">
            <Car className="h-5 w-5 text-black" aria-hidden="true" />
          </span>
          <span className="text-2xl font-black uppercase tracking-tighter text-white">
            GTA <span className="text-zinc-500">Autobody</span>
          </span>
        </a>

        <div className="hidden items-center gap-12 font-mono text-[10px] uppercase tracking-[0.3em] md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-zinc-400 transition-colors hover:text-orange-500"
            >
              {link.label}
            </a>
          ))}
          <a
            href={telHref}
            className="flex items-center gap-3 rounded-full bg-white px-8 py-3 font-bold tracking-normal
                       text-black shadow-xl transition-all hover:bg-orange-500 active:scale-95"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">Call </span>
            {BUSINESS_INFO.phone}
          </a>
        </div>

        <button
          type="button"
          className="p-2 text-white md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!isMenuOpen}
        className="border-b border-zinc-900 bg-zinc-950 md:hidden"
      >
        <div className="flex flex-col gap-8 px-4 py-12 text-center font-mono text-sm uppercase tracking-widest">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href={telHref} className="font-bold text-orange-500">
            {BUSINESS_INFO.phone}
          </a>
        </div>
      </div>
    </nav>
  );
};
