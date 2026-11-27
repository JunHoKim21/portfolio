import { NextResponse } from "next/server";

interface InquiryPayload {
  source?: string;
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  service?: string;
  area?: string;
  schedule?: string;
  budget?: string;
  message?: string;
  agree?: boolean;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "성함 또는 업체명을 2자 이상 입력해주세요." },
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
        { ok: false, error: "개인정보 수집 및 이용 동의가 필요합니다." },
        { status: 400 }
      );
    }

    const receiptId = `INQ-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        receiptId,
        receivedAt: new Date().toISOString(),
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
