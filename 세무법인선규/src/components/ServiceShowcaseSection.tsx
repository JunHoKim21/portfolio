"use client";

import { SITE_CONTENT } from "@/data/siteContent";

interface ServiceShowcaseSectionProps {
  activeTabIndex: number;
  onSelectTabIndex: (idx: number) => void;
  onApplyPreset: (clientType: string, services: string[]) => void;
}

export default function ServiceShowcaseSection({
  activeTabIndex,
  onSelectTabIndex,
  onApplyPreset,
}: ServiceShowcaseSectionProps) {
  const items = SITE_CONTENT.services.items;
  const current = items[activeTabIndex] ?? items[0];

  const handlePrev = () => {
    onSelectTabIndex((activeTabIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onSelectTabIndex((activeTabIndex + 1) % items.length);
  };

  return (
    <>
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
            {SITE_CONTENT.solutionTracks.map((track) => (
              <article key={track.code} className="track-col">
                <span className="track-code">{track.code}</span>
                <p className="track-target">{track.target}</p>
                <h3 className="track-title">{track.title}</h3>
                <p className="track-summary">{track.summary}</p>
                <ul className="track-points">
                  {track.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="track-link-btn"
                  onClick={() => onApplyPreset(track.clientTypeValue, track.defaultServices)}
                >
                  이 트랙으로 상담 신청 →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section-pad section-slate" aria-label="핵심 세무서비스 및 업종별 특화">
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
                  aria-selected={idx === activeTabIndex}
                  className={`service-tab-btn${idx === activeTabIndex ? " active" : ""}`}
                  onClick={() => onSelectTabIndex(idx)}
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
                    onClick={handlePrev}
                  >
                    ‹
                  </button>
                  <span className="num-tabular" style={{ fontSize: "14px", fontWeight: 700, color: "#475569" }}>
                    {String(activeTabIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    className="circle-nav-btn"
                    aria-label="다음 서비스"
                    onClick={handleNext}
                  >
                    ›
                  </button>
                </div>

                <button
                  type="button"
                  className="service-consult-btn"
                  onClick={() =>
                    onApplyPreset(
                      current.id === "wealth-tax" ? "개인(상속·증여·양도)" : "법인사업자",
                      [current.serviceChip]
                    )
                  }
                >
                  이 분야 상담 신청 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
