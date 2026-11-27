import { siteContent } from "@/data/siteContent";

export default function StyleCardsSection() {
  return (
    <section id="M3" data-header="light">
      <ul>
        {siteContent.styleSection.cards.map((card) => (
          <li key={card.id}>
            <div className="imgbox">
              <img src={card.image} alt={card.alt} />
            </div>
            <p>{card.label}</p>
          </li>
        ))}
      </ul>

      <div className="sec-title">
        <h3>{siteContent.styleSection.title}</h3>
        <p>
          {siteContent.styleSection.descriptionLines.map((line, index) => (
            <span key={line}>
              {line}
              {index < siteContent.styleSection.descriptionLines.length - 1 && (
                <br />
              )}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
