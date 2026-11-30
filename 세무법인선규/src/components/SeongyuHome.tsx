"use client";

import { useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";
import Header from "./Header";
import HeroDiagnosticSection from "./HeroDiagnosticSection";
import ServiceShowcaseSection from "./ServiceShowcaseSection";
import StandardsAndPartnersSection from "./StandardsAndPartnersSection";
import InsightsAndPricingSection from "./InsightsAndPricingSection";
import ConsultFormSection from "./ConsultFormSection";
import Footer from "./Footer";

export default function SeongyuHome() {
  const [serviceTabIndex, setServiceTabIndex] = useState(0);
  const [presetClientType, setPresetClientType] = useState(SITE_CONTENT.consultForm.clientTypes[0]);
  const [presetServices, setPresetServices] = useState<string[]>([
    SITE_CONTENT.consultForm.serviceOptions[0],
  ]);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handleApplyPreset = (clientType: string, services: string[]) => {
    setPresetClientType(clientType);
    setPresetServices(services);
    const el = document.getElementById("consult");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <Header onSelectServiceTab={setServiceTabIndex} />
      <main>
        <HeroDiagnosticSection onApplyPreset={handleApplyPreset} />
        <ServiceShowcaseSection
          activeTabIndex={serviceTabIndex}
          onSelectTabIndex={setServiceTabIndex}
          onApplyPreset={handleApplyPreset}
        />
        <StandardsAndPartnersSection onApplyPreset={handleApplyPreset} />
        <InsightsAndPricingSection onApplyPreset={handleApplyPreset} />
        <ConsultFormSection
          presetClientType={presetClientType}
          presetServices={presetServices}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>
      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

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
    </div>
  );
}
