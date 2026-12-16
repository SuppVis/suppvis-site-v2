"use client";

import { useState } from "react";
import { Reveal, SectionDivider, SectionHeading, TealRule } from "./ui";

// "Everything in the record": one block reused on /portal and /patients.
// No media inside the grid.
const TILES = [
  {
    name: "Plan and adherence",
    line: "Every plan item, day by day.",
    log: "One tap when a dose is taken.",
    see: "Taken, skipped and not logged, per item.",
  },
  {
    name: "Skips and reasons",
    line: "Gaps that come with an explanation.",
    log: "A skip with a reason like ran out or forgot.",
    see: "The reason beside each gap.",
  },
  {
    name: "Symptom flags",
    line: "Logged when it happens, not recalled later.",
    log: "A flag with severity and time.",
    see: "The flag on To review, with what came before.",
  },
  {
    name: "Vitals",
    line: "Readings against their own usual.",
    log: "A blood pressure or weight reading.",
    see: "Each reading against their own usual range.",
  },
  {
    name: "Wearables",
    line: "Device data, labeled by source.",
    log: "Sleep, HRV, heart rate and steps from Apple Health. Other devices coming soon.",
    see: "Values against their usual range, never blended across vendors.",
  },
  {
    name: "Bloodwork",
    line: "As the lab printed it.",
    log: "Their lab results.",
    see: "Results as printed, with medication context.",
  },
  {
    name: "Food",
    line: "A diary, not a calorie counter.",
    log: "Food in their own words.",
    see: "A paper-style diary, lined up with each flag.",
  },
  {
    name: "Cycle",
    line: "Aligned at day one.",
    log: "Period start and symptoms.",
    see: "Cycles aligned at day one, with flags on top.",
  },
  {
    name: "Bowel movements",
    line: "Part of the whole picture.",
    log: "A bowel movement, in seconds.",
    see: "Entries grouped for review.",
  },
  {
    name: "Pre-visit notes",
    line: "Their words, before the visit.",
    log: "What they want to discuss.",
    see: "Their words on the Overview.",
  },
  {
    name: "Self-added supplements",
    line: "Nothing taken stays hidden.",
    log: "Anything they add on their own.",
    see: "Self-added items beside the plan.",
  },
  {
    name: "Interaction flags",
    line: "The full stack, checked together.",
    log: "Every item, prescribed or self-added.",
    see: "Flags with the timing that triggered them.",
  },
];

function Tile({ tile, index }: { tile: (typeof TILES)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `record-tile-${index}`;
  return (
    <div className={`h-full rounded-3xl border transition-colors ${open ? "bg-bg-secondary border-accent/30" : "bg-bg-secondary border-white/5"}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left p-6 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
      >
        <span className="flex items-start justify-between gap-3">
          <span className="font-headline font-bold text-lg text-text-primary">{tile.name}</span>
          <span
            className={`mt-1 shrink-0 text-accent transition-transform duration-200 ${open ? "rotate-45" : ""}`}
            aria-hidden="true"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </span>
        <span className="mt-1.5 block text-[14.5px] text-text-secondary leading-relaxed">{tile.line}</span>
      </button>
      <div id={panelId} hidden={!open} className="px-6 pb-6 -mt-1 space-y-3">
        <p className="text-[14px] text-text-secondary leading-relaxed">
          <span className="block text-[10px] uppercase tracking-[0.15em] text-text-muted">They log</span>
          {tile.log}
        </p>
        <p className="text-[14px] text-text-secondary leading-relaxed">
          <span className="block text-[10px] uppercase tracking-[0.15em] text-accent">You see</span>
          {tile.see}
        </p>
      </div>
    </div>
  );
}

export default function RecordGrid() {
  return (
    <section id="record" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>Everything in the record.</SectionHeading>
        </div>
        <Reveal delay={0.1}>
          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-start">
            {TILES.map((t, i) => (
              <li key={t.name}>
                <Tile tile={t} index={i} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
