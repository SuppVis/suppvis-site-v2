import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import PortalFrame from "@/app/components/PortalFrame";

// Plan page 2, section 8. Reference thresholds (cycle, bowel, blood pressure)
// stay off the site until clinical review of the thresholds.
const AREAS = [
  { name: "Biometrics", body: "Shown against the patient's own usual range." },
  { name: "Bloodwork", body: "As the lab printed it, with a notice when the patient switches labs." },
  { name: "Food log", body: "A paper-style diary, with a lookback before each flag." },
  { name: "Cycle", body: "Cycle days on the same timeline as everything else." },
  { name: "Bowel movements", body: "Logged in the app and shown alongside the rest of the record." },
  { name: "Profile", body: "The whole-person view." },
];

export default function DataAreas() {
  return (
    <section id="data-areas" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1100px] mx-auto">
        <TealRule />
        <SectionHeading>The data areas.</SectionHeading>
        <ul className="mt-12 divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {AREAS.map((a, i) => (
            <li key={a.name}>
              <Reveal
                delay={(i % 3) * 0.06}
                className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_240px] gap-5 sm:gap-10 items-center py-6"
              >
                <div>
                  <h3 className="font-headline font-bold text-xl text-text-primary">{a.name}</h3>
                  <p className="mt-1.5 text-[15.5px] text-text-secondary leading-relaxed">{a.body}</p>
                </div>
                <PortalFrame screen={a.name} size="small" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
