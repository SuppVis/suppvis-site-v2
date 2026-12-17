import QuestionSection from "@/app/components/QuestionSection";
import { Reveal, SectionDivider } from "@/app/components/ui";

// Plan section 9 (Clinical assistant). Publish gates in the plan: the
// assistant must work in the demo build on the day the site goes live, and
// every callout must be true in that build; any that is not comes off. If the
// assistant is not working, this section becomes one line in Coming next.

// Sample patient prompts. Connor reviews before publish. Rendered as
// non-interactive chips.
const PROMPTS = [
  "What changed in her sleep since we added magnesium?",
  "Does anything she takes interact with her new prescription?",
  "What does the evidence say about her iron dose for her goals?",
];

export default function Assistant() {
  return (
    <>
      <section id="assistant" className="relative pt-24 pb-4 md:pt-32 md:pb-8 px-6 scroll-mt-20">
        <SectionDivider />
        <Reveal className="max-w-[920px] mx-auto text-center">
          <p className="text-sm font-medium text-accent uppercase tracking-widest mb-6">Clinical assistant</p>
          <p className="font-headline font-bold text-2xl sm:text-3xl md:text-4xl text-text-primary leading-[1.2] tracking-tight">
            General AI tools answer from the open internet and know nothing about
            your patient. SuppVis AI answers from reviewed evidence, and it knows
            this patient&apos;s whole record.
          </p>
        </Reveal>
      </section>

      <QuestionSection
        id="p09"
        question="Ask about this patient."
        answer="Ask in plain language, the way you would ask a colleague who has read the chart. The assistant already knows this patient: their history, conditions, plan, medications, everything they logged, their labs and their wearable data. Every answer is built from SuppVis's reviewed evidence base of peer-reviewed studies, FDA labels and clinical guidelines, applied to that record, with a source behind every statement."
        callouts={[
          "Knows the whole record",
          "Never the open web, Reddit or social media",
          "A citation on every statement",
          "Says when the evidence is thin",
          "It informs, you decide",
        ]}
        slotId="P09"
      >
        <ul aria-label="Example questions" className="mt-8 flex flex-wrap gap-2.5">
          {PROMPTS.map((p) => (
            <li
              key={p}
              className="rounded-full border border-accent/25 bg-accent/[0.06] px-4 py-2 text-[14px] text-text-primary leading-snug cursor-default select-text"
            >
              &ldquo;{p}&rdquo;
            </li>
          ))}
        </ul>
      </QuestionSection>
    </>
  );
}
