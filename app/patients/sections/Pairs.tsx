import PairRow from "@/app/components/PairRow";
import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import type { MediaId } from "@/app/lib/media";

// Layout plan v3.1, section 5: one patient action beside the portal result.
// Bowel entries stay free of scale references until clinical review.
const PAIRS: {
  logs: { label: string; line: string };
  sees: { label: string; line: string };
  phoneSlot: MediaId;
  portalSlot: MediaId;
}[] = [
  {
    logs: { label: "One tap when a dose is taken", line: "The dose appears exactly as the clinician set it." },
    sees: { label: "Adherence you can quote", line: "Taken, skipped and not logged, day by day." },
    phoneSlot: "A01",
    portalSlot: "P05",
  },
  {
    logs: { label: "A skip, with a reason like “ran out”", line: "Forgot, ran out and felt unwell are normal answers." },
    sees: { label: "Skip reasons, so a gap has an explanation", line: "Each gap carries the patient's own reason." },
    phoneSlot: "A02",
    portalSlot: "P15",
  },
  {
    logs: { label: "A symptom flag with severity and time", line: "Logged when it happens, not recalled weeks later." },
    sees: { label: "The flag at the top of To review, with what came before", line: "Ordered by fixed clinical rules." },
    phoneSlot: "A03",
    portalSlot: "P04",
  },
  {
    logs: { label: "A blood pressure or weight reading", line: "Entered in a few taps." },
    sees: { label: "The reading against their usual range", line: "Labeled by source." },
    phoneSlot: "A04",
    portalSlot: "P09",
  },
  {
    logs: { label: "Food in their own words, no calories", line: "A quick note, not a nutrition tracker." },
    sees: { label: "A paper-style diary you can scan", line: "Lined up with the days before each flag." },
    phoneSlot: "A05",
    portalSlot: "P11",
  },
  {
    logs: { label: "Period start and symptoms, no predictions", line: "Logged when it happens." },
    sees: { label: "Cycles aligned at day one", line: "With flags and metrics on top." },
    phoneSlot: "A06",
    portalSlot: "P12",
  },
  {
    logs: { label: "Bowel movements", line: "Logged in seconds." },
    sees: { label: "Patterns grouped for review", line: "Shown alongside the rest of the record." },
    phoneSlot: "A07",
    portalSlot: "P16",
  },
  {
    logs: { label: "What they want to discuss, before the visit", line: "In their own words." },
    sees: { label: "Their words, on the Overview", line: "Before they sit down." },
    phoneSlot: "A08",
    portalSlot: "P08",
  },
  {
    logs: { label: "Their routine updates after the visit", line: "New, Changed and Stopped markers on each item." },
    sees: { label: "The plan you confirmed in one tap", line: "From the after-visit summary you pasted." },
    phoneSlot: "A09",
    portalSlot: "P14",
  },
];

export default function Pairs() {
  return (
    <section id="pairs" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1100px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>Seconds a day for them. The whole month for you.</SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed">
              Each thing a patient logs becomes something the clinician can read.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 space-y-20 md:space-y-24">
          {PAIRS.map((p) => (
            <PairRow key={p.phoneSlot} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
