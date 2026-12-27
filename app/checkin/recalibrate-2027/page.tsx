import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventPortal } from "@/components/events/event-portal";
import { getPortalEvent } from "@/lib/events/get-event";
import { RECALIBRATE_EVENT } from "@/lib/events/recalibrate";

export const revalidate = 60;

export const metadata: Metadata = {
  title: `Check-in | ${RECALIBRATE_EVENT.name}`,
  robots: { index: false, follow: false },
};

export default async function RecalibrateCheckinPage() {
  const event = await getPortalEvent(RECALIBRATE_EVENT.slug);
  if (!event) notFound();

  return (
    <Suspense fallback={<div style={{ minHeight: "100dvh", background: "#012093" }} />}>
      <EventPortal event={event} initialTab="checkin" lockedTab="checkin" />
    </Suspense>
  );
}
