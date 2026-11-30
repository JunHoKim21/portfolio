"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONTENT } from "@/data/siteContent";

export default function Header() {
  const pathname = usePathname();
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>("세무서비스");

  const activeMegaItem = SITE_CONTENT.navItems.find(
    (item) => item.label === openMega && item.megaSummary
  );

  const isNavActive = (href: string, label: string) => {
    if (label === "세무서비스") return pathname.startsWith("/services");
    if (label === "업종별 특화") return pathname.startsWith("/industries");
    if (label === "수임료·상담") return pathname.startsWith("/pricing") || pathname.startsWith("/consult");
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="site-header" onMouseLeave={() => setOpenMega(null)}>
        <div className="utility-bar">
          <div className="container utility-inner">
            <p className="utility-ticker">
              <span className="utility-dot" aria-hidden="true" />
              <span>{SITE_CONTENT.brand.utilityTicker}</span>
            </p>
            <div className="utility-links">
              <Link href="/insights#calendar">세무 캘린더</Link>
              <Link href="/insights#faq">자주 묻는 질문</Link>
              <a href={`tel:${SITE_CONTENT.brand.phone}`} className="utility-phone num-tabular">
                대표상담 {SITE_CONTENT.brand.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="nav-bar">
          <div className="container nav-inner">
            <Link href="/" className="brand-logo" aria-label={SITE_CONTENT.brand.nameKr}>
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 64 64" width="22" height="22" fill="none">
                  <rect x="6" y="6" width="52" height="52" stroke="#A8894D" strokeWidth="4" />
                  <path d="M18 22H46M18 32H38M18 42H46" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="square" />
                </svg>
              </span>
              <span className="brand-text">
                <span className="brand-en">{SITE_CONTENT.brand.nameEn}</span>
                <span className="brand-kr">{SITE_CONTENT.brand.nameKr}</span>
              </span>
            </Link>

            <nav aria-label="주 메뉴">
              <ul className="gnb-list">
                {SITE_CONTENT.navItems.map((item) => {
                  const active = openMega === item.label || isNavActive(item.href, item.label);
                  return (
                    <li
                      key={item.label}
                      className="gnb-item"
                      onMouseEnter={() => setOpenMega(item.megaSummary ? item.label : null)}
                    >
                      <Link
                        href={item.href}
                        className={`gnb-link${active ? " active" : ""}`}
                        onClick={() => setOpenMega(null)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="nav-cta-group">
              <Link href="/consult" className="nav-cta-btn">
                무료 절세진단
              </Link>
            </div>

            <div className="mobile-actions">
              <a href={`tel:${SITE_CONTENT.brand.phone}`} className="mobile-tel-btn">
                전화상담
              </a>
              <button
                type="button"
                className="mobile-menu-trigger"
                aria-label="전체 메뉴 열기"
                onClick={() => setDrawerOpen(true)}
              >
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6H21M3 12H21M3 18H21" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          {activeMegaItem?.megaSummary && (
            <div className="mega-panel" role="region" aria-label={`${activeMegaItem.label} 하위 메뉴`}>
              <div className="container mega-grid">
                <div className="mega-summary">
                  <p className="mega-kicker">{activeMegaItem.megaSummary.kicker}</p>
                  <h3>{activeMegaItem.megaSummary.title}</h3>
                  <p>{activeMegaItem.megaSummary.desc}</p>
                  <Link
                    href={activeMegaItem.megaSummary.ctaHref}
                    className="mega-cta"
                    onClick={() => setOpenMega(null)}
                  >
                    {activeMegaItem.megaSummary.ctaLabel} →
                  </Link>
                </div>

                <div className="mega-cols-wrap">
                  <div className="mega-cols">
                    {activeMegaItem.megaSummary.columns.map((col) => (
                      <div key={col.heading}>
                        <p className="mega-col-title">{col.heading}</p>
                        <div className="mega-col-list">
                          {col.items.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              className="mega-col-link"
                              onClick={() => setOpenMega(null)}
                            >
                              <strong>{sub.label}</strong>
                              <span>{sub.desc}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mega-banner">
                    <div>
                      <strong>{activeMegaItem.megaSummary.bannerTitle}</strong>
                      <p>{activeMegaItem.megaSummary.bannerDesc}</p>
                    </div>
                    <Link
                      href="/consult"
                      className="nav-cta-btn"
                      onClick={() => setOpenMega(null)}
                    >
                      진단 신청
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {drawerOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="모바일 전체 메뉴">
          <div className="mobile-drawer-top">
            <span className="brand-en" style={{ color: "#ffffff" }}>
              {SITE_CONTENT.brand.nameEn} · {SITE_CONTENT.brand.nameKr}
            </span>
            <button
              type="button"
              aria-label="전체 메뉴 닫기"
              onClick={() => setDrawerOpen(false)}
              style={{ color: "#ffffff", fontSize: "28px", lineHeight: 1 }}
            >
              ×
            </button>
          </div>

          <div className="mobile-drawer-list">
            {SITE_CONTENT.navItems.map((item) => {
              const hasSub = Boolean(item.megaSummary);
              const isOpen = openMobileGroup === item.label;
              return (
                <div key={item.label} className="mobile-drawer-row">
                  {hasSub ? (
                    <>
                      <button
                        type="button"
                        className="mobile-drawer-btn"
                        aria-expanded={isOpen}
                        onClick={() => setOpenMobileGroup(isOpen ? null : item.label)}
                      >
                        <span>{item.label}</span>
                        <span>{isOpen ? "−" : "+"}</span>
                      </button>
                      {isOpen && item.megaSummary && (
                        <div className="mobile-drawer-sub">
                          {item.megaSummary.columns.flatMap((c) => c.items).map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              onClick={() => setDrawerOpen(false)}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="mobile-drawer-btn"
                      onClick={() => setDrawerOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
            <div className="mobile-drawer-row">
              <Link
                href="/consult"
                className="mobile-drawer-btn"
                onClick={() => setDrawerOpen(false)}
              >
                맞춤 세무 상담 신청
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
