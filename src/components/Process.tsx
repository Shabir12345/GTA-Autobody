import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { PROCESS } from '../data';

export const Process = () => {
  return (
    <section id="process" aria-labelledby="process-heading" className="bg-zinc-950 py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="process-heading"
          badge="How it works"
          title="From the first call to _picking it up._"
          subtitle="Five steps, so you know where your car is and what happens next."
          center
        />

        <div className="relative mt-32">
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-10 hidden h-px bg-gradient-to-r
                       from-transparent via-zinc-800 to-transparent lg:block"
          />

          <ol className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {PROCESS.map((item, idx) => (
              <Reveal
                as="li"
                key={item.step}
                delay={idx * 100}
                className="group relative z-10 text-center"
              >
                <span
                  className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full
                             border border-zinc-800 bg-zinc-900 text-xl font-bold text-zinc-500
                             transition-all duration-500 group-hover:border-orange-500
                             group-hover:text-orange-500
                             group-hover:shadow-[0_0_30px_rgba(249,115,22,0.2)]"
                >
                  {item.step}
                </span>
                <h3 className="mb-4 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-orange-500">
                  {item.title}
                </h3>
                <p className="px-4 text-xs font-light leading-relaxed text-zinc-400">{item.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
