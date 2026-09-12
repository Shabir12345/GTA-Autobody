import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { PORTFOLIO } from '../data';

export const Portfolio = () => {
  // Nothing to show until real job photos are added to PORTFOLIO in data.ts.
  // Rendering placeholder pairs here would be presenting stock images as this
  // shop's own work.
  if (PORTFOLIO.length === 0) return null;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-y border-zinc-900 bg-black py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="work-heading"
          badge="Our work"
          title="Before and _after._"
          subtitle="Drag the slider to see the same vehicle before the repair and once it left the shop."
          center
        />

        <ul className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-2">
          {PORTFOLIO.map((item, idx) => (
            <Reveal as="li" key={item.type} delay={idx * 150} className="space-y-8">
              <BeforeAfterSlider
                before={item.before}
                after={item.after}
                label={item.type}
              />
              <div className="flex items-end justify-between px-4">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-white">{item.type}</h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
                    In the shop: {item.time}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};
