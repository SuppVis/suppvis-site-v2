import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";

type Owner = "clinic" | "suppvis";

const LOOP: { step: string; owner: Owner; body: string }[] = [
  { step: "Invite", owner: "clinic", body: "The front desk sends the link." },
  { step: "Onboard", owner: "suppvis", body: "SuppVis sets the patient up." },
  { step: "Plan", owner: "clinic", body: "You set and confirm the plan." },
  { step: "Log", owner: "suppvis", body: "The patient logs in seconds a day." },
  { step: "Analyze", owner: "suppvis", body: "SuppVis organizes the record." },
  { step: "Pre-chart", owner: "suppvis", body: "The Overview is ready before the visit." },
  { step: "Visit", owner: "clinic", body: "Easily familiarize yourself with what happened since the last visit, and be fully prepared before you walk into the room." },
];

const clinicCount = LOOP.filter((s) => s.owner === "clinic").length;
const suppvisCount = LOOP.length - clinicCount;

export default function LoopStrip() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/40">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>The loop.</SectionHeading>
          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-text-secondary">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-accent" aria-hidden="true" />
                Your practice: {clinicCount} steps
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full border border-white/30" aria-hidden="true" />
                SuppVis and the patient: {suppvisCount} steps
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {LOOP.map((s) => {
              const clinic = s.owner === "clinic";
              return (
                <li
                  key={s.step}
                  className={`rounded-2xl p-5 border ${
                    clinic ? "bg-accent/[0.08] border-accent/40" : "bg-bg-primary border-white/[0.06]"
                  }`}
                >
                  <p className={`text-[10px] uppercase tracking-[0.15em] ${clinic ? "text-accent" : "text-text-muted"}`}>
                    {clinic ? "Your practice" : "SuppVis and the patient"}
                  </p>
                  <p className="mt-2 font-headline font-bold text-lg text-text-primary">{s.step}</p>
                  <p className="mt-1.5 text-[13.5px] text-text-secondary leading-snug">{s.body}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
