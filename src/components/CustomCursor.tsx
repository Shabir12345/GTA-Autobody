import { useEffect, useRef } from 'react';

/**
 * The accent ring that trails the pointer.
 *
 * Two deliberate departures from the original implementation:
 *
 * 1. No difference blend mode. A blended element moving over the page forces
 *    the browser to re-rasterize everything beneath it every frame; measuring
 *    the shipped build showed this cost roughly 6fps on its own and, together
 *    with the blended grain overlay, took scrolling from 60fps to 38fps.
 * 2. No React state per pointer event. Position is written straight to the
 *    node's transform inside a single rAF loop, so moving the mouse renders
 *    nothing in React.
 *
 * The native cursor is left visible: hiding it site-wide (`cursor: none`) made
 * the ring the only pointer feedback, which breaks text selection affordances
 * and anyone relying on OS cursor settings.
 */
export const CustomCursor = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on devices with a real pointer, and not when motion is reduced.
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const el = ref.current;
    if (!el) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };
    let raf = 0;
    let idleFrames = 0;
    let visible = false;

    const render = () => {
      // Exponential ease toward the pointer.
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      current.x += dx * 0.18;
      current.y += dy * 0.18;

      el.style.transform = `translate3d(${current.x - 16}px, ${current.y - 16}px, 0) scale(var(--cursor-scale, 1))`;

      // Park the loop once the ring has caught up, so an idle tab does no work.
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        if (++idleFrames > 4) {
          raf = 0;
          return;
        }
      } else {
        idleFrames = 0;
      }

      raf = requestAnimationFrame(render);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        el.style.opacity = '1';
      }
      wake();
    };

    // Hover styling is a class toggle, not a state update.
    const onPointerOver = (e: PointerEvent) => {
      const node = e.target as HTMLElement | null;
      if (!node?.closest) return;
      const interactive = node.closest(
        'a, button, [role="button"], input, select, textarea, label, [data-cursor]'
      );
      el.dataset.state = interactive
        ? (interactive.getAttribute('data-cursor') === 'drag' ? 'drag' : 'pointer')
        : 'default';
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-state="default"
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden h-8 w-8 items-center
                 justify-center overflow-hidden rounded-full border border-orange-500/70
                 opacity-0 transition-[opacity,background-color,border-color] duration-200
                 data-[state=drag]:bg-orange-500/25 data-[state=drag]:[--cursor-scale:2.6]
                 data-[state=pointer]:bg-orange-500/15 data-[state=pointer]:[--cursor-scale:2.2]
                 lg:flex"
      style={{ willChange: 'transform' }}
    />
  );
};
