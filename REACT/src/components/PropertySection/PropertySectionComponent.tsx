import type { Property } from '../../data/serraContent';
import { SectionHeadingComponent } from '../SectionHeading/SectionHeadingComponent';
import { PropertyCardComponent } from '../PropertyCard/PropertyCardComponent';
import './style.css';

type PropertySectionProps = {
  id: string;
  kicker: string;
  title: string;
  description: string;
  items: Property[];
  loading?: boolean;
  error?: string | null;
};

export function PropertySectionComponent({
  id,
  kicker,
  title,
  description,
  items,
  loading = false,
  error = null,
}: PropertySectionProps) {
  return (
    <section className="contentSection" id={id}>
      <SectionHeadingComponent kicker={kicker} title={title}>
        {description}
      </SectionHeadingComponent>
      {loading ? (
        <p>Carregando imóveis...</p>
      ) : error && items.length === 0 ? (
        <p>{error}</p>
      ) : (
        <div className="cards">
          {items.map((property) => (
            <PropertyCardComponent key={property.id ?? property.title} property={property} />
          ))}
        </div>
      )}
    </section>
  );
}
