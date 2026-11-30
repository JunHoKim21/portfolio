import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export default function ProcessSection() {
  return (
    <section className="process-section section-pad">
      <div className="container-wide">
        <div className="section-header-row">
          <div className="section-title-group">
            <span className="en-kicker">6-STEP STANDARD PROCESS</span>
            <h2 className="section-h2">도면과 현장의 오차를 없애는 6단계 표준 공정</h2>
          </div>
          <Link href="/process" className="btn-outline">
            공정 · 견적 기준 상세 →
          </Link>
        </div>

        <div className="process-grid">
          {siteContent.processSteps.map((item) => (
            <article key={item.step} className="process-cell">
              <div className="process-cell-head">
                <span className="process-step-num">STEP {item.step}</span>
                <span className="process-duration">{item.duration}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div className="process-deliverables">{item.deliverables}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
