import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";

const CARDS = [
  {
    title: "Taken?",
    body: "Which plan items were taken, on which days, at the dose that was set.",
  },
  {
    title: "Skipped?",
    body: "What was missed, and whether a quiet day was a skip or simply not logged.",
  },
  {
    title: "Why?",
    body: "The reason behind a skip, a change or a new item, in the patient's own words.",
  },
];

export default function BlindSpot() {
  return (
    <section className="relative py-24 md:py-32 px-6">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20">
          <div>
            <TealRule />
            <SectionHeading>The month between visits is invisible.</SectionHeading>
          </div>
          <Reveal delay={0.1}>
            <p className="text-lg text-text-secondary leading-relaxed">
              The clinic cannot see what was taken, what was skipped, or why.
              Visits open with reconstruction from memory. Adherence is a guess.{" "}
              <span className="text-text-primary font-medium">
                The EHR was never built to hold this record.
              </span>
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl bg-bg-secondary border border-white/5 p-7 sm:p-8">
                <h3 className="font-headline font-bold text-3xl text-text-primary">{c.title}</h3>
                <p className="mt-3 text-[15px] text-text-secondary leading-relaxed">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
