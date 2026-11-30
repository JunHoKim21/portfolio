import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export default function ArchiveMarqueeSection() {
  const { archiveMarquee } = siteContent;
  const doubled = [...archiveMarquee.slides, ...archiveMarquee.slides];

  return (
    <section className="marquee-section" aria-label="아카이브 갤러리">
      <div className="container-wide">
        <div className="marquee-header">
          <div className="section-title-group">
            <span className="en-kicker">{archiveMarquee.kicker}</span>
            <h2 className="section-h2">{archiveMarquee.title}</h2>
            <p style={{ fontSize: 14.5, color: "var(--ink-muted)" }}>
              {archiveMarquee.description}
            </p>
          </div>
          <Link href={archiveMarquee.ctaHref} className="btn-solid">
            {archiveMarquee.ctaLabel} →
          </Link>
        </div>
      </div>

      <div className="marquee-viewport">
        <div className="marquee-track">
          {doubled.map((item, idx) => (
            <Link
              key={`${item.slug}-${idx}`}
              href={`/projects/${item.slug}`}
              className="marquee-slide"
            >
              <div className="marquee-slide-img">
                <img src={item.image} alt={item.title} />
              </div>
              <span className="marquee-slide-title">{item.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
