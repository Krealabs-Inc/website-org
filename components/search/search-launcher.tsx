"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { OPEN_SEARCH_EVENT } from "./open-search";

// The modal (and Fuse.js) only download the first time search is opened.
const SearchModal = dynamic(() => import("./search-modal").then((m) => m.SearchModal), { ssr: false });

/**
 * Listens for ⌘K / Ctrl+K and the menu's search button, then loads the
 * search modal, open. From then on the modal handles both itself.
 */
export function SearchLauncher() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) return;
    const load = () => setLoaded(true);
    const onKey = (e: KeyboardEvent) => {
      const cmd = navigator.platform.toUpperCase().includes("MAC") ? e.metaKey : e.ctrlKey;
      if (cmd && e.key.toLowerCase() === "k") {
        e.preventDefault();
        load();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, load);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, load);
    };
  }, [loaded]);

  return loaded ? <SearchModal defaultOpen /> : null;
}
