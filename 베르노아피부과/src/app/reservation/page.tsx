import { Suspense } from "react";
import type { Metadata } from "next";
import VernoaReservationShell from "@/components/VernoaReservationShell";

export const metadata: Metadata = {
  title: "온라인 진료 예약 | 베르노아 피부과의원",
};

export default function ReservationPage() {
  return (
    <Suspense fallback={null}>
      <VernoaReservationShell mode="reservation" />
    </Suspense>
  );
}
