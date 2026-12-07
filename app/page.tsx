import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import CollectionRow from "@/components/sections/CollectionRow";
import OfferBanner from "@/components/sections/OfferBanner";
import CategoryGrid from "@/components/sections/CategoryGrid";
import NewArrivals from "@/components/sections/NewArrivals";
import BespokeSteps from "@/components/sections/BespokeSteps";
import PromiseSection from "@/components/sections/Promise";
import Verification from "@/components/sections/Verification";
import Support from "@/components/sections/Support";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { rings, earrings } from "@/data/home";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />

        <section className="border-b border-line px-4 py-9 text-center">
          <p className="text-sm uppercase tracking-[2.5px] text-muted md:text-base">Curated Catalogue</p>
          <h2 className="my-3 font-serif text-4xl tracking-[-1.1px] md:text-[54px]">Discover Our Collections</h2>
          <p className="text-sm uppercase tracking-[2.8px] text-muted md:text-xl">Refined archetypes designed for eternity</p>
        </section>

        <CollectionRow title="Rings" featuredName="Engagement Rings" featuredImage="/images/engagement-ring.webp" products={rings} />
        <CollectionRow title="Earrings" featuredName="Stud Earrings" featuredImage="/images/stud-earrings.webp" products={earrings} />

        <OfferBanner />
        <CategoryGrid />
        <NewArrivals />
        <BespokeSteps />
        <PromiseSection />
        <Verification />
        <Support />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}