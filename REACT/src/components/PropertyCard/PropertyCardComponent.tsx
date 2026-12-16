import type { Property } from '../../data/serraContent';
import type { PointerEvent as ReactPointerEvent } from 'react';
import './style.css';

type PropertyCardProps = {
  property: Property;
};

export function PropertyCardComponent({ property }: PropertyCardProps) {
  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const { clientX, clientY, currentTarget } = event;
    currentTarget.style.setProperty('--x', clientX.toFixed(2));
    currentTarget.style.setProperty('--y', clientY.toFixed(2));

    if (event.pointerType === 'touch') return;

    const bounds = currentTarget.getBoundingClientRect();
    const pointerX = (clientX - bounds.left) / bounds.width;
    const pointerY = (clientY - bounds.top) / bounds.height;
    const xRotation = (pointerY - 0.5) * -30;
    const yRotation = (pointerX - 0.5) * 30;

    currentTarget.style.transform = `perspective(1200px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.dataset.hovered = 'true';
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.style.transform =
      'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    delete event.currentTarget.dataset.hovered;
  };

  return (
    <article
      className="card"
      data-glow
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {property.image ? (
        <img src={property.image} alt={property.title} loading="lazy" />
      ) : (
        <div className="cardPlaceholder" aria-label={property.title} />
      )}
      <div className="cardBody">
        <div className="tag">{property.tag}</div>
        <h3>{property.title}</h3>
        <p>{property.text}</p>
        <div className="meta">
          <span>{property.meta}</span>
          <strong>{property.value}</strong>
        </div>
      </div>
    </article>
  );
}
