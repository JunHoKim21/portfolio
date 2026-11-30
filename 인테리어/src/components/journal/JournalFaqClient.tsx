"use client";

import { useState } from "react";
import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export default function JournalFaqClient() {
  const [openJournalId, setOpenJournalId] = useState<string | null>(siteContent.journals[0].id);
  const [openFaqId, setOpenFaqId] = useState<string | null>(siteContent.faqs[0].id);

  return (
    <>
      {/* 공간 저널 4편 */}
      <section className="section-pad">
        <div className="container-wide">
          <div className="section-header-row">
            <div className="section-title-group">
              <span className="en-kicker">SPATIAL JOURNAL & FIELD NOTES</span>
              <h2 className="section-h2">공간 칼럼 · 현장 노트</h2>
            </div>
          </div>

          <div className="journal-grid">
            {siteContent.journals.map((article) => {
              const isOpen = openJournalId === article.id;
              return (
                <article key={article.id} className="journal-card">
                  <div className="journal-meta">
                    <span>{article.tag}</span>
                    <span style={{ color: "var(--ink-muted)" }}>{article.date}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--ink-muted)" }}>{article.summary}</p>
                  {isOpen && (
                    <p
                      style={{
                        fontSize: 14,
                        color: "var(--ink-primary)",
                        lineHeight: 1.75,
                        paddingTop: 12,
                        borderTop: "1px solid var(--line-subtle)",
                      }}
                    >
                      {article.body}
                    </p>
                  )}
                  <button
                    type="button"
                    className="journal-toggle-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenJournalId(isOpen ? null : article.id)}
                  >
                    {isOpen ? "본문 접기" : "현장 노트 읽기 →"}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ 8문답 */}
      <section
        id="faq"
        className="section-pad"
        style={{ background: "var(--bg-stone)", borderTop: "1px solid var(--line-subtle)" }}
      >
        <div className="container-wide">
          <div className="section-header-row">
            <div className="section-title-group">
              <span className="en-kicker">FREQUENTLY ASKED QUESTIONS</span>
              <h2 className="section-h2">자주 묻는 질문</h2>
            </div>
            <Link href="/inquiry" className="btn-solid">
              직접 문의 남기기 →
            </Link>
          </div>

          <div className="faq-list">
            {siteContent.faqs.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                  >
                    <span>
                      <span
                        style={{
                          fontFamily: "var(--font-en)",
                          color: "var(--accent-walnut)",
                          marginRight: 12,
                          fontSize: 13,
                        }}
                      >
                        Q{String(idx + 1).padStart(2, "0")}
                      </span>
                      {item.q}
                    </span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && <div className="faq-panel">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
