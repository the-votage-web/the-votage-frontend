import { redirect } from "next/navigation";
import { RECALIBRATE_EVENT } from "@/lib/events/recalibrate";

export default async function EventCheckinRedirect({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolved = searchParams ? await searchParams : {};

  if (slug === RECALIBRATE_EVENT.slug) {
    const query = new URLSearchParams();
    if (typeof resolved.phone === "string") query.set("phone", resolved.phone);
    const qs = query.toString();
    redirect(
      `${RECALIBRATE_EVENT.checkinHref}${qs ? `?${qs}` : ""}`,
    );
  }

  const query = new URLSearchParams();
  if (typeof resolved.phone === "string") query.set("phone", resolved.phone);
  if (typeof resolved.tab === "string") query.set("tab", resolved.tab);
  const qs = query.toString();
  redirect(`/events/portal/${slug}${qs ? `?${qs}` : ""}`);
}
