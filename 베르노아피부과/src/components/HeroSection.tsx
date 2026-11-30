"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { VERNOA_CONTENT } from "@/data/siteContent";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="hero" className="vn-hero">
      <div className="vn-hero-bg">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={VERNOA_CONTENT.hero.image}
        >
          <source src="/media/derm-hero-video.mp4" type="video/mp4" />
        </video>
        <div className="vn-hero-scrim" aria-hidden="true" />
      </div>

      <div className="vn-hero-content">
        <span className="vn-hero-kicker">{VERNOA_CONTENT.hero.kicker}</span>
        <h1>
          {VERNOA_CONTENT.hero.headlineLine1}
          <br />
          {VERNOA_CONTENT.hero.headlineLine2}
        </h1>
        <p className="vn-hero-sub">{VERNOA_CONTENT.hero.subCopy}</p>
        <div className="vn-hero-actions">
          <Link href="/reservation" className="vn-btn-primary">
            {VERNOA_CONTENT.hero.primaryCta}
          </Link>
          <a href="#concern-finder" className="vn-btn-outline-light">
            {VERNOA_CONTENT.hero.secondaryCta}
          </a>
        </div>
      </div>

      <span className="vn-hero-serif-watermark" aria-hidden="true">
        {VERNOA_CONTENT.brand.sloganEn}
      </span>

      <button
        type="button"
        className="vn-video-toggle"
        onClick={toggleVideo}
        aria-label={isPlaying ? "배경 영상 일시정지" : "배경 영상 재생"}
      >
        {isPlaying ? "PAUSE FILM" : "PLAY FILM"}
      </button>

      <div className="vn-scroll-cue" aria-hidden="true">
        <span>SCROLL</span>
        <i />
      </div>
    </section>
  );
}
