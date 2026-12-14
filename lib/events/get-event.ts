// Server-side only: used by app/events/[slug] pages.
import {
  type RegistrationQuestion,
  EVENTS_API_BASE,
  EVENTS_TIME_ZONE,
  EVENT_OVERRIDES,
  SLUG_PATTERN,
} from "./config";

interface BackendEvent {
  name: string;
  slug: string;
  description?: string | null;
  location?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  is_active?: boolean;
}

export interface PortalEvent {
  slug: string;
  name: string;
  description: string;
  location: string;
  dateLabel: string;
  timeLabel: string;
  accent: string;
  backHref: string;
  backLabel: string;
  registrationQuestions: RegistrationQuestion[];
}

async function fetchBackendEvent(slug: string): Promise<BackendEvent | null> {
  try {
    const res = await fetch(`${EVENTS_API_BASE}/api/events`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const events = (await res.json()) as BackendEvent[];
    return Array.isArray(events) ? events.find((e) => e.slug === slug) ?? null : null;
  } catch {
    return null;
  }
}

function formatDate(iso?: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: EVENTS_TIME_ZONE,
  }).format(d);
}

function formatTime(iso?: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: EVENTS_TIME_ZONE,
  }).format(d);
}

/** Returns the event for a slug, or null if it doesn't exist / isn't active. */
export async function getPortalEvent(slug: string): Promise<PortalEvent | null> {
  if (!SLUG_PATTERN.test(slug)) return null;

  const override = EVENT_OVERRIDES[slug];
  const backend = await fetchBackendEvent(slug);
  if (!backend && !override) return null;

  const start = backend?.start_date || override?.startDate;

  return {
    slug,
    name: override?.name || backend?.name || slug,
    description: backend?.description || override?.description || "",
    location: backend?.location || override?.location || "",
    dateLabel: formatDate(start),
    timeLabel: override?.timeLabel || formatTime(start),
    accent: override?.accent || "#ff8800",
    backHref: override?.backHref || "/",
    backLabel: override?.backLabel || "Back to Home",
    registrationQuestions: override?.registrationQuestions ?? [],
  };
}
