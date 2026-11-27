"use client";

import { useState } from "react";
import Link from "next/link";
import { ProjectItem, siteContent } from "@/data/siteContent";

interface ProjectDetailViewProps {
  project: ProjectItem;
  prevProject?: ProjectItem;
  nextProject?: ProjectItem;
}

export default function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main>
      <section className="m2 sub-title" data-header="light">
        <div className="sec-title">
          <h3 data-title={siteContent.projectsPage.watermarkTitle}>
            {siteContent.projectsPage.watermarkTitle}
          </h3>
          <p>{siteContent.projectsPage.subtitle}</p>
        </div>
      </section>

      <div className="bo-v-btn-wrap" data-header="light">
        <Link href="/project" className="btn-bo-list">
          목록
        </Link>
      </div>

      <article id="bo_v" data-header="light">
        <div className="bo-v-info-bar">
          <span className="bo-v-writer">{project.writer}</span>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {copied && (
              <span style={{ fontSize: "12px", color: "#ed6d1f" }}>
                링크가 복사되었습니다
              </span>
            )}
            <button
              type="button"
              className="share-btn"
              title="공유"
              aria-label="공유"
              onClick={handleShare}
            >
              공유
            </button>
          </div>
        </div>

        <div className="detail-flex-wrap">
          <div className="detail-main-img">
            <img src={project.thumbnail} alt={project.title} />
          </div>

          <div className="detail-con">
            <div className="detail_info">
              <p className="summary_desc">PROJECTS</p>
              <p className="name">{project.title}</p>
              <div className="option">
                <dl>
                  <dt>year</dt>
                  <dd>{project.year}</dd>
                </dl>
                <dl>
                  <dt>type</dt>
                  <dd>{project.type}</dd>
                </dl>
                <dl>
                  <dt>location</dt>
                  <dd>{project.location}</dd>
                </dl>
                <dl>
                  <dt>area</dt>
                  <dd>{project.area}</dd>
                </dl>
                <dl>
                  <dt>keyword</dt>
                  <dd>{project.keyword}</dd>
                </dl>
              </div>
            </div>
            <p className="cont-p">{project.excerpt}</p>
          </div>
        </div>

        <div className="rest-imgs">
          {project.galleryImages.map((src, idx) => (
            <div key={`${src}-${idx}`} className="rest-img">
              <img src={src} alt={`${project.title} 상세 ${idx + 1}`} />
            </div>
          ))}
        </div>

        <ul className="bo_v_nb">
          {prevProject && (
            <li>
              <span className="nb_tit">이전글</span>
              <Link href={`/project/${prevProject.id}`}>
                {prevProject.title}
              </Link>
              <span>{prevProject.year}</span>
            </li>
          )}
          {nextProject && (
            <li>
              <span className="nb_tit">다음글</span>
              <Link href={`/project/${nextProject.id}`}>
                {nextProject.title}
              </Link>
              <span>{nextProject.year}</span>
            </li>
          )}
        </ul>
      </article>
    </main>
  );
}
