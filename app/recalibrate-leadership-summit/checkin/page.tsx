import { Suspense } from "react";
import { RecalibrateCheckinRegisterPortal } from "../components/recalibrate-checkin-register-portal";

export const metadata = {
  title: "Check-in & Registration | Recalibrate Leadership Summit 2027",
  description:
    "Register or check in for Recalibrate Leadership Summit 2027 — Saturday, 9th January 2027, 8:00 AM prompt. Free admission.",
};

export default function RecalibrateLeadershipSummitCheckinPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100dvh", background: "#fffaf7" }} />}>
      <RecalibrateCheckinRegisterPortal initialTab="checkin" />
    </Suspense>
  );
}
