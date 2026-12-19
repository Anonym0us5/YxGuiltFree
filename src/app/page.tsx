import { UIProvider } from "@/components/ui/UIProvider";
import { Intro } from "@/components/ui/Intro";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { BaristaFilm } from "@/components/sections/BaristaFilm";
import { SignatureFood } from "@/components/sections/SignatureFood";
import { CupCollection } from "@/components/sections/CupCollection";
import { CafeExperience } from "@/components/sections/CafeExperience";
import { EventCatering } from "@/components/sections/EventCatering";
import { FounderStory } from "@/components/sections/FounderStory";
import { LifestyleGallery } from "@/components/sections/LifestyleGallery";
import { VisitSection } from "@/components/sections/VisitSection";

export default function Home() {
  return (
    <UIProvider>
      <Intro />
      <Header />
      <main id="main">
        <Hero />
        <ProductShowcase />
        <BaristaFilm />
        <SignatureFood />
        <CupCollection />
        <CafeExperience />
        <EventCatering />
        <FounderStory />
        <LifestyleGallery />
        <VisitSection />
      </main>
      <Footer />
    </UIProvider>
  );
}
