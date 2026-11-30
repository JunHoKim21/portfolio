"use client";

import { useState } from "react";
import Link from "next/link";
import { siteContent, type ProjectCategory } from "@/data/siteContent";

const FILTERS: { id: ProjectCategory; label: string; ko: string }[] = [
  { id: "all", label: "ALL", ko: "전체" },
  { id: "residential", label: "RESIDENTIAL", ko: "주거 공간" },
  { id: "commercial", label: "COMMERCIAL", ko: "상업 공간" },
  { id: "office", label: "OFFICE", ko: "오피스" },
];

export default function ProjectsArchiveClient({
  initialType = "all",
}: {
  initialType?: ProjectCategory;
}) {
  const [active, setActive] = useState<ProjectCategory>(initialType);

  const items =
    active === "all"
      ? siteContent.projects
      : siteContent.projects.filter((p) => p.category === active);

  return (
    <section className="section-pad" style={{ paddingTop: 48 }}>
      <div className="container-wide">
        <div className="section-header-row">
          <div className="filter-tabs" role="tablist" aria-label="프로젝트 유형 필터">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active === f.id}
                className={`filter-tab${active === f.id ? " is-active" : ""}`}
                onClick={() => setActive(f.id)}
              >
                {f.label} · {f.ko}
              </button>
            ))}
          </div>
          <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>
            총 <strong>{items.length}</strong>건의 프로젝트
          </span>
        </div>

        <div className="works-asymmetric-grid">
          {items.map((proj, idx) => (
            <Link
              key={proj.slug}
              href={`/projects/${proj.slug}`}
              className={`work-card${idx % 2 === 1 ? " is-offset" : ""}`}
            >
              <div
                className={`work-thumb ${
                  proj.aspect === "portrait" ? "is-portrait" : "is-landscape"
                }`}
              >
                <span className="concept-badge">{proj.badge}</span>
                <img src={proj.image} alt={`${proj.title} — ${proj.summary}`} />
              </div>
              <div className="work-meta-row">
                <span>
                  {proj.categoryLabel} · {proj.area} · {proj.location}
                </span>
                <span>{proj.year}</span>
              </div>
              <h2 className="work-title">{proj.title}</h2>
              <p className="work-summary">{proj.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
