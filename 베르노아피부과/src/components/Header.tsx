"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { VERNOA_CONTENT } from "@/data/siteContent";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [clinicHover, setClinicHover] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setClinicHover(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const navLeft = [
    { id: "brand", label: "브랜드", href: "/brand" },
    { id: "clinic", label: "진료클리닉", href: "/clinic/lifting" },
    { id: "doctors", label: "의료진", href: "/doctors" },
  ];
  const navRight = [
    { id: "guide", label: "진료안내", href: "/guide" },
    { id: "reservation", label: "예약·상담", href: "/reservation" },
  ];

  const isActive = (id: string, href: string) => {
    if (id === "clinic") return pathname.startsWith("/clinic");
    return pathname === href;
  };

  return (
    <>
      <header
        className={`vn-header ${!isHome ? "is-solid" : ""} ${
          scrolled || clinicHover ? "is-scrolled" : ""
        }`}
        onMouseLeave={() => setClinicHover(false)}
      >
        <div className="vn-header-inner">
          <nav className="vn-nav-left" aria-label="좌측 주 메뉴">
            {navLeft.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`vn-nav-link ${isActive(item.id, item.href) ? "is-active" : ""}`}
                onMouseEnter={() => setClinicHover(item.id === "clinic")}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/" className="vn-logo" aria-label="베르노아 피부과의원 홈">
            <span className="vn-logo-main">{VERNOA_CONTENT.brand.nameEn}</span>
            <span className="vn-logo-sub">DERMATOLOGY</span>
          </Link>

          <div className="vn-nav-right">
            {navRight.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`vn-nav-link ${isActive(item.id, item.href) ? "is-active" : ""}`}
                onMouseEnter={() => setClinicHover(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/reservation" className="vn-mo-cta">
              예약
            </Link>
            <button
              type="button"
              className="vn-menu-btn"
              aria-label="전체 메뉴 열기"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {clinicHover && (
          <div
            className="vn-clinic-dropdown"
            onMouseEnter={() => setClinicHover(true)}
            onMouseLeave={() => setClinicHover(false)}
          >
            <div className="vn-clinic-dd-inner">
              <div>
                <span className="vn-kicker">SKIN CONCERNS</span>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--ink-muted)",
                    marginTop: "8px",
                    lineHeight: 1.6,
                  }}
                >
                  고민별 태그를 선택하면 해당 클리닉 상세 페이지로 이동합니다.
                </p>
                <div className="vn-dd-tags">
                  {VERNOA_CONTENT.concerns.map((c) => (
                    <Link
                      key={c.id}
                      href={`/clinic/${c.clinicId}`}
                      className="vn-dd-tag"
                      onClick={() => setClinicHover(false)}
                    >
                      {c.tag}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="vn-dd-cards">
                {VERNOA_CONTENT.clinics.map((clinic) => (
                  <Link
                    key={clinic.id}
                    href={`/clinic/${clinic.id}`}
                    className="vn-dd-card"
                    onClick={() => setClinicHover(false)}
                  >
                    <div className="vn-dd-thumb">
                      <img src={clinic.image} alt={clinic.title} />
                    </div>
                    <strong>
                      {clinic.num}. {clinic.title}
                    </strong>
                    <span>{clinic.shortDesc}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {menuOpen && (
        <div className="vn-fullmenu" role="dialog" aria-modal="true" aria-label="전체 메뉴">
          <button
            type="button"
            className="vn-fullmenu-close"
            aria-label="전체 메뉴 닫기"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>

          <div className="vn-fullmenu-grid">
            <div className="vn-fullmenu-cols">
              <div className="vn-fm-group">
                <h3>BRAND</h3>
                <strong>브랜드</strong>
                <ul>
                  <li>
                    <Link href="/brand" onClick={() => setMenuOpen(false)}>
                      베르노아 철학 · 1인 프라이빗 공간
                    </Link>
                  </li>
                  <li>
                    <Link href="/brand#verified-devices" onClick={() => setMenuOpen(false)}>
                      보유 정품 장비
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="vn-fm-group">
                <h3>CLINICS</h3>
                <strong>진료클리닉</strong>
                <ul>
                  {VERNOA_CONTENT.clinics.map((c) => (
                    <li key={c.id}>
                      <Link href={`/clinic/${c.id}`} onClick={() => setMenuOpen(false)}>
                        {c.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="vn-fm-group">
                <h3>DOCTORS</h3>
                <strong>의료진</strong>
                <ul>
                  <li>
                    <Link href="/doctors" onClick={() => setMenuOpen(false)}>
                      피부과 전문의 2인 소개
                    </Link>
                  </li>
                  <li>
                    <Link href="/guide#journal" onClick={() => setMenuOpen(false)}>
                      전문의 피부 칼럼
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="vn-fm-group">
                <h3>GUIDE &amp; RESERVATION</h3>
                <strong>진료안내 · 예약</strong>
                <ul>
                  <li>
                    <Link href="/guide" onClick={() => setMenuOpen(false)}>
                      진료시간 · 오시는 길 · FAQ
                    </Link>
                  </li>
                  <li>
                    <Link href="/guide#nonbenefit" onClick={() => setMenuOpen(false)}>
                      비급여 진료비용 안내
                    </Link>
                  </li>
                  <li>
                    <Link href="/reservation" onClick={() => setMenuOpen(false)}>
                      온라인 진료 예약
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="vn-fm-preview">
              <img src="/media/derm-space-01.png" alt="베르노아 1인 프라이빗 룸" />
              <span className="vn-kicker">PRIVATE DERMATOLOGY</span>
              <p style={{ marginTop: "12px" }}>
                {VERNOA_CONTENT.brand.address}
                <br />
                대표전화 {VERNOA_CONTENT.brand.phone} · 화·목 야간 20:30까지
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
