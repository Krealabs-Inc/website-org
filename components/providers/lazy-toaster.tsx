"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Toaster = dynamic(() => import("sonner").then((m) => m.Toaster), { ssr: false });

/** Sonner's toaster, mounted once the browser is idle: toasts only follow a user action. */
export function LazyToaster() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const go = () => setReady(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(go, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(go, 2000);
    return () => window.clearTimeout(id);
  }, []);
  return ready ? <Toaster position="top-right" richColors /> : null;
}
