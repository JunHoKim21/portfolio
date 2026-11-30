import { NextResponse } from "next/server";

interface TeronInquiryPayload {
  spaceType?: string;
  location?: string;
  area?: string;
  buildingAge?: string;
  budget?: string;
  schedule?: string;
  scopes?: string[];
  name?: string;
  phone?: string;
  email?: string;
  attachmentName?: string;
  message?: string;
  agree?: boolean;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as TeronInquiryPayload;
    const spaceType = typeof body.spaceType === "string" ? body.spaceType.trim() : "";
    const location = typeof body.location === "string" ? body.location.trim() : "";
    const area = typeof body.area === "string" ? body.area.trim() : "";
    const budget = typeof body.budget === "string" ? body.budget.trim() : "";
    const schedule = typeof body.schedule === "string" ? body.schedule.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (!spaceType || !location || !area) {
      return NextResponse.json(
        { ok: false, error: "공간 유형, 현장 위치, 면적은 필수 입력 항목입니다." },
        { status: 400 }
      );
    }

    if (!budget || !schedule) {
      return NextResponse.json(
        { ok: false, error: "예상 예산과 희망 착공·입주 시기를 선택해주세요." },
        { status: 400 }
      );
    }

    if (name.length < 2 || name.length > 20) {
      return NextResponse.json(
        { ok: false, error: "성함(담당자명)을 2~20자로 입력해주세요." },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 11) {
      return NextResponse.json(
        { ok: false, error: "유효한 연락처를 입력해주세요." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "이메일 형식을 확인해주세요." },
        { status: 400 }
      );
    }

    if (body.agree !== true) {
      return NextResponse.json(
        { ok: false, error: "개인정보 수집·이용 동의가 필요합니다." },
        { status: 400 }
      );
    }

    const receiptId = `TERON-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        receiptId,
        receivedAt: new Date().toISOString(),
        summary: { spaceType, location, area, budget, schedule },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "잘못된 요청 형식입니다." },
      { status: 400 }
    );
  }
}
