import { servePageHtml } from "@/lib/servePage";

export async function GET() {
  return servePageHtml("consult.html");
}
