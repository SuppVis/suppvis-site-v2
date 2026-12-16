import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";

const ROWS = [
  {
    title: "Better visits.",
    body: "Designed so the visit starts from the record, not from memory.",
  },
  {
    title: "Time returned.",
    body: "Pre-charting is done before the patient sits down, without adding a minute of charting.",
  },
  {
    title: "The clinician stays in charge.",
    body: "SuppVis organizes the record. Every judgment stays with the clinician.",
  },
  {
    title: "A practice that is present all month.",
    body: "Patients follow your plan every day, in an app built around it.",
  },
  {
    title: "A position no other tool holds.",
    body: "Wearables show metrics. Trackers hold logs. EHRs hold the visit. SuppVis holds the month between.",
  },
];

export default function WhyPractices() {
  return (
    <section className="relative py-24 md:py-32 px-6">
      <SectionDivider />
      <div className="max-w-[1000px] mx-auto">
        <TealRule />
        <SectionHeading>Why practices choose SuppVis.</SectionHeading>
        <ul className="mt-12 divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {ROWS.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={i * 0.06} className="grid grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] gap-2 md:gap-10 py-6">
                <h3 className="font-headline font-bold text-xl text-text-primary">{r.title}</h3>
                <p className="text-[15.5px] text-text-secondary leading-relaxed">{r.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
