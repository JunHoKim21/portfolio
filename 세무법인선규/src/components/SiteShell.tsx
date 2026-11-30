"use client";

import { useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";
import Header from "./Header";
import Footer from "./Footer";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="site-shell">
      <Header />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      {privacyOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="개인정보 수집 및 이용 동의"
          onClick={() => setPrivacyOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>[필수] 개인정보 수집·이용 동의</h3>
            <p>{SITE_CONTENT.consultForm.privacyItems}</p>
            <p>{SITE_CONTENT.consultForm.privacyPurpose}</p>
            <p>{SITE_CONTENT.consultForm.privacyRetention}</p>
            <button
              type="button"
              className="modal-close"
              onClick={() => setPrivacyOpen(false)}
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
