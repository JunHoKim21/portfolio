import type { Metadata } from "next";
import type { ProjectCategory } from "@/data/siteContent";
import ProjectsArchiveClient from "@/components/projects/ProjectsArchiveClient";

export const metadata: Metadata = {
  title: "PROJECTS | 스튜디오 테르온 (Studio TERON)",
  description: "하이엔드 주거·상업·오피스 설계 및 100% 직영 시공 포트폴리오 아카이브.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const raw = params.type;
  const validTypes: ProjectCategory[] = ["all", "residential", "commercial", "office"];
  const initialType: ProjectCategory = validTypes.includes(raw as ProjectCategory)
    ? (raw as ProjectCategory)
    : "all";

  return (
    <main>
      <section className="subpage-header">
        <div className="container-wide">
          <span className="en-kicker">01 · PROJECTS ARCHIVE</span>
          <h1>시간이 지날수록 깊어지는 공간 기록</h1>
          <p className="subpage-lead">
            주거·상업·오피스 각 공간의 채광과 비례, 천연 자재의 물성을 정교하게 조율한
            스튜디오 테르온의 대표 포트폴리오입니다.
          </p>
        </div>
      </section>

      <ProjectsArchiveClient initialType={initialType} />
    </main>
  );
}
