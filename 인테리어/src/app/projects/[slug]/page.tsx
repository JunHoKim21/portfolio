import Link from "next/link";
import { notFound } from "next/navigation";
import { siteContent } from "@/data/siteContent";

export function generateStaticParams() {
  return siteContent.projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = siteContent.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <section className="subpage-header">
        <div className="container-wide">
          <Link
            href="/projects"
            style={{
              fontSize: 13,
              color: "var(--accent-walnut)",
              fontWeight: 600,
              display: "inline-block",
              marginBottom: 16,
            }}
          >
            ← 전체 프로젝트로 돌아가기
          </Link>
          <div>
            <span className="en-kicker">
              {project.categoryLabel} · {project.year}
            </span>
            <h1>{project.title}</h1>
            <p className="subpage-lead">{project.summary}</p>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 40 }}>
        <div className="container-wide">
          <div className="detail-hero-img">
            <span className="concept-badge">{project.badge}</span>
            <img src={project.gallery[0]} alt={project.title} />
          </div>

          <div className="detail-spec-bar">
            <div className="detail-spec-cell">
              <div className="detail-spec-label">LOCATION</div>
              <div className="detail-spec-val">{project.location}</div>
            </div>
            <div className="detail-spec-cell">
              <div className="detail-spec-label">AREA</div>
              <div className="detail-spec-val">{project.area}</div>
            </div>
            <div className="detail-spec-cell">
              <div className="detail-spec-label">CATEGORY</div>
              <div className="detail-spec-val">{project.categoryLabel}</div>
            </div>
            <div className="detail-spec-cell">
              <div className="detail-spec-label">DURATION</div>
              <div className="detail-spec-val">{project.duration}</div>
            </div>
          </div>

          <div className="detail-body-grid">
            <div>
              <span className="en-kicker">DESIGN OVERVIEW</span>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 8, marginBottom: 16 }}>
                공간 설계 의도
              </h2>
              <p style={{ fontSize: 15.5, color: "var(--ink-muted)", lineHeight: 1.8 }}>
                {project.concept}
              </p>

              <ul className="detail-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <div>
                <span className="en-kicker">MATERIAL SPECIFICATION</span>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginTop: 8 }}>주요 적용 자재</h3>
                <div className="material-chip-list">
                  {project.materials.map((mat) => (
                    <span key={mat} className="material-chip">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: 24,
                  background: "var(--bg-espresso)",
                  color: "var(--bg-canvas)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <span className="en-kicker" style={{ color: "#d7b79e" }}>
                  SIMILAR PROJECT INQUIRY
                </span>
                <p style={{ fontSize: 14.5, lineHeight: 1.65 }}>
                  이 공간과 유사한 톤앤매너로 설계·시공 상담을 원하시나요?
                </p>
                <Link
                  href={`/inquiry?ref=${encodeURIComponent(project.title)}`}
                  className="btn-light"
                  style={{ alignSelf: "flex-start", marginTop: 4 }}
                >
                  이 프로젝트 기준 견적 의뢰 →
                </Link>
              </div>
            </div>
          </div>

          {project.gallery.length > 1 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: 24,
                paddingBottom: 56,
              }}
            >
              {project.gallery.slice(1).map((src, idx) => (
                <div
                  key={src}
                  style={{
                    aspectRatio: "4 / 3",
                    overflow: "hidden",
                    background: "var(--bg-stone)",
                  }}
                >
                  <img
                    src={src}
                    alt={`${project.title} 추가 뷰 ${idx + 2}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          )}

          <div style={{ paddingBottom: 88 }}>
            <div className="warranty-box">
              <strong style={{ display: "block", marginBottom: 6 }}>
                견적 및 사후관리 안내
              </strong>
              {siteContent.pricingNotice}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
