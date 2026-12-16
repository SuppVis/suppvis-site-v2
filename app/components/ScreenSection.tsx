import type { ReactNode } from "react";
import { Reveal, SectionDivider, SectionHeading, TealRule } from "./ui";

// One screen per section: heading, short body, two or three callouts, and a
// PortalFrame or PhoneFrame beside it. Used by /portal and /patients.
export default function ScreenSection({
  id,
  heading,
  body,
  callouts = [],
  frame,
  flip = false,
  tinted = false,
}: {
  id: string;
  heading: string;
  body: ReactNode;
  callouts?: ReactNode[];
  frame: ReactNode;
  flip?: boolean;
  tinted?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative py-24 md:py-32 px-6 scroll-mt-20 ${tinted ? "bg-bg-secondary/40" : ""}`}
    >
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-10 lg:gap-16 items-center">
        <div className={flip ? "lg:order-2" : ""}>
          <TealRule />
          <SectionHeading>{heading}</SectionHeading>
          <Reveal delay={0.1}>
            <div className="mt-6 text-lg text-text-secondary leading-relaxed">{body}</div>
            {callouts.length > 0 && (
              <ul className="mt-8 space-y-3">
                {callouts.map((c, i) => (
                  <li key={i} className="flex gap-3 text-[15.5px] text-text-secondary leading-relaxed">
                    <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>
        <Reveal delay={0.15} className={flip ? "lg:order-1" : ""}>
          {frame}
        </Reveal>
      </div>
    </section>
  );
}

export function PlannedBadge() {
  return (
    <span className="inline-flex rounded-full border border-warning/30 bg-warning/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-warning">
      Planned
    </span>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-1.5 text-accent font-semibold hover:text-accent-hover transition-colors"
    >
      {children}
      <span aria-hidden="true">&rarr;</span>
    </a>
  );
}
