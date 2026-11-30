"use client";

import { useState } from "react";
import { VERNOA_CONTENT } from "@/data/siteContent";

export default function SpaceDeviceSection() {
  const [spaceIdx, setSpaceIdx] = useState(0);
  const currentSpace = VERNOA_CONTENT.spaces[spaceIdx];

  return (
    <section id="space-philosophy" className="vn-section-dark">
      <div className="vn-container">
        <span className="vn-kicker">VERNOA 3 PRINCIPLES &amp; PRIVATE SPACE</span>
        <h2 className="vn-h2 is-light">
          결과의 차이는 시술 전 10분의 진단에서 시작됩니다.
        </h2>

        {/* Key Trust Metrics */}
        <div className="vn-metrics-strip">
          {VERNOA_CONTENT.trustMetrics.map((m) => (
            <div key={m.label} className="vn-metric-cell">
              <div className="vn-metric-val">{m.value}</div>
              <strong>{m.label}</strong>
              <p>{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Private Space Floor Guide (Reference Signature) */}
        <div className="vn-space-showcase">
          <div className="vn-space-tabs" role="tablist" aria-label="원내 공간 안내">
            {VERNOA_CONTENT.spaces.map((sp, idx) => (
              <button
                key={sp.title}
                type="button"
                role="tab"
                aria-selected={idx === spaceIdx}
                className={`vn-space-tab ${idx === spaceIdx ? "is-active" : ""}`}
                onClick={() => setSpaceIdx(idx)}
              >
                <span>
                  {sp.floor} · {sp.kicker}
                </span>
                <strong>{sp.title}</strong>
              </button>
            ))}
          </div>

          <div className="vn-space-viewer">
            <img src={currentSpace.image} alt={currentSpace.title} />
            <div className="vn-space-caption">
              <span>
                {currentSpace.floor} · {currentSpace.kicker}
              </span>
              <h3>{currentSpace.title}</h3>
              <p>{currentSpace.desc}</p>
            </div>
          </div>
        </div>

        {/* 3 Principles */}
        <div className="vn-principles-grid">
          {VERNOA_CONTENT.principles.map((p) => (
            <article key={p.num} className="vn-principle-item">
              <span>
                {p.num} · {p.eng}
              </span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </article>
          ))}
        </div>

        {/* Verified Devices */}
        <div id="verified-devices" className="vn-devices-wrap">
          <span className="vn-kicker">VERIFIED MEDICAL DEVICES</span>
          <h3
            style={{
              fontSize: "clamp(24px, 2.6vw, 36px)",
              fontWeight: 500,
              color: "var(--bg-ivory)",
              marginTop: "10px",
            }}
          >
            피부층별 정밀 타깃팅을 위한 보유 정품 장비
          </h3>

          <div className="vn-devices-grid">
            {VERNOA_CONTENT.devices.map((dev) => (
              <article key={dev.id} className="vn-device-card">
                <img src={dev.image} alt={dev.name} />
                <span>{dev.code}</span>
                <h4>{dev.name}</h4>
                <p>{dev.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
