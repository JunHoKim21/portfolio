import { NextRequest } from "next/server";
import { servePageHtml } from "@/lib/servePage";

const ALLOWED_IDX = new Set(["1", "2", "3"]);

export async function GET(request: NextRequest) {
  const idx = request.nextUrl.searchParams.get("idx") ?? "1";
  const safeIdx = ALLOWED_IDX.has(idx) ? idx : "1";
  return servePageHtml(`team/view-${safeIdx}.html`);
}
