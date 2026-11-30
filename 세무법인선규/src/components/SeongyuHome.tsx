"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE_CONTENT, type InsightArticle } from "@/data/siteContent";
import HeroDiagnosticSection from "./HeroDiagnosticSection";

const SERVICE_SLUG_MAP: Record<string, string> = {
  bookkeeping: "/services/bookkeeping",
  "tax-filing": "/services/tax-filing",
  "wealth-tax": "/services/wealth-tax",
  "tax-refund": "/services/tax-refund",
  "tax-audit": "/services/tax-audit",
  "ind-startup": "/industries/startup",
  "ind-ecommerce": "/industries/ecommerce",
  "ind-medical": "/industries/medical",
  "ind-manufacturing": "/industries/manufacturing",
};

export default function SeongyuHome() {
  const [serviceTabIndex, setServiceTabIndex] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  const items = SITE_CONTENT.services.items;
  const current = items[serviceTabIndex] ?? items[0];
  const currentDetailHref = SERVICE_SLUG_MAP[current.id] ?? "/services/bookkeeping";

  return (
    <>
      <HeroDiagnosticSection />

      {/* Section 2: Dark Navy Metrics Strip */}
      <section className="metrics-strip" aria-label="세무법인 선규 신뢰 지표">
        <div className="container metrics-grid">
          {SITE_CONTENT.metrics.map((m) => (
            <div key={m.label} className="metric-item">
              <p className="metric-value">{m.value}</p>
              <p className="metric-label">{m.label}</p>
              <p className="metric-sub">{m.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: 3-Track Photo Solution Hub */}
      <section className="section-pad section-white" aria-label="대상별 3-Track 솔루션 허브">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">3-TRACK SOLUTION HUB</p>
            <h2 className="sec-title">현재 사업 단계와 자산 상황에 맞는 전문 트랙을 선택하세요</h2>
            <p className="sec-sub">
              의뢰인의 과세 구조와 성장 단계에 따라 전담 파트너 세무사가 맞춤 솔루션을 설계합니다.
            </p>
          </div>

          <div className="tracks-grid">
            {SITE_CONTENT.solutionTracks.map((track, idx) => {
              const targetHref =
                idx === 0
                  ? "/industries/ecommerce"
                  : idx === 1
                  ? "/services/bookkeeping"
                  : "/services/wealth-tax";
              return (
                <article key={track.code} className="track-col">
                  <div className="track-thumb">
                    <img src={track.image} alt={track.title} />
                  </div>
                  <div className="track-body">
                    <span className="track-code">{track.code}</span>
                    <p className="track-target">{track.target}</p>
                    <h3 className="track-title">{track.title}</h3>
                    <p className="track-summary">{track.summary}</p>
                    <ul className="track-points">
                      {track.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <Link href={targetHref} className="track-link-btn">
                      해당 트랙 상세 보기 →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Tab-Linked Service & Industry Preview */}
      <section className="section-pad section-slate" aria-label="핵심 세무서비스 및 업종별 특화">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">{SITE_CONTENT.services.kicker}</p>
            <h2 className="sec-title">{SITE_CONTENT.services.title}</h2>
            <p className="sec-sub">{SITE_CONTENT.services.subtitle}</p>
          </div>

          <div className="service-tabs-wrap">
            <div className="service-tabs" role="tablist" aria-label="세무서비스 및 업종 특화 탭">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === serviceTabIndex}
                  className={`service-tab-btn${idx === serviceTabIndex ? " active" : ""}`}
                  onClick={() => setServiceTabIndex(idx)}
                >
                  {item.tabLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="service-panel" role="tabpanel">
            <div className="service-media">
              <img src={current.image} alt={current.title} />
            </div>

            <div className="service-detail">
              <span className="service-cat-tag">{current.category}</span>
              <h3>{current.title}</h3>
              <p className="service-detail-summary">{current.summary}</p>
              <ul className="service-bullets">
                {current.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="service-tags">
                {current.tags.map((tag) => (
                  <span key={tag} className="service-tag">
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="service-controls">
                <div className="service-nav-btns">
                  <button
                    type="button"
                    className="circle-nav-btn"
                    aria-label="이전 서비스"
                    onClick={() => setServiceTabIndex((serviceTabIndex - 1 + items.length) % items.length)}
                  >
                    ‹
                  </button>
                  <span className="num-tabular" style={{ fontSize: "14px", fontWeight: 700, color: "#475569" }}>
                    {String(serviceTabIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    className="circle-nav-btn"
                    aria-label="다음 서비스"
                    onClick={() => setServiceTabIndex((serviceTabIndex + 1) % items.length)}
                  >
                    ›
                  </button>
                </div>

                <Link href={currentDetailHref} className="service-consult-btn">
                  상세 안내 보기 →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Firm 3 Standards & Office Space Showcase */}
      <section className="section-pad section-navy" aria-label="세무법인 선규 3대 자문 원칙 및 오피스">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">{SITE_CONTENT.standards.kicker}</p>
            <h2 className="sec-title">{SITE_CONTENT.standards.title}</h2>
            <p className="sec-sub">
              서초 본점의 독립된 회의실과 세법 서재에서 파트너 세무사가 모든 사건을 직접 교차 검증합니다.
            </p>
          </div>

          <div className="standards-layout">
            <div className="standards-list">
              {SITE_CONTENT.standards.items.map((st) => (
                <article key={st.num} className="standard-row">
                  <span className="standard-num">{st.num}</span>
                  <div>
                    <p className="standard-en">{st.en}</p>
                    <h3>{st.title}</h3>
                    <p>{st.description}</p>
                  </div>
                </article>
              ))}
              <div style={{ marginTop: "28px" }}>
                <Link href="/firm" className="btn-outline-light">
                  법인소개 · 서초 본점 공간 더 보기 →
                </Link>
              </div>
            </div>

            <div className="office-showcase-grid">
              {SITE_CONTENT.standards.officeImages.map((img) => (
                <figure key={img.src} className="office-figure">
                  <img src={img.src} alt={img.caption} />
                  <figcaption>{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Partners Grid */}
      <section className="section-pad section-white" aria-label="파트너 세무사 3인 소개">
        <div className="container">
          <div className="sec-head center">
            <p className="sec-kicker">{SITE_CONTENT.partners.kicker}</p>
            <h2 className="sec-title">{SITE_CONTENT.partners.title}</h2>
            <p className="sec-sub">{SITE_CONTENT.partners.subtitle}</p>
          </div>

          <div className="partners-grid">
            {SITE_CONTENT.partners.items.map((partner) => (
              <article key={partner.id} className="partner-card">
                <div className="partner-photo-wrap">
                  <img src={partner.image} alt={`${partner.name} ${partner.role}`} />
                </div>

                <div className="partner-caption">
                  <p className="partner-role">{partner.role}</p>
                  <h3 className="partner-name">{partner.name}</h3>
                  <p className="partner-area">{partner.area}</p>
                  <p className="partner-specialty">{partner.specialty}</p>
                </div>

                <div className="partner-overlay">
                  <p className="partner-role">{partner.role}</p>
                  <h3>{partner.name}</h3>
                  <p className="partner-overlay-area">{partner.area}</p>
                  <ul className="partner-careers">
                    {partner.careers.map((career) => (
                      <li key={career}>{career}</li>
                    ))}
                  </ul>
                  <Link href="/firm#partners" className="partner-overlay-cta">
                    파트너 상세 약력 보기 →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Insights + Calendar Split */}
      <section className="section-pad section-slate" aria-label="최신 세법 브리핑 및 세무 일정">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">{SITE_CONTENT.insights.kicker}</p>
            <h2 className="sec-title">{SITE_CONTENT.insights.title}</h2>
            <p className="sec-sub">
              개정 세법과 실무 절세 쟁점을 선규 파트너 세무사의 시각으로 정리했습니다.
            </p>
          </div>

          <div className="insights-split">
            <div className="articles-grid">
              {SITE_CONTENT.insights.articles.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  className="article-card"
                  onClick={() => setSelectedArticle(article)}
                >
                  <div className="article-thumb">
                    <img src={article.image} alt={article.title} />
                  </div>
                  <div className="article-body">
                    <div className="article-meta">
                      <span className="article-cat">{article.category}</span>
                      <span className="article-date num-tabular">{article.date}</span>
                    </div>
                    <h3 className="article-title">{article.title}</h3>
                    <p className="article-summary">{article.summary}</p>
                    <span className="article-more">브리핑 전문 보기 →</span>
                  </div>
                </button>
              ))}
            </div>

            <aside className="calendar-panel" aria-label={SITE_CONTENT.insights.calendarTitle}>
              <h3>{SITE_CONTENT.insights.calendarTitle}</h3>
              <ul className="calendar-list">
                {SITE_CONTENT.insights.calendarItems.map((item) => (
                  <li key={item.title} className="calendar-item">
                    <span className="calendar-day">{item.day}</span>
                    <strong>{item.title}</strong>
                    <p>{item.target}</p>
                  </li>
                ))}
              </ul>
              <Link
                href="/insights"
                className="sticky-widget-cta"
                style={{ background: "rgba(255,255,255,0.12)", marginTop: "20px" }}
              >
                전체 세무 인사이트 · FAQ 보기 →
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 8: Photo Conversion Banner */}
      <section className="section-pad section-white" aria-label="수임료 및 무료 절세진단 안내">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-bg" aria-hidden="true">
              <img src="/media/tax-lobby-01.png" alt="" />
            </div>
            <div>
              <h2>지금 내고 있는 세금과 기장료, 적정한지 무료로 점검해 드립니다.</h2>
              <p>
                매출 구간별 투명 수임료 기준표를 확인하거나 전담 파트너 세무사에게 1:1 절세 진단을 신청하세요.
              </p>
            </div>
            <div className="cta-banner-actions">
              <Link href="/consult" className="btn-primary">
                기존 기장 점검 · 무료 상담 신청 →
              </Link>
              <Link href="/pricing" className="btn-outline-light">
                투명 수임료 기준표 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {selectedArticle && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
          onClick={() => setSelectedArticle(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <p className="article-cat">
              {selectedArticle.category} · <span className="num-tabular">{selectedArticle.date}</span>
            </p>
            <h3 style={{ marginTop: "8px" }}>{selectedArticle.title}</h3>
            <p>{selectedArticle.body}</p>
            <p style={{ fontSize: "13px", color: "#64748b", marginTop: "18px" }}>
              {SITE_CONTENT.legal.disclaimer}
            </p>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedArticle(null)}
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </>
  );
}
