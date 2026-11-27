"use client";

import { useState } from "react";
import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export default function ArchiveMarqueeSection() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const slides = [
    ...siteContent.archiveMarquee.slides,
    ...siteContent.archiveMarquee.slides,
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const moveX = (e.clientX - rect.left - rect.width / 2) * 0.1;
    const moveY = (e.clientY - rect.top - rect.height / 2) * 0.1;
    setOffset({ x: moveX, y: moveY });
  };

  return (
    <section className="d-section" data-header="dark">
      <div className="title">
        <div className="desc">
          <h3>{siteContent.archiveMarquee.title}</h3>
          <p>{siteContent.archiveMarquee.description}</p>
        </div>
        <Link
          href={siteContent.archiveMarquee.ctaHref}
          className="plus"
          aria-label="전체 시공사례 보기"
        >
          <img src={siteContent.archiveMarquee.plusIcon} alt="" />
        </Link>
      </div>

      <div className="slide">
        <ul className="track">
          {slides.map((src, idx) => (
            <li key={`${src}-${idx}`}>
              <Link href={siteContent.archiveMarquee.ctaHref}>
                <img src={src} alt={`시공사례 아카이브 ${(idx % 12) + 1}`} />
              </Link>
            </li>
          ))}
        </ul>

        <div
          className="slide-after"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setOffset({ x: 0, y: 0 })}
        >
          <Link
            href={siteContent.archiveMarquee.ctaHref}
            style={{
              transform: `translate(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px)`,
            }}
          >
            {siteContent.archiveMarquee.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
