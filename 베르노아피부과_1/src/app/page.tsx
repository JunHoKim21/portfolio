import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReferencePageRenderer from "@/components/ReferencePageRenderer";
import { getRefPage } from "@/lib/refPages";

export function generateMetadata(): Metadata {
  const page = getRefPage("index");
  return {
    title:
      page?.title ??
      "베르노아 피부과의원 | VERNOA Dermatology — 과하지 않은 진단, 오래 머무는 피부의 균형",
  };
}

export default function HomePage() {
  const page = getRefPage("index");
  if (!page) notFound();
  return <ReferencePageRenderer page={page} />;
}
