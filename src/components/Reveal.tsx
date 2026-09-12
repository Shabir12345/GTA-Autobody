import React, { useEffect, useRef } from 'react';

/**
 * One IntersectionObserver shared by every reveal on the page, instead of a
 * motion component per element. Elements are unobserved once shown, so the
 * observer has nothing left to do after the first scroll-through.
 */
let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null;
  if (observer) return observer;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-visible');
        observer?.unobserve(el);
        // Drop the compositing hint once the transition has finished.
        el.addEventListener(
          'transitionend',
          () => el.classList.add('is-settled'),
          { once: true }
        );
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.01 }
  );

  return observer;
}

type Axis = 'y' | 'x';
type RevealTag = 'div' | 'section' | 'li' | 'span';

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  /** Stagger, in ms, applied as a CSS transition-delay. */
  delay?: number;
  axis?: Axis;
  as?: RevealTag;
  children: React.ReactNode;
}

export const Reveal: React.FC<RevealProps> = ({
  delay = 0,
  axis = 'y',
  as: Tag = 'div',
  children,
  style,
  ...rest
}) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = getObserver();
    if (!obs) {
      // No IntersectionObserver: show the content rather than hiding it.
      el.classList.add('is-visible', 'is-settled');
      return;
    }

    // Already on screen at mount (above the fold) — reveal without waiting for
    // a scroll event, which otherwise leaves the hero blank until first input.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('is-visible');
      return;
    }

    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  // One component renders several tag names, and the per-element prop types
  // (HTMLLIElement vs HTMLDivElement and so on) are not assignable to each
  // other. The props are structurally identical, so widen once here rather
  // than making every caller generic.
  const Element = Tag as React.ElementType;

  return (
    <Element
      ref={ref}
      data-reveal={axis === 'x' ? 'x' : ''}
      style={delay ? { ...style, ['--reveal-delay']: `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Element>
  );
};
