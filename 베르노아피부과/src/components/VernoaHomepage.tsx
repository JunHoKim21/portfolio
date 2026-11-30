import Link from "next/link";
import { VERNOA_CONTENT } from "@/data/siteContent";
import HeroSection from "./HeroSection";
import BrandCinemaSection from "./BrandCinemaSection";
import ConcernFinderSection from "./ConcernFinderSection";
import SpaceCarouselSection from "./SpaceCarouselSection";
import TriplePortalSection from "./TriplePortalSection";

export default function VernoaHomepage() {
  return (
    <>
      {/* 1. 풀스크린 라운지 시네마틱 비디오 히어로 */}
      <HeroSection />

      {/* 2. 풀블리드 트래버틴 물결 비디오 + 세로쓰기 + 초대형 세리프 롤링 매니페스토 */}
      <BrandCinemaSection />

      {/* 3. 피부 고민별 인터랙티브 필터 */}
      <ConcernFinderSection />

      {/* 4. 4대 시그니처 클리닉 풀블리드 3:4 화보 포스터 */}
      <section className="vn-section-sand">
        <div className="vn-container">
          <div className="vn-concern-head">
            <div>
              <span className="vn-kicker">SIGNATURE PROGRAMS</span>
              <h2 className="vn-h2">피부층에 맞춰 정밀하게 설계한 4대 특화 클리닉</h2>
            </div>
            <Link
              href="/clinic/lifting"
              style={{ fontSize: "14.5px", fontWeight: 600, color: "var(--accent-gold)" }}
            >
              전체 클리닉 자세히 보기 →
            </Link>
          </div>

          <div className="vn-poster-grid">
            {VERNOA_CONTENT.clinics.map((clinic) => (
              <Link
                key={clinic.id}
                href={`/clinic/${clinic.id}`}
                className="vn-poster-card"
              >
                <img src={clinic.image} alt={clinic.title} />
                <div className="vn-poster-overlay">
                  <span>
                    {clinic.num} · {clinic.eng}
                  </span>
                  <h3>{clinic.title}</h3>
                  <p>{clinic.shortDesc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 1인 프라이빗 룸 & 정품 장비 7컷 원근감 자동 캐러셀 */}
      <SpaceCarouselSection />

      {/* 6. 피부과 전문의 2인 에디토리얼 스포트라이트 */}
      <section className="vn-section-ivory">
        <div className="vn-container">
          <div className="vn-concern-head">
            <div>
              <span className="vn-kicker">BOARD-CERTIFIED DERMATOLOGISTS</span>
              <h2 className="vn-h2">상담부터 시술까지, 피부과 전문의가 직접 집도합니다.</h2>
            </div>
            <Link
              href="/doctors"
              style={{ fontSize: "14.5px", fontWeight: 600, color: "var(--accent-gold)" }}
            >
              의료진 약력 · 진료시간표 →
            </Link>
          </div>

          <div className="vn-home-doctors">
            {VERNOA_CONTENT.doctors.map((doc) => (
              <Link key={doc.id} href="/doctors" className="vn-home-doc-card">
                <img src={doc.image} alt={`${doc.name} (${doc.title})`} />
                <div>
                  <span className="vn-kicker">SPECIALIST {doc.num}</span>
                  <h3 style={{ fontSize: "24px", fontWeight: 600, marginTop: "6px" }}>
                    {doc.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "13.5px",
                      color: "var(--accent-gold)",
                      fontWeight: 600,
                      marginTop: "4px",
                    }}
                  >
                    {doc.title}
                  </p>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "var(--ink-muted)",
                      marginTop: "12px",
                      lineHeight: 1.6,
                    }}
                  >
                    {doc.specialty}
                  </p>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "var(--ink-primary)",
                      fontWeight: 600,
                      marginTop: "12px",
                    }}
                  >
                    {doc.schedule}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 100vh 풀블리드 3분할 블러 호버 포털 */}
      <TriplePortalSection />
    </>
  );
}
