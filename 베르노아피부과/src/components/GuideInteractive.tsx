"use client";

import { useState } from "react";
import { VERNOA_CONTENT, JournalItem } from "@/data/siteContent";
import ClinicModal from "./ClinicModal";

const JOURNAL_THUMBS: Record<string, string> = {
  j1: "/media/derm-space-01.png",
  j2: "/media/derm-hero-01.png",
  j3: "/media/derm-device-01.png",
  j4: "/media/derm-clinic-03.png",
};

export default function GuideInteractive() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(VERNOA_CONTENT.faqs[0].id);
  const [activeJournal, setActiveJournal] = useState<JournalItem | null>(null);

  return (
    <>
      <section className="vn-section-ivory">
        <div className="vn-container">
          <div className="vn-res-grid" style={{ marginTop: 0 }}>
            <div>
              <span className="vn-kicker">LOCATION &amp; VALET PARKING</span>
              <h2 className="vn-h2">진료시간 및 오시는 길</h2>
              <p
                style={{
                  fontSize: "15.5px",
                  color: "var(--ink-muted)",
                  marginTop: "18px",
                  lineHeight: 1.75,
                }}
              >
                <strong style={{ color: "var(--ink-primary)" }}>주소:</strong>{" "}
                {VERNOA_CONTENT.brand.address}
                <br />
                <strong style={{ color: "var(--ink-primary)" }}>교통 및 주차:</strong>{" "}
                {VERNOA_CONTENT.brand.transit}
                <br />
                <strong style={{ color: "var(--ink-primary)" }}>대표전화:</strong>{" "}
                {VERNOA_CONTENT.brand.phone}
              </p>
            </div>

            <div className="vn-res-info-box">
              <span className="vn-kicker">CLINIC HOURS</span>
              <ul className="vn-res-hours" style={{ marginTop: "16px" }}>
                {VERNOA_CONTENT.hours.map((h) => (
                  <li key={h.day}>
                    <strong style={{ color: "var(--ink-primary)" }}>{h.day}</strong>
                    <span style={{ color: "var(--ink-muted)" }}>
                      {h.time} ({h.note})
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 라운지 & 5F 상담 스위트 2단 공간 비주얼 */}
          <div className="vn-guide-photos">
            <img src="/media/derm-hero-01.png" alt="베르노아 리셉션 라운지" />
            <img src="/media/derm-space-02.png" alt="5F 전문의 1:1 정밀 진단 스위트" />
          </div>
        </div>
      </section>

      <section id="journal" className="vn-section-sand">
        <div className="vn-container">
          <span className="vn-kicker">SKIN JOURNAL &amp; NOTICE</span>
          <h2 className="vn-h2">공지사항 및 전문의 피부 칼럼</h2>

          <div className="vn-journal-grid">
            {VERNOA_CONTENT.journals.map((item) => (
              <button
                key={item.id}
                type="button"
                className="vn-journal-card has-thumb"
                onClick={() => setActiveJournal(item)}
              >
                <div className="vn-journal-thumb">
                  <img
                    src={JOURNAL_THUMBS[item.id] ?? "/media/derm-space-01.png"}
                    alt={item.title}
                  />
                </div>
                <div className="vn-journal-body">
                  <div className="vn-journal-meta">
                    <span>{item.category}</span>
                    <span style={{ color: "var(--ink-muted)", fontWeight: 400 }}>
                      {item.date}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
              </button>
            ))}
          </div>

          <div id="faq" className="vn-faq-wrap">
            <span className="vn-kicker">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="vn-h2">자주 묻는 질문</h2>

            <div className="vn-faq-list">
              {VERNOA_CONTENT.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="vn-faq-item">
                    <button
                      type="button"
                      className="vn-faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    >
                      <span>Q. {faq.q}</span>
                      <span style={{ color: "var(--accent-gold)", fontSize: "20px" }}>
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && <div className="vn-faq-a">A. {faq.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="nonbenefit" className="vn-section-ivory">
        <div className="vn-container">
          <span className="vn-kicker">NON-BENEFIT MEDICAL FEES</span>
          <h2 className="vn-h2">비급여 진료비용 안내 (의료법 제45조)</h2>
          <p
            style={{
              fontSize: "14px",
              color: "var(--ink-muted)",
              marginTop: "12px",
              marginBottom: "28px",
            }}
          >
            ※ 포트폴리오용 가상 기준 안내표이며, 부가가치세 적용 여부 및 시술 범위에 따라 실제 비용은 전문의 진단 후 안내됩니다.
          </p>

          <div style={{ overflowX: "auto" }}>
            <table className="vn-table">
              <thead>
                <tr>
                  <th>구분</th>
                  <th>항목명</th>
                  <th>기준 단위</th>
                  <th>금액 범위 (가상)</th>
                  <th>비고</th>
                </tr>
              </thead>
              <tbody>
                {VERNOA_CONTENT.nonBenefitItems.map((row) => (
                  <tr key={row.name}>
                    <td>{row.category}</td>
                    <td>{row.name}</td>
                    <td>{row.unit}</td>
                    <td>{row.priceRange}</td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ClinicModal
        modalType={null}
        activeJournal={activeJournal}
        onClose={() => setActiveJournal(null)}
      />
    </>
  );
}
