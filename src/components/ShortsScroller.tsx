"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronIcon } from "@/components/icons";

/** The shorts row with a previous and a next arrow on either side. Each arrow scrolls by about one screen of shorts and greys out at its end. */
export function ShortsScroller({ children, prev, next }: { children: ReactNode; prev: string; next: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // In right-to-left pages scrollLeft runs from 0 down to negative values, so work with its size.
  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const pos = Math.abs(el.scrollLeft);
    setAtStart(pos < 4);
    setAtEnd(pos > el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [update]);

  const go = (d: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: d * (rtl ? -1 : 1) * el.clientWidth * 0.85, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <div className="cn-shorts-wrap">
      <button type="button" className="cn-arrow" onClick={() => go(-1)} disabled={atStart} aria-label={prev}>
        <span className="cn-rev"><ChevronIcon /></span>
      </button>
      <ul className="cn-shorts" ref={ref}>{children}</ul>
      <button type="button" className="cn-arrow" onClick={() => go(1)} disabled={atEnd} aria-label={next}>
        <ChevronIcon />
      </button>
    </div>
  );
}
