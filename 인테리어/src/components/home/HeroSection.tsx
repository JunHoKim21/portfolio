"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/data/siteContent";

export default function HeroSection() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onScrollOrResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      const vh = window.innerHeight || 900;
      const ratio = Math.min(Math.max(window.scrollY / vh, 0), 1);
      setScrollProgress(ratio);
    };
    onScrollOrResize();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const videoScale = isMobile ? 1 : 0.87 - scrollProgress * 0.22;
  const titleOffset = -scrollProgress * 60;

  return (
    <section id="M1" data-header="light">
      <div className="vid-container">
        <video
          src={siteContent.hero.videoSrc}
          poster={siteContent.hero.posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          style={{
            transform: `scale(${videoScale.toFixed(3)})`,
          }}
        />
      </div>
      <div
        className="main-title"
        style={{
          transform: `translateY(${titleOffset.toFixed(1)}px)`,
        }}
      >
        <span className="hero-badge">{siteContent.hero.badge}</span>
        <h2>{siteContent.hero.headline}</h2>
      </div>
      <div className="line" aria-hidden="true" />
    </section>
  );
}
