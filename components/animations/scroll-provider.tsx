"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";

/**
 * Site-wide scroll behaviour, without a scroll library on page load:
 *
 * - Reveals: an IntersectionObserver puts `is-inview` on [data-scroll]
 *   elements as they enter the screen (once), and the CSS (globals.css,
 *   "Scroll reveal") does the rest. The hidden state is only armed once
 *   `has-scroll-fx` is set, never with prefers-reduced-motion, so content
 *   is never stuck invisible without JavaScript.
 * - Smooth wheel scrolling: Lenis, downloaded on the first wheel turn (touch
 *   keeps native scrolling), never with reduced motion.
 * - Next swaps pages without a reload: the observer is rebuilt per page.
 */
export function ScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    document.documentElement.classList.add("has-scroll-fx");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-inview");
          io.unobserve(entry.target);
        }
      },
      // Reveal a little before the element reaches the viewport edge.
      { rootMargin: "-8% 0px -8% 0px" },
    );
    document.querySelectorAll("[data-scroll]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lenis: { raf(t: number): void; destroy(): void } | null = null;
    let frame = 0;
    let cancelled = false;
    const start = () => {
      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
        const loop = (t: number) => {
          lenis?.raf(t);
          frame = requestAnimationFrame(loop);
        };
        frame = requestAnimationFrame(loop);
      });
    };
    window.addEventListener("wheel", start, { once: true, passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("wheel", start);
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
