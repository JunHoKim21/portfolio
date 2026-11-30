"use client";

import { useState } from "react";
import { SITE_CONTENT, type InsightArticle } from "@/data/siteContent";
import SubpageHero from "@/components/SubpageHero";

export default function InsightsPage() {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <>
      <SubpageHero
        kicker="TAX INSIGHTS · CALENDAR · FAQ"
        title="세법 브리핑 · 월별 세무 캘린더 · FAQ"
        description="개정 세법 실무 쟁점과 주요 신고·납부 일정, 자주 묻는 질문을 한곳에서 확인하세요."
        crumbs={[{ label: "세무인사이트" }]}
        bgImage="/media/tax-insight-03.png"
      />

      <section id="calendar" className="section-pad section-slate">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">ARTICLES & SCHEDULE</p>
            <h2 className="sec-title">최신 세법 브리핑 & 이달의 세무 일정</h2>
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

      <section id="faq" className="section-pad section-white" aria-label="자주 묻는 질문">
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
