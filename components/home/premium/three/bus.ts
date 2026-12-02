/**
 * Plain shared state between the DOM sections and the 3D scenes, read each
 * frame by the scenes. No three.js here, so the sections stay light.
 */
export const threeBus = {
  /** Index of the service line being hovered or focused. */
  service: 0,
  /** Case studies currently under the mouse, by project slug. */
  hover: {} as Record<string, boolean>,
};

/** Marks a 3D slot as drawn, so its flat 2D stand-in can fade out. */
export function markThreeReady(el: HTMLElement | null) {
  el?.setAttribute("data-three-ready", "");
}

export function setActiveService(i: number) {
  threeBus.service = i;
}

export function setCaseHover(slug: string, on: boolean) {
  threeBus.hover[slug] = on;
}
