import type { ReactNode } from "react";

/** Content still to be supplied ("[À REMPLIR] …") shows as a visible placeholder, never as made-up copy. */
export function isTodo(text: string | undefined) {
  return !text || text.trim().startsWith("[À REMPLIR");
}

export function Fill({ text, fallback }: { text: string; fallback?: ReactNode }) {
  if (!text) return <>{fallback ?? null}</>;
  return isTodo(text) ? <span className="kp-todo">{text}</span> : <>{text}</>;
}

/** Small numbered section heading: « 01 — Réalisations ». */
export function SectionLabel({ n, children, className = "" }: { n: string; children: ReactNode; className?: string }) {
  return (
    <p className={`kp-label ${className}`}>
      <span>{n}</span>
      <span aria-hidden>—</span>
      <span>{children}</span>
    </p>
  );
}
