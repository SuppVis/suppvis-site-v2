// Site-wide destinations shared by the nav, the footer and every page.

// Destination for every "Book a demo" button on the site.
// Publish gate: replace this placeholder route with the real calendar link
// (for example a Calendly or Cal.com URL) before the site receives traffic.
export const BOOK_DEMO_HREF = "/demo";

// Anchor for the founding-practice form on the homepage. Deliberately
// not "#waitlist", which is the patient beta signup on /patients.
export const FOUNDING_FORM_ID = "founding-practices";
export const FOUNDING_FORM_HREF = `/#${FOUNDING_FORM_ID}`;

// Patient beta signup, on /patients only.
export const PATIENT_WAITLIST_ID = "waitlist";
export const PATIENT_WAITLIST_HREF = `/patients#${PATIENT_WAITLIST_ID}`;

export const PORTAL_HREF = "/portal";
export const PATIENTS_HREF = "/patients";
export const EVIDENCE_HREF = "/evidence";
export const TRUST_HREF = "/trust";
export const RESEARCH_HREF = "/research";
export const ABOUT_HREF = "/about";

// Portal section anchors that other pages link to.
export const PORTAL_ASSISTANT_HREF = `${PORTAL_HREF}#assistant`;

// Primary nav, in order. The footer reuses these labels.
export const NAV_LINKS = [
  { href: "/", label: "For practices" },
  { href: PORTAL_HREF, label: "The portal" },
  { href: PATIENTS_HREF, label: "The patient app" },
  { href: EVIDENCE_HREF, label: "Evidence" },
  { href: TRUST_HREF, label: "Clinical rules" },
  { href: ABOUT_HREF, label: "Company" },
] as const;
