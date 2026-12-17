import type { ReactNode } from "react";
import type { MediaId } from "../lib/media";
import MediaSlot from "./MediaSlot";
import { Reveal, SectionDivider, SectionHeading, TealRule } from "./ui";

// One clinician question per section, answered by one media slot.
// Mobile: text first, visual second. Desktop: `reverse` swaps the sides.
// `children` renders between the answer and the callouts (for example the
// assistant's example prompts).
export default function QuestionSection({
  id,
  eyebrow,
  question,
  answer,
  callouts,
  slotId,
  note,
  reverse = false,
  children,
}: {
  id?: string;
  eyebrow?: ReactNode;
  question: string;
  answer?: string;
  callouts: string[];
  slotId: MediaId;
  note?: string;
  reverse?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      id={id ?? slotId.toLowerCase()}
      className={`relative py-24 md:py-32 px-6 scroll-mt-20 ${reverse ? "bg-bg-secondary/40" : ""}`}
    >
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 lg:gap-20 items-center">
        <div className={`min-w-0 ${reverse ? "lg:order-2" : ""}`}>
          <TealRule />
          {eyebrow && <div className="mb-4">{eyebrow}</div>}
          <SectionHeading>{question}</SectionHeading>
          <Reveal delay={0.1}>
            {answer && <p className="mt-6 text-lg text-text-secondary leading-relaxed">{answer}</p>}
            {children}
            <ul className="mt-8 space-y-3">
              {callouts.map((c) => (
                <li key={c} className="flex gap-3 text-[15.5px] text-text-secondary leading-relaxed">
                  <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.15} className={`min-w-0 ${reverse ? "lg:order-1" : ""}`}>
          <MediaSlot id={slotId} />
          {note && <p className="mt-4 text-sm text-text-muted leading-relaxed">{note}</p>}
        </Reveal>
      </div>
    </section>
  );
}
