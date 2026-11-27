"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export default function AboutView() {
  const stepRef = useRef<HTMLElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = stepRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const circumference = 2 * Math.PI * 188;

  return (
    <main>
      <section id="A1" data-header="light">
        <div
          className="banner"
          style={{
            backgroundImage: `url(${siteContent.aboutPage.bannerImage})`,
          }}
        />
        <div className="desc">
          <div className="title">
            <span>{siteContent.aboutPage.kicker}</span>
            <h4>{siteContent.aboutPage.enTitle}</h4>
            <h3>{siteContent.aboutPage.koTitle}</h3>
          </div>
          <div className="title-p">
            <p>
              {siteContent.aboutPage.descriptionLines.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < siteContent.aboutPage.descriptionLines.length - 1 && (
                    <br />
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <section id="A2" ref={stepRef} data-header="light">
        <ul className="wrap">
          {siteContent.aboutPage.steps.map((step, idx) => {
            const inner = (
              <div className="circle-wrap">
                <svg
                  className="circle-svg"
                  width="400"
                  height="400"
                  viewBox="0 0 400 400"
                  aria-hidden="true"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="188"
                    fill="#F7F4EF"
                    stroke="var(--accent-warm)"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: circumference,
                      strokeDashoffset: drawn ? 0 : circumference * 0.25,
                      transitionDelay: `${idx * 120}ms`,
                    }}
                  />
                </svg>
                <h4>{step.label}</h4>
              </div>
            );

            return (
              <li key={step.label}>
                {step.href ? <Link href={step.href}>{inner}</Link> : inner}
              </li>
            );
          })}
        </ul>
      </section>

      <section id="A3" data-header="light">
        <div
          className="info"
          style={{
            backgroundImage: `url(${siteContent.aboutPage.contactBanner.backgroundImage})`,
          }}
        >
          <p>{siteContent.aboutPage.contactBanner.contactText}</p>
          <div className="map-placeholder">
            <span className="map-pin">
              {siteContent.aboutPage.contactBanner.markerTitle}
            </span>
            <span style={{ fontSize: "13px", color: "#555" }}>
              {siteContent.aboutPage.contactBanner.addressText}
            </span>
          </div>
          <p>{siteContent.aboutPage.contactBanner.addressText}</p>
        </div>
      </section>
    </main>
  );
}
