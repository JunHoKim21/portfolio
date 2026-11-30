"use client";

import { useState } from "react";
import Link from "next/link";
import { siteContent, type ProjectCategory } from "@/data/siteContent";

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "residential", label: "RESIDENTIAL" },
  { id: "commercial", label: "COMMERCIAL" },
  { id: "office", label: "OFFICE" },
];

export default function SelectedWorksSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filtered =
    activeFilter === "all"
      ? siteContent.projects
      : siteContent.projects.filter((p) => p.category === activeFilter);

  return (
    <section className="works-section section-pad">
      <div className="container-wide">
        <div className="section-header-row">
          <div className="section-title-group">
            <span className="en-kicker">SELECTED WORKS</span>
            <h2 className="section-h2">대표 프로젝트 아카이브</h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="공간 유형 필터">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.id}
                className={`filter-tab${activeFilter === f.id ? " is-active" : ""}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="works-asymmetric-grid">
          {filtered.map((proj, idx) => (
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
                  {proj.categoryLabel} · {proj.area}
                </span>
                <span>{proj.year}</span>
              </div>
              <h3 className="work-title">{proj.title}</h3>
              <p className="work-summary">{proj.summary}</p>
            </Link>
          ))}
        </div>

        <div style={{ marginTop: 64, display: "flex", justifyContent: "flex-end" }}>
          <Link href="/projects" className="btn-outline">
            전체 프로젝트 보기 →
          </Link>
        </div>
      </div>
    </section>
  );
}
