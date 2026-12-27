import { redirect } from "next/navigation";

export default async function EventCheckinRedirect({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolved = searchParams ? await searchParams : {};
  const query = new URLSearchParams();
  if (typeof resolved.phone === "string") query.set("phone", resolved.phone);
  if (typeof resolved.tab === "string") query.set("tab", resolved.tab);
  const qs = query.toString();
  redirect(`/events/portal/${slug}${qs ? `?${qs}` : ""}`);
}
