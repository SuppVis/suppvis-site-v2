import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import MediaSlot from "@/app/components/MediaSlot";
import type { MediaId } from "@/app/lib/media";

// Crops reuse portal slot IDs; no captures unique to this section.
const TILES: { title: string; body: string; slot: MediaId }[] = [
  {
    title: "Adherence a clinician can quote.",
    body: "Every item split into taken, skipped and not logged, day by day.",
    slot: "P05",
  },
  {
    title: "What each item is associated with.",
    body: "Timing in the patient's own record, with medications held constant. Associations, not causes.",
    slot: "P06",
  },
  {
    title: "Nothing taken stays hidden.",
    body: "Supplements the patient added on their own sit beside the plan, marked as self-added.",
    slot: "P03",
  },
  {
    title: "Interaction flags on the full stack.",
    body: "Plan items, self-added supplements and medications, flagged for the clinician to review.",
    slot: "P07",
  },
  {
    title: "Labs as the lab printed them.",
    body: "Results appear as printed, with context, and a notice when the patient switches labs.",
    slot: "P10",
  },
  {
    title: "One timeline for every change.",
    body: "Every start, stop, dose change and patient note, in order.",
    slot: "P14",
  },
];

export default function SeeTiles() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/40">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>What you see that you never could.</SectionHeading>
        </div>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TILES.map((t, i) => (
            <Reveal key={t.title} delay={(i % 3) * 0.08}>
              <div className="h-full flex flex-col rounded-3xl bg-bg-primary border border-white/5 p-6 sm:p-7">
                <MediaSlot id={t.slot} />
                <h3 className="mt-6 font-headline font-bold text-lg text-text-primary">{t.title}</h3>
                <p className="mt-2.5 text-[14.5px] text-text-secondary leading-relaxed">{t.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
