"use client";

import { useEffect } from "react";
import { siteContent } from "@/data/siteContent";

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export default function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 id="privacy-modal-title" style={{ fontSize: 17, fontWeight: 700 }}>
            {siteContent.privacy.title}
          </h3>
          <button type="button" className="modal-close" onClick={onClose}>
            닫기 ✕
          </button>
        </div>

        <p style={{ fontSize: 14, color: "var(--ink-muted)", lineHeight: 1.7 }}>
          {siteContent.privacy.summary}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {siteContent.privacy.items.map((item) => (
            <div
              key={item.label}
              style={{
                padding: "12px 14px",
                background: "var(--bg-stone)",
                fontSize: 13.5,
              }}
            >
              <strong style={{ display: "block", marginBottom: 4 }}>{item.label}</strong>
              <span style={{ color: "var(--ink-muted)" }}>{item.value}</span>
            </div>
          ))}
        </div>

        <button type="button" className="btn-solid" onClick={onClose} style={{ alignSelf: "flex-end" }}>
          확인했습니다
        </button>
      </div>
    </div>
  );
}
