"use client";

import Link from "next/link";
import { VERNOA_CONTENT } from "@/data/siteContent";

interface FloatingActionsProps {
  onOpenLocation: () => void;
}

export default function FloatingActions({ onOpenLocation }: FloatingActionsProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* PC Right Minimal 4 Floating Circles (>= 1280px) */}
      <aside className="vn-pc-float" aria-label="빠른 메뉴">
        <Link href="/reservation" className="is-primary" title="진료예약">
          <span>예약</span>
        </Link>
        <a href={`tel:${VERNOA_CONTENT.brand.phone}`} title="대표전화">
          <span>전화</span>
        </a>
        <button type="button" onClick={onOpenLocation} title="오시는 길">
          <span>위치</span>
        </button>
        <button type="button" onClick={scrollToTop} title="맨 위로">
          <span>TOP</span>
        </button>
      </aside>

      {/* Mobile Bottom Fixed 4-Button Action Bar (< 1024px) */}
      <nav className="vn-mo-bar" aria-label="모바일 하단 빠른 메뉴">
        <a href={`tel:${VERNOA_CONTENT.brand.phone}`}>전화문의</a>
        <Link href="/guide">진료안내</Link>
        <Link href="/reservation" className="is-accent">
          진료예약
        </Link>
        <button type="button" onClick={onOpenLocation}>
          오시는길
        </button>
      </nav>
    </>
  );
}
