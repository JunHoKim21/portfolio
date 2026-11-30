import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReferencePageRenderer from "@/components/ReferencePageRenderer";
import { getRefPage } from "@/lib/refPages";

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
  const page = getRefPage(`guide/${slug}`);
  return { title: page?.title ?? "진료안내 | 베르노아 피부과의원" };
}

export default async function GuideSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getRefPage(`guide/${slug}`);
  if (!page) notFound();
  return <ReferencePageRenderer page={page} />;
}
