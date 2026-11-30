"use client";

import { useEffect, useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";

interface ConsultFormSectionProps {
  presetClientType: string;
  presetServices: string[];
  onOpenPrivacy: () => void;
}

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function ConsultFormSection({
  presetClientType,
  presetServices,
  onOpenPrivacy,
}: ConsultFormSectionProps) {
  const [clientType, setClientType] = useState(presetClientType || SITE_CONTENT.consultForm.clientTypes[0]);
  const [services, setServices] = useState<string[]>(
    presetServices.length > 0 ? presetServices : [SITE_CONTENT.consultForm.serviceOptions[0]]
  );
  const [industry, setIndustry] = useState(SITE_CONTENT.consultForm.industries[0]);
  const [revenue, setRevenue] = useState(SITE_CONTENT.consultForm.revenues[2]);
  const [employees, setEmployees] = useState(SITE_CONTENT.consultForm.employees[1]);
  const [contactMethod, setContactMethod] = useState(SITE_CONTENT.consultForm.methods[0]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [privacyAgreed, setPrivacyAgreed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [receiptId, setReceiptId] = useState("");

  useEffect(() => {
    if (presetClientType) setClientType(presetClientType);
  }, [presetClientType]);

  useEffect(() => {
    if (presetServices.length > 0) setServices(presetServices);
  }, [presetServices]);

  const toggleService = (option: string) => {
    setServices((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientType,
          services,
          industry,
          revenue,
          employees,
          contactMethod,
          name,
          company,
          phone,
          email,
          message,
          privacyAgreed,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; receiptId?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "입력 항목을 다시 확인해 주세요.");
      } else {
        setReceiptId(data.receiptId ?? "SG-RECEIVED");
      }
    } catch {
      setErrorMsg("일시적인 통신 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="consult" className="section-pad section-white" aria-label="맞춤 세무 상담 신청">
      <div className="container">
        <div className="sec-head">
          <p className="sec-kicker">{SITE_CONTENT.consultForm.kicker}</p>
          <h2 className="sec-title">{SITE_CONTENT.consultForm.title}</h2>
          <p className="sec-sub">{SITE_CONTENT.consultForm.subtitle}</p>
        </div>

        <div className="consult-grid">
          <aside className="consult-sidebar">
            <h3>
              기존 기장 점검부터
              <br />
              재산제세·세무조사까지
              <br />
              파트너 세무사가 직접 회신합니다.
            </h3>
            <a href={`tel:${SITE_CONTENT.brand.phone}`} className="consult-sidebar-tel">
              {SITE_CONTENT.brand.phone}
            </a>

            <div className="consult-info-list">
              <div>
                <strong>본점 위치</strong>
                <span>{SITE_CONTENT.brand.address}</span>
                <br />
                <span>{SITE_CONTENT.brand.transit}</span>
              </div>
              <div>
                <strong>상담 및 업무 시간</strong>
                <span>{SITE_CONTENT.brand.hoursWeekday}</span>
                <br />
                <span>{SITE_CONTENT.brand.hoursPeak}</span>
                <br />
                <span>{SITE_CONTENT.brand.hoursWeekend}</span>
              </div>
              <div>
                <strong>이메일 · 팩스</strong>
                <span>{SITE_CONTENT.brand.email}</span>
                <br />
                <span>FAX {SITE_CONTENT.brand.fax}</span>
              </div>
            </div>
          </aside>

          <div className="consult-form-card">
            {receiptId ? (
              <div className="consult-done" role="status" aria-live="polite">
                <span className="consult-done-badge">{SITE_CONTENT.consultForm.completeBadge}</span>
                <h3>세무 상담 신청이 정상 접수되었습니다.</h3>
                <p>{SITE_CONTENT.consultForm.completeDesc}</p>
                <p className="consult-done-id num-tabular">접수번호: {receiptId}</p>
                <button
                  type="button"
                  className="form-submit-btn"
                  style={{ maxWidth: "240px", margin: "24px auto 0" }}
                  onClick={() => {
                    setReceiptId("");
                    setName("");
                    setCompany("");
                    setPhone("");
                    setEmail("");
                    setMessage("");
                    setPrivacyAgreed(false);
                  }}
                >
                  새 상담 신청하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <span className="form-label">
                    1. 의뢰인 구분 <span className="req">*</span>
                  </span>
                  <div className="chip-grid" role="radiogroup" aria-label="의뢰인 구분">
                    {SITE_CONTENT.consultForm.clientTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        role="radio"
                        aria-checked={clientType === type}
                        className={`chip-btn${clientType === type ? " active" : ""}`}
                        onClick={() => setClientType(type)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <span className="form-label">
                    2. 희망 상담 서비스 (복수 선택) <span className="req">*</span>
                  </span>
                  <div className="chip-grid">
                    {SITE_CONTENT.consultForm.serviceOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={services.includes(opt)}
                        className={`chip-btn${services.includes(opt) ? " active" : ""}`}
                        onClick={() => toggleService(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group form-row-2">
                  <div>
                    <label htmlFor="consult-industry" className="form-label">
                      3. 업종 분류
                    </label>
                    <select
                      id="consult-industry"
                      className="form-select"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                    >
                      {SITE_CONTENT.consultForm.industries.map((ind) => (
                        <option key={ind} value={ind}>
                          {ind}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="consult-employees" className="form-label">
                      4. 상시 근로자 수
                    </label>
                    <select
                      id="consult-employees"
                      className="form-select"
                      value={employees}
                      onChange={(e) => setEmployees(e.target.value)}
                    >
                      {SITE_CONTENT.consultForm.employees.map((emp) => (
                        <option key={emp} value={emp}>
                          {emp}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <span className="form-label">5. 최근 연 매출 구간</span>
                  <div className="chip-grid">
                    {SITE_CONTENT.consultForm.revenues.map((rev) => (
                      <button
                        key={rev}
                        type="button"
                        className={`chip-btn num-tabular${revenue === rev ? " active" : ""}`}
                        onClick={() => setRevenue(rev)}
                      >
                        {rev}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <span className="form-label">
                    6. 희망 상담 방식 <span className="req">*</span>
                  </span>
                  <div className="chip-grid">
                    {SITE_CONTENT.consultForm.methods.map((method) => (
                      <button
                        key={method}
                        type="button"
                        className={`chip-btn${contactMethod === method ? " active" : ""}`}
                        onClick={() => setContactMethod(method)}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group form-row-3">
                  <div>
                    <label htmlFor="consult-name" className="form-label">
                      담당자 성함 <span className="req">*</span>
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      className="form-input"
                      placeholder="홍길동"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="consult-company" className="form-label">
                      회사명 / 상호 (선택)
                    </label>
                    <input
                      id="consult-company"
                      type="text"
                      className="form-input"
                      placeholder="(주)선규테크"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="consult-phone" className="form-label">
                      연락처 <span className="req">*</span>
                    </label>
                    <input
                      id="consult-phone"
                      type="tel"
                      className="form-input num-tabular"
                      placeholder="010-0000-0000"
                      value={phone}
                      onChange={(e) => setPhone(formatPhone(e.target.value))}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="consult-email" className="form-label">
                    이메일 (선택 — 견적서·진단 리포트 발송용)
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    className="form-input"
                    placeholder="name@company.co.kr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="consult-message" className="form-label">
                    주요 고민 및 문의 내용 <span className="req">*</span>
                  </label>
                  <textarea
                    id="consult-message"
                    className="form-textarea"
                    placeholder="현재 업종, 법인 전환 검토, 경정청구 여부, 재산제세 고민 등 10자 이상 자유롭게 입력해 주세요."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={1000}
                  />
                </div>

                <div className="privacy-box">
                  <label className="privacy-label">
                    <input
                      type="checkbox"
                      checked={privacyAgreed}
                      onChange={(e) => setPrivacyAgreed(e.target.checked)}
                    />
                    <span>[필수] 개인정보 수집·이용에 동의합니다.</span>
                  </label>
                  <button
                    type="button"
                    className="privacy-detail-btn"
                    onClick={onOpenPrivacy}
                  >
                    동의 내용 전문 보기
                  </button>
                </div>

                {errorMsg && (
                  <p className="form-error" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button type="submit" className="form-submit-btn" disabled={submitting}>
                  {submitting ? "상담 접수 처리 중..." : "무료 절세진단 · 맞춤 상담 신청하기"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
