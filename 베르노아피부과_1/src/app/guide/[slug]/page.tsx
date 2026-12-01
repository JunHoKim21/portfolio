import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VernoaPageRenderer from "@/components/VernoaPageRenderer";
import { getVernoaPage } from "@/lib/vernoaPages";

const SLUGS = ["location", "notice", "faq", "nonbenefit"];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getVernoaPage(`guide/${slug}`);
  return { title: page?.title ?? "진료안내 | 베르노아 피부과의원" };
}

export default async function GuideSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getVernoaPage(`guide/${slug}`);
  if (!page) notFound();
  return <VernoaPageRenderer page={page} />;
}
