"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { MEDIA, type MediaId } from "../lib/media";
import MediaSlot from "./MediaSlot";

export type Tab = { label: string; line: string; slotId: MediaId };

// Accessible tabs (WAI-ARIA tabs pattern, automatic activation). Arrow keys
// move between tabs, Home and End jump to the ends. Each panel holds one line
// and one media slot. Used for portal question 7 and the patient health hub.
export default function TabViewer({ tabs, label }: { tabs: Tab[]; label: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  function focusTab(i: number) {
    const next = (i + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const keys: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      focusTab(keys[e.key]);
    }
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
        {tabs.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.slotId}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`min-h-[44px] px-4 py-2 rounded-full border text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${
                selected
                  ? "bg-accent text-bg-primary border-accent"
                  : "border-white/10 text-text-secondary hover:text-text-primary hover:border-white/20"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tabs.map((t, i) => {
        const phone = MEDIA[t.slotId].frame === "phone";
        return (
          <div
            key={t.slotId}
            role="tabpanel"
            id={`${base}-panel-${i}`}
            aria-labelledby={`${base}-tab-${i}`}
            hidden={i !== active}
            tabIndex={0}
            className="mt-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-2xl"
          >
            <div
              className={
                phone
                  ? "grid grid-cols-1 md:grid-cols-[1fr_260px] gap-8 md:gap-16 items-center"
                  : "grid grid-cols-1 gap-8"
              }
            >
              <p className="min-w-0 text-lg text-text-secondary leading-relaxed max-w-[52ch]">{t.line}</p>
              <div className={`min-w-0 ${phone ? "" : "max-w-[860px]"}`}>
                <MediaSlot id={t.slotId} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
