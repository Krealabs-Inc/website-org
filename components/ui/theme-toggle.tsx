"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleThemeChange = () => {
    const current = resolvedTheme || theme;
    const newTheme = current === "dark" ? "light" : "dark";

    const rect = buttonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    const overlay = document.createElement("div");
    overlay.className = "theme-transition-overlay";
    overlay.style.setProperty("--x", `${(x / window.innerWidth) * 100}%`);
    overlay.style.setProperty("--y", `${(y / window.innerHeight) * 100}%`);
    overlay.style.setProperty(
      "--overlay-color",
      newTheme === "dark" ? "#173F31" : "#F7F6F2",
    );
    overlay.style.setProperty("--size", "0%");

    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add("active"));
    setTimeout(() => setTheme(newTheme), 150);
    setTimeout(() => overlay.remove(), 700);
  };

  // Charte Pièces : un interrupteur en pilule, le disque colza glisse
  // d'un côté à l'autre (clair à gauche, bocage à droite).
  if (!mounted) {
    return <span className="theme-switch" aria-hidden />;
  }

  const isDark = (resolvedTheme || theme) === "dark";

  return (
    <button
      ref={buttonRef}
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={handleThemeChange}
      className={cn("theme-switch", isDark && "is-dark")}
      aria-label="Thème sombre"
      title={isDark ? "Passer au thème clair" : "Passer au thème sombre"}
    >
      <span className="theme-switch-knob">
        {isDark ? <Moon aria-hidden /> : <Sun aria-hidden />}
      </span>
    </button>
  );
}
