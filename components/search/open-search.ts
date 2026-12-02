/** Opens the site search (the modal listens for this event; ⌘K / Ctrl+K also opens it). */
export const OPEN_SEARCH_EVENT = "kl:open-search";

export function openSearch() {
  window.dispatchEvent(new Event(OPEN_SEARCH_EVENT));
}
