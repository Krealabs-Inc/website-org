"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

interface AmbientVideoProps {
  /** MP4 in /public/videos, rendered from ../krealabs-videos (Remotion). */
  src: string;
  poster: string;
  /** Accessible name of the video. */
  label: string;
  /** What the video says, for screen readers: the videos carry text. */
  transcript: string;
  className?: string;
}

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduced = () => window.matchMedia(REDUCE).matches;

/**
 * A muted, looping brand video that only plays while it is on screen.
 * - Nothing downloads until it nears the screen: not even the poster
 *   (posters are ~100 kB each, and some pages have seven of them).
 * - Paused off screen, so it never decodes for nothing.
 * - Reduced motion: no autoplay, the poster shows with controls so the
 *   visitor can choose to play it.
 */
export function AmbientVideo({ src, poster, label, transcript, className }: AmbientVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useSyncExternalStore(subscribe, getReduced, () => false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced || !near) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduced, near]);

  return (
    <figure className={cn("ambient-video", className)}>
      <video
        ref={ref}
        muted
        playsInline
        loop
        preload="none"
        poster={near ? poster : undefined}
        controls={reduced}
        aria-label={label}
      >
        {near && <source src={src} type="video/mp4" />}
      </video>
      <figcaption className="sr-only">{transcript}</figcaption>
    </figure>
  );
}
