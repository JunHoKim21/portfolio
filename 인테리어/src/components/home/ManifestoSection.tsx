import { siteContent } from "@/data/siteContent";

export default function ManifestoSection() {
  const { manifesto } = siteContent;

  return (
    <section className="manifesto-section section-pad">
      <div className="container-wide">
        <div className="manifesto-grid">
          <div className="manifesto-left">
            <span className="en-kicker">{manifesto.label}</span>
            <span style={{ fontSize: 12, color: "var(--ink-muted)", letterSpacing: "0.08em" }}>
              {manifesto.enKicker}
            </span>
          </div>
          <p className="manifesto-headline">{manifesto.headline}</p>
        </div>

        <div className="metrics-strip">
          {manifesto.metrics.map((metric) => (
            <div key={metric.label} className="metric-item">
              <span className="metric-value">{metric.value}</span>
              <span className="metric-label">{metric.label}</span>
              <span className="metric-sub">{metric.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
