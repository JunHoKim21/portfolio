"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";
import SubpageHero from "@/components/SubpageHero";
import ConsultFormSection from "@/components/ConsultFormSection";

function ConsultContent() {
  const searchParams = useSearchParams();
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const typeParam = searchParams.get("type") ?? SITE_CONTENT.consultForm.clientTypes[0];
  const serviceParam = searchParams.get("service");
  const validClientType = SITE_CONTENT.consultForm.clientTypes.includes(typeParam)
    ? typeParam
    : SITE_CONTENT.consultForm.clientTypes[0];
  const validServices =
    serviceParam && SITE_CONTENT.consultForm.serviceOptions.includes(serviceParam)
      ? [serviceParam]
      : [SITE_CONTENT.consultForm.serviceOptions[0]];

  return (
    <>
      <ConsultFormSection
        presetClientType={validClientType}
        presetServices={validServices}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      {privacyOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="개인정보 수집 및 이용 동의"
          onClick={() => setPrivacyOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>[필수] 개인정보 수집·이용 동의</h3>
            <p>{SITE_CONTENT.consultForm.privacyItems}</p>
            <p>{SITE_CONTENT.consultForm.privacyPurpose}</p>
            <p>{SITE_CONTENT.consultForm.privacyRetention}</p>
            <button
              type="button"
              className="modal-close"
              onClick={() => setPrivacyOpen(false)}
            >
              확인
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default function ConsultPage() {
  return (
    <>
      <SubpageHero
        kicker="FREE TAX DIAGNOSTIC & CONSULTATION"
        title="맞춤 세무 상담 · 무료 절세진단"
        description="사업자 유형, 업종, 매출 구간을 선택해 주시면 전담 파트너 세무사가 검토 후 영업시간 기준 3시간 이내에 연락드립니다."
        crumbs={[
          { label: "수임료·상담", href: "/pricing" },
          { label: "맞춤 세무 상담 신청" },
        ]}
        bgImage="/media/tax-hero-01.png"
      />
      <Suspense fallback={<div className="section-pad container">상담 폼을 불러오는 중입니다...</div>}>
        <ConsultContent />
      </Suspense>
    </>
  );
}
