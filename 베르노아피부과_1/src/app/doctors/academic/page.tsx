import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VernoaPageRenderer from "@/components/VernoaPageRenderer";
import { getVernoaPage } from "@/lib/vernoaPages";

export function generateMetadata(): Metadata {
  const page = getVernoaPage("doctors/academic");
  return { title: page?.title ?? "학술 · 논문 · 미디어 | 베르노아 피부과의원" };
}

export default function DoctorsAcademicPage() {
  const page = getVernoaPage("doctors/academic");
  if (!page) notFound();
  return <VernoaPageRenderer page={page} />;
}
