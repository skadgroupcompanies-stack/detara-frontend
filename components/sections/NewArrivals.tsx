import { newArrivals } from "@/data/home";
import ArrowLink from "@/components/ui/ArrowLink";
import Carousel from "@/components/ui/Carousel";
import ProductCard from "@/components/ui/ProductCard";

export default function NewArrivals() {
  return (
    <section className="my-8 sm:my-10">
      <div className="mb-5 flex items-center justify-between gap-4 px-4 sm:mb-10 sm:px-5 md:px-8">
        <h2 className="font-serif text-2xl uppercase tracking-wide sm:text-3xl md:text-5xl">New Arrivals</h2>
        <ArrowLink href="/collections/rings" className="text-xs uppercase tracking-[1.4px] sm:text-xl sm:normal-case sm:tracking-normal md:text-3xl">
          Explore All
        </ArrowLink>
      </div>
      <Carousel arrows className="gap-3 px-4 sm:gap-[22px] sm:px-5 md:px-[50px]">
        {newArrivals.map((p) => (
          <div key={p.id} className="flex min-h-[340px] w-[72vw] shrink-0 snap-start scroll-ml-4 sm:min-h-[456px] sm:w-[410px] sm:scroll-ml-5">
            <ProductCard product={p} badge="New Arrival" showWishlist />
          </div>
        ))}
      </Carousel>
    </section>
  );
}
