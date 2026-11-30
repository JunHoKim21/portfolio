import Link from "next/link";

const PORTAL_ITEMS = [
  {
    title: "커스텀 리프팅",
    eng: "Custom Lifting Clinic",
    href: "/clinic/lifting",
  },
  {
    title: "온라인 진료예약",
    eng: "Private 1:1 Reservation",
    href: "/reservation",
  },
  {
    title: "저자극 색소·재생",
    eng: "Pigment & Booster Clinic",
    href: "/clinic/pigment",
  },
];

export default function TriplePortalSection() {
  return (
    <section className="vn-triple-portal" aria-label="주요 페이지 바로가기">
      <div className="vn-triple-bg" aria-hidden="true">
        <img src="/media/derm-space-03.png" alt="" />
      </div>

      <div className="vn-triple-grid">
        {PORTAL_ITEMS.map((item) => (
          <Link key={item.href} href={item.href} className="vn-triple-col">
            <div>
              <strong>{item.title}</strong>
              <span>{item.eng}</span>
            </div>
            <div className="vn-triple-arrow" aria-hidden="true">
              →
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
