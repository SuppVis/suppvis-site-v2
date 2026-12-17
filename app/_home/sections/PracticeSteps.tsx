import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import { PRODUCT } from "@/app/lib/stats";

const STEPS = [
  {
    title: "Between visits",
    body: "Patients follow the routine you set, in an app that takes seconds a day. SuppVis handles onboarding, reminders and support.",
  },
  {
    title: "Before the visit",
    body: "The Overview has the month ready: what was taken, what changed, what is flagged, and what the patient wants to talk about.",
  },
  {
    title: "After the visit",
    body: "Paste the after-visit summary and confirm the plan in one tap. The patient sees what is new, changed or stopped.",
  },
];

export default function PracticeSteps() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-36 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>How it works.</SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg md:text-xl text-text-secondary leading-relaxed">
              It starts with an invite from your front desk, by text or QR card,
              designed to take about {PRODUCT.inviteSeconds} seconds.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.1} className="h-full border-t border-accent/30 pt-6">
                <span className="font-headline font-bold text-sm tracking-[0.15em] text-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-headline font-bold text-xl text-text-primary">{s.title}</h3>
                <p className="mt-3 text-[15.5px] text-text-secondary leading-relaxed">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
