interface SubPageHeroProps {
  kicker: string;
  title: string;
  desc: string;
  bgImage: string;
}

export default function SubPageHero({
  kicker,
  title,
  desc,
  bgImage,
}: SubPageHeroProps) {
  return (
    <section className="vn-subhero">
      <div className="vn-subhero-bg" aria-hidden="true">
        <img src={bgImage} alt="" />
      </div>
      <div className="vn-container vn-subhero-inner">
        <span className="vn-kicker">{kicker}</span>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
    </section>
  );
}
