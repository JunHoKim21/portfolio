"use client";

import { useState } from "react";
import { siteContent } from "@/data/siteContent";

export default function InquiryFormClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [housingType, setHousingType] = useState(
    siteContent.writePage.housingTypes[0]
  );
  const [region, setRegion] = useState("");
  const [regionOpen, setRegionOpen] = useState(false);
  const [area, setArea] = useState(siteContent.writePage.areas[0]);
  const [schedule, setSchedule] = useState("");
  const [budget, setBudget] = useState(siteContent.writePage.budgets[0]);
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (!name.trim()) {
      setFeedback({ type: "error", message: "성함을 입력해주세요." });
      return;
    }
    if (!phone.trim()) {
      setFeedback({ type: "error", message: "연락처를 입력해주세요." });
      return;
    }
    if (!agree) {
      setFeedback({
        type: "error",
        message: "개인정보 수집 및 이용에 동의해주세요.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "write_page",
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service: housingType,
          location: region || "미선택",
          area,
          schedule,
          budget,
          message: message.trim(),
          agree,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        receiptId?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setFeedback({
          type: "error",
          message: data.error || "문의 접수 중 오류가 발생했습니다.",
        });
      } else {
        setFeedback({
          type: "success",
          message: `시공 문의가 정상 접수되었습니다. (접수번호: ${data.receiptId})`,
        });
        setName("");
        setPhone("");
        setEmail("");
        setRegion("");
        setSchedule("");
        setMessage("");
      }
    } catch {
      setFeedback({
        type: "error",
        message: "네트워크 오류가 발생했습니다.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="m2 sub-title" data-header="light">
        <div className="sec-title">
          <h3 data-title={siteContent.writePage.watermarkTitle}>
            {siteContent.writePage.watermarkTitle}
          </h3>
          <p>{siteContent.writePage.subtitle}</p>
        </div>
      </section>

      <div className="csform" data-header="light">
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-header">
            <div className="left">
              <h4>{siteContent.writePage.formHeading}</h4>
            </div>
            <div className="right">{siteContent.writePage.requiredNote}</div>
          </div>

          <ul className="form-grid">
            <li>
              <div className="label-wrap">
                <label htmlFor="wr_name">성 함 *</label>
              </div>
              <div className="input-wrap">
                <input
                  id="wr_name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </li>

            <li>
              <div className="label-wrap">
                <label htmlFor="wr_1">연락처 *</label>
              </div>
              <div className="input-wrap">
                <input
                  id="wr_1"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010-0000-0000"
                  required
                />
              </div>
            </li>

            <li>
              <div className="label-wrap">
                <label htmlFor="wr_email">이메일</label>
              </div>
              <div className="input-wrap">
                <input
                  id="wr_email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sample@sample.com"
                />
              </div>
            </li>

            <li>
              <div className="label-wrap">
                <label htmlFor="wr_3">주거 형태</label>
              </div>
              <div className="input-wrap">
                <select
                  id="wr_3"
                  value={housingType}
                  onChange={(e) => setHousingType(e.target.value)}
                >
                  {siteContent.writePage.housingTypes.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </li>

            <li>
              <div className="label-wrap">
                <label>공사 위치</label>
              </div>
              <div className="input-wrap">
                <div
                  className={`custom-select${regionOpen ? " active" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-expanded={regionOpen}
                  onClick={() => setRegionOpen((prev) => !prev)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setRegionOpen((prev) => !prev);
                    }
                  }}
                >
                  <span>{region || "지역 선택"}</span>
                  <img
                    src="/images/chevron_down.svg"
                    alt=""
                    style={{ width: "16px", height: "16px" }}
                  />
                  {regionOpen && (
                    <div
                      className="select-options"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {siteContent.writePage.regions.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            setRegion(item);
                            setRegionOpen(false);
                          }}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </li>

            <li>
              <div className="label-wrap">
                <label htmlFor="wr_5">평 수</label>
              </div>
              <div className="input-wrap">
                <select
                  id="wr_5"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                >
                  {siteContent.writePage.areas.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </li>

            <li>
              <div className="label-wrap">
                <label htmlFor="wr_7">공사 일정</label>
              </div>
              <div className="input-wrap">
                <input
                  id="wr_7"
                  type="date"
                  value={schedule}
                  onChange={(e) => setSchedule(e.target.value)}
                />
              </div>
            </li>

            <li>
              <div className="label-wrap">
                <label htmlFor="wr_8">예 산</label>
              </div>
              <div className="input-wrap">
                <select
                  id="wr_8"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  {siteContent.writePage.budgets.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </li>

            <li className="full-row">
              <div className="label-wrap">
                <label htmlFor="wr_9">문의 내용</label>
              </div>
              <div className="input-wrap">
                <textarea
                  id="wr_9"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="공사 범위 및 희망 사항을 입력해주세요."
                />
              </div>
            </li>
          </ul>

          <div className="form_confirm">
            <label>{siteContent.writePage.privacyTitle}</label>
            <div className="form_confirm_div">
              {siteContent.writePage.privacyParagraphs.map((p, idx) => (
                <p key={idx} style={{ marginBottom: "0.75rem" }}>
                  {p}
                </p>
              ))}
            </div>
            <label className="form-agree-row">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span>개인정보 수집 및 이용에 동의합니다. (필수)</span>
            </label>
          </div>

          {feedback && (
            <p
              className={`consult-form__status ${
                feedback.type === "error" ? "is-error" : "is-success"
              }`}
              style={{ marginTop: "1rem", textAlign: "center" }}
              role="status"
            >
              {feedback.message}
            </p>
          )}

          <div className="form-footer">
            <button type="submit" className="btn_submit" disabled={submitting}>
              {submitting ? "SENDING..." : "SEND"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
