import QuestionSection from "@/app/components/QuestionSection";
import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";

// Layout plan v3.1, section 5: the three standalone sections. Patient-side
// restraint: no good or bad scoring, no forecasts, no cause words.

export function Reminders() {
  return (
    <QuestionSection
      question="Reminders they can live with."
      answer="A few calm notifications, not a stream of them. Nothing sensitive ever appears in a notification."
      callouts={["Quiet hours", "Private wording by default"]}
      slotId="A10"
    />
  );
}

export function Metrics() {
  return (
    <QuestionSection
      question="Their numbers, against their own usual."
      answer="Sleep, HRV, heart rate and steps, shown against the patient's own usual range. Apple Health today."
      callouts={["Oura, WHOOP, Garmin and Fitbit coming soon", "No good or bad colors, no calories, no BMI"]}
      slotId="A11"
      reverse
    />
  );
}

export function NoGoodOrBad() {
  return (
    <section id="no-streaks" className="relative py-24 md:py-32 px-6">
      <SectionDivider />
      <div className="max-w-[860px] mx-auto">
        <TealRule />
        <SectionHeading>No good or bad, no streaks.</SectionHeading>
        <Reveal delay={0.1}>
          <p className="mt-6 text-lg text-text-secondary leading-relaxed">
            Honest skips are normal answers: &ldquo;forgot,&rdquo; &ldquo;ran
            out&rdquo; and &ldquo;felt unwell.&rdquo; There are no streaks and no
            penalties,{" "}
            <span className="text-text-primary font-medium">so the record stays accurate.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
