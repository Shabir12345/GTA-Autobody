import { Car, Phone, MapPin, Clock, ArrowUp, Mail } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, UNVERIFIED_CLAIMS, telHref } from '../data';
import { scrollToTop } from '../hooks/useSmoothScroll';

export const Footer = () => {
  const { established } = UNVERIFIED_CLAIMS;

  return (
    <footer className="border-t border-zinc-900 bg-black pb-16 pt-32 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-24 grid grid-cols-1 gap-20 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-10 flex items-center gap-3">
              <span className="rounded-lg bg-orange-500 p-2">
                <Car className="h-5 w-5 text-black" aria-hidden="true" />
              </span>
              <span className="text-2xl font-black uppercase tracking-tighter text-white">
                GTA <span className="text-zinc-500">Autobody</span>
              </span>
            </div>
            {/* "Since 2011" is gated until confirmed — see UNVERIFIED_CLAIMS. */}
            <p className="mb-10 max-w-xs text-sm font-light leading-relaxed text-zinc-400">
              Collision repair and paint in {BUSINESS_INFO.city}
              {established.verified ? `, since ${established.year}` : ''}. We handle insurance
              claims and give you a written estimate before any work starts.
            </p>
          </div>

          <nav aria-labelledby="footer-nav-heading">
            <h2
              id="footer-nav-heading"
              className="mb-10 text-[10px] font-bold uppercase tracking-widest text-white"
            >
              Navigation
            </h2>
            <ul className="space-y-5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-orange-500">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#quote" className="transition-colors hover:text-orange-500">
                  Get an estimate
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="mb-10 text-[10px] font-bold uppercase tracking-widest text-white">
              Areas we serve
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-5 font-mono text-xs">
              {BUSINESS_INFO.areas.map((area) => (
                <li key={area} className="uppercase tracking-tighter text-zinc-400">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-10 text-[10px] font-bold uppercase tracking-widest text-white">
              Get in touch
            </h2>
            <ul className="space-y-6 text-sm">
              <li>
                <a href={telHref} className="group flex items-center gap-4 transition-colors hover:text-orange-500">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 transition-colors group-hover:border-orange-500/30">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="group flex items-center gap-4 transition-colors hover:text-orange-500"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 transition-colors group-hover:border-orange-500/30">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${BUSINESS_INFO.name}, ${BUSINESS_INFO.street}, ${BUSINESS_INFO.city} ${BUSINESS_INFO.region}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 leading-relaxed transition-colors hover:text-orange-500"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-800 transition-colors group-hover:border-orange-500/30">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <address className="not-italic">{BUSINESS_INFO.address}</address>
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                {BUSINESS_INFO.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-10 border-t border-zinc-900 pt-12 md:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. Collision repair in{' '}
            {BUSINESS_INFO.city}, Ontario.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-800
                       transition-all hover:border-zinc-700 hover:bg-zinc-900 active:scale-90"
          >
            <ArrowUp className="h-4 w-4 text-white" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
