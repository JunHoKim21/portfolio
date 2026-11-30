import type { Metadata } from "next";
import { siteContent } from "@/data/siteContent";
import InquiryStepForm from "@/components/inquiry/InquiryStepForm";

export const metadata: Metadata = {
  title: "INQUIRY | 스튜디오 테르온 (Studio TERON)",
  description: "공간 유형·평형·예산·일정에 맞춘 스튜디오 테르온 프로젝트 견적 의뢰.",
};

export default async function InquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const params = await searchParams;
  const initialRef = typeof params.ref === "string" ? params.ref : "";

  return (
    <main>
      <section className="subpage-header">
        <div className="container-wide">
          <span className="en-kicker">05 · PROJECT INQUIRY</span>
          <h1>프로젝트 견적 의뢰</h1>
          <p className="subpage-lead">
            온라인 견적 접수 및 1차 스튜디오 미팅(대면/화상)은 무료입니다. 공간의 기본 조건을
            알려주시면 담당 디렉터가 검토 후 영업일 1~2일 내 연락드립니다.
          </p>
        </div>
      </section>

      <section className="section-pad" style={{ paddingTop: 56 }}>
        <div className="container-wide">
          <div className="inquiry-shell">
            <aside className="inquiry-sidebar">
              <div>
                <span className="en-kicker">INQUIRY GUIDE</span>
                <h2 style={{ fontSize: 19, fontWeight: 700, marginTop: 8 }}>3단계 간편 접수</h2>
              </div>

              <div className="step-indicator-list">
                <div className="step-indicator-item is-active">
                  <span className="step-indicator-num">STEP 01</span>
                  <span>공간 유형 · 위치 · 면적</span>
                </div>
                <div className="step-indicator-item is-active">
                  <span className="step-indicator-num">STEP 02</span>
                  <span>예산 범위 · 일정 · 시공 범위</span>
                </div>
                <div className="step-indicator-item is-active">
                  <span className="step-indicator-num">STEP 03</span>
                  <span>의뢰인 연락처 · 동의 및 접수</span>
                </div>
              </div>

              <div
                style={{
                  padding: 20,
                  background: "var(--bg-stone)",
                  fontSize: 13.5,
                  lineHeight: 1.7,
                  color: "var(--ink-muted)",
                }}
              >
                <strong style={{ display: "block", color: "var(--ink-primary)", marginBottom: 6 }}>
                  성수 쇼룸 상담 운영 안내
                </strong>
                {siteContent.hours.map((h) => (
                  <p key={h.label}>
                    {h.label}: {h.time}
                  </p>
                ))}
                <p style={{ marginTop: 8, color: "var(--accent-walnut)", fontWeight: 600 }}>
                  월 4건 신규 착공 상한제 운영 중
                </p>
              </div>
            </aside>

            <InquiryStepForm initialRef={initialRef} />
          </div>
        </div>
      </section>
    </main>
  );
}
