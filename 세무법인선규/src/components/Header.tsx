"use client";

import { useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";

interface HeaderProps {
  onSelectServiceTab: (tabIndex: number) => void;
}

export default function Header({ onSelectServiceTab }: HeaderProps) {
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>("세무서비스");

  const activeMegaItem = SITE_CONTENT.navItems.find(
    (item) => item.label === openMega && item.megaSummary
  );

  return (
    <>
      <header
        className="site-header"
        onMouseLeave={() => setOpenMega(null)}
      >
        <div className="utility-bar">
          <div className="container utility-inner">
            <p className="utility-ticker">
              <span className="utility-dot" aria-hidden="true" />
              <span>{SITE_CONTENT.brand.utilityTicker}</span>
            </p>
            <div className="utility-links">
              <a href="#insights">세무 캘린더</a>
              <a href="#faq">자주 묻는 질문</a>
              <a href={`tel:${SITE_CONTENT.brand.phone}`} className="utility-phone num-tabular">
                대표상담 {SITE_CONTENT.brand.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="nav-bar">
          <div className="container nav-inner">
            <a href="#top" className="brand-logo" aria-label={SITE_CONTENT.brand.nameKr}>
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
            </a>

            <nav aria-label="주 메뉴">
              <ul className="gnb-list">
                {SITE_CONTENT.navItems.map((item) => (
                  <li
                    key={item.label}
                    className="gnb-item"
                    onMouseEnter={() => setOpenMega(item.megaSummary ? item.label : null)}
                  >
                    <a
                      href={item.href}
                      className={`gnb-link${openMega === item.label ? " active" : ""}`}
                      onClick={() => setOpenMega(null)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="nav-cta-group">
              <a href="#consult" className="nav-cta-btn">
                무료 절세진단
              </a>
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
                  <a
                    href={activeMegaItem.megaSummary.ctaHref}
                    className="mega-cta"
                    onClick={() => setOpenMega(null)}
                  >
                    {activeMegaItem.megaSummary.ctaLabel} →
                  </a>
                </div>

                <div className="mega-cols-wrap">
                  <div className="mega-cols">
                    {activeMegaItem.megaSummary.columns.map((col) => (
                      <div key={col.heading}>
                        <p className="mega-col-title">{col.heading}</p>
                        <div className="mega-col-list">
                          {col.items.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              className="mega-col-link"
                              onClick={() => {
                                if (typeof sub.tabIndex === "number") {
                                  onSelectServiceTab(sub.tabIndex);
                                }
                                setOpenMega(null);
                              }}
                            >
                              <strong>{sub.label}</strong>
                              <span>{sub.desc}</span>
                            </a>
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
                    <a
                      href="#consult"
                      className="nav-cta-btn"
                      onClick={() => setOpenMega(null)}
                    >
                      진단 신청
                    </a>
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
                            <a
                              key={sub.label}
                              href={sub.href}
                              onClick={() => {
                                if (typeof sub.tabIndex === "number") {
                                  onSelectServiceTab(sub.tabIndex);
                                }
                                setDrawerOpen(false);
                              }}
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className="mobile-drawer-btn"
                      onClick={() => setDrawerOpen(false)}
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
