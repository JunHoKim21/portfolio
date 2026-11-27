"use client";

import { useEffect, useRef, useState } from "react";
import { siteContent } from "@/data/siteContent";

export default function ClipStackSection() {
  const trackRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const images = siteContent.clipStack.images;
  const layerCount = images.length - 1;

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

  const activeIndex = Math.min(
    images.length,
    Math.floor(progress * layerCount) + 1
  );

  return (
    <section
      id="M4"
      ref={trackRef}
      className="clip-stack-track"
      data-header="dark"
    >
      <div className="clip-stack-sticky">
        <ul className="m4-bg">
          {images.map((src, idx) => {
            if (idx === 0) {
              return (
                <li
                  key={src}
                  className="bg"
                  style={{
                    zIndex: 1,
                    backgroundImage: `url(${src})`,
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
            const scale = (1 - localP * 0.14).toFixed(3);
            const brightness = (0.65 + localP * 0.35).toFixed(2);

            return (
              <li
                key={src}
                className="bg"
                style={{
                  zIndex: idx + 1,
                  backgroundImage: `url(${src})`,
                  clipPath: `inset(${topInset}% 0% 0% 0%)`,
                  transform: `scale(${scale})`,
                  filter: `brightness(${brightness})`,
                }}
              />
            );
          })}
        </ul>
        <div className="m4-indicator">
          <span>{String(activeIndex).padStart(2, "0")}</span>
          <span>/</span>
          <span>{String(images.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
