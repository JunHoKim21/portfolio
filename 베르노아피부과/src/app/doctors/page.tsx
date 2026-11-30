import type { Metadata } from "next";
import Link from "next/link";
import { VERNOA_CONTENT } from "@/data/siteContent";
import SubPageHero from "@/components/SubPageHero";

export const metadata: Metadata = {
  title: "의료진 소개 | 베르노아 피부과의원",
  description:
    "대한피부과학회 인증 피부과 전문의 한서윤 대표원장·정민재 원장 2인 협진 약력 및 진료시간표 안내.",
};

const JOURNEY_STEPS = [
  {
    step: "STEP 01",
    title: "3D 광학 피부 분석",
    desc: "진피 두께, 잠재 색소, 홍조 및 모공 지표를 객관적 데이터로 측정합니다.",
    image: "/media/derm-device-04.png",
  },
  {
    step: "STEP 02",
    title: "전문의 1:1 정밀 상담",
    desc: "상담실장 없이 피부과 전문의가 직접 진단 결과를 설명하고 시술을 설계합니다.",
    image: "/media/derm-space-02.png",
  },
  {
    step: "STEP 03",
    title: "1인 프라이빗 직접 시술",
    desc: "정품 팁·바이알을 환자 앞에서 개봉 확인한 뒤 독립 1인 룸에서 집도합니다.",
    image: "/media/derm-space-01.png",
  },
  {
    step: "STEP 04",
    title: "진정 회복 · 애프터케어",
    desc: "프라이빗 회복 룸에서 피부 온도를 안정시키고 회복 주기별 관리를 안내합니다.",
    image: "/media/derm-space-03.png",
  },
];

export default function DoctorsPage() {
  return (
    <>
      <SubPageHero
        kicker="BOARD-CERTIFIED DERMATOLOGISTS"
        title="피부과 전문의 2인 협진"
        desc="상담실장이 아닌 피부과 전문의가 3D 피부 분석부터 시술 계획 수립과 직접 시술까지 전 과정을 책임지고 진료합니다."
        bgImage="/media/derm-space-01.png"
      />

      <section className="vn-section-ivory">
        <div className="vn-container">
          <div className="vn-doctors-list" style={{ marginTop: 0 }}>
            {VERNOA_CONTENT.doctors.map((doc) => (
              <article key={doc.id} className="vn-doctor-row">
                <div className="vn-doctor-photo">
                  <img src={doc.image} alt={`${doc.name} (${doc.title})`} />
                </div>

                <div>
                  <span className="vn-kicker">SPECIALIST {doc.num}</span>
                  <div className="vn-doctor-name">
                    <h2>{doc.name}</h2>
                    <span>{doc.title}</span>
                  </div>
                  <p className="vn-doctor-spec">전문 분야 · {doc.specialty}</p>

                  <blockquote className="vn-doctor-quote">
                    &ldquo;{doc.message}&rdquo;
                  </blockquote>

                  <ul className="vn-doctor-careers">
                    {doc.careers.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>

                  <p className="vn-doctor-schedule">진료 요일 · {doc.schedule}</p>

                  <div style={{ marginTop: "24px" }}>
                    <Link
                      href={`/reservation?doctor=${encodeURIComponent(doc.name)}`}
                      className="vn-btn-primary"
                    >
                      {doc.name} 진료 예약
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 베르노아 4단계 프라이빗 진료 여정 비주얼 스트립 */}
      <section className="vn-section-sand">
        <div className="vn-container">
          <span className="vn-kicker">PRIVATE CARE JOURNEY</span>
          <h2 className="vn-h2">전문의가 책임지는 4단계 프라이빗 진료 프로세스</h2>

          <div className="vn-journey-grid">
            {JOURNEY_STEPS.map((item) => (
              <article key={item.step} className="vn-journey-card">
                <img src={item.image} alt={item.title} />
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
