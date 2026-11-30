import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, message: "성함과 연락처를 입력해 주세요." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      id: `SG-${Date.now()}`,
      message:
        "세무 상담 신청이 정상 접수되었습니다. 전담 파트너 세무사가 검토 후 영업시간 기준 3시간 이내에 연락드리겠습니다.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "요청 형식이 올바르지 않습니다." },
      { status: 400 }
    );
  }
}
