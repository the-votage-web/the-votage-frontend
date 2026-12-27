import type { Metadata } from "next";
import { RecalibrateLanding } from "@/components/events/recalibrate-landing";
import { RECALIBRATE_EVENT } from "@/lib/events/recalibrate";

const PAGE_URL =
  "https://www.thevotagechurch.org/events/recalibrate-leadership-summit-2027";

export const metadata: Metadata = {
  title: `${RECALIBRATE_EVENT.name}: ${RECALIBRATE_EVENT.theme}`,
  description:
    "Recalibrate Leadership Summit 2027. Building a vision that lasts. Saturday 9 January 2027, 8:00 AM prompt, The Winlos Centre, Benin City. Free admission. Meet the speakers.",
  alternates: { canonical: PAGE_URL },
};

export default function RecalibratePage() {
  return <RecalibrateLanding />;
}
