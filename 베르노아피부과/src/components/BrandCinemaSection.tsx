import Link from "next/link";

export default function BrandCinemaSection() {
  return (
    <section className="vn-cinema-brand" aria-label="베르노아 브랜드 필름">
      <div className="vn-cinema-bg">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/media/derm-clinic-04.png"
        >
          <source src="/media/derm-brand-video.mp4" type="video/mp4" />
        </video>
        <div className="vn-cinema-scrim" aria-hidden="true" />
      </div>

      <div className="vn-vtext is-left" aria-hidden="true">
        진단에서 시작되는 신뢰
      </div>
      <div className="vn-vtext is-right" aria-hidden="true">
        고요히 머무는 피부의 균형
      </div>

      <div className="vn-marquee-wrap" aria-hidden="true">
        <div className="vn-marquee-track">
          <span>Quiet Precision</span>
          <span className="is-ghost">VERNOA</span>
          <span>Lasting Balance</span>
          <span className="is-ghost">DERMATOLOGY</span>
          <span>Quiet Precision</span>
          <span className="is-ghost">VERNOA</span>
          <span>Lasting Balance</span>
          <span className="is-ghost">DERMATOLOGY</span>
        </div>
      </div>

      <div className="vn-cinema-bottom">
        <div className="vn-cinema-grid">
          <div className="vn-cinema-col-l">
            <strong>
              결과의 차이는 시술 전 10분의
              <br />
              3D 정밀 진단에서 시작됩니다.
            </strong>
          </div>
          <div className="vn-cinema-col-r">
            <p>
              진실함(Veritas)과 고요한 회복(Noa)을 담은 베르노아 피부과의원은
              과잉 시술 없이 피부과 전문의 2인이 1인 프라이빗 룸에서 정품·정량
              원칙으로 피부 본연의 건강한 균형을 설계합니다.
            </p>
            <div>
              <Link href="/brand" className="vn-btn-outline-light">
                브랜드 철학 · 1인 공간 보기
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
