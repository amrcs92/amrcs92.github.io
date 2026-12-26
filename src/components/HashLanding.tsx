"use client";

import { useEffect } from "react";

const settle = 1000; // ms to keep holding the spot once the fonts and the page have loaded

/**
 * A link to a spot on the page (#videos, #work-fakkerni) lands there even though the page still
 * moves while it loads (web fonts rewrap the text). Holds the spot until the page has settled,
 * and lets go as soon as the visitor scrolls, taps or types. Reload and Back keep the visitor's own position.
 */
export function HashLanding() {
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id && document.getElementById(id);
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (!el || (nav && nav.type !== "navigate")) return;

    // A linked project lands on its tabs, not under them.
    const spot = el.closest(".cn-wk") ?? el;
    const land = () => spot.scrollIntoView({ block: "start", behavior: "instant" });
    const moved = new ResizeObserver(land);
    const input = ["wheel", "touchstart", "pointerdown", "keydown"];
    let timer = 0, done = false;
    const stop = () => {
      done = true;
      window.clearTimeout(timer);
      moved.disconnect();
      input.forEach((e) => window.removeEventListener(e, stop));
    };

    input.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    moved.observe(document.body); // also lands once right away
    const loaded = new Promise<void>((ok) => {
      if (document.readyState === "complete") ok();
      else window.addEventListener("load", () => ok(), { once: true });
    });
    Promise.all([document.fonts.ready, loaded]).then(() => { if (!done) { land(); timer = window.setTimeout(stop, settle); } });
    return stop;
  }, []);

  return null;
}
