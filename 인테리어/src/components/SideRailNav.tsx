"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteContent } from "@/data/siteContent";

export default function SideRailNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setShowFloating(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* PC Fixed Left Vertical Rail (>= 1024px) */}
      <aside className="teron-rail" aria-label="스튜디오 테르온 좌측 네비게이션">
        <div className="rail-top">
          <Link href="/" className="rail-logo" aria-label="스튜디오 테르온 홈">
            <span className="rail-logo-mark">{siteContent.brand.shortMark}</span>
            <span className="rail-logo-sub">{siteContent.brand.ko}</span>
          </Link>
          <div className="rail-divider" aria-hidden="true" />
        </div>

        <nav className="rail-nav" aria-label="주요 메뉴">
          {siteContent.navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rail-link${isActive ? " is-active" : ""}`}
              >
                <span className="rail-link-num">{item.num}</span>
                <span className="rail-link-text">
                  <span className="rail-link-en">{item.en}</span>
                  <span className="rail-link-ko">{item.ko}</span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="rail-bottom">
          <Link href="/inquiry" className="rail-cta">
            <span>PROJECT INQUIRY</span>
            <span aria-hidden="true">→</span>
          </Link>
          <div className="rail-meta">
            <div className="rail-socials">
              <Link href="/about#showroom">SHOWROOM</Link>
              <Link href="/journal#faq">FAQ</Link>
            </div>
            <p>© 2026 Studio TERON</p>
          </div>
        </div>
      </aside>

      {/* Mobile Floating Top Bar (< 1024px) */}
      <header className="mobile-top-bar">
        <Link href="/" className="mobile-brand-pill">
          {siteContent.brand.shortMark}
        </Link>
        <div className="mobile-capsule-group">
          <button
            type="button"
            className="mobile-capsule-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-fullscreen-menu"
            onClick={() => setMobileOpen(true)}
          >
            MENU
          </button>
          <span className="mobile-capsule-divider" aria-hidden="true" />
          <Link href="/inquiry" className="mobile-capsule-btn">
            견적
          </Link>
        </div>
      </header>

      {/* Mobile Fullscreen Charcoal Overlay Menu */}
      {mobileOpen && (
        <div
          id="mobile-fullscreen-menu"
          className="mobile-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="전체 메뉴"
        >
          <div className="mobile-overlay-head">
            <Link
              href="/"
              className="rail-logo-mark"
              style={{ color: "#F7F6F2", fontSize: 16 }}
              onClick={() => setMobileOpen(false)}
            >
              {siteContent.brand.shortMark}
            </Link>
            <button
              type="button"
              className="mobile-capsule-btn"
              onClick={() => setMobileOpen(false)}
            >
              CLOSE ✕
            </button>
          </div>

          <nav className="mobile-overlay-nav" aria-label="모바일 전체 메뉴">
            {siteContent.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-overlay-link"
                onClick={() => setMobileOpen(false)}
              >
                <span className="mobile-overlay-num">{item.num}</span>
                <span className="mobile-overlay-en">{item.en}</span>
                <span className="mobile-overlay-ko">{item.ko}</span>
              </Link>
            ))}
          </nav>

          <div style={{ fontSize: 12, color: "rgba(247,246,242,0.6)" }}>
            <p>{siteContent.brand.address}</p>
            <p style={{ marginTop: 4 }}>{siteContent.brand.email}</p>
          </div>
        </div>
      )}

      {/* Minimal Single Floating Inquiry Button (shown after scrolling past hero, hidden on /inquiry) */}
      {pathname !== "/inquiry" && showFloating && (
        <Link href="/inquiry" className="floating-inquiry" aria-label="프로젝트 견적 문의">
          <span className="floating-inquiry-dot" aria-hidden="true" />
          <span>견적 문의</span>
        </Link>
      )}
    </>
  );
}
