import Link from "next/link";
import Icon from "@/components/ui/Icon";
import SkeletonImage from "@/components/ui/SkeletonImage";

const categories = [
  { label: "Rings", image: "/images/ring-2.webp", href: "/collections/rings" },
  { label: "Earrings", image: "/images/earring-2.webp", href: "/collections/earrings" },
  { label: "Necklaces", image: "/images/necklace.webp", href: "/collections/necklaces" },
  { label: "Bracelets", image: "/images/bracelet.webp", href: "/collections/bracelets" },
  { label: "Men's jewellery", image: "/images/ring-mens.webp", href: "/collections/mens-collection" },
  { label: "KISS Collection", image: "/images/kiss.webp", href: "/collections/kiss-collection" },
] as const;

export default function CategoryStrip() {
  return (
    <section className="mx-auto max-w-[1640px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 2xl:px-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-normal text-ink sm:text-4xl lg:text-[42px]">
            Find your next forever piece
          </h2>
          <p className="mt-1.5 text-xs text-muted sm:text-sm">Explore jewellery by category.</p>
        </div>

        <Link
          href="/collections/jewellery"
          className="group inline-flex items-center gap-2 text-xs font-medium text-ink transition-colors hover:text-muted sm:text-sm"
        >
          <span>View all jewellery</span>
          <Icon
            name="arrowRight"
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
        {categories.map((cat) => (
          <Link
            key={cat.label}
            href={cat.href}
            className="group block"
          >
            <div className="relative aspect-[5/4] w-full overflow-hidden border border-transparent bg-image-neutral transition-colors duration-300 group-hover:border-ink/40 group-hover:bg-soft">
              <SkeletonImage
                src={cat.image}
                alt={cat.label}
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 46vw"
                className="object-contain p-1 mix-blend-multiply"
              />
            </div>
            <span className="mt-2.5 flex items-center justify-between text-xs font-medium text-ink sm:mt-3 sm:text-[13px]">
              <span>{cat.label}</span>
              <Icon
                name="arrowRight"
                className="size-3.5 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
