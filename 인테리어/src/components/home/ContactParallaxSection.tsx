"use client";

import { useState } from "react";
import Link from "next/link";
import { siteContent } from "@/data/siteContent";
import PrivacyModal from "@/components/PrivacyModal";

export default function ContactParallaxSection() {
  const [name, setName] = useState("");
  const [phone1, setPhone1] = useState("010");
  const [phone2, setPhone2] = useState("");
  const [phone3, setPhone3] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState("");
  const [agree, setAgree] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const p2 = phone2.replace(/\D/g, "");
    const p3 = phone3.replace(/\D/g, "");

    if (!name.trim()) {
      setFeedback({ type: "error", message: "이름을 입력해주세요." });
      return;
    }
    if (p2.length < 3 || p3.length !== 4) {
      setFeedback({ type: "error", message: "연락처를 정확히 입력해주세요." });
      return;
    }
    if (!location.trim()) {
      setFeedback({ type: "error", message: "공사 위치를 입력해주세요." });
      return;
    }
    if (!service) {
      setFeedback({ type: "error", message: "서비스 유형을 선택해주세요." });
      return;
    }
    if (!agree) {
      setFeedback({ type: "error", message: "개인정보 동의가 필요합니다." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "main_section",
          name: name.trim(),
          phone: `${phone1.replace(/\D/g, "")}-${p2}-${p3}`,
          location: location.trim(),
          service,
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
          message: `상담 신청이 접수되었습니다. (접수번호: ${data.receiptId})`,
        });
        setName("");
        setPhone2("");
        setPhone3("");
        setLocation("");
        setService("");
        setAgree(false);
      }
    } catch {
      setFeedback({
        type: "error",
        message: "네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="M6"
      data-header="dark"
      style={{
        backgroundImage: `url(${siteContent.contactSection.backgroundImage})`,
      }}
    >
      <div className="title">
        <h3>{siteContent.contactSection.title}</h3>
        <p>
          {siteContent.contactSection.descriptionLines.map((line, i) => (
            <span key={line}>
              {line}
              {i < siteContent.contactSection.descriptionLines.length - 1 && (
                <br />
              )}
            </span>
          ))}
        </p>

        <div className="click-box">
          <Link href={siteContent.contactSection.mobileCtaHref}>
            {siteContent.contactSection.mobileCtaLabel}
          </Link>
        </div>
      </div>

      <form className="consult-form" onSubmit={handleSubmit} noValidate>
        <div className="consult-form__inner">
          <h4>{siteContent.contactSection.formTitle}</h4>

          <div className="consult-form__field">
            <div className="consult-form__label">
              <label htmlFor="m6-name">
                성함 혹은 업체명<span>*</span>
              </label>
            </div>
            <input
              id="m6-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="성함 혹은 업체명을 입력해주세요."
            />
          </div>

          <div className="consult-form__field">
            <div className="consult-form__label">
              <label htmlFor="m6-phone2">
                연락처<span>*</span>
              </label>
            </div>
            <div className="consult-form__phone">
              <input
                aria-label="연락처 앞자리"
                maxLength={3}
                type="tel"
                value={phone1}
                onChange={(e) => setPhone1(e.target.value)}
              />
              <span>-</span>
              <input
                id="m6-phone2"
                aria-label="연락처 가운데자리"
                maxLength={4}
                type="tel"
                value={phone2}
                onChange={(e) => setPhone2(e.target.value)}
              />
              <span>-</span>
              <input
                aria-label="연락처 끝자리"
                maxLength={4}
                type="tel"
                value={phone3}
                onChange={(e) => setPhone3(e.target.value)}
              />
            </div>
          </div>

          <div className="consult-form__field">
            <div className="consult-form__label">
              <label htmlFor="m6-location">
                공사 위치<span>*</span>
              </label>
            </div>
            <input
              id="m6-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="시공 지역을 입력해주세요."
            />
          </div>

          <div className="consult-form__field">
            <div className="consult-form__label">
              <span>
                서비스 유형<span>*</span>
              </span>
            </div>
            <div className="consult-form__service">
              {siteContent.contactSection.serviceOptions.map((opt) => (
                <label key={opt} className="consult-form__radio">
                  <input
                    type="radio"
                    name="m6-service"
                    value={opt}
                    checked={service === opt}
                    onChange={() => setService(opt)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="consult-form__privacy">
            <label className="consult-form__checkbox">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span>개인정보 수집/이용 동의</span>
            </label>
            <button
              type="button"
              className="consult-form__privacy-link"
              onClick={() => setPrivacyOpen(true)}
            >
              [전문 보기]
            </button>
          </div>

          <div className="consult-form__submit">
            <button type="submit" disabled={submitting}>
              {submitting ? "접수 중..." : "문의하기"}
            </button>
          </div>

          {feedback && (
            <p
              className={`consult-form__status ${
                feedback.type === "error" ? "is-error" : "is-success"
              }`}
              role="status"
            >
              {feedback.message}
            </p>
          )}
        </div>
      </form>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </section>
  );
}
