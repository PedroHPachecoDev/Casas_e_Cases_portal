import { PropertySectionComponent } from '../../components/PropertySection/PropertySectionComponent';
import { FeatureSectionComponent } from '../../components/FeatureSection/FeatureSectionComponent';
import { LocalLifeSectionComponent } from '../../components/LocalLifeSection/LocalLifeSectionComponent';
import { LocalLifeDetailComponent } from '../../components/LocalLifeDetail/LocalLifeDetailComponent';
import { LotsSectionComponent } from '../../components/LotsSection/LotsSectionComponent';
import { CtaSectionComponent } from '../../components/CtaSection/CtaSectionComponent';
import { FooterComponent } from '../../components/Footer/FooterComponent';
import {
  authorialProperties,
  localLife,
  serraPageCopy,
} from '../../data/serraContent';
import { useImoveis } from '../../api/imoveisApi';
import './style.css';

type SerraPageProps = {
  detail?: boolean;
};

export function SerraPage({ detail = false }: SerraPageProps) {
  const copy = serraPageCopy;
  const { imoveis, loading, error } = useImoveis('Rancho Queimado');

  return (
    <div className="serraPage">
      {detail ? (
        <LocalLifeDetailComponent
          items={localLife}
          homePath="/serra"
          content={copy.detail}
        />
      ) : (
        <main className="locationPageMain">
          <LocalLifeSectionComponent
            items={localLife}
            basePath="/serra"
            content={copy.localLife}
          />

          <PropertySectionComponent
            id="propriedades"
            kicker={copy.properties.kicker}
            title={copy.properties.title}
            description={copy.properties.description}
            items={imoveis}
            loading={loading} 
            error={error}
          />

          <PropertySectionComponent
            id="autorais"
            kicker={copy.authorial.kicker}
            title={copy.authorial.title}
            description={copy.authorial.description}
            items={authorialProperties}
          />

          <PropertySectionComponent
            id="lotes-destaque"
            kicker={copy.lots.cards.kicker}
            title={copy.lots.cards.title}
            description={copy.lots.cards.description}
            items={copy.lots.cards.items}
          />

          <FeatureSectionComponent content={copy.feature} />

          <LotsSectionComponent content={copy.lots} />
        </main>
      )}

      <CtaSectionComponent content={copy.cta} />
      <FooterComponent blueTheme={false} content={copy.footer} />
    </div>
  );
}
