import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VernoaPageRenderer from "@/components/VernoaPageRenderer";
import { getVernoaPage } from "@/lib/vernoaPages";

export function generateMetadata(): Metadata {
  const page = getVernoaPage("doctors");
  return { title: page?.title ?? "전문의 소개 | 베르노아 피부과의원" };
}

export default function DoctorsPage() {
  const page = getVernoaPage("doctors");
  if (!page) notFound();
  return <VernoaPageRenderer page={page} />;
}
