import { MessageSquare, Phone } from 'lucide-react';
import { BUSINESS_INFO, telHref, whatsappHref } from '../data';

/**
 * Persistent call and WhatsApp buttons. Hover and press feedback is plain CSS —
 * the original used motion components for a scale transform, which is exactly
 * what a transition already does.
 */
export const FloatingActions = () => {
  const button =
    'group relative flex h-14 w-14 items-center justify-center rounded-full shadow-2xl ' +
    'transition-transform duration-200 hover:scale-110 active:scale-90';

  const tooltip =
    'pointer-events-none absolute right-full mr-4 whitespace-nowrap rounded-lg border ' +
    'border-zinc-800 bg-zinc-900 px-3 py-2 font-mono text-[10px] uppercase tracking-widest ' +
    'text-white opacity-0 transition-opacity group-hover:opacity-100';

  // Rendered as a landmark, so the buttons are not orphaned content sitting
  // outside every region, and screen-reader users can jump straight to them.
  return (
    <nav
      aria-label="Contact shortcuts"
      className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4"
    >
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Message ${BUSINESS_INFO.name} on WhatsApp`}
        className={`${button} bg-[#25D366] text-white shadow-green-500/20`}
      >
        <MessageSquare className="h-6 w-6" aria-hidden="true" />
        <span className={tooltip} aria-hidden="true">
          WhatsApp us
        </span>
      </a>

      <a
        href={telHref}
        aria-label={`Call ${BUSINESS_INFO.name} at ${BUSINESS_INFO.phone}`}
        className={`${button} bg-orange-500 text-black shadow-orange-500/20`}
      >
        <Phone className="h-6 w-6" aria-hidden="true" />
        <span className={tooltip} aria-hidden="true">
          Call {BUSINESS_INFO.phone}
        </span>
      </a>
    </nav>
  );
};
