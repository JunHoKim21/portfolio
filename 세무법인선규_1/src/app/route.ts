import { serveMirrorHtml } from "@/lib/serveMirror";

export async function GET() {
  return serveMirrorHtml("home.html");
}
