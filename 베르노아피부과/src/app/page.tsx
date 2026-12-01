import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VernoaPageRenderer from "@/components/VernoaPageRenderer";
import { getVernoaPage } from "@/lib/vernoaPages";

export function generateMetadata(): Metadata {
  const page = getVernoaPage("index");
  return {
    title:
      page?.title ??
      "베르노아 피부과의원 | VERNOA Dermatology — 과하지 않은 진단, 오래 머무는 피부의 균형",
  };
}

export default function HomePage() {
  const page = getVernoaPage("index");
  if (!page) notFound();
  return <VernoaPageRenderer page={page} />;
}
