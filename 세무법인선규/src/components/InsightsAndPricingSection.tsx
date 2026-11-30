"use client";

import { useState } from "react";
import { SITE_CONTENT, type InsightArticle } from "@/data/siteContent";

interface InsightsAndPricingSectionProps {
  onApplyPreset: (clientType: string, services: string[]) => void;
}

export default function InsightsAndPricingSection({
  onApplyPreset,
}: InsightsAndPricingSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <>
      <section id="insights" className="section-pad section-slate" aria-label="최신 세법 브리핑 및 세무 일정">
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
            </aside>
          </div>
        </div>
      </section>

      <section id="pricing" className="section-pad section-white" aria-label="투명 수임료 기준표">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">{SITE_CONTENT.pricing.kicker}</p>
            <h2 className="sec-title">{SITE_CONTENT.pricing.title}</h2>
            <p className="sec-sub">
              지금 내고 있는 세금과 기장료, 적정한지 무료로 점검해 드립니다.
            </p>
          </div>

          <div className="pricing-stack">
            <div className="pricing-block">
              <h3>A. 월 세무기장 수임료 기준</h3>
              <div className="table-scroll">
                <table className="fee-table">
                  <thead>
                    <tr>
                      <th>구분</th>
                      <th>연 매출 구간</th>
                      <th>월 기장료 (VAT 별도)</th>
                      <th>주요 포함 서비스</th>
                      <th>상담 연결</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SITE_CONTENT.pricing.bookkeepingRows.map((row) => (
                      <tr key={`${row.category}-${row.revenue}`}>
                        <td><strong>{row.category}</strong></td>
                        <td className="num-tabular">{row.revenue}</td>
                        <td className="fee-price">{row.fee}</td>
                        <td>{row.includes}</td>
                        <td>
                          <button
                            type="button"
                            className="fee-action-btn"
                            onClick={() => onApplyPreset(row.clientTypeValue, [row.defaultService])}
                          >
                            견적 문의
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pricing-block">
              <h3>B. 재산제세 · 경정청구 컨설팅 기준</h3>
              <div className="table-scroll">
                <table className="fee-table">
                  <thead>
                    <tr>
                      <th>업무 구분</th>
                      <th>기준 보수</th>
                      <th>비고</th>
                      <th>상담 연결</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SITE_CONTENT.pricing.wealthRows.map((row) => (
                      <tr key={row.task}>
                        <td><strong>{row.task}</strong></td>
                        <td className="fee-price">{row.fee}</td>
                        <td>{row.note}</td>
                        <td>
                          <button
                            type="button"
                            className="fee-action-btn"
                            onClick={() =>
                              onApplyPreset(
                                row.defaultService === "상속·증여·양도" ? "개인(상속·증여·양도)" : "법인사업자",
                                [row.defaultService]
                              )
                            }
                          >
                            상담 신청
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="pricing-note">* {SITE_CONTENT.pricing.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section-pad section-slate" aria-label="자주 묻는 질문">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">FREQUENTLY ASKED QUESTIONS</p>
            <h2 className="sec-title">자주 묻는 질문 (FAQ)</h2>
            <p className="sec-sub">
              기장 변경, 법인 전환, 경정청구, 비대면 자문 등 의뢰인이 가장 많이 묻는 핵심 사항을 정리했습니다.
            </p>
          </div>

          <div className="faq-list">
            {SITE_CONTENT.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-q-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  >
                    <span>
                      <span className="faq-q-prefix">Q{String(idx + 1).padStart(2, "0")}.</span>
                      {faq.q}
                    </span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && <div className="faq-answer">{faq.a}</div>}
                </div>
              );
            })}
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
