import type { ReactNode } from "react";
import { Reveal } from "./ui";

export type ValueCard = {
  icon: ReactNode;
  title: string;
  line: string;
  href: string;
  linkLabel: string;
};

// Six icon cards: heading, one line, one link to where the fact lives in depth.
export default function ValueGrid({ cards }: { cards: ValueCard[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {cards.map((c, i) => (
        <li key={c.title}>
          <Reveal
            delay={(i % 3) * 0.08}
            className="h-full flex flex-col rounded-3xl bg-bg-secondary border border-white/5 p-7 sm:p-8"
          >
            <span
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent"
              aria-hidden="true"
            >
              {c.icon}
            </span>
            <h3 className="mt-6 font-headline font-bold text-xl text-text-primary">{c.title}</h3>
            <p className="mt-3 text-[15px] text-text-secondary leading-relaxed">{c.line}</p>
            <a
              href={c.href}
              className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm text-accent font-semibold hover:text-accent-hover transition-colors"
            >
              {c.linkLabel}
              <span aria-hidden="true">&rarr;</span>
            </a>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
