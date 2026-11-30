import type { Metadata } from "next";
import SubPageHero from "@/components/SubPageHero";
import ReservationSection from "@/components/ReservationSection";

export const metadata: Metadata = {
  title: "온라인 진료 예약 | 베르노아 피부과의원",
  description:
    "희망 의료진·날짜·시간대 선택 및 일반 개인정보·민감정보 분리 동의 기반 온라인 진료 예약.",
};

export default async function ReservationPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string; doctor?: string }>;
}) {
  const { interest, doctor } = await searchParams;

  return (
    <>
      <SubPageHero
        kicker="ONLINE RESERVATION"
        title="온라인 진료 예약"
        desc="첫 방문이라면 피부과 전문의 1:1 3D 정밀 진단부터 시작해 보세요. 온라인 신청 후 전담 코디네이터가 의료진 일정을 확인해 확정 연락을 드립니다."
        bgImage="/media/derm-hero-01.png"
      />
      <ReservationSection
        preselectedInterest={interest ?? null}
        preselectedDoctor={doctor ?? null}
      />
    </>
  );
}
