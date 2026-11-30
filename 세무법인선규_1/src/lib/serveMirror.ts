import { readFile } from "node:fs/promises";
import path from "node:path";

export async function serveMirrorHtml(relativePath: string): Promise<Response> {
  const fullPath = path.join(process.cwd(), "public", "mirror", relativePath);
  const html = await readFile(fullPath, "utf-8");
  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
