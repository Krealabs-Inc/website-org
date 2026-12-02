"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// three.js and the scenes load only once the gate opens.
const HomeThree = dynamic(() => import("./home-three"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Mounts the home page's single WebGL canvas on the first interaction
 * (mouse move, touch, scroll or key press), so the page is usable before
 * three.js takes the CPU. Until then (and without WebGL) every slot shows
 * its flat 2D version.
 */
export function HomeThreeGate() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!hasWebGL()) return;
    const go = () => setOpen(true);
    // The first sign of a person (mouse move, touch, scroll, key): three.js
    // never takes the CPU while the page is loading, and the still pieces
    // are already on screen until then.
    const events = ["pointermove", "pointerdown", "touchstart", "wheel", "scroll", "keydown"] as const;
    const once = () => {
      events.forEach((e) => window.removeEventListener(e, once));
      go();
    };
    events.forEach((e) => window.addEventListener(e, once, { passive: true, once: true }));
    return () => events.forEach((e) => window.removeEventListener(e, once));
  }, []);
  return open ? <HomeThree /> : null;
}
