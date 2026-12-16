// Registry of every media slot on the site (docs/WEBSITE_LAYOUT_PLAN_v3_1.md,
// section 7). Pages place a slot with <MediaSlot id="P05" />. To add a capture,
// drop the files in public/media/ and set status to "ready" here. No page file
// changes. Every capture is invented sample data and keeps its badge.
import { PRODUCT } from "./stats";

export type MediaKind = "video" | "image";
export type MediaFrame = "portal" | "phone" | "crop";
export type MediaStatus = "placeholder" | "ready";

export interface MediaEntry {
  id: string;
  title: string;
  shows: string;
  kind: MediaKind;
  frame: MediaFrame;
  alt: string;
  status: MediaStatus;
  src?: string;
  poster?: string;
}

function slot(id: string, title: string, shows: string, kind: MediaKind, frame: MediaFrame): MediaEntry {
  return {
    id,
    title,
    shows,
    kind,
    frame,
    alt: `${title}, sample data. ${shows}`,
    status: "placeholder",
    src: kind === "video" ? `/media/${id}.mp4` : `/media/${id}.webp`,
    poster: kind === "video" ? `/media/${id}-poster.webp` : undefined,
  };
}

export const MEDIA = {
  // Home only
  H01: slot("H01", "Overview", "The portal Overview for one sample patient, the whole month on one screen.", "video", "portal"),
  H02: slot("H02", "Dashboard", "The patient app Dashboard: the routine by time of day, one tap to log.", "video", "phone"),
  H03: slot("H03", "Invite a patient", "The front desk sending a text link or QR card invite.", "image", "crop"),
  H04: slot("H04", "Overview and Copy to chart", "The Overview, then one click copying the month into a pre-chart template.", "image", "crop"),
  H05: slot("H05", "Confirm plan", "Pasting the after-visit summary and confirming the plan in one tap.", "image", "crop"),

  // Portal
  P01: slot("P01", "Roster", "Needs review and On track, with the reason on every row.", "image", "portal"),
  P02: slot("P02", "Invite", "The front desk sending a text link or QR card, start to finish.", "video", "portal"),
  P03: slot("P03", "Overview", `The whole month on one screen, designed to be read in under ${PRODUCT.readMinutesWord} minutes.`, "video", "portal"),
  P04: slot("P04", "To review", `The To review list, ranked by fixed clinical rules with safety first, capped at ${PRODUCT.reviewListCapWord}.`, "image", "portal"),
  P05: slot("P05", "Protocol adherence", "Each item split into taken, skipped and not logged.", "image", "portal"),
  P06: slot("P06", "Associations", "Associations from the patient's own record, with medications held constant.", "image", "portal"),
  P07: slot("P07", "Interaction flag", "An interaction flag and the timing that triggered it.", "image", "portal"),
  P08: slot("P08", "Patient's words", "The patient's own words, written before the visit.", "image", "portal"),
  P09: slot("P09", "Biometrics", "Vitals and wearable data against the patient's own usual range, labeled by source.", "video", "portal"),
  P10: slot("P10", "Bloodwork", "Results as the lab printed them, with medication context.", "image", "portal"),
  P11: slot("P11", "Food and lookback", "The food diary and timeline lining up what came before a flagged symptom.", "video", "portal"),
  P12: slot("P12", "Cycle", "Cycles aligned at day one, with flags and metrics on top.", "image", "portal"),
  P13: slot("P13", "Copy to chart", "One click copying the month into a pre-chart template, in the clinic's headings.", "video", "portal"),
  P14: slot("P14", "Care plan", "Pasting the after-visit summary and confirming the plan in one tap.", "video", "portal"),
  P15: slot("P15", "Skip reasons", "The patient's reason beside each gap in adherence.", "image", "portal"),
  P16: slot("P16", "Bowel", "Bowel movement entries grouped for review.", "image", "portal"),

  // Patient app
  A00: slot("A00", "Dashboard", "The routine by time of day, one tap to log.", "video", "phone"),
  A01: slot("A01", "Phone tap", "One tap marking a dose as taken.", "video", "phone"),
  A02: slot("A02", "Skip sheet", "Logging a skip with a reason like ran out.", "image", "phone"),
  A03: slot("A03", "Flag sheet", "Logging a symptom flag with severity and time.", "image", "phone"),
  A04: slot("A04", "Vitals sheet", "Logging a blood pressure or weight reading.", "image", "phone"),
  A05: slot("A05", "Food sheet", "Logging food in the patient's own words, with no calories.", "image", "phone"),
  A06: slot("A06", "Period sheet", "Logging a period start and symptoms, with no predictions.", "image", "phone"),
  A07: slot("A07", "Bowel sheet", "Logging a bowel movement.", "image", "phone"),
  A08: slot("A08", "Pre-visit card", "Writing what to discuss before the visit.", "image", "phone"),
  A09: slot("A09", "Care plan change", "The routine updating after the visit, with New, Changed and Stopped markers.", "video", "phone"),
  A10: slot("A10", "Reminder settings", "Quiet hours and private wording settings.", "image", "phone"),
  A11: slot("A11", "Metrics timeline", "Sleep, HRV, heart rate and steps against the patient's own usual range.", "video", "phone"),
} satisfies Record<string, MediaEntry>;

export type MediaId = keyof typeof MEDIA;
