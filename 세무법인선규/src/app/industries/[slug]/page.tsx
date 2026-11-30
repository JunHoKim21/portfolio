import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";
import SubpageHero from "@/components/SubpageHero";
import StickyConsultWidget from "@/components/StickyConsultWidget";

const INDUSTRY_ITEMS = SITE_CONTENT.services.items.filter((i) => i.category === "업종특화");

const SLUG_TO_ID: Record<string, string> = {
  startup: "ind-startup",
  ecommerce: "ind-ecommerce",
  medical: "ind-medical",
  manufacturing: "ind-manufacturing",
};

const ID_TO_SLUG: Record<string, string> = {
  "ind-startup": "startup",
  "ind-ecommerce": "ecommerce",
  "ind-medical": "medical",
  "ind-manufacturing": "manufacturing",
};

export function generateStaticParams() {
  return Object.keys(SLUG_TO_ID).map((slug) => ({ slug }));
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const targetId = SLUG_TO_ID[slug];
  const industry = INDUSTRY_ITEMS.find((i) => i.id === targetId);
  if (!industry) notFound();

  return (
    <>
      <SubpageHero
        kicker="INDUSTRY SPECIALIZATION"
        title={industry.title}
        description={industry.summary}
        crumbs={[
          { label: "업종별 특화", href: "/industries/startup" },
          { label: industry.tabLabel },
        ]}
        bgImage={industry.image}
      />

      <nav className="subnav-strip" aria-label="업종별 특화 하위 메뉴">
        <div className="container subnav-links">
          {INDUSTRY_ITEMS.map((item) => {
            const itemSlug = ID_TO_SLUG[item.id] ?? "startup";
            return (
              <Link
                key={item.id}
                href={`/industries/${itemSlug}`}
                className={`subnav-link${item.id === industry.id ? " active" : ""}`}
              >
                {item.tabLabel}
              </Link>
            );
          })}
        </div>
      </nav>

      <section className="section-pad section-white">
        <div className="container detail-layout">
          <div>
            <div className="detail-main-img">
              <img src={industry.image} alt={industry.title} />
            </div>

            <div className="detail-block">
              <h2>업종 주요 세무 이슈 및 선규의 솔루션</h2>
              <p>{industry.summary}</p>
              <ul className="service-bullets" style={{ marginTop: "20px" }}>
                {industry.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="detail-block">
              <h2>중점 관리 항목</h2>
              <div className="service-tags">
                {industry.tags.map((tag) => (
                  <span key={tag} className="service-tag">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <StickyConsultWidget
            title={`${industry.tabLabel} 전담 진단`}
            clientType={slug === "ecommerce" ? "개인사업자" : "법인사업자"}
            service={industry.serviceChip}
          />
        </div>
      </section>
    </>
  );
}
