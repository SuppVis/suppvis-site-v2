import TabViewer, { type Tab } from "@/app/components/TabViewer";
import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";

// Plan sections 3 and 4. Patient page rule: no correlation, association or
// cause words anywhere. Pattern finding stays with the clinician.

const LIVED_WITH = [
  {
    title: "Calm reminders",
    body: "A few a day, private wording, quiet hours. Nothing sensitive ever shows in a notification.",
  },
  {
    title: "Honest skips",
    body: "“Forgot” and “ran out” are normal answers. No streaks, no guilt.",
  },
  {
    title: "Your numbers, not a grade",
    body: "Shown against your own usual range. No good or bad colors, no calories.",
  },
  {
    title: "Your clinician makes sense of it",
    body: "The app shows you your record. Finding patterns in it happens with your clinician.",
  },
];

const HUB_TABS: Tab[] = [
  { label: "How you felt", line: "Your daily ratings for the goals you and your clinician chose, tracked over weeks.", slotId: "A10" },
  { label: "Sleep", line: "Duration and patterns from your wearable, against your own usual.", slotId: "A11" },
  { label: "Heart", line: "HRV and resting heart rate, against your own usual.", slotId: "A12" },
  { label: "Activity", line: "Steps and movement over time.", slotId: "A13" },
  { label: "Cycle", line: "Your periods and symptoms, logged in your words. No predictions.", slotId: "A14" },
  { label: "Labs", line: "Your results as the lab printed them, over time.", slotId: "A15" },
  { label: "Vitals", line: "Blood pressure, weight, glucose and more, with the time and context you logged.", slotId: "A16" },
  { label: "Timeline", line: "Everything on one line: your routine, flags, cycle, sleep and visits.", slotId: "A17" },
];

export function LivedWith() {
  return (
    <section id="lived-with" className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1100px] mx-auto">
        <TealRule />
        <SectionHeading>Built to be lived with.</SectionHeading>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {LIVED_WITH.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.08}>
              <div className="h-full rounded-3xl bg-bg-primary border border-white/5 p-7 sm:p-8">
                <h3 className="font-headline font-bold text-xl text-text-primary">{c.title}</h3>
                <p className="mt-3 text-[15.5px] text-text-secondary leading-relaxed">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HealthHub() {
  return (
    <section id="hub" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1100px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>Everything about your health, in one place.</SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg md:text-xl text-text-secondary leading-relaxed">
              Your routine, your wearables, your labs and how you feel, side by
              side and over time.
            </p>
          </Reveal>
        </div>
        <div className="mt-12">
          <TabViewer label="Your health hub" tabs={HUB_TABS} />
        </div>
        <p className="mt-12 text-sm text-text-muted leading-relaxed">
          Apple Health connects today. Oura, WHOOP, Garmin and Fitbit are coming soon.
        </p>
      </div>
    </section>
  );
}
