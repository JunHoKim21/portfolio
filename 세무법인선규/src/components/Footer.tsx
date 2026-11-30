import Link from "next/link";
import { SITE_CONTENT } from "@/data/siteContent";

interface FooterProps {
  onOpenPrivacy: () => void;
}

export default function Footer({ onOpenPrivacy }: FooterProps) {
  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <p className="footer-brand">
                {SITE_CONTENT.brand.nameKr} ({SITE_CONTENT.brand.nameEnFull})
              </p>
              <p className="footer-meta">
                대표 세무사: {SITE_CONTENT.brand.ceo} | 사업자등록번호:{" "}
                <span className="num-tabular">{SITE_CONTENT.brand.bizNo}</span>
                <br />
                본점 주소: {SITE_CONTENT.brand.address} ({SITE_CONTENT.brand.transit})
                <br />
                대표전화: <span className="num-tabular">{SITE_CONTENT.brand.phone}</span> | 팩스:{" "}
                <span className="num-tabular">{SITE_CONTENT.brand.fax}</span> | 이메일:{" "}
                {SITE_CONTENT.brand.email}
                <br />
                업무시간: {SITE_CONTENT.brand.hoursWeekday} · {SITE_CONTENT.brand.hoursPeak}
              </p>
            </div>

            <div className="footer-links">
              <button type="button" onClick={onOpenPrivacy}>
                개인정보처리방침
              </button>
              <Link href="/firm">법인소개</Link>
              <Link href="/pricing">수임료 기준표</Link>
              <Link href="/insights#faq">FAQ</Link>
              <Link href="/consult">상담 신청</Link>
            </div>
          </div>

          <div className="footer-notices">
            <p>{SITE_CONTENT.legal.disclaimer}</p>
            <p>{SITE_CONTENT.legal.virtualNotice}</p>
            <p className="num-tabular">© 2026 SEONGYU Tax Partners. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      <div className="mobile-sticky-cta">
        <Link href="/consult">사업자 맞춤 세무 상담 신청하기</Link>
      </div>
    </>
  );
}
