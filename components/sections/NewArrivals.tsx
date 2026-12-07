import { newArrivals } from "@/data/home";
import ArrowLink from "@/components/ui/ArrowLink";
import Carousel from "@/components/ui/Carousel";
import ProductCard from "@/components/ui/ProductCard";

export default function NewArrivals() {
  return (
    <section className="py-5">
      <div className="mb-4 flex items-center justify-between gap-4 px-5 md:px-8">
        <h2 className="font-serif text-3xl uppercase tracking-wide md:text-5xl">New Arrivals</h2>
        <ArrowLink className="text-xl md:text-3xl">Explore All</ArrowLink>
      </div>
      <Carousel arrows={false} className="gap-[22px] px-5 md:px-[50px]">
        {newArrivals.map((p) => (
          <div key={p.id} className="min-h-[398px] w-[244px] shrink-0 snap-start scroll-ml-5">
            <ProductCard product={p} />
          </div>
        ))}
      </Carousel>
    </section>
  );
}