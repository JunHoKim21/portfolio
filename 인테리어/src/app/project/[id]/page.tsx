import { notFound } from "next/navigation";
import { siteContent } from "@/data/siteContent";
import ProjectDetailView from "@/components/project/ProjectDetailView";

export function generateStaticParams() {
  return siteContent.projectsPage.items.map((item) => ({
    id: item.id,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const items = siteContent.projectsPage.items;
  const idx = items.findIndex((item) => item.id === id);

  if (idx === -1) {
    notFound();
  }

  return (
    <ProjectDetailView
      project={items[idx]}
      prevProject={idx > 0 ? items[idx - 1] : undefined}
      nextProject={idx < items.length - 1 ? items[idx + 1] : undefined}
    />
  );
}
