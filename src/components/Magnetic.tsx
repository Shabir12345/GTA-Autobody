import React, { useEffect, useRef, type ReactNode } from 'react';

interface MagneticProps {
  children: ReactNode;
  /** How far the element follows the pointer, as a fraction of the offset. */
  strength?: number;
}

/**
 * Nudges its child toward the pointer while hovered.
 *
 * The original version called setState on every mousemove, re-rendering the
 * subtree dozens of times a second. This eases the transform in a rAF loop
 * instead, so hovering renders nothing in React, and it opts out entirely for
 * coarse pointers and reduced-motion users.
 */
export const Magnetic: React.FC<MagneticProps> = ({ children, strength = 0.35 }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;

    const render = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      current.x += dx * 0.2;
      current.y += dy * 0.2;
      el.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;

      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        // Settled — snap exactly and stop burning frames.
        current.x = target.x;
        current.y = target.y;
        el.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(render);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      target.x = (e.clientX - (rect.left + rect.width / 2)) * strength;
      target.y = (e.clientY - (rect.top + rect.height / 2)) * strength;
      wake();
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [strength]);

  return <div ref={ref}>{children}</div>;
};
