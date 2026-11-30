import Link from "next/link";
import { SITE_CONTENT } from "@/data/siteContent";

interface StickyConsultWidgetProps {
  title?: string;
  clientType?: string;
  service?: string;
}

export default function StickyConsultWidget({
  title = "1분 절세 진단 요청",
  clientType = "법인사업자",
  service = "월 세무기장",
}: StickyConsultWidgetProps) {
  const query = new URLSearchParams({ type: clientType, service }).toString();

  return (
    <aside className="sticky-widget" aria-label={title}>
      <p className="sticky-widget-kicker">PARTNER DIRECT ADVISORY</p>
      <h3>{title}</h3>
      <p>
        사업자 유형과 최근 매출 구간만 선택하시면 전담 파트너 세무사가 영업시간 기준 3시간 이내에 회신합니다.
      </p>
      <ul className="sticky-widget-list">
        <li>• 파트너 세무사 직접 1:1 검토</li>
        <li>• 기존 기장료·누락 공제 무료 진단</li>
        <li>• 전국 비대면(화상·전화) 자문 가능</li>
      </ul>
      <Link href={`/consult?${query}`} className="sticky-widget-cta">
        맞춤 상담 신청하기 →
      </Link>
      <a href={`tel:${SITE_CONTENT.brand.phone}`} className="sticky-widget-tel num-tabular">
        대표전화 {SITE_CONTENT.brand.phone}
      </a>
    </aside>
  );
}
