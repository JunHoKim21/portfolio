"use client";

import { VERNOA_CONTENT } from "@/data/siteContent";
import { ClinicModalType } from "./ClinicModal";

interface FooterProps {
  onOpenModal: (type: ClinicModalType) => void;
}

export default function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer id="footer" className="vn-footer">
      <div className="vn-container">
        <div className="vn-footer-top">
          <div>
            <span className="vn-logo-main" style={{ color: "var(--bg-ivory)", paddingLeft: 0 }}>
              {VERNOA_CONTENT.brand.nameEn}
            </span>
            <span
              style={{
                display: "block",
                fontSize: "12px",
                color: "var(--accent-gold-soft)",
                marginTop: "6px",
              }}
            >
              {VERNOA_CONTENT.brand.nameKr} · {VERNOA_CONTENT.brand.sloganEn}
            </span>
          </div>

          <div className="vn-footer-links">
            <button type="button" onClick={() => onOpenModal("nonbenefit")}>
              비급여 진료비용 안내
            </button>
            <button type="button" onClick={() => onOpenModal("privacy")}>
              개인정보처리방침
            </button>
            <button type="button" onClick={() => onOpenModal("terms")}>
              이용약관
            </button>
            <button type="button" onClick={() => onOpenModal("location")}>
              오시는 길
            </button>
          </div>
        </div>

        <div className="vn-footer-body">
          <div className="vn-footer-info">
            <span>병원명: {VERNOA_CONTENT.brand.nameKr}</span>
            <span>대표자: {VERNOA_CONTENT.brand.ceo}</span>
            <span>사업자등록번호: {VERNOA_CONTENT.brand.bizNo}</span>
            <span>주소: {VERNOA_CONTENT.brand.address}</span>
            <span>대표전화: {VERNOA_CONTENT.brand.phone}</span>
            <span>이메일: {VERNOA_CONTENT.brand.email}</span>
          </div>

          <div style={{ fontSize: "13.5px", lineHeight: 1.8 }}>
            <strong style={{ color: "var(--bg-ivory)", display: "block", marginBottom: "8px" }}>
              진료시간 안내
            </strong>
            {VERNOA_CONTENT.hours.map((h) => (
              <div key={h.day}>
                <span style={{ color: "var(--accent-gold-soft)" }}>{h.day}</span> · {h.time}
              </div>
            ))}
          </div>
        </div>

        <div className="vn-footer-bottom">
          <p>{VERNOA_CONTENT.brand.portfolioNotice}</p>
          <p>© 2026 VERNOA Dermatology. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
