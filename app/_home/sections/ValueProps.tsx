import type { ReactNode } from "react";
import { SectionDivider } from "@/app/components/ui";
import ValueGrid, { type ValueCard } from "@/app/components/ValueGrid";
import { PORTAL_HREF, TRUST_HREF } from "@/app/lib/site";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

const PORTAL = "See the portal";
const RULES = "See the clinical rules";

const CARDS: ValueCard[] = [
  {
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </Icon>
    ),
    title: "Walk in already caught up",
    line: "The whole month is ready before the visit: what changed, what's flagged, what they want to discuss.",
    href: `${PORTAL_HREF}#p02`,
    linkLabel: PORTAL,
  },
  {
    icon: (
      <Icon>
        <rect x="8" y="8" width="12" height="12" rx="2" />
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
      </Icon>
    ),
    title: "No added charting",
    line: "One click copies the month into your own pre-chart template, in your headings.",
    href: `${PORTAL_HREF}#p08`,
    linkLabel: PORTAL,
  },
  {
    icon: (
      <Icon>
        <path d="M12 3 3 8l9 5 9-5-9-5Z" />
        <path d="m3 13 9 5 9-5" />
      </Icon>
    ),
    title: "See the full stack",
    line: "What you prescribed, plus every supplement they added on their own.",
    href: `${PORTAL_HREF}#p04`,
    linkLabel: PORTAL,
  },
  {
    icon: (
      <Icon>
        <path d="M12 3 2 20h20L12 3Z" />
        <path d="M12 10v4" />
        <path d="M12 17h.01" />
      </Icon>
    ),
    title: "Catch interactions you'd miss",
    line: "Everything they take is checked against everything else, using reviewed rules.",
    href: TRUST_HREF,
    linkLabel: RULES,
  },
  {
    icon: (
      <Icon>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20H2" />
      </Icon>
    ),
    title: "Adherence you can quote",
    line: "Taken, skipped and not logged are kept separate, with skip reasons.",
    href: `${PORTAL_HREF}#p04`,
    linkLabel: PORTAL,
  },
  {
    icon: (
      <Icon>
        <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </Icon>
    ),
    title: "You stay in charge",
    line: "SuppVis organizes the record. You draw the conclusions.",
    href: TRUST_HREF,
    linkLabel: RULES,
  },
];

export default function ValueProps() {
  return (
    <section aria-label="What SuppVis gives your practice" className="relative py-24 md:py-32 px-6 bg-bg-secondary/40">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <ValueGrid cards={CARDS} />
      </div>
    </section>
  );
}
