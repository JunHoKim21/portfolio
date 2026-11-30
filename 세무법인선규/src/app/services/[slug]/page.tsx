import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";
import SubpageHero from "@/components/SubpageHero";
import StickyConsultWidget from "@/components/StickyConsultWidget";

const SERVICE_ITEMS = SITE_CONTENT.services.items.filter((i) => i.category === "세무서비스");

export function generateStaticParams() {
  return SERVICE_ITEMS.map((item) => ({ slug: item.id }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_ITEMS.find((i) => i.id === slug);
  if (!service) notFound();

  const clientType = service.id === "wealth-tax" ? "개인(상속·증여·양도)" : "법인사업자";

  return (
    <>
      <SubpageHero
        kicker="TAX ADVISORY SERVICES"
        title={service.title}
        description={service.summary}
        crumbs={[
          { label: "세무서비스", href: "/services/bookkeeping" },
          { label: service.tabLabel },
        ]}
      />

      <nav className="subnav-strip" aria-label="세무서비스 하위 메뉴">
        <div className="container subnav-links">
          {SERVICE_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={`/services/${item.id}`}
              className={`subnav-link${item.id === service.id ? " active" : ""}`}
            >
              {item.tabLabel}
            </Link>
          ))}
        </div>
      </nav>

      <section className="section-pad section-white">
        <div className="container detail-layout">
          <div>
            <div className="detail-main-img">
              <img src={service.image} alt={service.title} />
            </div>

            <div className="detail-block">
              <h2>서비스 개요</h2>
              <p>{service.summary}</p>
            </div>

            <div className="detail-block">
              <h2>포함 업무 범위 및 핵심 프로세스</h2>
              <ul className="service-bullets">
                {service.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="detail-block">
              <h2>핵심 키워드</h2>
              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="service-tag">
                    #{tag}
                  </span>
                ))}
              </div>
              <p style={{ marginTop: "20px", fontSize: "13.5px", color: "var(--ink-muted)" }}>
                {SITE_CONTENT.legal.disclaimer}
              </p>
            </div>
          </div>

          <StickyConsultWidget
            title={`${service.tabLabel} 1분 진단`}
            clientType={clientType}
            service={service.serviceChip}
          />
        </div>
      </section>
    </>
  );
}
