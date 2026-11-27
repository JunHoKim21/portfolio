import HeroSection from "./HeroSection";
import ManifestoSection from "./ManifestoSection";
import StyleCardsSection from "./StyleCardsSection";
import ClipStackSection from "./ClipStackSection";
import ArchiveMarqueeSection from "./ArchiveMarqueeSection";
import SelectedProjectsSection from "./SelectedProjectsSection";
import ContactParallaxSection from "./ContactParallaxSection";

export default function HomepageClone() {
  return (
    <main className="main">
      <HeroSection />
      <ManifestoSection />
      <StyleCardsSection />
      <ClipStackSection />
      <ArchiveMarqueeSection />
      <SelectedProjectsSection />
      <ContactParallaxSection />
    </main>
  );
}
