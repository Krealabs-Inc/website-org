"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Renders `children` only once the box comes within `margin` of the screen,
 * so images further down the page are not downloaded with the page (the
 * browser's own lazy loading starts far earlier than that on phones). The
 * box keeps its size meanwhile (set it with `className`), so nothing shifts.
 */
export function NearView({
  children,
  className,
  style,
  margin = "300px",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  margin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return (
    <div ref={ref} className={className} style={style}>
      {near ? children : null}
    </div>
  );
}
