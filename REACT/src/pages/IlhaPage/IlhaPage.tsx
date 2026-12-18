import { HeroComponent } from '../../components/Hero/HeroComponent';
import { PropertySectionComponent } from '../../components/PropertySection/PropertySectionComponent';
import { FeatureSectionComponent } from '../../components/FeatureSection/FeatureSectionComponent';
import { LocalLifeDetailComponent } from '../../components/LocalLifeDetail/LocalLifeDetailComponent';
import { LotsSectionComponent } from '../../components/LotsSection/LotsSectionComponent';
import { CtaSectionComponent } from '../../components/CtaSection/CtaSectionComponent';
import { FooterComponent } from '../../components/Footer/FooterComponent';
import {
  ilhaAuthorialProperties,
  ilhaHeroSlides,
  ilhaLocalLife,
  ilhaPageCopy,
} from '../../data/ilhaContent';
import { useImoveis } from '../../api/imoveisApi';
import './style.css';

type IlhaPageProps = {
  detail?: boolean;
};

export function IlhaPage({ detail = false }: IlhaPageProps) {
  const copy = ilhaPageCopy;
  const { imoveis, loading, error } = useImoveis('Florianópolis');

  return (
    <>
      {detail ? (
        <LocalLifeDetailComponent
          items={ilhaLocalLife}
          homePath="/ilha"
          content={copy.detail}
        />
      ) : (
        <main className="locationPageMain">
          <HeroComponent slides={ilhaHeroSlides} description={copy.heroDescription} />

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
            items={ilhaAuthorialProperties}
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
      <FooterComponent blueTheme content={copy.footer} />
    </>
  );
}
