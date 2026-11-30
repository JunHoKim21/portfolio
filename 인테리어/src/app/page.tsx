import HeroSection from "@/components/home/HeroSection";
import ManifestoSection from "@/components/home/ManifestoSection";
import SelectedWorksSection from "@/components/home/SelectedWorksSection";
import ClipStackSection from "@/components/home/ClipStackSection";
import ProcessSection from "@/components/home/ProcessSection";
import MaterialSection from "@/components/home/MaterialSection";
import ArchiveMarqueeSection from "@/components/home/ArchiveMarqueeSection";
import ContactBannerSection from "@/components/home/ContactBannerSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ManifestoSection />
      <SelectedWorksSection />
      <ClipStackSection />
      <ProcessSection />
      <MaterialSection />
      <ArchiveMarqueeSection />
      <ContactBannerSection />
    </main>
  );
}
