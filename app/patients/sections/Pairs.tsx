import PairRow from "@/app/components/PairRow";
import type { MediaId } from "@/app/lib/media";
import { SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";

// Plan section 2. Phone left, portal right. Patient page rule: no
// correlation, association or cause words anywhere.
const PAIRS: { logs: string; sees: string; phone: MediaId; portal: MediaId }[] = [
  { logs: "Tap once when you take something", sees: "Adherence they can trust", phone: "A01", portal: "P04" },
  { logs: "Skip with a reason, like “ran out”", sees: "Why there's a gap, not just that there is one", phone: "A02", portal: "P10" },
  { logs: "Flag a symptom with when it happened", sees: "It at the top of their review, with what came before", phone: "A03", portal: "P03" },
  { logs: "Log food, cycle or vitals in your own words", sees: "It lined up on one timeline with everything else", phone: "A04", portal: "P11" },
  { logs: "Open the app after your visit", sees: "Your routine already updated: what's new, changed or stopped", phone: "A05", portal: "P12" },
];

export default function Pairs() {
  return (
    <section id="pairs" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1100px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>Seconds a day for you. The whole month for your clinician.</SectionHeading>
        </div>
        <div className="mt-16 space-y-24 md:space-y-28">
          {PAIRS.map((p) => (
            <PairRow
              key={p.phone}
              logs={{ label: p.logs }}
              sees={{ label: p.sees }}
              phoneSlot={p.phone}
              portalSlot={p.portal}
              logsEyebrow="You"
              seesEyebrow="Your clinician"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
