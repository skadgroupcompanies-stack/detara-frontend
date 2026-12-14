import { newArrivals } from "@/data/home";
import ArrowLink from "@/components/ui/ArrowLink";
import Carousel from "@/components/ui/Carousel";
import ProductCard from "@/components/ui/ProductCard";

export default function NewArrivals() {
  return (
    <section className="my-10">
      <div className="mb-10 flex items-center justify-between gap-4 px-4 sm:px-5 md:px-8">
        <h2 className="font-serif text-2xl uppercase tracking-wide sm:text-3xl md:text-5xl">New Arrivals</h2>
        <ArrowLink href="/collections/rings" className="text-base sm:text-xl md:text-3xl">Explore All</ArrowLink>
      </div>
      <Carousel arrows className="gap-4 px-4 sm:gap-[22px] sm:px-5 md:px-[50px]">
        {newArrivals.map((p) => (
          <div key={p.id} className="flex min-h-[456px] w-[min(82vw,410px)] shrink-0 snap-start scroll-ml-4 sm:scroll-ml-5 sm:w-[410px]">
            <ProductCard product={p} badge="New Arrival" showWishlist />
          </div>
        ))}
      </Carousel>
    </section>
  );
}
