"use client";

import { useId, useState, type ReactNode } from "react";

export type Faq = { q: string; a: ReactNode };

// Accordion: each question is a button with aria-expanded; the answer panel
// uses the hidden attribute so closed answers leave the accessibility tree.
export default function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();

  return (
    <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
      {items.map((item, i) => {
        const expanded = open === i;
        const panelId = `${base}-faq-${i}`;
        return (
          <li key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : i)}
                className="w-full min-h-[44px] flex items-start justify-between gap-6 py-6 text-left font-headline font-bold text-lg text-text-primary hover:text-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded-md"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`mt-1 shrink-0 text-accent text-xl leading-none transition-transform duration-200 ${
                    expanded ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div id={panelId} hidden={!expanded} className="pb-6 pr-10 text-[16px] text-text-secondary leading-relaxed">
              {item.a}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
