"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";

export default function HeroDiagnosticSection() {
  const router = useRouter();
  const [activeTabId, setActiveTabId] = useState(SITE_CONTENT.hero.diagnosticTabs[0].id);
  const currentTab =
    SITE_CONTENT.hero.diagnosticTabs.find((t) => t.id === activeTabId) ??
    SITE_CONTENT.hero.diagnosticTabs[0];

  const handleGoConsult = () => {
    const query = new URLSearchParams({
      type: currentTab.clientTypeValue,
      service: currentTab.defaultServices[0] ?? "월 세무기장",
    }).toString();
    router.push(`/consult?${query}`);
  };

  return (
    <section id="top" className="hero-section" aria-label="세무법인 선규 메인 히어로">
      <div className="hero-bg">
        <img
          src={SITE_CONTENT.hero.bgImage}
          alt="세무법인 선규 서초 금융지구 본점 전경"
        />
      </div>

      <div className="container hero-grid">
        <div>
          <p className="hero-kicker">{SITE_CONTENT.hero.kicker}</p>
          <h1 className="hero-title">{SITE_CONTENT.brand.sloganKr}</h1>
          <p className="hero-sub">{SITE_CONTENT.brand.subSlogan}</p>
          <div className="hero-cta-row">
            <Link href="/consult" className="btn-primary">
              {SITE_CONTENT.hero.primaryCta} →
            </Link>
            <Link href="/pricing" className="btn-outline-light">
              {SITE_CONTENT.hero.secondaryCta}
            </Link>
          </div>
        </div>

        <aside className="diag-card" aria-label={SITE_CONTENT.hero.diagnosticTitle}>
          <div className="diag-header">
            <h2>{SITE_CONTENT.hero.diagnosticTitle}</h2>
            <p>{SITE_CONTENT.hero.diagnosticSubtitle}</p>
          </div>

          <div className="diag-tabs" role="tablist" aria-label="상담 유형 빠른 선택">
            {SITE_CONTENT.hero.diagnosticTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tab.id === currentTab.id}
                className={`diag-tab-btn${tab.id === currentTab.id ? " active" : ""}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="diag-body" role="tabpanel">
            <p className="diag-badge">{currentTab.badge}</p>
            <p className="diag-headline">{currentTab.headline}</p>
            <ul className="diag-list">
              {currentTab.checkpoints.map((cp) => (
                <li key={cp}>{cp}</li>
              ))}
            </ul>
            <button
              type="button"
              className="diag-submit-btn"
              onClick={handleGoConsult}
            >
              {currentTab.ctaLabel} →
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
