import type { MediaId } from "../lib/media";
import MediaSlot from "./MediaSlot";
import { Reveal, SectionDivider, SectionHeading, TealRule } from "./ui";

// One clinician question per section, answered by one media slot.
// Mobile: text first, visual second. Desktop: `reverse` swaps the sides.
export default function QuestionSection({
  question,
  answer,
  callouts,
  slotId,
  note,
  reverse = false,
}: {
  question: string;
  answer: string;
  callouts: [string, string] | [string, string, string];
  slotId: MediaId;
  note?: string;
  reverse?: boolean;
}) {
  return (
    <section
      id={slotId.toLowerCase()}
      className={`relative py-20 md:py-28 px-6 scroll-mt-20 ${reverse ? "bg-bg-secondary/40" : ""}`}
    >
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-10 lg:gap-16 items-center">
        <div className={`min-w-0 ${reverse ? "lg:order-2" : ""}`}>
          <TealRule />
          <SectionHeading>{question}</SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed">{answer}</p>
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
