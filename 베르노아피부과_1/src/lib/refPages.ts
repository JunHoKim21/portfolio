import fs from "node:fs";
import path from "node:path";

export interface RefScript {
  type: "external" | "inline";
  src?: string;
  code?: string;
}

export interface RefPageData {
  slug: string;
  title: string;
  bodyClass: string;
  stylesheets: string[];
  inlineStyles: string[];
  bodyHtml: string;
  scripts: RefScript[];
}

const DATA_DIR = path.join(process.cwd(), "src", "data", "refPages");

export function getAllSubSlugs(): string[][] {
  const manifestPath = path.join(DATA_DIR, "_manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as Record<string, string>;
  return Object.keys(manifest)
    .filter((key) => key.startsWith("sub/"))
    .map((key) => key.replace(/^sub\//, "").split("/"));
}

export function getRefPage(slugKey: string): RefPageData | null {
  const manifestPath = path.join(DATA_DIR, "_manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as Record<string, string>;
  const fileName = manifest[slugKey];
  if (!fileName) return null;
  const fullPath = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(fullPath)) return null;
  return JSON.parse(fs.readFileSync(fullPath, "utf8")) as RefPageData;
}
