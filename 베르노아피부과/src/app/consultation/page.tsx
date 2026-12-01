import { Suspense } from "react";
import type { Metadata } from "next";
import VernoaReservationShell from "@/components/VernoaReservationShell";

export const metadata: Metadata = {
  title: "1:1 비공개 피부 상담 | 베르노아 피부과의원",
};

export default function ConsultationPage() {
  return (
    <Suspense fallback={null}>
      <VernoaReservationShell mode="consultation" />
    </Suspense>
  );
}
