"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const INTEREST_OPTIONS = [
  "리프팅·탄력",
  "색소·미백",
  "스킨부스터",
  "여드름·흉터",
  "일반 피부질환",
];

const DOCTORS = ["한서윤 대표원장", "정민재 원장", "전문의 배정 무관"];
const TIME_SLOTS = [
  "오전 (10:00~12:30)",
  "오후 (14:00~18:30)",
  "화·목 야간 (19:00~20:00)",
];

function formatPhone(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function VernoaReservationShell({
  mode,
}: {
  mode: "reservation" | "consultation";
}) {
  const searchParams = useSearchParams();
  const initInterest = searchParams.get("interest");
  const initDoctor = searchParams.get("doctor");

  const [interests, setInterests] = useState<string[]>(
    initInterest && INTEREST_OPTIONS.includes(initInterest)
      ? [initInterest]
      : ["리프팅·탄력"]
  );
  const [doctor, setDoctor] = useState<string>(
    initDoctor && DOCTORS.includes(initDoctor) ? initDoctor : "한서윤 대표원장"
  );
  const [date, setDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState<string>("첫 방문(초진)");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [memo, setMemo] = useState<string>("");
  const [agreeGeneral, setAgreeGeneral] = useState<boolean>(false);
  const [agreeSensitive, setAgreeSensitive] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [doneData, setDoneData] = useState<{
    reservationNo: string;
    status: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    const loadScript = (src: string) =>
      new Promise<void>((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const s = document.createElement("script");
        s.src = src;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.body.appendChild(s);
      });

    (async () => {
      await loadScript("https://code.jquery.com/jquery-1.11.3.min.js");
      const w = window as unknown as {
        jQuery?: (sel: string) => {
          load: (url: string) => void;
          on: (ev: string, fn: (this: HTMLElement) => void) => void;
        };
      };
      if (w.jQuery) {
        w.jQuery("#header").load("/html/header.html");
        w.jQuery("#quick").load("/html/quick.html");
        w.jQuery("#footer").load("/html/footer.html");
        w.jQuery("#contact").load("/html/contact.html");
        w.jQuery("#contact_form").load("/html/contact_form.html");
        w.jQuery(".loc01 ul").load("/html/loc01.html");
        w.jQuery(".loc02 ul").load("/html/loc02_05.html");
      }
    })();
  }, []);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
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
          mode,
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
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.message || "입력 내용을 다시 확인해 주세요.");
      } else {
        setDoneData({
          reservationNo: json.reservationNo,
          status: json.status,
          message: json.message,
        });
      }
    } catch {
      setErrorMsg("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  const isConsult = mode === "consultation";

  return (
    <>
      <link rel="stylesheet" href="/common/css/common.css" />
      <link rel="stylesheet" href="/common/css/sub.css" />
      <link rel="stylesheet" href="/common/css/vernoa-theme.css" />
      <div id="header" />
      <div id="contact" className="contact_ko" />
      <div id="contact_form" />
      <div id="quick" />
      <div id="sub" className="inquiry">
        <div className="sub_visual">
          <div className="sv_title">
            <strong>
              {isConsult ? (
                <>
                  Private <br />
                  Consultation
                </>
              ) : (
                <>
                  Online <br />
                  Reservation
                </>
              )}
            </strong>
          </div>
          <div className="loc_w">
            <div className="home">
              <Link href="/" aria-label="홈으로">
                <svg xmlns="http://www.w3.org/2000/svg" width="12.368" height="12.968" viewBox="0 0 12.368 12.968">
                  <path
                    d="M1376.1,431.982v-7.566l5.434-4.434,5.434,4.434v7.566"
                    transform="translate(-1375.346 -419.014)"
                    fill="none"
                    stroke="#1F1D1B"
                    strokeWidth="1.5"
                  />
                </svg>
              </Link>
            </div>
            <div className="loc loc01">
              <button type="button">예약·상담</button>
              <ul />
            </div>
            <div className="loc loc02">
              <button type="button">
                {isConsult ? "1:1 비공개 피부 상담" : "온라인 진료 예약"}
              </button>
              <ul />
            </div>
          </div>
        </div>

        <div className="sub_con" style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 24px 120px" }}>
          <div className="vernoa-form-shell">
            <div>
              <img
                src="/media/derm-space-02.png"
                alt="베르노아 전문의 1:1 상담실"
                style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 12, marginBottom: 24 }}
              />
              <div style={{ background: "#F2EDE6", padding: 28, borderRadius: 12 }}>
                <p style={{ fontSize: 12, letterSpacing: "0.18em", color: "#B8966E", marginBottom: 8 }}>
                  PRIVATE 1:1 CONCIERGE
                </p>
                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
                  대표전화 02-0000-1100
                </h3>
                <p style={{ fontSize: 14, color: "#635D57", lineHeight: 1.75 }}>
                  · 월·수·금 10:00 – 19:00 (점심 13:00–14:00)
                  <br />· 화·목 야간 10:00 – 20:30
                  <br />· 토요일 10:00 – 15:00 / 일·공휴일 휴진
                  <br />· 한서윤 대표원장 목요일 휴진 / 정민재 원장 수요일 휴진
                </p>
              </div>
            </div>

            <div className="vernoa-form-card">
              {doneData ? (
                <div style={{ padding: "24px 0" }}>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      borderRadius: 999,
                      background: "#1F1D1B",
                      color: "#FAF8F5",
                      fontSize: 13,
                      fontWeight: 600,
                      marginBottom: 16,
                    }}
                  >
                    {doneData.status}
                  </span>
                  <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
                    접수번호: {doneData.reservationNo}
                  </h3>
                  <p style={{ fontSize: 15, color: "#635D57", lineHeight: 1.75, marginBottom: 24 }}>
                    {doneData.message}
                  </p>
                  <button
                    type="button"
                    className="vernoa-submit-btn"
                    onClick={() => setDoneData(null)}
                  >
                    추가 예약 / 상담 신청하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  <div>
                    <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 10 }}>
                      1. 관심 진료 분야 (중복 선택) *
                    </label>
                    <div className="vernoa-chip-group">
                      {INTEREST_OPTIONS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`vernoa-chip ${interests.includes(item) ? "active" : ""}`}
                          onClick={() => toggleInterest(item)}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 10 }}>
                      2. 희망 의료진 *
                    </label>
                    <div className="vernoa-chip-group">
                      {DOCTORS.map((doc) => (
                        <button
                          key={doc}
                          type="button"
                          className={`vernoa-chip ${doctor === doc ? "active" : ""}`}
                          onClick={() => setDoctor(doc)}
                        >
                          {doc}
                        </button>
                      ))}
                    </div>
                  </div>

                  {!isConsult && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                      <div>
                        <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                          3. 희망 날짜 *
                        </label>
                        <input
                          type="date"
                          className="vernoa-input"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                          4. 초진 / 재진 *
                        </label>
                        <div className="vernoa-chip-group">
                          {["첫 방문(초진)", "재방문(재진)"].map((vt) => (
                            <button
                              key={vt}
                              type="button"
                              className={`vernoa-chip ${visitType === vt ? "active" : ""}`}
                              onClick={() => setVisitType(vt)}
                            >
                              {vt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {!isConsult && (
                    <div>
                      <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 10 }}>
                        5. 희망 시간대 *
                      </label>
                      <div className="vernoa-chip-group">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            className={`vernoa-chip ${timeSlot === slot ? "active" : ""}`}
                            onClick={() => setTimeSlot(slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                        성함 *
                      </label>
                      <input
                        type="text"
                        className="vernoa-input"
                        placeholder="홍길동 (2~20자)"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                        휴대폰 번호 *
                      </label>
                      <input
                        type="tel"
                        className="vernoa-input"
                        placeholder="010-0000-0000"
                        value={phone}
                        onChange={(e) => setPhone(formatPhone(e.target.value))}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                      피부 고민 메모 (선택, 최대 500자)
                    </label>
                    <textarea
                      className="vernoa-textarea"
                      maxLength={500}
                      placeholder="현재 고민 중인 피부 증상이나 원하시는 상담 내용을 편하게 남겨 주세요."
                      value={memo}
                      onChange={(e) => setMemo(e.target.value)}
                    />
                  </div>

                  <div>
                    <div className="vernoa-consent-box">
                      <label>
                        <input
                          type="checkbox"
                          checked={agreeGeneral}
                          onChange={(e) => setAgreeGeneral(e.target.checked)}
                        />
                        <span>[필수] 일반 개인정보 수집·이용 동의</span>
                      </label>
                      <div className="consent-detail">
                        · 수집 항목: 성함, 휴대폰 번호, 희망 진료일시
                        <br />· 이용 목적: 진료 예약 접수, 일정 확정 연락 및 본인 확인
                        <br />· 보유 기간: 예약 상담 종료 후 1년 (관계 법령 준수)
                      </div>
                    </div>

                    <div className="vernoa-consent-box">
                      <label>
                        <input
                          type="checkbox"
                          checked={agreeSensitive}
                          onChange={(e) => setAgreeSensitive(e.target.checked)}
                        />
                        <span>[필수] 민감정보(건강·피부 증상) 수집·이용 별도 동의</span>
                      </label>
                      <div className="consent-detail">
                        · 수집 항목: 관심 시술 분야, 피부 증상 및 고민 메모
                        <br />· 이용 목적: 의료진 사전 검토 및 정확한 진료·상담 준비
                        <br />· 보유 기간: 상담 완료 후 지체 없이 파기 또는 의료법 기준 준수
                        <br />※ [법무/원내 개인정보 담당자 검토 후 최종 확정]
                      </div>
                    </div>
                  </div>

                  {errorMsg && (
                    <div style={{ color: "#B91C1C", fontSize: 14, fontWeight: 600 }}>{errorMsg}</div>
                  )}

                  <button type="submit" className="vernoa-submit-btn" disabled={submitting}>
                    {submitting
                      ? "접수 처리 중..."
                      : isConsult
                        ? "1:1 비공개 피부 상담 신청하기"
                        : "온라인 진료 예약 신청하기"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      <div id="footer" />
    </>
  );
}
