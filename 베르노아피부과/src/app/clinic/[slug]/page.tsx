import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VERNOA_CONTENT } from "@/data/siteContent";
import SubPageHero from "@/components/SubPageHero";

const CLINIC_DEVICE_MAP: Record<string, { img: string; code: string; label: string }> = {
  lifting: {
    img: "/media/derm-device-01.png",
    code: "VERIFIED DEVICE · HIFU & RF",
    label: "정품 초음파·고주파 리프팅 시스템 현장 개봉 확인",
  },
  pigment: {
    img: "/media/derm-device-03.png",
    code: "VERIFIED DEVICE · DUAL PICO",
    label: "피코초 듀얼 파장 저자극 색소 타깃팅 레이저",
  },
  booster: {
    img: "/media/derm-device-04.png",
    code: "VERIFIED DEVICE · 3D SKIN SCAN",
    label: "시술 전 3D 피부층 정밀 분석 및 정량 바이알 설계",
  },
  "acne-scar": {
    img: "/media/derm-device-02.png",
    code: "VERIFIED DEVICE · MICRO RF",
    label: "피부 타입별 0.5~2.0mm 맞춤 니들 고주파 시스템",
  },
};

export function generateStaticParams() {
  return VERNOA_CONTENT.clinics.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const clinic = VERNOA_CONTENT.clinics.find((c) => c.id === slug);
  if (!clinic) {
    return { title: "진료클리닉 | 베르노아 피부과의원" };
  }
  return {
    title: `${clinic.title} | 베르노아 피부과의원`,
    description: `${clinic.title} — ${clinic.shortDesc}`,
  };
}

export default async function ClinicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const clinic = VERNOA_CONTENT.clinics.find((c) => c.id === slug);
  if (!clinic) notFound();

  const matchedDevice = CLINIC_DEVICE_MAP[clinic.id] ?? CLINIC_DEVICE_MAP.lifting;

  return (
    <>
      <SubPageHero
        kicker={`${clinic.num} · ${clinic.eng} CLINIC`}
        title={clinic.title}
        desc={clinic.shortDesc}
        bgImage={clinic.image}
      />

      <nav className="vn-subtabs" aria-label="4대 특화 클리닉 메뉴">
        <div className="vn-container">
          <div className="vn-subtabs-list">
            {VERNOA_CONTENT.clinics.map((item) => (
              <Link
                key={item.id}
                href={`/clinic/${item.id}`}
                className={`vn-subtab-link ${item.id === clinic.id ? "is-active" : ""}`}
              >
                {item.num}. {item.title}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <section className="vn-section-ivory">
        <div className="vn-container">
          <div className="vn-clinic-hero-split">
            <div className="vn-clinic-hero-img">
              <img src={clinic.image} alt={clinic.title} />
            </div>

            <div>
              <span className="vn-kicker">VERNOA SIGNATURE PROTOCOL</span>
              <h2 className="vn-h2">{clinic.title} 세부 프로그램</h2>
              <p
                style={{
                  fontSize: "15.5px",
                  color: "var(--ink-muted)",
                  marginTop: "16px",
                  lineHeight: 1.75,
                }}
              >
                피부과 전문의 1:1 3D 정밀 진단을 바탕으로 피부 두께·민감도·회복 일정을 고려해 불필요한 시술 없이 꼭 필요한 에너지와 성분만 설계합니다.
              </p>

              <div style={{ marginTop: "28px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link
                  href={`/reservation?interest=${encodeURIComponent(clinic.reservationTag)}`}
                  className="vn-btn-primary"
                >
                  {clinic.reservationTag} 상담 예약
                </Link>
                <Link
                  href="/guide#nonbenefit"
                  style={{
                    padding: "16px 26px",
                    border: "1px solid var(--line-hair)",
                    fontSize: "14.5px",
                    fontWeight: 500,
                  }}
                >
                  비급여 진료비용 안내
                </Link>
              </div>
            </div>
          </div>

          {/* 연관 정품 장비 + 1인 프라이빗 시술 룸 듀오 비주얼 */}
          <div className="vn-clinic-visual-duo">
            <div className="vn-visual-card">
              <img src={matchedDevice.img} alt={matchedDevice.label} />
              <div className="vn-visual-card-cap">
                <span>{matchedDevice.code}</span>
                <strong>{matchedDevice.label}</strong>
              </div>
            </div>
            <div className="vn-visual-card">
              <img src="/media/derm-space-01.png" alt="1인 프라이빗 시술 스위트" />
              <div className="vn-visual-card-cap">
                <span>4F · PRIVATE TREATMENT SUITE</span>
                <strong>대기부터 진정 케어까지 독립 1인 프라이빗 룸</strong>
              </div>
            </div>
          </div>

          <div className="vn-clinic-detail-panel" style={{ marginTop: "48px" }}>
            <div className="vn-program-list" style={{ marginTop: 0 }}>
              {clinic.programs.map((prog, idx) => (
                <article key={prog.id} className="vn-program-item">
                  <span className="vn-kicker">PROGRAM 0{idx + 1}</span>
                  <h3
                    style={{
                      fontSize: "19px",
                      fontWeight: 600,
                      marginTop: "8px",
                      marginBottom: "10px",
                    }}
                  >
                    {prog.name}
                  </h3>
                  <p>{prog.summary}</p>
                  <p style={{ marginTop: "12px", fontSize: "13.5px" }}>
                    <strong style={{ color: "var(--ink-primary)" }}>추천 대상:</strong> {prog.target}
                  </p>
                  {prog.process && prog.process.length > 0 && (
                    <ol className="vn-process-steps">
                      {prog.process.map((step, sIdx) => (
                        <li key={step}>
                          {sIdx + 1}. {step}
                        </li>
                      ))}
                    </ol>
                  )}
                  <p className="vn-program-point">
                    <strong style={{ color: "var(--accent-gold)" }}>핵심 포인트 · </strong>
                    {prog.point}
                  </p>
                </article>
              ))}
            </div>

            <div className="vn-medical-notice" role="note" aria-label="의료법 고지 사항">
              <strong>{VERNOA_CONTENT.medicalNotice.title}</strong>
              <p>{VERNOA_CONTENT.medicalNotice.body}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
