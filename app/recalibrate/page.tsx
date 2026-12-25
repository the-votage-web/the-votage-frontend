import type { Metadata } from "next";
import { RecalibrateLanding } from "@/components/events/recalibrate-landing";
import { RECALIBRATE_EVENT } from "@/lib/events/recalibrate";

export const metadata: Metadata = {
  title: `${RECALIBRATE_EVENT.name} — ${RECALIBRATE_EVENT.theme}`,
  description:
    "Recalibrate Leadership Summit 2027 — Building a vision that lasts. Saturday 9 January 2027, 8:00 AM prompt, The Winlos Centre, Benin City. Free admission. Meet the speakers and register.",
};

export default function RecalibratePage() {
  return <RecalibrateLanding />;
}
