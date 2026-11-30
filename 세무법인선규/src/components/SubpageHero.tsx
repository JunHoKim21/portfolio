import Link from "next/link";

interface SubpageHeroProps {
  kicker: string;
  title: string;
  description: string;
  crumbs: { label: string; href?: string }[];
  bgImage?: string;
}

export default function SubpageHero({
  kicker,
  title,
  description,
  crumbs,
  bgImage = "/media/tax-lobby-01.png",
}: SubpageHeroProps) {
  return (
    <section className="subpage-hero">
      <div className="subpage-hero-bg" aria-hidden="true">
        <img src={bgImage} alt="" />
      </div>
      <div className="container">
        <nav className="breadcrumb" aria-label="현재 위치">
          <Link href="/">홈</Link>
          {crumbs.map((c) => (
            <span key={c.label} style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              <span aria-hidden="true">/</span>
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
            </span>
          ))}
        </nav>
        <p className="subpage-kicker">{kicker}</p>
        <h1 className="subpage-title">{title}</h1>
        <p className="subpage-desc">{description}</p>
      </div>
    </section>
  );
}
