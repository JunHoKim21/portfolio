"use client";

import { useEffect, useState } from "react";
import { VERNOA_CONTENT } from "@/data/siteContent";

interface ReservationSectionProps {
  preselectedInterest?: string | null;
  preselectedDoctor?: string | null;
}

function formatKoreanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function ReservationSection({
  preselectedInterest = null,
  preselectedDoctor = null,
}: ReservationSectionProps) {
  const [interests, setInterests] = useState<string[]>(["리프팅·탄력"]);
  const [doctor, setDoctor] = useState<string>("한서윤 대표원장");
  const [date, setDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>("오전 (10:00~12:30)");
  const [visitType, setVisitType] = useState<string>("첫 방문(초진)");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [memo, setMemo] = useState<string>("");
  const [agreeGeneral, setAgreeGeneral] = useState<boolean>(false);
  const [agreeSensitive, setAgreeSensitive] = useState<boolean>(false);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [successData, setSuccessData] = useState<{
    reservationNo: string;
    status: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (
      preselectedInterest &&
      VERNOA_CONTENT.reservationOptions.interests.includes(preselectedInterest)
    ) {
      setInterests([preselectedInterest]);
    }
  }, [preselectedInterest]);

  useEffect(() => {
    if (
      preselectedDoctor &&
      VERNOA_CONTENT.reservationOptions.doctors.some((d) => d.id === preselectedDoctor)
    ) {
      setDoctor(preselectedDoctor);
    }
  }, [preselectedDoctor]);

  const toggleInterest = (tag: string) => {
    setInterests((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleDateChange = (val: string) => {
    setDate(val);
    setErrorMsg("");
    if (!val) return;
    const d = new Date(`${val}T00:00:00`).getDay();
    if (d === 0) {
      setErrorMsg("일요일은 정기 휴진일입니다. 평일 또는 토요일을 선택해 주세요.");
    } else if (doctor === "한서윤 대표원장" && d === 4) {
      setErrorMsg("한서윤 대표원장님은 목요일 휴진입니다. 다른 날짜 또는 의료진을 선택해 주세요.");
    } else if (doctor === "정민재 원장" && d === 3) {
      setErrorMsg("정민재 원장님은 수요일 휴진입니다. 다른 날짜 또는 의료진을 선택해 주세요.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interests,
          doctor,
          date,
          timeSlot,
          visitType,
          name,
          phone,
          memo,
          agreeGeneral,
          agreeSensitive,
        }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        message?: string;
        reservationNo?: string;
        status?: string;
      };
      if (!res.ok || !json.ok) {
        setErrorMsg(json.message ?? "예약 접수 중 오류가 발생했습니다.");
      } else {
        setSuccessData({
          reservationNo: json.reservationNo ?? "",
          status: json.status ?? "예약 접수 완료 (확인 대기)",
          message:
            json.message ??
            "온라인 예약 신청이 정상 접수되었습니다. 대표전화 02-0000-1100으로 확정 안내 연락을 드립니다.",
        });
      }
    } catch {
      setErrorMsg("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reservation" className="vn-section-ivory">
      <div className="vn-container">
        <div className="vn-res-grid" style={{ marginTop: 0 }}>
          <div className="vn-res-info-box">
            <div className="vn-res-photo">
              <img src="/media/derm-space-02.png" alt="베르노아 5F 프라이빗 상담 스위트" />
            </div>
            <span className="vn-kicker">CLINIC HOURS &amp; LOCATION</span>
            <h2 style={{ fontSize: "24px", fontWeight: 600, marginTop: "10px" }}>
              {VERNOA_CONTENT.brand.nameKr}
            </h2>
            <p
              style={{
                fontSize: "14.5px",
                color: "var(--ink-muted)",
                marginTop: "10px",
                lineHeight: 1.65,
              }}
            >
              {VERNOA_CONTENT.brand.address}
              <br />
              {VERNOA_CONTENT.brand.transit}
            </p>
            <p
              style={{
                fontSize: "22px",
                fontWeight: 600,
                color: "var(--ink-primary)",
                marginTop: "18px",
              }}
            >
              대표전화 {VERNOA_CONTENT.brand.phone}
            </p>

            <ul className="vn-res-hours">
              {VERNOA_CONTENT.hours.map((h) => (
                <li key={h.day}>
                  <strong style={{ color: "var(--ink-primary)" }}>{h.day}</strong>
                  <span style={{ color: "var(--ink-muted)" }}>{h.time}</span>
                </li>
              ))}
            </ul>
            <p
              style={{
                fontSize: "12.5px",
                color: "var(--ink-muted)",
                marginTop: "16px",
                lineHeight: 1.6,
              }}
            >
              · 한서윤 대표원장: 목요일 휴진 / 정민재 원장: 수요일 휴진
              <br />· 100% 사전 예약 우선제로 운영되며, 온라인 신청 후 전담 코디네이터가 확정 연락을 드립니다.
            </p>
          </div>

          <div>
            {successData ? (
              <div className="vn-form-success" role="status">
                <span className="vn-success-badge">{successData.status}</span>
                <h3 style={{ fontSize: "24px", fontWeight: 600, color: "var(--ink-primary)" }}>
                  접수번호: {successData.reservationNo}
                </h3>
                <p
                  style={{
                    fontSize: "15px",
                    color: "var(--ink-muted)",
                    marginTop: "14px",
                    lineHeight: 1.7,
                  }}
                >
                  {successData.message}
                </p>
                <button
                  type="button"
                  className="vn-btn-primary"
                  style={{ marginTop: "24px" }}
                  onClick={() => {
                    setSuccessData(null);
                    setMemo("");
                    setAgreeGeneral(false);
                    setAgreeSensitive(false);
                  }}
                >
                  새 예약 작성하기
                </button>
              </div>
            ) : (
              <form className="vn-res-form" onSubmit={handleSubmit} noValidate>
                <div>
                  <span className="vn-field-label">
                    1. 관심 진료 분야 (중복 선택 가능)<em>*</em>
                  </span>
                  <div className="vn-chips">
                    {VERNOA_CONTENT.reservationOptions.interests.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        className={`vn-chip ${interests.includes(tag) ? "is-active" : ""}`}
                        onClick={() => toggleInterest(tag)}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="vn-field-label">
                    2. 희망 의료진<em>*</em>
                  </span>
                  <div className="vn-chips">
                    {VERNOA_CONTENT.reservationOptions.doctors.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        className={`vn-chip ${doctor === d.id ? "is-active" : ""}`}
                        onClick={() => setDoctor(d.id)}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="vn-two-col">
                  <div>
                    <label htmlFor="res-date" className="vn-field-label">
                      3. 희망 날짜<em>*</em>
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      className="vn-input"
                      value={date}
                      onChange={(e) => handleDateChange(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <span className="vn-field-label">
                      4. 초진 / 재진 여부<em>*</em>
                    </span>
                    <div className="vn-chips">
                      {["첫 방문(초진)", "재방문(재진)"].map((v) => (
                        <button
                          key={v}
                          type="button"
                          className={`vn-chip ${visitType === v ? "is-active" : ""}`}
                          onClick={() => setVisitType(v)}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <span className="vn-field-label">
                    5. 희망 시간대<em>*</em>
                  </span>
                  <div className="vn-chips">
                    {VERNOA_CONTENT.reservationOptions.timeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        className={`vn-chip ${timeSlot === slot.id ? "is-active" : ""}`}
                        onClick={() => setTimeSlot(slot.id)}
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="vn-two-col">
                  <div>
                    <label htmlFor="res-name" className="vn-field-label">
                      6. 성함<em>*</em>
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      className="vn-input"
                      placeholder="성함 (2~20자)"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="res-phone" className="vn-field-label">
                      7. 휴대폰 번호<em>*</em>
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      className="vn-input"
                      placeholder="010-0000-0000"
                      value={phone}
                      onChange={(e) => setPhone(formatKoreanPhone(e.target.value))}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="res-memo" className="vn-field-label">
                    8. 피부 고민 메모 (선택 · 최대 500자)
                  </label>
                  <textarea
                    id="res-memo"
                    className="vn-textarea"
                    maxLength={500}
                    placeholder="최근 받으신 시술 이력이나 신경 쓰이는 피부 고민을 자유롭게 남겨주세요."
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                  />
                </div>

                <div className="vn-consent-box">
                  <div className="vn-consent-item">
                    <label>
                      <input
                        type="checkbox"
                        checked={agreeGeneral}
                        onChange={(e) => setAgreeGeneral(e.target.checked)}
                      />
                      <span>[필수] 일반 개인정보 수집·이용 동의</span>
                    </label>
                    <p>
                      수집 항목: 성함, 휴대폰 번호, 희망 진료일시 · 이용 목적: 진료 예약 접수, 일정 확정 연락 및 본인 확인 · 보유 기간: 예약 상담 종료 후 1년
                    </p>
                  </div>

                  <div className="vn-consent-item">
                    <label>
                      <input
                        type="checkbox"
                        checked={agreeSensitive}
                        onChange={(e) => setAgreeSensitive(e.target.checked)}
                      />
                      <span>[필수] 민감정보(건강정보) 수집·이용 별도 동의</span>
                    </label>
                    <p>
                      수집 항목: 관심 시술 분야, 피부 증상 및 고민 메모 · 이용 목적: 의료진 사전 검토 및 정확한 진료·상담 준비 · 보유 기간: 상담 완료 후 지체 없이 파기 또는 의료법 기준 준수
                    </p>
                  </div>

                  <p className="vn-legal-note">
                    ※ 법무/원내 개인정보 담당자 검토 후 최종 확정되는 표준 분리 동의 구조입니다.
                  </p>
                </div>

                {errorMsg && (
                  <div className="vn-form-error" role="alert">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  className="vn-btn-primary"
                  disabled={submitting}
                  style={{ width: "100%" }}
                >
                  {submitting ? "예약 접수 중..." : "온라인 진료 예약 신청하기"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
