import { NextRequest } from "next/server";
import { servePageHtml } from "@/lib/servePage";

const ALLOWED_SLUGS = new Set([
  "bookkeeping",
  "tax-filing",
  "wealth-tax",
  "tax-refund",
  "tax-audit",
  "startup",
  "ecommerce",
  "medical",
  "manufacturing",
]);

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!ALLOWED_SLUGS.has(slug)) {
    return new Response("Not Found", { status: 404 });
  }
  return servePageHtml(`services/${slug}.html`);
}
