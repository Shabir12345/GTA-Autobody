import { 
  ShieldCheck, 
  Clock, 
  Wrench, 
  Paintbrush, 
} from 'lucide-react';

export const BUSINESS_INFO = {
  name: "GTA Autobody",
  phone: "416-474-1615",
  address: "9 Tangiers Rd, North York, Ontario",
  email: "info@gtaautobody.ca",
  hours: "Mon-Fri: 8AM - 6PM, Sat: 9AM - 2PM",
  areas: ["North York", "Scarborough", "Etobicoke", "Vaughan", "Mississauga", "Markham", "Richmond Hill", "Brampton"]
};

export const SERVICES = [
  {
    title: "Collision Repair",
    benefit: "Restoring structural integrity and safety standards.",
    image: "/images/collision.png",
    icon: ShieldCheck
  },
  {
    title: "Refined Painting",
    benefit: "Dust-free booth finishing with lifetime color warranty.",
    image: "/images/paint.png",
    icon: Paintbrush
  },
  {
    title: "Dent & Scratch",
    benefit: "Paintless removal available for quick cosmetic fixes.",
    image: "/images/dent.png",
    icon: Wrench
  }
];

export const PORTFOLIO = [
  {
    type: "Quarter Panel Restoration",
    time: "4 Days",
    before: "/images/damaged.png",
    after: "/images/hero.png" // Using hero as a placeholder for "after" for now
  },
  {
    type: "Structural Alignment",
    time: "6 Days",
    before: "/images/damaged.png",
    after: "/images/collision.png"
  }
];

export const PROCESS = [
  { step: "01", title: "Assessment", desc: "Expert assessment and comprehensive quote delivery within 15 minutes." },
  { step: "02", title: "Claim Prep", desc: "We coordinate with your insurer to authorize and finalize claim coverage." },
  { step: "03", title: "Restoration", desc: "Certified restoration following factory blueprints and safety specs." },
  { step: "04", title: "Refinishing", desc: "Computerized paint matching and professional environmental curing." },
  { step: "05", title: "Delivery", desc: "Final diagnostic check and white-glove delivery back to you." }
];

export const FAQS = [
  { q: "Do you deal with my insurance directly?", a: "Yes. We coordinate all logistics with major Canadian insurance providers. We handle the paperwork, authorization, and direct billing." },
  { q: "How long will my repair take?", a: "Most collision repairs are finalized within 5-10 business days. We provide a firm milestone schedule at the estimation stage." },
  { q: "Is my estimate officially free?", a: "Yes. Our expert estimators provide a comprehensive quote with no obligation or overhead costs." },
  { q: "Do you offer a warranty on labor?", a: "We provide a Lifetime Warranty on all structural work and finishing. Your vehicle's integrity is protected for as long as you own it." }
];
