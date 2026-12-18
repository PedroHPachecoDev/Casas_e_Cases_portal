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
        <Link
          key={currentItem.slug}
          className="localLifeFeature"
          to={`${basePath}/vida-local/${currentItem.slug}`}
        >
          <img
            src={currentItem.image}
            alt={currentItem.title}
            loading="eager"
          />
          <div className="localLifeFeatureBody">
            <div className="tag">{currentItem.tag}</div>
            <h3>{currentItem.title}</h3>
            <p>{currentItem.text}</p>
          </div>
        </Link>

        <div className="localLifeControls">
          <button type="button" className="carouselArrow" onClick={showPrevious} aria-label="Imagem anterior">
            &#10094;
          </button>
          <span
            className="localLifeCounter"
            aria-label={`Imagem ${activeIndex + 1} de ${items.length}`}
          >
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <button type="button" className="carouselArrow" onClick={showNext} aria-label="Próxima imagem">
            &#10095;
          </button>
        </div>
      </div>
    </section>
  );
}
