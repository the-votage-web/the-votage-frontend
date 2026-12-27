import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventPortal } from "@/components/events/event-portal";
import { getPortalEvent } from "@/lib/events/get-event";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getPortalEvent(slug);
  if (!event) return { title: "Event not found | The VOTAGE Church" };
  const when = [event.dateLabel, event.timeLabel].filter(Boolean).join(", ");
  return {
    title: `Check-in & Registration | ${event.name}`,
    description: `Register or check in for ${event.name}${when ? ` on ${when}` : ""}. Free admission.`,
    robots: { index: false, follow: false },
  };
}

export default async function EventPortalPage({ params }: Props) {
  const { slug } = await params;
  const event = await getPortalEvent(slug);
  if (!event) notFound();

  return (
    <Suspense fallback={<div style={{ minHeight: "100dvh", background: "#012093" }} />}>
      <EventPortal event={event} initialTab="checkin" />
    </Suspense>
  );
}
