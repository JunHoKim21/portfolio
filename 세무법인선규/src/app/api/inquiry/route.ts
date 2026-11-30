import { NextResponse } from "next/server";

interface InquiryPayload {
  clientType?: string;
  services?: string[];
  industry?: string;
  revenue?: string;
  employees?: string;
  contactMethod?: string;
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
  message?: string;
  privacyAgreed?: boolean;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const clientType = (body.clientType ?? "").trim();
    const services = Array.isArray(body.services)
      ? body.services.filter((s) => typeof s === "string" && s.trim().length > 0)
      : [];
    const contactMethod = (body.contactMethod ?? "").trim();
    const name = (body.name ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const message = (body.message ?? "").trim();
    const privacyAgreed = Boolean(body.privacyAgreed);

    const errors: string[] = [];
    if (!clientType) errors.push("의뢰인 구분을 선택해 주세요.");
    if (services.length === 0) errors.push("희망 상담 서비스를 1개 이상 선택해 주세요.");
    if (!contactMethod) errors.push("희망 상담 방식을 선택해 주세요.");
    if (!name) errors.push("담당자 성함을 입력해 주세요.");
    if (!/^[0-9-]{9,14}$/.test(phone)) errors.push("올바른 연락처 형식을 입력해 주세요.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push("올바른 이메일 형식을 입력해 주세요.");
    }
    if (message.length < 10 || message.length > 1000) {
      errors.push("문의 내용은 최소 10자 이상, 최대 1,000자 이하로 입력해 주세요.");
    }
    if (!privacyAgreed) errors.push("개인정보 수집·이용에 동의해 주세요.");

    if (errors.length > 0) {
      return NextResponse.json(
        { ok: false, error: errors[0], errors },
        { status: 400 }
      );
    }

    const now = new Date();
    const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
      now.getDate()
    ).padStart(2, "0")}`;
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    const receiptId = `SG-${stamp}-${rand}`;

    return NextResponse.json(
      {
        ok: true,
        receiptId,
        badge: "상담 접수 완료 · 전담 세무사 배정 중",
        message:
          "세무 상담 신청이 정상 접수되었습니다. 입력하신 업종과 상담 유형에 맞는 전담 파트너 세무사가 검토 후 영업시간 기준 3시간 이내에 연락드리겠습니다.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "요청 형식이 올바르지 않습니다." },
      { status: 400 }
    );
  }
}
