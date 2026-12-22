import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import CategoryStrip from "@/components/sections/CategoryStrip";
import JewelleryEdit from "@/components/sections/JewelleryEdit";
import CustomAtelierBanner from "@/components/sections/CustomAtelierBanner";
import BespokeSteps from "@/components/sections/BespokeSteps";
import Verification from "@/components/sections/Verification";
import Support from "@/components/sections/Support";

export default function Home() {
  return (
    <main className="bg-cream">
      <Hero />
      <TrustBar />
      <CategoryStrip />
      <JewelleryEdit />
      <CustomAtelierBanner />
      <BespokeSteps />
      <Verification />
      <Support />
    </main>
  );
}
