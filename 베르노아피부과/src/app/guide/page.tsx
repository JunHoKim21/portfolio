import type { Metadata } from "next";
import SubPageHero from "@/components/SubPageHero";
import GuideInteractive from "@/components/GuideInteractive";

export const metadata: Metadata = {
  title: "진료안내 · FAQ · 비급여 비용 | 베르노아 피부과의원",
  description:
    "베르노아 피부과의원 진료시간, 압구정로데오역 오시는 길·발렛파킹, 공지·전문의 칼럼, 자주 묻는 질문 및 비급여 진료비용 안내.",
};

export default function GuidePage() {
  return (
    <>
      <SubPageHero
        kicker="CLINIC GUIDE · FAQ · NON-BENEFIT"
        title="진료안내 · FAQ · 비급여 비용"
        desc="100% 사전 예약 우선제 운영 안내, 피부과 전문의 칼럼, 자주 묻는 질문과 의료법 제45조 기준 비급여 진료비용을 투명하게 확인하세요."
        bgImage="/media/derm-space-03.png"
      />
      <GuideInteractive />
    </>
  );
}
