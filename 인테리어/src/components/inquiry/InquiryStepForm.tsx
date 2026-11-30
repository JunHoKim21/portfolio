"use client";

import { useState } from "react";
import { siteContent } from "@/data/siteContent";
import PrivacyModal from "@/components/PrivacyModal";

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function InquiryStepForm({ initialRef = "" }: { initialRef?: string }) {
  const [spaceType, setSpaceType] = useState(siteContent.inquiryOptions.spaceTypes[0].id);
  const [location, setLocation] = useState("");
  const [areaValue, setAreaValue] = useState("");
  const [areaUnit, setAreaUnit] = useState<"평" | "㎡">("평");
  const [buildingAge, setBuildingAge] = useState(siteContent.inquiryOptions.buildingAges[1]);

  const [budget, setBudget] = useState(siteContent.inquiryOptions.budgets[1]);
  const [schedule, setSchedule] = useState("2026-12");
  const [scopes, setScopes] = useState<string[]>(["전체 리모델링"]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [fileName, setFileName] = useState("");
  const [message, setMessage] = useState(
    initialRef ? `[참고 프로젝트: ${initialRef}] ` : ""
  );
  const [agree, setAgree] = useState(false);

  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [receiptId, setReceiptId] = useState("");

  const numericArea = Number(areaValue);
  const convertedArea =
    !Number.isNaN(numericArea) && numericArea > 0
      ? areaUnit === "평"
        ? `약 ${(numericArea * 3.3058).toFixed(1)} ㎡`
        : `약 ${(numericArea / 3.3058).toFixed(1)} 평`
      : "";

  const toggleScope = (item: string) => {
    setScopes((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!location.trim()) {
      setErrorMsg("현장 위치(지역)를 입력해주세요.");
      return;
    }
    if (!areaValue.trim() || Number(areaValue) <= 0) {
      setErrorMsg("공급/전용 면적을 숫자로 입력해주세요.");
      return;
    }
    if (!schedule.trim()) {
      setErrorMsg("희망 착공 또는 입주 시기를 선택해주세요.");
      return;
    }
    if (name.trim().length < 2) {
      setErrorMsg("성함 또는 담당자명을 2자 이상 입력해주세요.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      setErrorMsg("유효한 연락처를 입력해주세요.");
      return;
    }
    if (!agree) {
      setErrorMsg("개인정보 수집·이용에 동의해주세요.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spaceType,
          location: location.trim(),
          area: `${areaValue}${areaUnit}`,
          buildingAge,
          budget,
          schedule,
          scopes,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          attachmentName: fileName,
          message: message.trim(),
          agree,
        }),
      });
      const data = (await res.json()) as { ok: boolean; receiptId?: string; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "접수 중 오류가 발생했습니다. 입력 내용을 확인해주세요.");
      } else {
        setReceiptId(data.receiptId || "TERON-RECEIVED");
      }
    } catch {
      setErrorMsg("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  if (receiptId) {
    return (
      <div className="form-success-box">
        <span className="success-badge">견적 의뢰 접수 완료</span>
        <h2 style={{ fontSize: 24, fontWeight: 700 }}>
          프로젝트 의뢰가 정상 접수되었습니다.
        </h2>
        <p style={{ fontSize: 15, color: "rgba(247,246,242,0.82)", lineHeight: 1.75 }}>
          담당 디렉터가 현장 조건을 검토한 뒤 영업일 기준 1~2일 이내에 연락드려 1차 미팅 일정을
          조율하겠습니다.
        </p>
        <div
          style={{
            padding: "14px 18px",
            border: "1px solid var(--line-dark)",
            fontSize: 13.5,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <span>접수번호: <strong>{receiptId}</strong></span>
          <span>
            {spaceType} · {location} · {areaValue}
            {areaUnit}
          </span>
        </div>
        <button
          type="button"
          className="btn-light"
          style={{ alignSelf: "flex-start", marginTop: 8 }}
          onClick={() => setReceiptId("")}
        >
          새 견적 의뢰 작성하기
        </button>
      </div>
    );
  }

  return (
    <>
      <form className="inquiry-form-card" onSubmit={handleSubmit} noValidate>
        {/* Step 1. 공간 정보 */}
        <div>
          <h2 className="form-section-title">Step 1. 공간 정보</h2>

          <div className="field-group" style={{ marginBottom: 20 }}>
            <span className="field-label">
              공간 유형<span className="field-req">*</span>
            </span>
            <div className="space-type-grid">
              {siteContent.inquiryOptions.spaceTypes.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`space-card-btn${spaceType === opt.id ? " is-selected" : ""}`}
                  onClick={() => setSpaceType(opt.id)}
                >
                  <strong>{opt.label}</strong>
                  <span>{opt.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-grid-2" style={{ marginBottom: 20 }}>
            <div className="field-group">
              <label htmlFor="inq-location" className="field-label">
                현장 위치 (지역)<span className="field-req">*</span>
              </label>
              <input
                id="inq-location"
                type="text"
                className="field-input"
                placeholder="예: 서울 용산구 한남동"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="inq-area" className="field-label">
                공급 / 전용 면적<span className="field-req">*</span>
              </label>
              <div className="area-input-wrap">
                <input
                  id="inq-area"
                  type="number"
                  min="1"
                  step="0.1"
                  className="field-input"
                  placeholder={areaUnit === "평" ? "예: 48" : "예: 158"}
                  value={areaValue}
                  onChange={(e) => setAreaValue(e.target.value)}
                  required
                />
                <div className="unit-toggle" role="group" aria-label="면적 단위">
                  {(["평", "㎡"] as const).map((unit) => (
                    <button
                      key={unit}
                      type="button"
                      className={areaUnit === unit ? "is-active" : undefined}
                      onClick={() => setAreaUnit(unit)}
                    >
                      {unit}
                    </button>
                  ))}
                </div>
              </div>
              {convertedArea && <span className="field-helper">자동 환산: {convertedArea}</span>}
            </div>
          </div>

          <div className="field-group">
            <span className="field-label">건물 연식 / 상태 (선택)</span>
            <div className="chip-group">
              {siteContent.inquiryOptions.buildingAges.map((age) => (
                <button
                  key={age}
                  type="button"
                  className={`chip-btn${buildingAge === age ? " is-selected" : ""}`}
                  onClick={() => setBuildingAge(age)}
                >
                  {age}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 2. 일정·예산 */}
        <div>
          <h2 className="form-section-title">Step 2. 일정 및 예상 예산</h2>

          <div className="field-group" style={{ marginBottom: 20 }}>
            <span className="field-label">
              예상 공사 예산<span className="field-req">*</span>
            </span>
            <div className="chip-group">
              {siteContent.inquiryOptions.budgets.map((b) => (
                <button
                  key={b}
                  type="button"
                  className={`chip-btn${budget === b ? " is-selected" : ""}`}
                  onClick={() => setBudget(b)}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="form-grid-2" style={{ marginBottom: 20 }}>
            <div className="field-group">
              <label htmlFor="inq-schedule" className="field-label">
                희망 착공 · 입주 시기<span className="field-req">*</span>
              </label>
              <input
                id="inq-schedule"
                type="month"
                className="field-input"
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="inq-file" className="field-label">
                참고 도면 · 사진 첨부 (선택)
              </label>
              <input
                id="inq-file"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="field-input"
                style={{ padding: "9px 12px" }}
                onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
              />
              <span className="field-helper">PDF / JPG / PNG · 최대 10MB 안내 (포트폴리오 목업)</span>
            </div>
          </div>

          <div className="field-group">
            <span className="field-label">원하는 시공 범위 (다중 선택)</span>
            <div className="chip-group">
              {siteContent.inquiryOptions.scopes.map((sc) => (
                <button
                  key={sc}
                  type="button"
                  className={`chip-btn${scopes.includes(sc) ? " is-selected" : ""}`}
                  onClick={() => toggleScope(sc)}
                >
                  {sc}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3. 의뢰인 정보 */}
        <div>
          <h2 className="form-section-title">Step 3. 의뢰인 정보</h2>

          <div className="form-grid-2" style={{ marginBottom: 20 }}>
            <div className="field-group">
              <label htmlFor="inq-name" className="field-label">
                성함 (또는 담당자명)<span className="field-req">*</span>
              </label>
              <input
                id="inq-name"
                type="text"
                className="field-input"
                placeholder="홍길동"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="inq-phone" className="field-label">
                연락처<span className="field-req">*</span>
              </label>
              <input
                id="inq-phone"
                type="tel"
                className="field-input"
                placeholder="010-0000-0000"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                required
              />
            </div>
          </div>

          <div className="field-group" style={{ marginBottom: 20 }}>
            <label htmlFor="inq-email" className="field-label">
              이메일 (선택 · 견적서 및 포트폴리오 PDF 수신용)
            </label>
            <input
              id="inq-email"
              type="email"
              className="field-input"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field-group" style={{ marginBottom: 20 }}>
            <label htmlFor="inq-message" className="field-label">
              공간 요청 사항 (선택)
            </label>
            <textarea
              id="inq-message"
              rows={4}
              className="field-textarea"
              placeholder="선호하는 분위기, 가족 구성, 꼭 반영하고 싶은 공간 디테일 등을 자유롭게 적어주세요."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div className="consent-row">
            <label className="consent-label">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span>[필수] 개인정보 수집·이용에 동의합니다.</span>
            </label>
            <button
              type="button"
              className="journal-toggle-btn"
              style={{ marginTop: 0 }}
              onClick={() => setPrivacyOpen(true)}
            >
              동의 내용 보기
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="form-error-box" role="alert">
            {errorMsg}
          </div>
        )}

        <button type="submit" className="btn-solid" disabled={submitting} style={{ alignSelf: "flex-start" }}>
          {submitting ? "의뢰서 접수 중..." : "프로젝트 견적 의뢰 접수하기 →"}
        </button>
      </form>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
