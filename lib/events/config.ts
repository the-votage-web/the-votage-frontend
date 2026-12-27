/**
 * Shared event configuration.
 *
 * Event pages are driven by the events backend (votage-ai-assistant):
 * create an event there (POST /api/events) and it is immediately available at
 *   /events/<slug>                       → event landing/portal
 *   /events/portal/<slug>                → check-in + registration portal
 *   /events/portal/<slug>?tab=registration opens on the registration tab
 *   /events/portal/<slug>/register       → redirects to the registration tab
 *
 * Use /events/portal/<slug> when /events/<slug> is reserved for a dedicated
 * landing page (for example the Recalibrate summit's flyer QR code).
 *
 * No new page, component or API route is needed per event.
 * EVENT_OVERRIDES is OPTIONAL — only add an entry to tweak presentation
 * (accent colour, back link, a note like "8:00 AM prompt") or to provide
 * fallback details if the backend is unreachable.
 */

export const EVENTS_API_BASE =
  process.env.EVENTS_API_BASE ||
  process.env.APOSTOLIC_SHIFT_API_BASE ||
  "https://votage-ai-assistant.vercel.app";

/** Time zone used to display event dates/times. */
export const EVENTS_TIME_ZONE = "Africa/Lagos";

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** A yes/no checkbox shown on the registration form, e.g. "Attend Day 2". */
export interface RegistrationQuestion {
  /** Key saved in the participant's `responses`, lowercase letters, digits and _ only. */
  id: string;
  /** Checkbox text. */
  label: string;
  /** Optional heading above the checkbox. */
  question?: string;
}

export interface EventOverride {
  /** Display name (falls back to backend `name`). */
  name?: string;
  /** Primary colour for buttons, focus rings, tabs. Default: Votage orange. */
  accent?: string;
  /** Where the "Back" link goes. Default: "/". */
  backHref?: string;
  backLabel?: string;
  /** Overrides the formatted time, e.g. "8:00 AM prompt". */
  timeLabel?: string;
  /** Fallback ISO start date if the backend has none. */
  startDate?: string;
  location?: string;
  description?: string;
  /** Extra yes/no checkboxes for this event's registration form. */
  registrationQuestions?: RegistrationQuestion[];
}

export const EVENT_OVERRIDES: Record<string, EventOverride> = {
  "recalibrate-leadership-summit-2027": {
    name: "Recalibrate Leadership Summit 2027",
    startDate: "2027-01-09T07:00:00Z", // 8:00 AM Lagos
    timeLabel: "8:00 AM prompt",
    registrationQuestions: [
      {
        id: "attend_day_2",
        question: "Will you attend Day 2?",
        label: "Yes, I'd like to attend Day 2",
      },
    ],
  },
  "apostolic-shift-2026": {
    name: "Apostolic Shift Conference 2026",
    backHref: "/apostolic-shift",
    backLabel: "Back to Apostolic Shift",
  },
  "my-relationship-conference": {
    name: "My Relationship Conference (MRC)",
    accent: "#000000",
  },
};
