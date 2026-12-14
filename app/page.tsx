import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import CollectionsShowcase from "@/components/sections/CollectionsShowcase";
import OfferBanner from "@/components/sections/OfferBanner";
import NewArrivals from "@/components/sections/NewArrivals";
import BespokeSteps from "@/components/sections/BespokeSteps";
import PromiseSection from "@/components/sections/Promise";
import Verification from "@/components/sections/Verification";
import Support from "@/components/sections/Support";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <CollectionsShowcase />
      <OfferBanner />
      <NewArrivals />
      <BespokeSteps />
      <PromiseSection />
      <Verification />
      <Support />
    </main>
  );
}