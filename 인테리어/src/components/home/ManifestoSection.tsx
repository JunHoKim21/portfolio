import { siteContent } from "@/data/siteContent";

export default function ManifestoSection() {
  return (
    <section id="M2" data-header="light">
      <div className="desc">
        <p className="left">
          <span>{siteContent.manifesto.left}</span>
        </p>
        <div className="m2-center-preview">
          <img
            src={siteContent.hero.posterSrc}
            alt={siteContent.hero.headline}
          />
        </div>
        <p className="right">
          <span>{siteContent.manifesto.right}</span>
        </p>
      </div>
    </section>
  );
}
