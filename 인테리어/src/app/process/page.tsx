import type { Metadata } from "next";
import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "PROCESS & PRICING | 스튜디오 테르온 (Studio TERON)",
  description: "공간 유형별 상세 서비스, 6단계 표준 설계·시공 공정 및 투명 견적 기준표.",
};

export default function ProcessPage() {
  return (
    <main>
      <section className="subpage-header">
        <div className="container-wide">
          <span className="en-kicker">03 · PROCESS & PRICING</span>
          <h1>도면에서 준공까지, 투명한 공정과 기준</h1>
          <p className="subpage-lead">
            모든 시공 프로젝트는 실내건축공사업 표준 도급 계약서를 기준으로 진행되며, 준공 후
            24개월 무상 A/S 보증서를 발급합니다.
          </p>
        </div>
      </section>

      {/* 6단계 공정 */}
      <section className="process-section section-pad" style={{ borderTop: "none" }}>
        <div className="container-wide">
          <div className="section-header-row">
            <div className="section-title-group">
              <span className="en-kicker">6-STEP STANDARD PROCESS</span>
              <h2 className="section-h2">6단계 표준 설계·시공 프로세스</h2>
            </div>
          </div>

          <div className="process-grid">
            {siteContent.processSteps.map((step) => (
              <article key={step.step} className="process-cell">
                <div className="process-cell-head">
                  <span className="process-step-num">STEP {step.step}</span>
                  <span className="process-duration">{step.duration}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.summary}</p>
                <div className="process-deliverables">{step.deliverables}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 공간 유형별 핵심 서비스 */}
      <section className="section-pad">
        <div className="container-wide">
          <div className="section-header-row" style={{ marginBottom: 0 }}>
            <div className="section-title-group">
              <span className="en-kicker">CORE SERVICES</span>
              <h2 className="section-h2">공간 유형별 상세 서비스</h2>
            </div>
          </div>

          {siteContent.services.map((group) => (
            <div key={group.code} className="service-group-block">
              <div>
                <span className="en-kicker">
                  {group.code} · {group.enTitle}
                </span>
                <h3 style={{ fontSize: 22, fontWeight: 700, marginTop: 8 }}>{group.category}</h3>
              </div>

              <div className="service-item-list">
                {group.items.map((item) => (
                  <article key={item.title} className="service-item-row">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        flexWrap: "wrap",
                        gap: 8,
                        marginBottom: 8,
                      }}
                    >
                      <h4 style={{ fontSize: 17, fontWeight: 700 }}>{item.title}</h4>
                      {item.duration && (
                        <span style={{ fontSize: 12.5, color: "var(--accent-walnut)", fontWeight: 600 }}>
                          표준 기간: {item.duration}
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: 14.5, color: "var(--ink-muted)", lineHeight: 1.7 }}>
                      {item.summary}
                    </p>
                    {item.points && (
                      <ul className="detail-highlights" style={{ marginTop: 12 }}>
                        {item.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 투명 견적 기준표 */}
      <section
        id="pricing"
        className="section-pad"
        style={{ background: "var(--bg-stone)", borderTop: "1px solid var(--line-subtle)" }}
      >
        <div className="container-wide">
          <div className="section-header-row">
            <div className="section-title-group">
              <span className="en-kicker">TRANSPARENT PRICING GUIDE</span>
              <h2 className="section-h2">투명 견적 기준표</h2>
              <p style={{ fontSize: 13.5, color: "var(--ink-muted)" }}>
                공정 범위 및 자재 등급별 참고 기준 (부가세 별도, 철거·창호·시스템에어컨·가전 포함
                여부에 따라 변동 / 가상 포트폴리오 기준)
              </p>
            </div>
            <Link href="/inquiry" className="btn-solid">
              내 공간 맞춤 견적 의뢰 →
            </Link>
          </div>

          <div className="pricing-table-wrap">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>공간 유형</th>
                  <th>등급 / 범위</th>
                  <th>평당 기준 단가</th>
                  <th>주요 포함 내용</th>
                </tr>
              </thead>
              <tbody>
                {siteContent.pricingRows.map((row) => (
                  <tr key={`${row.spaceType}-${row.grade}`}>
                    <td style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{row.spaceType}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{row.grade}</td>
                    <td className="pricing-price">{row.pricePerPy}</td>
                    <td style={{ color: "var(--ink-muted)" }}>{row.includes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="warranty-box" style={{ marginTop: 32, background: "var(--bg-canvas)" }}>
            <strong style={{ display: "block", marginBottom: 6 }}>견적 및 사후관리 안내</strong>
            {siteContent.pricingNotice}
          </div>
        </div>
      </section>
    </main>
  );
}
