import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Picture } from './Picture';
import type { ImageName } from '../generated/images';

interface BeforeAfterSliderProps {
  before: ImageName;
  after: ImageName;
  /** What this job was, used to describe the control to screen readers. */
  label: string;
  labelBefore?: string;
  labelAfter?: string;
}

/**
 * Before/after comparison.
 *
 * Changes from the original: global mousemove/touchmove listeners were attached
 * on mount and stayed attached for the life of the page, re-registering on every
 * drag-state change; the handle was mouse-only with no keyboard path and no
 * accessible role. This uses pointer events (one code path for mouse, touch and
 * pen), binds the move listener only while dragging, and exposes the handle as a
 * real slider that responds to arrow keys.
 */
export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  before,
  after,
  label,
  labelBefore = 'Before',
  labelAfter = 'After',
}) => {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const positionFromEvent = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return null;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    return Math.min(100, Math.max(0, pct));
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const onMove = (e: PointerEvent) => {
      const next = positionFromEvent(e.clientX);
      if (next !== null) setPosition(next);
    };
    const stop = () => setIsDragging(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
    };
  }, [isDragging, positionFromEvent]);

  const onPointerDown = (e: React.PointerEvent) => {
    // Jump to the press location, then follow the pointer.
    const next = positionFromEvent(e.clientX);
    if (next !== null) setPosition(next);
    setIsDragging(true);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - step));
    else if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + step));
    else if (e.key === 'Home') setPosition(0);
    else if (e.key === 'End') setPosition(100);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={containerRef}
      data-cursor="drag"
      onPointerDown={onPointerDown}
      className="relative aspect-video w-full touch-pan-y select-none overflow-hidden rounded-2xl
                 border border-zinc-800 shadow-2xl"
    >
      {/* After image sits underneath; the before image is clipped over it. */}
      <Picture
        name={after}
        alt={`${label}, after the repair`}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div
        className="absolute inset-0 h-full w-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Picture
          name={before}
          alt={`${label}, before the repair`}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
      </div>

      <div
        className="absolute bottom-0 top-0 z-10 w-1 bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)]"
        style={{ left: `${position}%` }}
      >
        <button
          type="button"
          role="slider"
          aria-label={`Reveal the before and after of ${label}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% before, ${100 - Math.round(position)}% after`}
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
          className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2
                     cursor-ew-resize items-center justify-center rounded-full border-4
                     border-zinc-950 bg-orange-500 shadow-2xl"
        >
          <span className="flex gap-1" aria-hidden="true">
            <span className="h-3 w-1 rounded-full bg-black/50" />
            <span className="h-3 w-1 rounded-full bg-black/50" />
          </span>
        </button>
      </div>

      <span
        className="pointer-events-none absolute left-6 top-6 z-20 rounded border border-zinc-800
                   bg-black/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest
                   text-zinc-300 backdrop-blur-md"
      >
        {labelBefore}
      </span>
      <span
        className="pointer-events-none absolute right-6 top-6 z-20 rounded bg-orange-500 px-3 py-1.5
                   font-mono text-[10px] font-bold uppercase tracking-widest text-black shadow-lg"
      >
        {labelAfter}
      </span>
    </div>
  );
};
