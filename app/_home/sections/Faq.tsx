import FaqList, { type Faq as FaqItem } from "@/app/components/FaqList";
import { SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import { BOOK_DEMO_HREF } from "@/app/lib/site";
import { PRODUCT } from "@/app/lib/stats";
import { DATA_STATEMENT } from "@/app/lib/dataStatement";

const linkClass = "text-accent font-semibold hover:text-accent-hover transition-colors";

const ITEMS: FaqItem[] = [
  {
    q: "Does SuppVis replace my EHR?",
    a: "No. Your EHR stays the record. SuppVis never writes to it; you copy what you choose into your own template.",
  },
  {
    q: "What does my team have to do?",
    a: `${PRODUCT.clinicActionsWord} things: invite the patient, read the Overview, confirm the plan. SuppVis handles patient onboarding, reminders and support.`,
  },
  {
    q: "Does SuppVis make clinical recommendations?",
    a: "No. It never diagnoses and never recommends a medication, a dose or a plan item. Associations it shows reflect timing in the patient's own record, not cause.",
  },
  {
    q: "Where does the evidence come from?",
    a: "A reviewed library of peer-reviewed studies, FDA labels and clinical guidelines. SuppVis never pulls from the open web or social media.",
  },
  {
    q: "Which wearables connect?",
    a: "Apple Health today. Oura, WHOOP, Garmin and Fitbit are planned.",
  },
  // DRAFT FOR ATTORNEY REVIEW. Approved data answer; text and publish gates
  // live in app/lib/dataStatement.ts. No visible banner.
  {
    q: "Is SuppVis live with patients today? Where is patient data held?",
    a: DATA_STATEMENT,
  },
  {
    q: "What does it cost?",
    a: "We walk through pricing on the demo.",
  },
  {
    q: "How do we get started?",
    a: (
      <>
        <a href={BOOK_DEMO_HREF} className={linkClass}>
          Book a demo
        </a>
        . Founding practices work directly with our team as we launch.
      </>
    ),
  },
];

export default function Faq() {
  return (
    <section id="faq" className="relative py-24 md:py-36 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[860px] mx-auto">
        <TealRule />
        <SectionHeading>Questions practices ask.</SectionHeading>
        <div className="mt-12">
          <FaqList items={ITEMS} />
        </div>
      </div>
    </section>
  );
}
