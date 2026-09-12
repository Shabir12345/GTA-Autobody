import { ArrowRight, Star } from 'lucide-react';
import { BUSINESS_INFO, TRUST_POINTS, UNVERIFIED_CLAIMS } from '../data';
import { Magnetic } from './Magnetic';
import { Picture } from './Picture';

export const Hero = () => {
  const { reviews, established } = UNVERIFIED_CLAIMS;
  const yearsOpen = new Date().getFullYear() - established.year;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <Picture
          name="hero"
          alt=""
          priority
          className="h-full w-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p
            className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-orange-500/20
                       bg-orange-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-orange-400"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-orange-500" />
            </span>
            Collision repair in {BUSINESS_INFO.city}
          </p>

          <h1 className="mb-8 text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-8xl">
            Your accident <br />
            <span className="font-serif italic text-zinc-500">wasn’t planned.</span> <br />
            Your repair <span className="text-orange-500">should be.</span>
          </h1>

          <p className="mb-12 max-w-xl text-lg font-light leading-relaxed text-zinc-300 sm:text-xl">
            Collision and paint work at {BUSINESS_INFO.street} in {BUSINESS_INFO.city}. We write
            the estimate, deal with your insurer, and put the car back to the way it should be.
          </p>

          <div className="flex flex-col items-stretch gap-6 sm:flex-row sm:items-center">
            <Magnetic>
              <a
                href="#quote"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-orange-500 px-10 py-5
                           font-bold text-black shadow-2xl shadow-orange-500/20 transition-all
                           hover:bg-orange-400 active:scale-95 sm:w-auto"
              >
                Get a free estimate
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#services"
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-700
                           px-10 py-5 font-bold text-white transition-all hover:bg-zinc-900
                           active:scale-95 sm:w-auto"
              >
                See what we do
              </a>
            </Magnetic>
          </div>

          <ul className="mt-20 flex flex-wrap items-center gap-x-10 gap-y-6">
            {/*
              The Google rating and the years-in-business figure are gated in
              data.ts until the shop confirms them, so the page never publishes
              a number nobody has verified. Until then, state plain facts.
            */}
            {reviews.verified && (
              <li className="flex items-center gap-4">
                <span className="flex gap-0.5" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-orange-500 text-orange-500" />
                  ))}
                </span>
                <span className="h-8 w-px bg-zinc-800" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                  {reviews.rating} on Google
                  {reviews.count > 0 && ` · ${reviews.count} reviews`}
                </span>
              </li>
            )}

            {established.verified && (
              <li className="flex items-center gap-4">
                <span className="text-2xl font-bold text-white">{yearsOpen}+</span>
                <span className="font-mono text-[10px] uppercase leading-tight tracking-widest text-zinc-400">
                  Years in <br /> business
                </span>
              </li>
            )}

            {TRUST_POINTS.map((point) => (
              <li
                key={point}
                className="font-mono text-[10px] uppercase tracking-widest text-zinc-400"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-12 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          Scroll
        </span>
        <span className="h-12 w-px bg-gradient-to-b from-orange-500 to-transparent" />
      </div>
    </section>
  );
};
