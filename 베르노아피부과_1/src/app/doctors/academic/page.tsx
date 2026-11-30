import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReferencePageRenderer from "@/components/ReferencePageRenderer";
import { getRefPage } from "@/lib/refPages";

export function generateMetadata(): Metadata {
  const page = getRefPage("doctors/academic");
  return { title: page?.title ?? "학술 · 논문 · 미디어 | 베르노아 피부과의원" };
}

export default function DoctorsAcademicPage() {
  const page = getRefPage("doctors/academic");
  if (!page) notFound();
  return <ReferencePageRenderer page={page} />;
}
