"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { VERNOA_CONTENT } from "@/data/siteContent";

const CAROUSEL_ITEMS = [
  ...VERNOA_CONTENT.spaces.map((s) => ({
    id: `sp-${s.title}`,
    kicker: `${s.floor} · ${s.kicker}`,
    title: s.title,
    image: s.image,
  })),
  ...VERNOA_CONTENT.devices.map((d) => ({
    id: d.id,
    kicker: d.code,
    title: d.name,
    image: d.image,
  })),
];

export default function SpaceCarouselSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % CAROUSEL_ITEMS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const move = (step: number) => {
    setActive((prev) => (prev + step + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);
  };

  const getSlideClass = (idx: number) => {
    const total = CAROUSEL_ITEMS.length;
    const diff = (idx - active + total) % total;
    if (diff === 0) return "is-center";
    if (diff === 1) return "is-next1";
    if (diff === total - 1) return "is-prev1";
    return "is-hidden";
  };

  return (
    <section className="vn-carousel-section">
      <div className="vn-container">
        <div className="vn-concern-head" style={{ borderBottomColor: "var(--line-light)" }}>
          <div>
            <span className="vn-kicker">PRIVATE SUITES &amp; VERIFIED DEVICES</span>
            <h2 className="vn-h2 is-light">
              12개 1인 프라이빗 룸과 24대 정품 복합 장비
            </h2>
          </div>
          <Link href="/brand" className="vn-btn-outline-light">
            공간 · 장비 전체 보기
          </Link>
        </div>

        <div className="vn-metrics-strip">
          {VERNOA_CONTENT.trustMetrics.map((m) => (
            <div key={m.label} className="vn-metric-cell">
              <div className="vn-metric-val">{m.value}</div>
              <strong>{m.label}</strong>
              <p>{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="vn-carousel-stage">
        {CAROUSEL_ITEMS.map((item, idx) => (
          <div
            key={item.id}
            className={`vn-carousel-slide ${getSlideClass(idx)}`}
            onClick={() => setActive(idx)}
          >
            <img src={item.image} alt={item.title} />
            <div className="vn-carousel-caption">
              <span>{item.kicker}</span>
              <strong>{item.title}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="vn-carousel-controls">
        <button
          type="button"
          className="vn-carousel-btn"
          aria-label="이전 슬라이드"
          onClick={() => move(-1)}
        >
          ←
        </button>
        <span style={{ fontFamily: "var(--font-serif)", fontSize: "15px", color: "var(--accent-gold-soft)" }}>
          {String(active + 1).padStart(2, "0")} / {String(CAROUSEL_ITEMS.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          className="vn-carousel-btn"
          aria-label="다음 슬라이드"
          onClick={() => move(1)}
        >
          →
        </button>
      </div>
    </section>
  );
}
