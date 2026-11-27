import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export default function SelectedProjectsSection() {
  return (
    <section id="M5" data-header="light">
      <div className="title">
        <h3>{siteContent.selectedProjects.title}</h3>
        <p>{siteContent.selectedProjects.description}</p>
      </div>

      <ul className="project">
        {siteContent.selectedProjects.items.map((proj) => (
          <li key={proj.id}>
            <div className="desc">
              <div className="desc-title">
                <span>{proj.badge}</span>
                <h3>
                  <Link href={`/project/${proj.id}`}>{proj.title}</Link>
                </h3>
                <p>{proj.year}</p>
              </div>

              <div className="desc-p">
                <p>
                  {proj.descriptionLines.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < proj.descriptionLines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>

              <dl className="desc-info">
                <div>
                  <dt>Location</dt>
                  <dd>{proj.location}</dd>
                </div>
                <div>
                  <dt>Size</dt>
                  <dd>{proj.size}</dd>
                </div>
                <div>
                  <dt>Keyword</dt>
                  <dd>{proj.keyword}</dd>
                </div>
              </dl>
            </div>

            <div className="imgbox">
              <Link href={`/project/${proj.id}`}>
                <img src={proj.image} alt={proj.title} />
              </Link>
            </div>
          </li>
        ))}

        <div className="click-box">
          <Link href={siteContent.selectedProjects.moreHref}>
            {siteContent.selectedProjects.moreLabel}
          </Link>
        </div>
      </ul>
    </section>
  );
}
