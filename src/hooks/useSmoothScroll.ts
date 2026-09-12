import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Lenis smooth scrolling.
 *
 * Fixes three problems with the original setup:
 *
 * - The rAF loop was started with a self-recursive `requestAnimationFrame` and
 *   never cancelled. `lenis.destroy()` ran on unmount but the loop kept calling
 *   `lenis.raf()` on the destroyed instance forever, and React's StrictMode
 *   double-mount left two loops running against one instance.
 * - `duration: 1.2` meant every wheel tick took over a second to settle, which
 *   reads as sluggish. `lerp` follows the wheel continuously instead, so it
 *   feels immediate while still smoothing.
 * - Anchor clicks were not handled by Lenis, so nav links jumped instantly
 *   while wheel scrolling eased — two different behaviours on one page.
 */
/**
 * The live instance, so imperative scrolls (the back-to-top button) go through
 * Lenis instead of calling window.scrollTo, which desyncs it.
 */
let instance: Lenis | null = null;

export function scrollToTop() {
  if (instance) instance.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;

    const lenis = new Lenis({
      // Follow the wheel closely; higher is snappier.
      lerp: 0.12,
      wheelMultiplier: 1,
      smoothWheel: true,
      // Native scrolling on touch is already smooth and hijacking it costs
      // responsiveness on mobile.
      syncTouch: false,
      anchors: { offset: -96 },
    });

    instance = lenis;

    let raf = requestAnimationFrame(function loop(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      if (instance === lenis) instance = null;
    };
  }, []);
}
