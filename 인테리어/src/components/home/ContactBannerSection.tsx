import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export default function ContactBannerSection() {
  const { contactBanner } = siteContent;

  return (
    <section className="contact-banner">
      <div className="contact-banner-bg" aria-hidden="true">
        <img src={contactBanner.bgImage} alt="" />
      </div>
      <div className="contact-banner-scrim" aria-hidden="true" />
      <div className="container-wide">
        <div className="contact-banner-inner">
          <span className="en-kicker" style={{ color: "#d7b79e" }}>
            {contactBanner.kicker}
          </span>
          <h2>{contactBanner.title}</h2>
          <p>{contactBanner.description}</p>
          <div style={{ marginTop: 8 }}>
            <Link href={contactBanner.ctaHref} className="btn-light">
              {contactBanner.ctaLabel} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
