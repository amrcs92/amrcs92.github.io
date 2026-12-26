"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { DesktopIcon, GlobeIcon, PhoneIcon } from "@/components/icons";
import type { ProjectType } from "@/site.config";

type Item = { id: string; name: string; note: string; icon: string; panel: ReactNode };
export type WorkGroup = { type: ProjectType; label: string; items: Item[] };

const typeIcons = { web: GlobeIcon, mobile: PhoneIcon, desktop: DesktopIcon };

/**
 * Featured work: tabs by app type (web, mobile, desktop), then the projects of that type, one on stage at a time.
 * Every project is in the static HTML. With JavaScript on (`data-js` on <html>, set before first paint)
 * CSS hides all but the selected one, so the page never jumps; without it they simply stack.
 */
const onHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };
const hashId = () => location.hash.startsWith("#work-") ? decodeURIComponent(location.hash.slice(6)) : "";

export function WorkTabs({ groups, label }: { groups: WorkGroup[]; label: string }) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  // The address names the project on stage (#work-fakkerni), so it can be linked to.
  const fromHash = useSyncExternalStore(onHash, hashId, () => "");
  // `last` is the project each tab was left on, so coming back to a tab shows it again.
  const [last, setLast] = useState<Partial<Record<ProjectType, string>>>({});
  const [picked, setPicked] = useState(groups[0].items[0].id);

  const all = groups.flatMap((g) => g.items);
  const sel = all.some((p) => p.id === fromHash) ? fromHash : picked;
  const open = groups.findIndex((g) => g.items.some((p) => p.id === sel));

  // A linked project may be hidden when the browser looks for it: bring the section into view.
  useEffect(() => {
    if (all.some((p) => p.id === hashId())) requestAnimationFrame(() => document.getElementById("work-tabs")?.scrollIntoView({ block: "start" }));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on load
  }, []);

  function pick(type: ProjectType, id: string) {
    history.replaceState(null, "", `#work-${id}`); // no scroll, no hashchange event
    setPicked(id);
    setLast((l) => ({ ...l, [groups[open].type]: sel, [type]: id }));
  }

  function pickGroup(k: number, focus = false) {
    const g = groups[k];
    pick(g.type, last[g.type] ?? g.items[0].id);
    if (focus) tabs.current[k]?.focus();
  }

  function onKey(e: KeyboardEvent<HTMLButtonElement>, k: number) {
    const n = groups.length;
    const rtl = document.documentElement.dir === "rtl";
    const next = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    if (next) { e.preventDefault(); pickGroup((k + next + n) % n, true); }
    else if (e.key === "Home") { e.preventDefault(); pickGroup(0, true); }
    else if (e.key === "End") { e.preventDefault(); pickGroup(n - 1, true); }
  }

  return (
    <div className="cn-wk" id="work-tabs">
      <div className="cn-wk-tabs" role="tablist" aria-label={label}>
        {groups.map((g, k) => {
          const Icon = typeIcons[g.type];
          return (
            <button
              key={g.type}
              ref={(el) => { tabs.current[k] = el; }}
              type="button"
              role="tab"
              id={`work-tab-${g.type}`}
              aria-controls={`work-type-${g.type}`}
              aria-selected={k === open}
              tabIndex={k === open ? 0 : -1}
              className="cn-wk-tab"
              style={k === open ? { ["--brand" as string]: `var(--brand-${sel})` } : undefined}
              onClick={() => pickGroup(k)}
              onKeyDown={(e) => onKey(e, k)}
            >
              <Icon /><span>{g.label}</span><span className="cn-wk-n">{g.items.length}</span>
            </button>
          );
        })}
      </div>

      {groups.map((g, k) => (
        <div key={g.type} id={`work-type-${g.type}`} role="tabpanel" aria-labelledby={`work-tab-${g.type}`} className="cn-wk-type" data-off={k !== open || undefined}>
          <div className="cn-wk-dock" role="group" aria-label={g.label}>
            {g.items.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={p.id === sel}
                className="cn-wk-pick"
                style={{ ["--brand" as string]: `var(--brand-${p.id})` }}
                onClick={() => pick(g.type, p.id)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img src={p.icon} alt="" width={40} height={40} />
                <span><b>{p.name}</b><span className="cn-wk-note">{p.note}</span></span>
              </button>
            ))}
          </div>
          {g.items.map((p, i) => (
            <article
              key={p.id}
              id={`work-${p.id}`}
              className="cn-wk-stage"
              style={{ ["--brand" as string]: `var(--brand-${p.id})` }}
              data-off={(k === open ? p.id !== sel : i > 0) || undefined}
            >
              {p.panel}
            </article>
          ))}
        </div>
      ))}
    </div>
  );
}
