import { HeroSection } from './components/HeroSection';
import {
  AnytimeSection,
  AssetsChartSection,
  BottomSuperAppCta,
  FeaturesJourneySection,
  FeesAndSafetySections,
  InvestBeyondSection,
  PluangPlusSection,
  RegulatoryMarquee,
  UpdatesAndTrustSections,
} from './components/LandingSections';
import { FooterSection } from './components/FooterSection';

export function App() {
  return (
    <main>
      <HeroSection />
      <RegulatoryMarquee />
      <InvestBeyondSection />
      <AssetsChartSection />
      <FeaturesJourneySection />
      <AnytimeSection />
      <PluangPlusSection />
      <FeesAndSafetySections />
      <UpdatesAndTrustSections />
      <BottomSuperAppCta />
      <FooterSection />
    </main>
  );
}

export default App;
