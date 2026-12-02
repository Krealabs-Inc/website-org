"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Category {
  title: string;
  items: { kind: string; name: string; tagline: string }[];
}

/**
 * Expertise stack: one tab per family of tools, arrow keys to switch.
 * Flat: underlined tabs, sharp rules, no pill and no card.
 */
export function StackTabs({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cat = categories[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      (active + (e.key === "ArrowRight" ? 1 : -1) + categories.length) %
      categories.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Familles d’outils"
        className="flex gap-x-8 overflow-x-auto border-b border-[var(--kl-encre)]/30 [scrollbar-width:none]"
        onKeyDown={onKey}
      >
        {categories.map((c, i) => (
          <button
            key={c.title}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`stack-tab-${i}`}
            aria-selected={i === active}
            aria-controls="stack-panel"
            tabIndex={i === active ? 0 : -1}
            className={cn(
              "-mb-px inline-flex min-h-[52px] shrink-0 items-baseline gap-2 border-b-[3px] pt-3 pb-3 text-[17px] font-semibold transition-colors duration-200",
              "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--kl-bocage)]",
              i === active
                ? "border-[var(--kl-encre)] text-[var(--kl-encre)]"
                : "border-transparent text-[#434B45] hover:text-[var(--kl-encre)]",
            )}
            onClick={() => setActive(i)}
          >
            {c.title}
            <span className="text-[13px] font-bold tabular-nums">
              {String(c.items.length).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="stack-panel"
        aria-labelledby={`stack-tab-${active}`}
        key={active}
      >
        <ul className="grid grid-cols-1 gap-x-[clamp(16px,2vw,32px)] sm:grid-cols-2 lg:grid-cols-4">
          {cat.items.map((item) => (
            <li
              key={item.name}
              className="border-b border-[var(--kl-encre)]/30 py-6"
            >
              <p className="kp-label">{item.kind}</p>
              <p className="mt-3 text-[clamp(22px,1.8vw,28px)] font-bold leading-[1.1] tracking-[-0.02em]">
                {item.name}
              </p>
              <p className="kp-caption mt-2">{item.tagline}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
