import { ShieldCheck, Wrench, Paintbrush } from 'lucide-react';
import type { ImageName } from './generated/images';

/**
 * Opening hours in one structured place, so the text on the page and the
 * openingHoursSpecification in the structured data cannot drift apart.
 * 24-hour times; `days` uses schema.org day names.
 */
export const HOURS = [
  { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
  { days: ['Saturday'], opens: '09:00', closes: '14:00' },
] as const;

function to12Hour(time: string): string {
  const parts = time.split(':');
  const h = Number(parts[0] ?? 0);
  const m = Number(parts[1] ?? 0);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour}${suffix}` : `${hour}:${String(m).padStart(2, '0')}${suffix}`;
}

/** "Mon-Fri: 8AM - 6PM, Sat: 9AM - 2PM" */
export const hoursText = HOURS.map((block) => {
  const days: readonly string[] = block.days;
  const first = (days[0] ?? '').slice(0, 3);
  const last = (days[days.length - 1] ?? '').slice(0, 3);
  const label = days.length > 1 ? `${first}-${last}` : first;
  return `${label}: ${to12Hour(block.opens)} - ${to12Hour(block.closes)}`;
}).join(', ');

export const BUSINESS_INFO = {
  name: 'GTA Autobody',
  phone: '416-474-1615',
  street: '9 Tangiers Rd',
  city: 'North York',
  region: 'ON',
  postalCode: 'M3J 2B1',
  country: 'CA',
  address: '9 Tangiers Rd, North York, Ontario',
  email: 'info@gtaautobody.ca',
  geo: { latitude: 43.7656, longitude: -79.4891 },
  hours: hoursText,
  url: 'https://www.gtaautobody.ca',
  areas: [
    'North York',
    'Scarborough',
    'Etobicoke',
    'Vaughan',
    'Mississauga',
    'Markham',
    'Richmond Hill',
    'Brampton',
  ],
} as const;

/** Digits-only, for tel: and wa.me links. */
const phoneDigits = BUSINESS_INFO.phone.replace(/\D/g, '');
export const telHref = `tel:+1${phoneDigits}`;
export const whatsappHref = `https://wa.me/1${phoneDigits}`;

/**
 * Claims that are checkable by a customer and were not confirmed by the shop.
 *
 * Anything gated here is hidden until `verified` is set to true, so the live
 * site never publishes a number nobody has stood behind. Confirm the real
 * figures with the owner, update them, flip the flag.
 */
export const UNVERIFIED_CLAIMS = {
  /** Google rating and review count as shown on the Business Profile. */
  reviews: { verified: false, rating: 4.9, count: 0 },
  /** Year the shop opened; the footer previously stated 2011. */
  established: { verified: false, year: 2011 },
  /**
   * Warranty terms. The original copy promised a "Lifetime Warranty" on
   * structural work and a "lifetime color warranty" on paint.
   */
  lifetimeWarranty: { verified: false },
  /** Turnaround promise. The original copy promised a quote in 15 minutes. */
  fastQuote: { verified: false, minutes: 15 },
} as const;

/** Facts that hold regardless of the above, safe to state anywhere. */
export const TRUST_POINTS = [
  'Free written estimates',
  'Insurance claims coordinated',
  `${BUSINESS_INFO.street}, ${BUSINESS_INFO.city}`,
] as const;

export const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Our Work' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
] as const;

/**
 * Illustrative of the major Canadian carriers. Not a statement of formal
 * accreditation — see the heading in App.tsx.
 */
export const INSURERS = [
  'AVIVA',
  'INTACT',
  'DESJARDINS',
  'TD INSURANCE',
  'CO-OPERATORS',
  'ALLSTATE',
] as const;

interface Service {
  title: string;
  benefit: string;
  image: ImageName;
  icon: typeof ShieldCheck;
}

export const SERVICES: Service[] = [
  {
    title: 'Collision Repair',
    benefit:
      'Structural and panel repair after an accident, straightened and refitted so the vehicle sits and drives the way it did before.',
    image: 'collision',
    icon: ShieldCheck,
  },
  {
    title: 'Painting & Refinishing',
    benefit:
      'Colour matched to your vehicle code and sprayed in a dust-controlled booth, so a repaired panel blends into the ones beside it.',
    image: 'paint',
    icon: Paintbrush,
  },
  {
    title: 'Dents & Scratches',
    benefit:
      'Smaller cosmetic work, including paintless dent removal where the panel and paint allow it.',
    image: 'dent',
    icon: Wrench,
  },
];

export interface PortfolioItem {
  type: string;
  /** How long that specific job took. */
  time: string;
  before: ImageName;
  after: ImageName;
}

/**
 * Real before/after pairs from jobs the shop has actually done.
 *
 * Deliberately empty. The previous entries were stock images: one used the
 * hero photo as an "after", and both used the same photo as their "before" —
 * so dragging the slider showed two unrelated vehicles. Presenting that as
 * "Case Studies" of this shop's work is not something that should be live.
 *
 * Add two or three genuine pairs here (same vehicle, same angle, shot before
 * and after the repair) and the section renders itself again with no code
 * changes. Run `npm run images` after adding the files to assets-src/images.
 */
export const PORTFOLIO: PortfolioItem[] = [];

export const PROCESS = [
  {
    step: '01',
    title: 'Estimate',
    desc: 'We look over the vehicle and write up what the repair involves and what it costs.',
  },
  {
    step: '02',
    title: 'Claim',
    desc: 'If you are going through insurance, we deal with the adjuster and the authorization.',
  },
  {
    step: '03',
    title: 'Repair',
    desc: 'Structural and panel work to the manufacturer’s repair procedures for your vehicle.',
  },
  {
    step: '04',
    title: 'Refinish',
    desc: 'Paint mixed to your colour code, sprayed and cured in the booth.',
  },
  {
    step: '05',
    title: 'Handover',
    desc: 'A final check over the work, then the car goes back to you cleaned up.',
  },
] as const;

export const FAQS = [
  {
    q: 'Do you deal with my insurance company directly?',
    a: 'Yes. We handle the paperwork and talk to the adjuster, so you are not passing messages back and forth between us and your insurer.',
  },
  {
    q: 'How long will my repair take?',
    a: 'It depends on the damage and on how quickly parts arrive. We give you a timeline with your estimate and tell you if anything changes.',
  },
  {
    q: 'Is the estimate free?',
    a: 'Yes. Bring the vehicle in or call us, and there is no charge or obligation for the estimate.',
  },
  {
    q: 'Where are you located?',
    a: `We are at ${BUSINESS_INFO.street} in ${BUSINESS_INFO.city}, and we take work from across the GTA. Our hours are ${BUSINESS_INFO.hours}.`,
  },
] as const;
