import type { Metadata } from "next";
import Link from "next/link";
import SubPageHero from "@/components/SubPageHero";
import SpaceDeviceSection from "@/components/SpaceDeviceSection";

export const metadata: Metadata = {
  title: "브랜드 · 1인 공간 · 보유 장비 | 베르노아 피부과의원",
  description:
    "과하지 않은 진단, 1인 프라이빗 룸 12실, 정품·정량 현장 개봉 확인제 및 보유 정품 레이저·리프팅 장비 안내.",
};

export default function BrandPage() {
  return (
    <>
      <SubPageHero
        kicker="BRAND · SPACE · DEVICES"
        title="과하지 않은 진단, 고요한 회복의 공간"
        desc="진실함(Veritas)과 고요한 회복(Noa)의 결합 — 공장형 저가 시술과 차별화된 전문의 전담 진단, 12개 1인 프라이빗 룸, 정품·정량 투명 공개 원칙을 지킵니다."
        bgImage="/media/derm-space-02.png"
      />
      <SpaceDeviceSection />
      <section className="vn-cta-banner">
        <div className="vn-container vn-cta-banner-inner">
          <div>
            <span className="vn-kicker">PRIVATE VISIT</span>
            <h2 className="vn-h2">3D 정밀 진단과 1인 프라이빗 케어를 경험해 보세요.</h2>
          </div>
          <Link href="/reservation" className="vn-btn-primary">
            온라인 진료 예약하기
          </Link>
        </div>
      </section>
    </>
  );
}
