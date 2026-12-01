import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VernoaPageRenderer from "@/components/VernoaPageRenderer";
import { getVernoaPage } from "@/lib/vernoaPages";

const SLUGS = ["lifting", "pigment", "booster", "acne-scar"];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getVernoaPage(`clinic/${slug}`);
  return { title: page?.title ?? "진료클리닉 | 베르노아 피부과의원" };
}

export default async function ClinicSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getVernoaPage(`clinic/${slug}`);
  if (!page) notFound();
  return <VernoaPageRenderer page={page} />;
}
