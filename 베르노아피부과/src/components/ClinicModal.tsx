"use client";

import { useEffect } from "react";
import { VERNOA_CONTENT, JournalItem } from "@/data/siteContent";

export type ClinicModalType = null | "nonbenefit" | "privacy" | "terms" | "location";

interface ClinicModalProps {
  modalType: ClinicModalType;
  activeJournal: JournalItem | null;
  onClose: () => void;
}

export default function ClinicModal({
  modalType,
  activeJournal,
  onClose,
}: ClinicModalProps) {
  const isOpen = modalType !== null || activeJournal !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const title = activeJournal
    ? activeJournal.title
    : modalType === "nonbenefit"
    ? "비급여 진료비용 안내 (의료법 제45조)"
    : modalType === "privacy"
    ? "개인정보처리방침"
    : modalType === "terms"
    ? "이용약관"
    : "오시는 길 및 발렛파킹 안내";

  return (
    <div
      className="vn-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="vn-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="vn-modal-head">
          <h3 style={{ fontSize: "20px", fontWeight: 600 }}>{title}</h3>
          <button
            type="button"
            aria-label="모달 닫기"
            onClick={onClose}
            style={{
              width: "34px",
              height: "34px",
              border: "1px solid var(--line-hair)",
              borderRadius: "4px",
              fontSize: "20px",
            }}
          >
            ×
          </button>
        </div>

        <div className="vn-modal-body">
          {activeJournal && (
            <div>
              <p style={{ fontSize: "13px", color: "var(--accent-gold)", marginBottom: "14px" }}>
                {activeJournal.category} · {activeJournal.date}
              </p>
              <p style={{ color: "var(--ink-primary)", lineHeight: 1.85 }}>
                {activeJournal.body}
              </p>
            </div>
          )}

          {modalType === "nonbenefit" && (
            <div>
              <p style={{ marginBottom: "14px", fontSize: "13px" }}>
                ※ 의료법 제45조에 따른 비급여 진료비용 고지 안내입니다. 시술 범위 및 부가가치세 적용 여부에 따라 실제 비용은 진단 후 안내됩니다. (포트폴리오 가상 기준)
              </p>
              <table className="vn-table">
                <thead>
                  <tr>
                    <th>구분</th>
                    <th>항목명</th>
                    <th>기준 단위</th>
                    <th>금액 범위</th>
                    <th>비고</th>
                  </tr>
                </thead>
                <tbody>
                  {VERNOA_CONTENT.nonBenefitItems.map((row) => (
                    <tr key={row.name}>
                      <td>{row.category}</td>
                      <td>{row.name}</td>
                      <td>{row.unit}</td>
                      <td>{row.priceRange}</td>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {modalType === "privacy" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <p>
                베르노아 피부과의원은 개인정보보호법 및 의료법을 준수하며, 온라인 예약 접수 시 일반 개인정보(성함, 연락처, 희망 일시)와 민감정보(관심 시술 분야, 피부 증상 메모)를 분리하여 필수 동의를 받습니다.
              </p>
              <p>
                수집된 정보는 진료 예약 확인 및 의료진 사전 검토 목적 외에는 사용되지 않으며, 보유 기간 경과 또는 목적 달성 시 지체 없이 파기합니다.
              </p>
            </div>
          )}

          {modalType === "terms" && (
            <p>
              본 웹사이트에서 제공하는 시술 정보 및 피부 칼럼은 일반적인 의학 정보 안내를 목적으로 하며, 개인의 피부 상태에 따른 최종 진단과 치료 계획은 내원 후 피부과 전문의의 진료를 통해 결정됩니다.
            </p>
          )}

          {modalType === "location" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", color: "var(--ink-primary)" }}>
              <p>
                <strong>주소:</strong> {VERNOA_CONTENT.brand.address}
              </p>
              <p>
                <strong>교통 및 주차:</strong> {VERNOA_CONTENT.brand.transit}
              </p>
              <p>
                <strong>대표전화:</strong> {VERNOA_CONTENT.brand.phone}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
