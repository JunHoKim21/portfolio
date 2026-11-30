import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONTENT } from "@/data/siteContent";
import SubpageHero from "@/components/SubpageHero";

export const metadata: Metadata = {
  title: "투명 수임료 기준표 | 세무법인 선규",
  description: "개인사업자·법인사업자 매출 구간별 월 세무기장료 및 상속·증여·양도세, 경정청구 기준 보수 안내.",
};

export default function PricingPage() {
  return (
    <>
      <SubpageHero
        kicker="TRANSPARENT FEE GUIDE"
        title="투명 수임료 기준표"
        description="지금 내고 있는 세금과 기장료, 적정한지 무료로 점검해 드립니다. 매출 구간과 업무 범위에 따른 명확한 기준 보수를 안내합니다."
        crumbs={[{ label: "수임료·상담" }]}
        bgImage="/media/tax-office-01.png"
      />

      <section className="section-pad section-white">
        <div className="container">
          <div className="pricing-stack" style={{ marginTop: 0 }}>
            <div className="pricing-block">
              <h3>A. 월 세무기장 수임료 기준</h3>
              <div className="table-scroll">
                <table className="fee-table">
                  <thead>
                    <tr>
                      <th>구분</th>
                      <th>연 매출 구간</th>
                      <th>월 기장료 (VAT 별도)</th>
                      <th>주요 포함 서비스</th>
                      <th>상담 연결</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SITE_CONTENT.pricing.bookkeepingRows.map((row) => {
                      const query = new URLSearchParams({
                        type: row.clientTypeValue,
                        service: row.defaultService,
                      }).toString();
                      return (
                        <tr key={`${row.category}-${row.revenue}`}>
                          <td><strong>{row.category}</strong></td>
                          <td className="num-tabular">{row.revenue}</td>
                          <td className="fee-price">{row.fee}</td>
                          <td>{row.includes}</td>
                          <td>
                            <Link href={`/consult?${query}`} className="fee-action-btn">
                              견적 문의
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pricing-block">
              <h3>B. 재산제세 · 경정청구 컨설팅 기준</h3>
              <div className="table-scroll">
                <table className="fee-table">
                  <thead>
                    <tr>
                      <th>업무 구분</th>
                      <th>기준 보수</th>
                      <th>비고</th>
                      <th>상담 연결</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SITE_CONTENT.pricing.wealthRows.map((row) => {
                      const query = new URLSearchParams({
                        type: row.defaultService === "상속·증여·양도" ? "개인(상속·증여·양도)" : "법인사업자",
                        service: row.defaultService,
                      }).toString();
                      return (
                        <tr key={row.task}>
                          <td><strong>{row.task}</strong></td>
                          <td className="fee-price">{row.fee}</td>
                          <td>{row.note}</td>
                          <td>
                            <Link href={`/consult?${query}`} className="fee-action-btn">
                              상담 신청
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="pricing-note">* {SITE_CONTENT.pricing.note}</p>
            </div>
          </div>

          <div className="cta-banner" style={{ marginTop: "56px" }}>
            <div className="cta-banner-bg" aria-hidden="true">
              <img src="/media/tax-lobby-01.png" alt="" />
            </div>
            <div>
              <h2>우리 회사에 딱 맞는 예상 기장료와 절세 여지를 확인해 보세요.</h2>
              <p>사업자 유형과 매출 구간만 선택하시면 파트너 세무사가 맞춤 견적과 점검 항목을 안내합니다.</p>
            </div>
            <div className="cta-banner-actions">
              <Link href="/consult" className="btn-primary">
                무료 절세진단 · 견적 신청 →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
