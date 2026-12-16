import ScreenSection from "@/app/components/ScreenSection";
import PortalFrame from "@/app/components/PortalFrame";
import { PRODUCT } from "@/app/lib/stats";

// Plan page 2, sections 2 to 7: one screen each, two or three callouts.
// Every frame is a placeholder until a sample-data capture exists; pass `src`.
const SCREENS = [
  {
    id: "roster",
    heading: "Patients roster",
    screen: "Patients roster",
    body: "The morning starts with two lists: Needs review and On track.",
    callouts: [
      "Tiles across the top for new patient flags, interaction flags, goal score drops, adherence drops and patients who have gone quiet.",
      "Needs review is ordered by fixed clinical rules, not by AI.",
    ],
  },
  {
    id: "invite",
    heading: "Invite a patient",
    screen: "Invite a patient",
    body: `Designed to take about ${PRODUCT.inviteSeconds} seconds at the front desk.`,
    callouts: [
      "Send a text link or print a QR card.",
      "Start from a tracking template.",
      "Approve or decline anyone waiting to link.",
    ],
  },
  {
    id: "overview",
    heading: "Overview",
    screen: "Overview",
    body: "Pre-charting, done before the visit.",
    callouts: [
      `A To review list, ranked by fixed rules and capped at ${PRODUCT.reviewListCapWord}.`,
      "What the patient wants to discuss, in their own words.",
      "Goals since the last visit, a timeline strip and the protocol at a glance.",
    ],
  },
  {
    id: "copy-to-chart",
    heading: "Copy to chart",
    screen: "Copy to chart",
    body: "One click copies the month into the clinic's own pre-chart template, under the clinic's headings, for any EHR.",
    callouts: [
      "Assessment and Plan stay blank for the clinician.",
      "Nothing is written back to the EHR.",
    ],
  },
  {
    id: "protocol",
    heading: "Protocol and adherence",
    screen: "Protocol",
    body: "Every item split into taken, skipped and not logged.",
    callouts: [
      "A day with no log is never counted as a skip.",
      "Skip reasons, in the patient's words.",
      "Associations shown with medications held constant.",
    ],
  },
  {
    id: "care-plan",
    heading: "Care plan",
    screen: "Care plan",
    body: "What was decided and what changed, confirmed in one tap.",
    callouts: [
      "The patient sees New, Changed and Stopped markers on each item.",
      "Every change lands on the same timeline.",
    ],
  },
];

export default function PortalScreens() {
  return (
    <>
      {SCREENS.map((s, i) => (
        <ScreenSection
          key={s.id}
          id={s.id}
          heading={s.heading}
          body={<p>{s.body}</p>}
          callouts={s.callouts}
          frame={<PortalFrame screen={s.screen} />}
          flip={i % 2 === 1}
          tinted={i % 2 === 1}
        />
      ))}
    </>
  );
}
