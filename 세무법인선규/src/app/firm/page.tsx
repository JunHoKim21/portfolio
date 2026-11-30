import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONTENT } from "@/data/siteContent";
import SubpageHero from "@/components/SubpageHero";

export const metadata: Metadata = {
  title: "법인소개 · 파트너 세무사 · 오시는 길 | 세무법인 선규",
  description: "세무법인 선규 3대 자문 원칙, 서준호·김유진·박태성 파트너 세무사 3인 약력 및 교대역 본점 안내.",
};

export default function FirmPage() {
  return (
    <>
      <SubpageHero
        kicker="ABOUT SEONGYU TAX PARTNERS"
        title="원칙 위의 절세, 파트너 세무사가 직접 책임집니다"
        description="명확한 기준(선, 線)과 흔들리지 않는 원칙(규, 規)으로 기업의 성장과 자산의 안전한 승계를 설계하는 전문 세무법인입니다."
        crumbs={[{ label: "법인소개" }]}
        bgImage="/media/tax-lobby-01.png"
      />

      <section className="section-pad section-navy" aria-label="3대 자문 원칙">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">{SITE_CONTENT.standards.kicker}</p>
            <h2 className="sec-title">{SITE_CONTENT.standards.title}</h2>
          </div>

          <div className="standards-layout">
            <div className="standards-list">
              {SITE_CONTENT.standards.items.map((st) => (
                <article key={st.num} className="standard-row">
                  <span className="standard-num">{st.num}</span>
                  <div>
                    <p className="standard-en">{st.en}</p>
                    <h3>{st.title}</h3>
                    <p>{st.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="office-showcase-grid">
              {SITE_CONTENT.standards.officeImages.map((img) => (
                <figure key={img.src} className="office-figure">
                  <img src={img.src} alt={img.caption} />
                  <figcaption>{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="partners" className="section-pad section-white" aria-label="파트너 세무사 3인">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">{SITE_CONTENT.partners.kicker}</p>
            <h2 className="sec-title">파트너 세무사 3인 상세 약력</h2>
            <p className="sec-sub">{SITE_CONTENT.partners.subtitle}</p>
          </div>

          <div className="partners-grid">
            {SITE_CONTENT.partners.items.map((partner) => (
              <article key={partner.id} className="partner-card">
                <div className="partner-photo-wrap">
                  <img src={partner.image} alt={`${partner.name} ${partner.role}`} />
                </div>
                <div className="partner-caption">
                  <p className="partner-role">{partner.role}</p>
                  <h3 className="partner-name">{partner.name}</h3>
                  <p className="partner-area">{partner.area}</p>
                  <p className="partner-specialty">{partner.specialty}</p>
                  <ul className="track-points" style={{ marginTop: "16px" }}>
                    {partner.careers.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="location" className="section-pad section-slate" aria-label="오시는 길 및 상담 안내">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">LOCATION & HOURS</p>
            <h2 className="sec-title">서초 본점 오시는 길 · 상담 안내</h2>
          </div>

          <div className="consult-grid" style={{ marginTop: "36px" }}>
            <div className="consult-sidebar">
              <h3>{SITE_CONTENT.brand.address}</h3>
              <p style={{ marginTop: "10px", fontSize: "14.5px", color: "rgba(255,255,255,0.8)" }}>
                {SITE_CONTENT.brand.transit}
              </p>
              <a href={`tel:${SITE_CONTENT.brand.phone}`} className="consult-sidebar-tel">
                {SITE_CONTENT.brand.phone}
              </a>
              <div className="consult-info-list">
                <div>
                  <strong>업무 시간</strong>
                  <span>{SITE_CONTENT.brand.hoursWeekday}</span>
                  <br />
                  <span>{SITE_CONTENT.brand.hoursPeak}</span>
                  <br />
                  <span>{SITE_CONTENT.brand.hoursWeekend}</span>
                </div>
                <div>
                  <strong>이메일 · 팩스</strong>
                  <span>{SITE_CONTENT.brand.email} / FAX {SITE_CONTENT.brand.fax}</span>
                </div>
              </div>
            </div>

            <div className="consult-form-card">
              <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--navy)" }}>
                방문 및 비대면 상담 절차
              </h3>
              <ul className="service-bullets" style={{ marginTop: "18px" }}>
                <li>온라인 절세진단 또는 대표전화({SITE_CONTENT.brand.phone})로 상담 유형·일정 접수</li>
                <li>담당 파트너 세무사 배정 후 사전 확인 자료(사업자등록증·신고서 사본 등) 안내</li>
                <li>본점 방문(교대역 0번 출구 도보 3분) 또는 Zoom 화상·전화 1:1 심층 자문 진행</li>
                <li>예상 수임료 및 절세 시뮬레이션 요약 리포트 전달</li>
              </ul>
              <div style={{ marginTop: "28px" }}>
                <Link href="/consult" className="btn-primary">
                  맞춤 세무 상담 신청하기 →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
