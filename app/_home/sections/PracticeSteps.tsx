import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import MediaSlot from "@/app/components/MediaSlot";
import type { MediaId } from "@/app/lib/media";
import { PRODUCT } from "@/app/lib/stats";

// The three actions that belong to the clinic. Everything else is ours.
const STEPS: { title: string; body: string; slot: MediaId }[] = [
  {
    title: "Invite.",
    body: `The front desk sends a text link or hands over a QR card. Designed to take about ${PRODUCT.inviteSeconds} seconds.`,
    slot: "H03",
  },
  {
    title: "Read the Overview and copy to chart.",
    body: "Open the Overview before the visit, then copy the month into your own pre-chart template in one click.",
    slot: "H04",
  },
  {
    title: "Confirm the plan.",
    body: "Copy and paste the after-visit summary, then confirm the plan in one tap. The patient sees what is new, changed, or stopped, in their app.",
    slot: "H05",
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
                  <MediaSlot id={s.slot} />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
