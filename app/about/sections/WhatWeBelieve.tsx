import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";

const BELIEFS = [
  {
    title: "The clinician decides",
    body: "Software organizes the record. Judgment stays with the person who holds the license.",
  },
  {
    title: "Evidence before AI",
    body: "The AI writes the words. The facts come from cited research.",
  },
  {
    title: "Patients deserve calm tools",
    body: "No streaks, no grades, no guilt. Honest records come from tools people can live with.",
  },
];

export default function WhatWeBelieve() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/40">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <TealRule />
        <SectionHeading>What we believe.</SectionHeading>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {BELIEFS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl bg-bg-primary border border-white/5 p-7 sm:p-8">
                <h3 className="font-headline font-bold text-xl text-text-primary">{b.title}</h3>
                <p className="mt-3 text-[15.5px] text-text-secondary leading-relaxed">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
