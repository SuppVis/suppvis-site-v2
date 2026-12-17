import QuestionSection from "@/app/components/QuestionSection";
import TabViewer, { type Tab } from "@/app/components/TabViewer";
import { SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import { PRODUCT } from "@/app/lib/stats";

// Plan: docs/v4/Website_Plan_v4_Portal_Approved_2026-12-16.md, sections 2 to 8.
// One clinician question per section, alternating sides.

const RECORD_TABS: Tab[] = [
  {
    label: "Biometrics",
    line: "Vitals and wearable data against the patient's own usual range, labeled by source.",
    slotId: "P07A",
  },
  {
    label: "Bloodwork",
    line: "Results exactly as the lab printed them, with medication context.",
    slotId: "P07B",
  },
  {
    label: "Food",
    line: "A diary in the patient's own words, with what came before each flagged symptom.",
    slotId: "P07C",
  },
  {
    label: "Cycle",
    line: "Cycles aligned at day one, with flags and metrics on top.",
    slotId: "P07D",
  },
  {
    label: "Bowel",
    line: "Bristol entries grouped for review.",
    slotId: "P07E",
  },
];

export function QuestionsOneToSix() {
  return (
    <>
      <QuestionSection
        question="Who needs me this week?"
        answer="Your roster splits patients into Needs review and On track, with the reason on every row."
        callouts={["New flags", "Interaction flags", "Gone quiet"]}
        slotId="P01"
      />
      <QuestionSection
        question="What happened since the last visit?"
        answer={`The Overview puts the month on one screen, designed to be read in under ${PRODUCT.readMinutesWord} minutes.`}
        callouts={["Goals since last visit", "Timeline", "The patient's own words"]}
        slotId="P02"
        reverse
      />
      <QuestionSection
        question="What should I look at first?"
        answer={`A review list ranked by fixed clinical rules, safety first, never by AI. Capped at ${PRODUCT.reviewListCapWord}.`}
        callouts={["Safety items on top", "Outside reference range", "Waiting on you"]}
        slotId="P03"
      />
      <QuestionSection
        question="Did they take it?"
        answer="Every item split into taken, skipped and not logged. A day with no log is never counted as a skip."
        callouts={["Skip reasons", "Usual dose time", "Self-added items included"]}
        slotId="P04"
        reverse
      />
      <QuestionSection
        question="What moved on the days they took it?"
        answer="Associations from the patient's own record, with medications held constant."
        callouts={["Confidence label on every row"]}
        slotId="P05"
        note="Associations reflect timing in the patient's own record, not causation."
      />
      <QuestionSection
        question="Is anything they take a concern together?"
        answer="Everything logged, prescribed or self-added, is checked against everything else using reviewed rules."
        callouts={["Avoid and Caution levels", "Form and route respected", "The timing that triggered it"]}
        slotId="P06"
        reverse
      />
    </>
  );
}

export function WhatElseChanged() {
  return (
    <section id="p07" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <TealRule />
        <SectionHeading>What else changed that month?</SectionHeading>
        <div className="mt-12">
          <TabViewer label="Other records in the month" tabs={RECORD_TABS} />
        </div>
      </div>
    </section>
  );
}

export function IntoTheChart() {
  return (
    <QuestionSection
      question="How does this get into my chart?"
      answer="One click copies the month into your own pre-chart template. Assessment and Plan stay yours. Then paste the after-visit summary and confirm the plan in one tap."
      callouts={["Your headings", "Any EHR", "Patient sees what changed"]}
      slotId="P08"
      reverse
    />
  );
}
