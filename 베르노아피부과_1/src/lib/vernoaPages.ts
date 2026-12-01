import fs from "node:fs";
import path from "node:path";

export interface VernoaScript {
  type: "external" | "inline";
  src?: string;
  code?: string;
}

export interface VernoaPageData {
  slug: string;
  title: string;
  bodyClass: string;
  stylesheets: string[];
  inlineStyles: string[];
  bodyHtml: string;
  scripts: VernoaScript[];
}

const DATA_DIR = path.join(process.cwd(), "src", "data", "vernoaPages");

export function getVernoaPage(slugKey: string): VernoaPageData | null {
  const manifestPath = path.join(DATA_DIR, "_manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as Record<string, string>;
  const fileName = manifest[slugKey];
  if (!fileName) return null;
  const fullPath = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(fullPath)) return null;
  return JSON.parse(fs.readFileSync(fullPath, "utf8")) as VernoaPageData;
}
