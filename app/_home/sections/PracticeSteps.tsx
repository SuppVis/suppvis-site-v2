import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import PortalFrame from "@/app/components/PortalFrame";
import { PRODUCT } from "@/app/lib/stats";

// The three actions that belong to the clinic. Everything else is ours.
const STEPS = [
  {
    title: "Invite.",
    body: `The front desk sends a text link or hands over a QR card. Designed to take about ${PRODUCT.inviteSeconds} seconds.`,
    screen: "Invite a patient",
  },
  {
    title: "Read the Overview and copy to chart.",
    body: "Open the Overview before the visit, then copy the month into your own pre-chart template in one click.",
    screen: "Copy to chart",
  },
  {
    title: "Confirm the plan.",
    body: "One tap confirms what was decided. The patient sees what is new, changed or stopped.",
    screen: "Care plan",
  },
];

export default function PracticeSteps() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>{PRODUCT.clinicActionsWord} actions. No added charting.</SectionHeading>
        </div>

        <ol className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.1} className="h-full flex flex-col rounded-3xl bg-bg-secondary border border-white/5 p-7 sm:p-8">
                <span className="font-headline font-bold text-sm tracking-[0.15em] text-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-headline font-bold text-xl text-text-primary">{s.title}</h3>
                <p className="mt-3 text-[15px] text-text-secondary leading-relaxed">{s.body}</p>
                <div className="mt-auto pt-6">
                  <PortalFrame screen={s.screen} size="small" />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.2}>
          <p className="mt-10 text-center text-lg text-text-primary font-medium">
            Onboarding, reminders and support are our job.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
