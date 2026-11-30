"use client";

import { useState } from "react";
import Link from "next/link";
import { siteContent } from "@/data/siteContent";
import PrivacyModal from "./PrivacyModal";

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer className="site-footer">
        <div className="container-wide">
          <div className="footer-grid">
            <div>
              <div className="footer-brand-mark">{siteContent.brand.en}</div>
              <p className="footer-slogan">{siteContent.brand.sloganKo}</p>
              <p className="footer-disclaimer">{siteContent.brand.disclaimer}</p>
            </div>

            <div className="footer-info-list">
              <p>
                <strong>상호명</strong>
                {siteContent.brand.corpName}
              </p>
              <p>
                <strong>대표자</strong>
                {siteContent.brand.ceo}
              </p>
              <p>
                <strong>사업자번호</strong>
                {siteContent.brand.bizNumber}
              </p>
              <p>
                <strong>면허번호</strong>
                {siteContent.brand.license}
              </p>
              <p>
                <strong>쇼룸 주소</strong>
                {siteContent.brand.address}
              </p>
              <p>
                <strong>대표전화</strong>
                {siteContent.brand.phone} · <strong>이메일</strong>
                {siteContent.brand.email}
              </p>
            </div>

            <div className="footer-nav-col">
              {siteContent.navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.num}. {item.en} ({item.ko})
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Studio TERON Inc. All rights reserved. (Virtual Portfolio Brand)</span>
            <button
              type="button"
              className="footer-policy-btn"
              onClick={() => setPrivacyOpen(true)}
            >
              개인정보 수집·이용 안내
            </button>
          </div>
        </div>
      </footer>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
