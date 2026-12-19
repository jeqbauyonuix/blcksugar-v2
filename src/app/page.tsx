import PhotoMasks from "@/components/ui/PhotoMasks";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import CafeBenefits from "@/components/sections/CafeBenefits";
import MenuSection from "@/components/sections/MenuSection";
import CafeExperience from "@/components/sections/CafeExperience";
import FoodExperience from "@/components/sections/FoodExperience";
import VisitSection from "@/components/sections/VisitSection";
import { site, canonical } from "@/config/site";

const cafe = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: site.name,
  url: canonical,
  sameAs: [site.facebook],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cabuyao",
    addressRegion: "Laguna",
    addressCountry: "PH",
  },
};

export default function Home() {
  return (
    <div id="home" className="relative mx-auto overflow-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(cafe).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <PhotoMasks />
      <Header />
      <main id="main">
        <Hero />
        <CafeBenefits />
        <MenuSection />
        <CafeExperience />
        <FoodExperience />
        <VisitSection />
      </main>
      <Footer />
    </div>
  );
}
