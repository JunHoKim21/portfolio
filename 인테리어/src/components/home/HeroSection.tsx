"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export default function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const slides = siteContent.heroSlides;
  const current = slides[activeIdx];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="hero-section" aria-label="대표 프로젝트 쇼케이스">
      <div className="hero-media-layer">
        {current.video ? (
          <video
            key={current.id}
            src={current.video}
            poster={current.image}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img key={current.id} src={current.image} alt={current.meta} />
        )}
      </div>

      <div className="hero-scrim" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-top-meta">
          <span className="hero-kicker">
            FEATURED PROJECT · {current.indexLabel}
          </span>
          <div className="hero-controls" role="tablist" aria-label="히어로 슬라이드 선택">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`hero-dot-btn${idx === activeIdx ? " is-active" : ""}`}
                onClick={() => setActiveIdx(idx)}
              >
                {String(idx + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>

        <div className="hero-bottom-row">
          <h1 className="hero-headline">{current.titleKo}</h1>

          <div className="hero-right">
            <p className="hero-project-meta">{current.meta}</p>
            <div className="hero-cta-group">
              <Link href={`/projects/${current.projectSlug}`} className="btn-light">
                프로젝트 보기 →
              </Link>
              <Link href="/inquiry" className="btn-ghost-light">
                견적 의뢰하기
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
