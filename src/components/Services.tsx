import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { Picture } from './Picture';
import { SERVICES } from '../data';

export const Services = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-black py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-full w-full -translate-x-1/2
                   bg-[radial-gradient(circle_at_center,_var(--color-zinc-900)_0%,_transparent_70%)] opacity-20"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="services-heading"
          badge="What we do"
          title="Repair work for _every kind of impact._"
          subtitle="Structural repair, paint, and the smaller cosmetic jobs — handled in one shop, so the car does not move between trades."
          center
        />

        <ul className="mt-24 grid grid-cols-1 gap-12 md:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <Reveal as="li" key={service.title} delay={idx * 100} className="group">
              <div
                className="relative mb-8 aspect-[4/5] overflow-hidden rounded-3xl border border-zinc-900
                           shadow-2xl transition-colors duration-500 group-hover:border-orange-500/30"
              >
                <Picture
                  name={service.image}
                  alt=""
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="h-full w-full object-cover opacity-40 grayscale transition-all duration-700
                             group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent
                             opacity-80 transition-opacity duration-500 group-hover:opacity-40"
                />

                <div className="absolute bottom-8 left-8 right-8">
                  <span
                    className="mb-4 flex w-fit items-center justify-center rounded-2xl border border-zinc-800
                               bg-zinc-950/80 p-4 backdrop-blur-xl transition-colors
                               group-hover:border-orange-500/50"
                  >
                    <service.icon className="h-6 w-6 text-orange-500" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-orange-500">
                    {service.title}
                  </h3>
                </div>
              </div>
              <p className="px-2 text-sm font-light leading-relaxed text-zinc-400">
                {service.benefit}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};
