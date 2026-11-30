import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReferencePageRenderer from "@/components/ReferencePageRenderer";
import { getRefPage } from "@/lib/refPages";

export function generateMetadata(): Metadata {
  const page = getRefPage("doctors");
  return { title: page?.title ?? "전문의 소개 | 베르노아 피부과의원" };
}

export default function DoctorsPage() {
  const page = getRefPage("doctors");
  if (!page) notFound();
  return <ReferencePageRenderer page={page} />;
}
