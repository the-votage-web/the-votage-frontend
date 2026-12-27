import { permanentRedirect } from "next/navigation";
import { RECALIBRATE_EVENT } from "@/lib/events/recalibrate";

export default function RecalibrateRedirect() {
  permanentRedirect(RECALIBRATE_EVENT.href);
}
