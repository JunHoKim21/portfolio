import { SITE_CONTENT } from "@/data/siteContent";

interface StandardsAndPartnersSectionProps {
  onApplyPreset: (clientType: string, services: string[]) => void;
}

export default function StandardsAndPartnersSection({
  onApplyPreset,
}: StandardsAndPartnersSectionProps) {
  return (
    <>
      <section id="firm" className="section-pad section-navy" aria-label="세무법인 선규 3대 자문 원칙">
        <div className="container">
          <div className="sec-head">
            <p className="sec-kicker">{SITE_CONTENT.standards.kicker}</p>
            <h2 className="sec-title">{SITE_CONTENT.standards.title}</h2>
            <p className="sec-sub">
              명확한 기준(선, 線)과 흔들리지 않는 원칙(규, 規)으로 숫자의 이면을 읽어 기업의 성장과 자산의 안전한 승계를 설계합니다.
            </p>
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

            <div className="office-gallery">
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

      <section id="partners" className="section-pad section-white" aria-label="파트너 세무사 3인 소개">
        <div className="container">
          <div className="sec-head center">
            <p className="sec-kicker">{SITE_CONTENT.partners.kicker}</p>
            <h2 className="sec-title">{SITE_CONTENT.partners.title}</h2>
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
                </div>

                <div className="partner-overlay">
                  <p className="partner-role">{partner.role}</p>
                  <h3>{partner.name}</h3>
                  <p className="partner-overlay-area">{partner.area}</p>
                  <ul className="partner-careers">
                    {partner.careers.map((career) => (
                      <li key={career}>{career}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="partner-overlay-cta"
                    onClick={() =>
                      onApplyPreset(
                        partner.id === "park-taesung" ? "개인(상속·증여·양도)" : "법인사업자",
                        partner.id === "park-taesung"
                          ? ["상속·증여·양도"]
                          : partner.id === "seo-junho"
                          ? ["법인세·종소세 신고", "세무조사 대응"]
                          : ["월 세무기장"]
                      )
                    }
                  >
                    {partner.name} {partner.role} 상담 요청 →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
