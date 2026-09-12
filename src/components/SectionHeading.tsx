import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  badge: string;
  /** Words wrapped in underscores render in the serif italic accent face. */
  title: string;
  subtitle?: string;
  center?: boolean;
  /** id for the heading, so sections can be labelled by it. */
  id?: string;
}

/** Splits "Repair services for _every impact._" into plain and accent runs. */
function renderTitle(title: string) {
  return title.split(/(_[^_]+_)/g).map((chunk, i) => {
    if (chunk.startsWith('_') && chunk.endsWith('_') && chunk.length > 2) {
      return (
        <span key={i} className="font-serif italic text-zinc-500">
          {chunk.slice(1, -1)}
        </span>
      );
    }
    return <React.Fragment key={i}>{chunk}</React.Fragment>;
  });
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  center = false,
  id,
}) => {
  return (
    <div className={`mb-16 ${center ? 'text-center' : ''}`}>
      <Reveal as="span" axis="x" className="mb-4 block font-mono text-[10px] uppercase tracking-[0.4em] text-orange-500">
        {badge}
      </Reveal>
      <Reveal delay={100}>
        <h2
          id={id}
          className="text-4xl font-bold leading-tight tracking-tight text-white lg:text-5xl"
        >
          {renderTitle(title)}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-zinc-300">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
};
