import type { ReactNode } from "react";
import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import PortalFrame from "@/app/components/PortalFrame";
import PhoneFrame from "@/app/components/PhoneFrame";
import { ArrowLink } from "@/app/components/ScreenSection";
import { PATIENTS_HREF, PORTAL_HREF } from "@/app/lib/site";

const PATIENT_APP = [
  "The plan is the home screen.",
  "One-tap logging.",
  "Calm reminders.",
  "Honest skips.",
  "All their health data in one place.",
  "A voice in the visit.",
];

const PORTAL = [
  "Pre-charting done.",
  "Attention ranked by fixed clinical rules.",
  "Adherence you can quote.",
  "Context for every change.",
];

function Side({
  eyebrow,
  title,
  points,
  frame,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  points: string[];
  frame: ReactNode;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="h-full flex flex-col rounded-3xl bg-bg-secondary border border-white/5 p-7 sm:p-10">
      <p className="text-[11px] uppercase tracking-[0.15em] text-accent">{eyebrow}</p>
      <h3 className="mt-3 font-headline font-bold text-2xl md:text-3xl text-text-primary">{title}</h3>
      <ul className="mt-6 space-y-2.5">
        {points.map((p) => (
          <li key={p} className="flex gap-3 text-[15.5px] text-text-secondary">
            <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-8">{frame}</div>
      <div className="mt-8">
        <ArrowLink href={href}>{linkLabel}</ArrowLink>
      </div>
    </div>
  );
}

export default function TwoExperiences() {
  return (
    <section className="relative py-24 md:py-32 px-6">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>One platform, two experiences.</SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed">
              The patient app is where the record gets made. The portal is where
              the clinician reads it.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Reveal>
            <Side
              eyebrow="The patient app"
              title="Where the record gets made."
              points={PATIENT_APP}
              frame={<PhoneFrame screen="Dashboard" className="max-w-[220px]" />}
              href={PATIENTS_HREF}
              linkLabel="See the patient app"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Side
              eyebrow="The portal"
              title="Where the clinician reads it."
              points={PORTAL}
              frame={<PortalFrame screen="Patients roster" />}
              href={PORTAL_HREF}
              linkLabel="See the portal"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
