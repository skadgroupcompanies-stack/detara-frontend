import Image from "next/image";
import type { Product } from "@/data/home";
import ArrowLink from "@/components/ui/ArrowLink";
import Carousel from "@/components/ui/Carousel";
import ProductCard from "@/components/ui/ProductCard";

type Props = {
  title: string;
  featuredName: string;
  featuredImage: string;
  products: Product[];
};

export default function CollectionRow({ title, featuredName, featuredImage, products }: Props) {
  return (
    <section id={title.toLowerCase()} className="grid border-b border-line bg-cream lg:grid-cols-[35.6%_minmax(0,1fr)]">
      <div className="group flex min-h-[560px] flex-col items-center overflow-hidden border-line p-3 lg:min-h-[670px] lg:border-r">
        <p className="mt-8 font-serif text-3xl font-semibold uppercase">Most Loved Piece</p>

        <div className="relative my-4 w-full flex-1">
          <Image
            src={featuredImage}
            alt={featuredName}
            fill
            sizes="(min-width: 1024px) 36vw, 100vw"
            className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <h3 className="font-serif text-3xl font-semibold uppercase">{featuredName}</h3>

        {/* hidden until hover on mouse devices; always visible on touch screens */}
        <ArrowLink
          className="mb-3 mr-6 mt-4 self-end text-2xl transition-all duration-300 pointer-fine:translate-y-2 pointer-fine:opacity-0 pointer-fine:group-focus-within:translate-y-0 pointer-fine:group-focus-within:opacity-100 pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100"
        >
          Buy Now
        </ArrowLink>
      </div>

      <div className="min-w-0 py-10 lg:py-14">
        <div className="mb-14 flex items-center justify-between gap-4 px-5 md:px-9">
          <h2 className="font-serif text-4xl uppercase tracking-wide md:text-5xl">{title}</h2>
          <ArrowLink className="text-xl md:text-3xl">Explore All</ArrowLink>
        </div>
        <Carousel className="gap-6 px-8 md:gap-[60px]">
          {products.map((p) => (
            <div key={p.id} className="min-h-[404px] w-[260px] shrink-0 snap-start scroll-ml-8 md:w-[310px]">
              <ProductCard product={p} />
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}