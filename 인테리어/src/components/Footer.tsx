"use client";

import { useState } from "react";
import { siteContent } from "@/data/siteContent";

export default function Footer() {
  const [familyOpen, setFamilyOpen] = useState(false);

  return (
    <footer className="site-footer" data-header="dark">
      <div className="footer-wrap">
        <div className="f-left">
          <div className="f-logo">
            <img
              src={siteContent.meta.footerLogo}
              alt={siteContent.meta.brandName}
            />
          </div>
          <div className="f-info">
            {siteContent.footer.infoLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <div className="f-right">
          <div className="family">
            <button
              type="button"
              aria-expanded={familyOpen}
              onClick={() => setFamilyOpen((prev) => !prev)}
            >
              <span>{siteContent.footer.familyLabel}</span>
              <i>
                <img src={siteContent.footer.familyIcon} alt="" />
              </i>
            </button>
            <ul className={familyOpen ? "open" : undefined}>
              {siteContent.footer.familySites.map((site) => (
                <li key={site.label}>
                  <a href={site.href} target="_blank" rel="noreferrer">
                    {site.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <ul className="f-sns">
            {siteContent.footer.snsLinks.map((sns) => (
              <li key={sns.label}>
                <a
                  href={sns.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={sns.label}
                >
                  <img src={sns.icon} alt={sns.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="copy">
        <p>{siteContent.footer.copyright}</p>
      </div>
    </footer>
  );
}
