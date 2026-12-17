import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { LocalLifeItem } from '../../data/serraContent';
import './style.css';

type LocalLifeSectionProps = {
  items: LocalLifeItem[];
  basePath: string;
  content: {
    kicker: string;
  };
};

export function LocalLifeSectionComponent({ items, basePath, content }: LocalLifeSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentItem = items[activeIndex];

  const showPrevious = () =>
    setActiveIndex((current) => (current - 1 + items.length) % items.length);

  const showNext = () =>
    setActiveIndex((current) => (current + 1) % items.length);

  return (
    <section className="localLifeSection" id="vida-local">
      <div className="sectionHead">
        <div>
          <div className="kicker">{content.kicker}</div>
        </div>
      </div>

      <div className="localLifeCarousel">
        <button type="button" className="carouselArrow" onClick={showPrevious} aria-label="Imagem anterior">
          &#10094;
        </button>

        <Link className="localLifeFeature" to={`${basePath}/vida-local/${currentItem.slug}`}>
          <img
            key={currentItem.image}
            src={currentItem.image}
            alt={currentItem.title}
            loading="lazy"
          />
          <div className="localLifeFeatureBody" key={currentItem.image}>
            <div className="tag">{currentItem.tag}</div>
            <h3>{currentItem.title}</h3>
            <p>{currentItem.text}</p>
          </div>
        </Link>

        <button type="button" className="carouselArrow" onClick={showNext} aria-label="Próxima imagem">
          &#10095;
        </button>
      </div>
    </section>
  );
}
