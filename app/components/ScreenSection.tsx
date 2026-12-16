import type { ReactNode } from "react";

// Small shared link and label pieces. (The old ScreenSection layout was
// replaced by QuestionSection and PairRow in layout v3.1.)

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
