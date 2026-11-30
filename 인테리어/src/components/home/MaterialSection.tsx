import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export default function MaterialSection() {
  return (
    <section className="material-section section-pad">
      <div className="container-wide">
        <div className="material-intro-grid">
          <div className="material-showroom-img">
            <img
              src={siteContent.showroom.image}
              alt="성수동 스튜디오 테르온 자재 쇼룸 및 미팅 스튜디오"
            />
          </div>

          <div className="material-intro-copy">
            <span className="en-kicker">{siteContent.showroom.kicker}</span>
            <h2 className="section-h2">{siteContent.showroom.title}</h2>
            <p>{siteContent.showroom.description}</p>
            <div style={{ marginTop: 8 }}>
              <Link href="/about#showroom" className="btn-outline">
                성수 쇼룸 & 자재 아카이브 →
              </Link>
            </div>
          </div>
        </div>

        <div className="material-swatches">
          {siteContent.materials.map((mat) => (
            <article key={mat.id} className="swatch-item">
              <div className="swatch-thumb">
                <img src={mat.image} alt={`${mat.name} 질감 샘플`} />
              </div>
              <span className="swatch-en">{mat.enName}</span>
              <h3 className="swatch-name">{mat.name}</h3>
              <p className="swatch-desc">{mat.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
