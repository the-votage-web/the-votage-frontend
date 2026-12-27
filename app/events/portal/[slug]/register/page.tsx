import { redirect } from "next/navigation";

export default async function EventRegisterRedirect({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolved = searchParams ? await searchParams : {};
  const query = new URLSearchParams({ tab: "registration" });
  if (typeof resolved.phone === "string") query.set("phone", resolved.phone);
  redirect(`/events/portal/${slug}?${query.toString()}`);
}
