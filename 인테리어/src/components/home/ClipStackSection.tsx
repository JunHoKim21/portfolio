"use client";

import { useEffect, useRef, useState } from "react";
import { siteContent } from "@/data/siteContent";

export default function ClipStackSection() {
  const trackRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const slides = siteContent.clipStack.slides;
  const layerCount = Math.max(slides.length - 1, 1);

  useEffect(() => {
    const onScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const passed = Math.min(Math.max(-rect.top, 0), scrollable);
      setProgress(passed / scrollable);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeIdx = Math.min(
    slides.length - 1,
    Math.floor(progress * layerCount + 0.35)
  );
  const activeSlide = slides[activeIdx];

  return (
    <section ref={trackRef} className="clip-stack-track" aria-label="공간 시퀀스">
      <div className="clip-stack-sticky">
        <ul className="clip-stack-list">
          {slides.map((slide, idx) => {
            if (idx === 0) {
              return (
                <li
                  key={slide.title}
                  className="clip-stack-layer"
                  style={{
                    zIndex: 1,
                    backgroundImage: `url(${slide.image})`,
                  }}
                />
              );
            }
            const segStart = (idx - 1) / layerCount;
            const segEnd = idx / layerCount;
            const localP = Math.min(
              Math.max((progress - segStart) / (segEnd - segStart), 0),
              1
            );
            const topInset = ((1 - localP) * 100).toFixed(2);
            const scale = (1.06 - localP * 0.06).toFixed(3);

            return (
              <li
                key={slide.title}
                className="clip-stack-layer"
                style={{
                  zIndex: idx + 1,
                  backgroundImage: `url(${slide.image})`,
                  clipPath: `inset(${topInset}% 0% 0% 0%)`,
                  transform: `scale(${scale})`,
                }}
              />
            );
          })}
        </ul>

        <div className="clip-stack-scrim" aria-hidden="true" />

        <div className="clip-stack-hud">
          <div className="clip-stack-caption">
            <span className="en-kicker" style={{ color: "#d7b79e" }}>
              {siteContent.clipStack.kicker}
            </span>
            <h3>{activeSlide.title}</h3>
            <p>{activeSlide.caption}</p>
          </div>
          <div className="clip-stack-counter">
            <span>{String(activeIdx + 1).padStart(2, "0")}</span>
            <span>/</span>
            <span>{String(slides.length).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
