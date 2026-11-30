import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export default function AboutView() {
  return (
    <main>
      <section className="subpage-header">
        <div className="container-wide">
          <span className="en-kicker">02 · ABOUT STUDIO TERON</span>
          <h1>{siteContent.brand.sloganKo}</h1>
          <p className="subpage-lead">
            대지의 물성(Terra)과 공간의 온기(On) — 유행을 좇는 장식을 덜어내고 빛·비례·자연
            소재의 질감으로 오래 남는 공간을 설계하는 건축 인테리어 스튜디오입니다.
          </p>
        </div>
      </section>

      {/* 3대 설계 원칙 */}
      <section className="section-pad">
        <div className="container-wide">
          <div className="section-header-row">
            <div className="section-title-group">
              <span className="en-kicker">TERON DESIGN ETHOS</span>
              <h2 className="section-h2">공간 설계 3대 원칙</h2>
            </div>
          </div>

          <div className="ethos-grid">
            {siteContent.ethos.map((item) => (
              <article key={item.num} className="ethos-item">
                <span className="en-kicker">
                  {item.num} · {item.en}
                </span>
                <h3 style={{ fontSize: 20, fontWeight: 700 }}>{item.title}</h3>
                <p style={{ fontSize: 14.5, color: "var(--ink-muted)", lineHeight: 1.75 }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 디렉터 2인 소개 */}
      <section
        className="section-pad"
        style={{ background: "var(--bg-stone)", borderTop: "1px solid var(--line-subtle)" }}
      >
        <div className="container-wide">
          <div className="section-header-row">
            <div className="section-title-group">
              <span className="en-kicker">DIRECTORS & LEADERSHIP</span>
              <h2 className="section-h2">설계와 현장을 책임지는 디렉터</h2>
            </div>
          </div>

          <div className="directors-grid">
            {siteContent.directors.map((dir) => (
              <article key={dir.num} className="director-card">
                <div className="director-photo">
                  <img src={dir.image} alt={`${dir.name} ${dir.role}`} />
                </div>
                <div>
                  <span className="en-kicker">DIRECTOR {dir.num}</span>
                  <h3 style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>{dir.name}</h3>
                  <p style={{ fontSize: 14, color: "var(--accent-walnut)", fontWeight: 600 }}>
                    {dir.role}
                  </p>
                  <p style={{ fontSize: 13.5, color: "var(--ink-muted)", marginTop: 8 }}>
                    전문 분야: {dir.specialty}
                  </p>
                </div>

                <ul className="detail-highlights" style={{ marginTop: 0 }}>
                  {dir.credentials.map((cred) => (
                    <li key={cred}>{cred}</li>
                  ))}
                </ul>

                <blockquote className="director-quote">&ldquo;{dir.note}&rdquo;</blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 자재 아카이브 & 성수 쇼룸 */}
      <section id="showroom" className="section-pad">
        <div className="container-wide">
          <div className="material-intro-grid">
            <div className="material-showroom-img">
              <img src={siteContent.showroom.image} alt="성수동 스튜디오 테르온 자재 쇼룸" />
            </div>
            <div className="material-intro-copy">
              <span className="en-kicker">SEONGSU MATERIAL SHOWROOM</span>
              <h2 className="section-h2">{siteContent.showroom.title}</h2>
              <p>{siteContent.showroom.description}</p>
              <div
                style={{
                  borderTop: "1px solid var(--line-subtle)",
                  paddingTop: 18,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  fontSize: 14,
                }}
              >
                <p>
                  <strong>주소:</strong> {siteContent.brand.address}
                </p>
                <p>
                  <strong>교통:</strong> {siteContent.brand.transit}
                </p>
                {siteContent.hours.map((h) => (
                  <p key={h.label} style={{ color: "var(--ink-muted)" }}>
                    <strong style={{ color: "var(--ink-primary)" }}>{h.label}:</strong> {h.time} (
                    {h.note})
                  </p>
                ))}
              </div>
              <div style={{ marginTop: 10 }}>
                <Link href="/inquiry" className="btn-solid">
                  쇼룸 방문 및 미팅 예약 →
                </Link>
              </div>
            </div>
          </div>

          <div className="material-swatches">
            {siteContent.materials.map((mat) => (
              <article key={mat.id} className="swatch-item">
                <div className="swatch-thumb">
                  <img src={mat.image} alt={mat.name} />
                </div>
                <span className="swatch-en">{mat.origin}</span>
                <h3 className="swatch-name">{mat.name}</h3>
                <p className="swatch-desc">{mat.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
