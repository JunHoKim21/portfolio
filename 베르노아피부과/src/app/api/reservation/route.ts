import { NextResponse } from "next/server";

interface ReservationPayload {
  interests?: string[];
  doctor?: string;
  date?: string;
  timeSlot?: string;
  visitType?: string;
  name?: string;
  phone?: string;
  memo?: string;
  agreeGeneral?: boolean;
  agreeSensitive?: boolean;
}

export async function POST(request: Request) {
  let body: ReservationPayload;
  try {
    body = (await request.json()) as ReservationPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "올바른 요청 형식이 아닙니다." },
      { status: 400 }
    );
  }

  const interests = Array.isArray(body.interests) ? body.interests.filter(Boolean) : [];
  const doctor = (body.doctor ?? "").trim();
  const date = (body.date ?? "").trim();
  const timeSlot = (body.timeSlot ?? "").trim();
  const visitType = (body.visitType ?? "").trim();
  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const memo = (body.memo ?? "").trim().slice(0, 500);

  if (interests.length === 0) {
    return NextResponse.json(
      { ok: false, message: "관심 진료 분야를 1개 이상 선택해 주세요." },
      { status: 400 }
    );
  }

  if (!doctor || !date || !timeSlot || !visitType) {
    return NextResponse.json(
      { ok: false, message: "희망 의료진, 날짜, 시간대, 방문 구분을 모두 선택해 주세요." },
      { status: 400 }
    );
  }

  // Validate date (Sunday & doctor off-day check)
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return NextResponse.json(
      { ok: false, message: "올바른 희망 날짜를 선택해 주세요." },
      { status: 400 }
    );
  }
  const day = parsed.getDay();
  if (day === 0) {
    return NextResponse.json(
      { ok: false, message: "일요일은 정기 휴진일입니다. 다른 날짜를 선택해 주세요." },
      { status: 400 }
    );
  }
  if (doctor === "한서윤 대표원장" && day === 4) {
    return NextResponse.json(
      { ok: false, message: "한서윤 대표원장님은 목요일 휴진입니다." },
      { status: 400 }
    );
  }
  if (doctor === "정민재 원장" && day === 3) {
    return NextResponse.json(
      { ok: false, message: "정민재 원장님은 수요일 휴진입니다." },
      { status: 400 }
    );
  }

  if (name.length < 2 || name.length > 20) {
    return NextResponse.json(
      { ok: false, message: "성함은 2자 이상 20자 이하로 입력해 주세요." },
      { status: 400 }
    );
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 11) {
    return NextResponse.json(
      { ok: false, message: "휴대폰 번호를 정확히 입력해 주세요." },
      { status: 400 }
    );
  }

  if (body.agreeGeneral !== true || body.agreeSensitive !== true) {
    return NextResponse.json(
      {
        ok: false,
        message: "일반 개인정보 및 민감정보(건강정보) 수집·이용에 모두 동의해 주세요.",
      },
      { status: 400 }
    );
  }

  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  const reservationNo = `VRN-${stamp}-${rand}`;

  return NextResponse.json(
    {
      ok: true,
      reservationNo,
      status: "예약 접수 완료 (확인 대기)",
      receivedAt: now.toISOString(),
      summary: {
        interests,
        doctor,
        date,
        timeSlot,
        visitType,
        name,
        memoLength: memo.length,
      },
      message:
        "온라인 예약 신청이 정상 접수되었습니다. 의료진 일정 확인 후 대표전화 02-0000-1100으로 확정 안내 연락을 드립니다.",
    },
    { status: 200 }
  );
}
