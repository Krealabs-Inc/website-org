"use client";

import { useEffect, type RefObject } from "react";

/**
 * Calls `onProgress(p)` (0 → 1) as an element crosses the screen: 0 when its
 * top reaches `start` × the window height, 1 when its bottom reaches `end` ×
 * the window height. Read once per frame, only while scrolling or resizing;
 * no animation library. `onProgress` should write styles directly.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (p: number) => void,
  { start = 1, end = 0 }: { start?: number; end?: number } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = start * vh - end * vh + r.height;
      onProgress(Math.min(1, Math.max(0, (start * vh - r.top) / Math.max(1, span))));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, onProgress, start, end]);
}
