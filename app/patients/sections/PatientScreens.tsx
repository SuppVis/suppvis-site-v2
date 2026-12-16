import ScreenSection, { PlannedBadge } from "@/app/components/ScreenSection";
import PhoneFrame from "@/app/components/PhoneFrame";
import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import { PRODUCT } from "@/app/lib/stats";

// Plan page 3, sections 2 to 7. Patient-side restraint: no good or bad
// scoring, no forecasts and no cause words anywhere on this page.

export function Dashboard() {
  return (
    <ScreenSection
      id="dashboard"
      heading="Your plan is the home screen."
      body={
        <p>
          The plan by time of day, with each dose exactly as your clinician set
          it. One tap to log.
        </p>
      }
      callouts={[
        "Quick log tiles: Flag, Period, Vitals, Food, Bowel.",
        "Missed a day? Catch up on it later.",
      ]}
      frame={
        <div className="grid grid-cols-2 gap-4 max-w-[480px] mx-auto">
          <PhoneFrame screen="Dashboard" />
          <PhoneFrame screen="Log sheet (Vitals)" className="mt-10" />
        </div>
      }
    />
  );
}

export function Reminders() {
  return (
    <ScreenSection
      id="reminders"
      heading="Reminders people can live with."
      body={<p>A few calm notifications, not a stream of them.</p>}
      callouts={[
        "Private wording by default.",
        "Quiet hours.",
        "Sensitive details never appear in a notification.",
      ]}
      frame={<PhoneFrame screen="Reminders" />}
      flip
      tinted
    />
  );
}

export function HonestSkips() {
  return (
    <section id="honest-skips" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[900px] mx-auto text-center">
        <SectionHeading>Honest skips.</SectionHeading>
        <Reveal delay={0.1}>
          <p className="mt-8 text-lg text-text-secondary leading-relaxed">
            &ldquo;Forgot,&rdquo; &ldquo;ran out&rdquo; and &ldquo;felt
            unwell&rdquo; are normal answers. There are no streaks and no
            penalties,{" "}
            <span className="text-text-primary font-medium">so the record stays accurate.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Metrics() {
  return (
    <ScreenSection
      id="metrics"
      heading="Your metrics, on one timeline."
      body={
        <p>
          Sleep, heart rate, HRV, steps, cycle, labs, vitals and how you felt,
          shown against your own usual range.
        </p>
      }
      callouts={[
        "Your numbers only.",
        "No good or bad colors, no calories, no BMI.",
        <span key="wearables" className="inline-flex flex-wrap items-center gap-2">
          Wearable data comes from Apple Health. Oura, WHOOP, Garmin and Fitbit
          are planned. <PlannedBadge />
        </span>,
      ]}
      frame={<PhoneFrame screen="Metrics timeline" />}
      tinted
    />
  );
}

export function CarePlan() {
  return (
    <ScreenSection
      id="care-plan"
      heading="Your care plan."
      body={<p>What your clinician decided, and what is new, changed or stopped.</p>}
      callouts={[
        "New, Changed and Stopped markers on each item.",
        "Notes for your clinician, shared or kept private.",
      ]}
      frame={<PhoneFrame screen="Care plan" />}
      flip
    />
  );
}

export function VoiceInVisit() {
  return (
    <ScreenSection
      id="voice"
      heading="A voice in the visit."
      body={
        <p>
          {PRODUCT.previsitHours} hours ahead, write what you want to discuss,
          in your own words.
        </p>
      }
      callouts={["It reaches your clinician before you sit down."]}
      frame={<PhoneFrame screen="Pre-visit card" />}
      tinted
    />
  );
}

export function HowYouGetIt({ bookDemoHref, waitlistId }: { bookDemoHref: string; waitlistId: string }) {
  return (
    <section id="how-you-get-it" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[760px] mx-auto">
        <TealRule />
        <SectionHeading>Through your practice.</SectionHeading>
        <Reveal delay={0.1}>
          <div className="mt-6 space-y-4 text-lg text-text-secondary leading-relaxed">
            <p>Your clinic invites you by text or QR card.</p>
            <p>
              Run a practice?{" "}
              <a href={bookDemoHref} className="text-accent font-semibold hover:text-accent-hover transition-colors">
                Book a demo
              </a>
              .
            </p>
            <p>
              Not with a practice yet?{" "}
              <a href={`#${waitlistId}`} className="text-accent font-semibold hover:text-accent-hover transition-colors">
                Join the consumer beta waitlist
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
