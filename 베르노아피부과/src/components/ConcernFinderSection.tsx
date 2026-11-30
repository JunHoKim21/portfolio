"use client";

import Link from "next/link";
import { useState } from "react";
import { VERNOA_CONTENT } from "@/data/siteContent";

export default function ConcernFinderSection() {
  const [activeId, setActiveId] = useState(VERNOA_CONTENT.concerns[0].id);
  const current =
    VERNOA_CONTENT.concerns.find((c) => c.id === activeId) ??
    VERNOA_CONTENT.concerns[0];

  return (
    <section id="concern-finder" className="vn-section-ivory">
      <div className="vn-container">
        <div className="vn-concern-head">
          <div>
            <span className="vn-kicker">SKIN CONCERN FINDER</span>
            <h2 className="vn-h2">지금 가장 신경 쓰이는 피부 변화는 무엇인가요?</h2>
          </div>
          <p
            style={{
              fontSize: "14.5px",
              color: "var(--ink-muted)",
              maxWidth: "360px",
              lineHeight: 1.65,
            }}
          >
            고민 태그를 선택하시면 피부과 전문의가 설계한 맞춤 치료 방향과 예상 회복 일정을 확인하실 수 있습니다.
          </p>
        </div>

        <div className="vn-concern-tags" role="tablist" aria-label="피부 고민 선택">
          {VERNOA_CONTENT.concerns.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`vn-tag-btn ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveId(item.id)}
              >
                {item.tag}
              </button>
            );
          })}
        </div>

        <div className="vn-concern-result">
          <div>
            <span className="vn-kicker">RECOMMENDED PROTOCOL</span>
            <h3
              style={{
                fontSize: "clamp(24px, 2.5vw, 34px)",
                fontWeight: 500,
                marginTop: "10px",
                color: "var(--ink-primary)",
              }}
            >
              {current.programTitle}
            </h3>
            <p
              style={{
                fontSize: "15.5px",
                color: "var(--ink-muted)",
                marginTop: "16px",
                lineHeight: 1.75,
              }}
            >
              {current.summary}
            </p>

            <div className="vn-concern-meta">
              <div>
                <span>예상 소요 시간</span>
                <strong>{current.duration}</strong>
              </div>
              <div>
                <span>다운타임 안내</span>
                <strong>{current.downtime}</strong>
              </div>
            </div>

            <div style={{ marginTop: "28px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link
                href={`/reservation?interest=${encodeURIComponent(current.reservationTag)}`}
                className="vn-btn-primary"
              >
                이 프로그램으로 예약 상담
              </Link>
              <Link
                href={`/clinic/${current.clinicId}`}
                style={{
                  padding: "16px 26px",
                  border: "1px solid var(--line-hair)",
                  fontSize: "14.5px",
                  fontWeight: 500,
                }}
              >
                클리닉 상세 보기
              </Link>
            </div>
          </div>

          <div className="vn-concern-photo">
            <img src={current.image} alt={current.programTitle} />
          </div>
        </div>
      </div>
    </section>
  );
}
