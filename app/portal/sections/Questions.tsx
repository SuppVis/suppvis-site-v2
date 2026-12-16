import QuestionSection from "@/app/components/QuestionSection";
import type { MediaId } from "@/app/lib/media";
import { PRODUCT } from "@/app/lib/stats";

// Layout plan v3.1, section 4: one clinician question per section, in order.
// Bowel movements and Profile appear only in the record grid.
type Question = {
  question: string;
  answer: string;
  callouts: [string, string] | [string, string, string];
  slotId: MediaId;
  note?: string;
};

const QUESTIONS: Question[] = [
  {
    question: "Who needs me this week?",
    answer: "The roster splits patients into Needs review and On track, with the reason on every row. Needs review follows fixed clinical rules.",
    callouts: ["New patient flags and interaction flags", "Goal score and adherence drops", "Patients who have gone quiet"],
    slotId: "P01",
  },
  {
    question: "How do I get a patient started?",
    answer: `The front desk sends a text link or hands over a QR card. Designed to take about ${PRODUCT.inviteSeconds} seconds.`,
    callouts: ["Start from a tracking template", "Approve or decline anyone waiting to link"],
    slotId: "P02",
  },
  {
    question: "What happened since the last visit?",
    answer: `The Overview puts the whole month on one screen. It is designed to be read in under ${PRODUCT.readMinutesWord} minutes.`,
    callouts: ["Goals since the last visit", "A timeline strip of every change", "The protocol at a glance"],
    slotId: "P03",
  },
  {
    question: "What should I look at first?",
    answer: `The To review list is ranked by fixed clinical rules with safety first, never by AI. It is capped at ${PRODUCT.reviewListCapWord}.`,
    callouts: ["Safety comes first in the order", "Short enough to read before the door opens"],
    slotId: "P04",
  },
  {
    question: "Did they take it?",
    answer: "Every item is split into taken, skipped and not logged. A day with no log is never counted as a skip.",
    callouts: ["Plan items and self-added supplements side by side", "Skip reasons, in the patient's words"],
    slotId: "P05",
  },
  {
    question: "What moved on the days they took it?",
    answer: "Associations come from the patient's own record, with medications held constant. They show timing, not cause.",
    callouts: ["Each association links to the entries behind it", "Which ones matter is the clinician's call"],
    slotId: "P06",
    note: "Associations reflect timing in the patient's own record, not causation.",
  },
  {
    question: "Is anything they take a concern together?",
    answer: "Everything logged, prescribed or self-added, is checked against everything else. Flags show the timing that triggered them.",
    callouts: ["Supplements, peptides and medications on one list", "Flagged for the clinician to review"],
    slotId: "P07",
  },
  {
    question: "What do they want to tell me?",
    answer: "The patient's own words, written before the visit. They appear on the Overview before the patient sits down.",
    callouts: ["Written in the patient app ahead of the visit", "Shown in their words, not summarized"],
    slotId: "P08",
  },
  {
    question: "Are their numbers different from their usual?",
    answer: "Vitals and wearable data are shown against the patient's own usual range. Every value is labeled by source.",
    callouts: ["Apple Health today; Oura, WHOOP, Garmin and Fitbit coming soon", "No good or bad colors"],
    slotId: "P09",
  },
  {
    question: "What did the labs show?",
    answer: "Results appear exactly as the lab printed them, with medication context. Nothing is recomputed.",
    callouts: ["A notice when the patient switches labs", "Trended across draws"],
    slotId: "P10",
  },
  {
    question: "What happened before the flag?",
    answer: "The food diary and timeline line up what came before each flagged symptom. The lookback is ready when you open the flag.",
    callouts: ["A paper-style food diary", "Items, sleep and notes from the days before"],
    slotId: "P11",
  },
  {
    question: "Where were they in their cycle?",
    answer: "Cycles are aligned at day one, with flags and metrics on top. Each cycle sits beside the others.",
    callouts: ["Period start and symptoms as logged", "No predictions"],
    slotId: "P12",
  },
  {
    question: "How does this get into my chart?",
    answer: "One click copies the month into your own pre-chart template, in your headings. Assessment and Plan stay yours.",
    callouts: ["For any EHR", "Nothing is written back to the EHR"],
    slotId: "P13",
  },
  {
    question: "What did we decide?",
    answer: "Paste the after-visit summary, then confirm the plan in one tap. The patient sees what is new, changed or stopped.",
    callouts: ["New, Changed and Stopped markers in the patient app", "Every change lands on the timeline"],
    slotId: "P14",
  },
];

export default function Questions() {
  return (
    <>
      {QUESTIONS.map((q, i) => (
        <QuestionSection key={q.slotId} {...q} reverse={i % 2 === 1} />
      ))}
    </>
  );
}
