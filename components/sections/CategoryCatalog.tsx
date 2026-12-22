"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type {
  CategoryBanner,
  CategoryData,
  CategoryProduct,
  GemstoneType,
  MetalType,
} from "@/data/categories";
import CategoryFilterDrawer from "@/components/sections/CategoryFilterDrawer";
import Support from "@/components/sections/Support";
import TrustBar from "@/components/sections/TrustBar";
import Icon from "@/components/ui/Icon";
import SkeletonImage from "@/components/ui/SkeletonImage";
import { formatPrice, useCurrency } from "@/lib/currency";

type SortOption = "best-sellers" | "price-asc" | "price-desc" | "newest";

const PER_PAGE = 12;

const CARD_METALS = [
  { name: "14k white gold", fill: "#c5c8c7" },
  { name: "14k yellow gold", fill: "#b49c71" },
  { name: "18k yellow gold", fill: "#b49c71" },
  { name: "18k rose gold", fill: "#d9b19d" },
] as const;

const SIBLING_CATEGORIES = [
  { slug: "rings", label: "Rings", image: "/images/ring-2.webp", href: "/collections/rings" },
  { slug: "earrings", label: "Earrings", image: "/images/earring-2.webp", href: "/collections/earrings" },
  { slug: "necklaces", label: "Necklaces", image: "/images/necklace.webp", href: "/collections/necklaces" },
  { slug: "bracelets", label: "Bracelets", image: "/images/bracelet.webp", href: "/collections/bracelets" },
] as const;

function CatalogProductCard({ product }: { product: CategoryProduct }) {
  const [metalIndex, setMetalIndex] = useState(1);
  const [saved, setSaved] = useState(false);
  const currency = useCurrency();

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden border border-transparent bg-image-neutral transition-colors duration-300 group-hover:border-ink/60">
        {product.isNew && (
          <span className="absolute left-2.5 top-2.5 z-10 bg-ink px-2 py-0.5 text-[9px] uppercase tracking-[1px] text-cream">
            New
          </span>
        )}
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={saved}
          className="absolute right-2.5 top-2.5 z-10 p-1.5 text-ink/75 transition-colors hover:text-ink"
        >
          <Icon name="heart" className="size-4.5 sm:size-5" filled={saved} />
        </button>

        <Link href={`/products/${product.id}`} className="relative block size-full">
          <SkeletonImage
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 22vw, 46vw"
            className="object-contain p-3 mix-blend-multiply sm:p-5 lg:p-6"
          />
        </Link>
      </div>

      {/* Swatches + selected metal label */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {CARD_METALS.map((m, i) => (
          <button
            key={m.name}
            type="button"
            aria-label={m.name}
            aria-pressed={metalIndex === i}
            onClick={() => setMetalIndex(i)}
            className={`size-3 rounded-full border border-white transition-shadow ${
              metalIndex === i ? "ring-1 ring-ink ring-offset-1" : "ring-1 ring-line"
            }`}
            style={{ backgroundColor: m.fill }}
          />
        ))}
        <span className="ml-1 text-[10px] text-muted">{CARD_METALS[metalIndex].name}</span>
      </div>

      <h3 className="mt-2 text-xs font-medium text-ink sm:text-sm">
        <Link href={`/products/${product.id}`} className="transition-colors hover:text-muted">
          {product.name}
        </Link>
      </h3>
      <p className="mt-0.5 text-[11px] text-muted sm:text-xs">{product.gemstone}</p>
      <p className="mt-1.5 text-xs font-medium text-ink sm:text-sm">
        {formatPrice(product.price, currency)}
      </p>
    </article>
  );
}

function EditorialSplitCard({
  banner,
  tone,
}: {
  banner: CategoryBanner;
  tone: "dark" | "light";
}) {
  const isDark = tone === "dark";

  return (
    <div className="relative col-span-2 flex h-full min-h-[260px] w-full flex-col justify-end overflow-hidden bg-dark text-cream sm:min-h-[340px] sm:justify-center">
      <SkeletonImage
        src={banner.image}
        alt={banner.title}
        fill
        sizes="(min-width: 1024px) 48vw, 96vw"
        className="h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/65 to-dark/15 sm:bg-gradient-to-r sm:from-dark/90 sm:via-dark/55 sm:to-dark/15"
      />

      <div className="relative z-10 max-w-md p-5 pt-20 sm:p-8 lg:p-10">
        <p className="text-[10px] uppercase tracking-[2.2px] text-[#b49c71]">
          {isDark ? "THE STYLING EDIT" : "THE DIAMOND GUIDE"}
        </p>
        <h2 className="mt-2 font-serif text-xl font-normal leading-tight text-cream sm:mt-2.5 sm:text-[30px]">
          {banner.title}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#d9d5cd] sm:mt-2.5 sm:text-sm">
          {banner.description ?? banner.subtitle}
        </p>
        <Link
          href={banner.ctaHref}
          className="group mt-4 inline-flex items-center gap-2 text-xs font-medium text-cream transition-colors hover:text-[#d9d5cd] sm:mt-5"
        >
          <span>{banner.ctaLabel}</span>
          <Icon
            name="arrowRight"
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>
  );
}

export default function CategoryCatalog({ category }: { category: CategoryData }) {
  const { minBound, maxBound } = useMemo(() => {
    const prices = category.products.map((p) => p.price);
    const min = Math.floor(Math.min(...prices) / 100) * 100;
    const max = Math.ceil(Math.max(...prices) / 100) * 100;
    return { minBound: min, maxBound: Math.max(min + 500, max) };
  }, [category.products]);

  const [selectedSubs, setSelectedSubs] = useState<string[]>([]);
  const [selectedMetals, setSelectedMetals] = useState<MetalType[]>([]);
  const [selectedGemstones, setSelectedGemstones] = useState<GemstoneType[]>([]);
  const [priceMin, setPriceMin] = useState(minBound);
  const [priceMax, setPriceMax] = useState(maxBound);
  const [sortBy, setSortBy] = useState<SortOption>("best-sellers");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    const list = category.products.filter((item) => {
      if (selectedSubs.length > 0 && !selectedSubs.includes(item.subcategory)) return false;
      if (selectedMetals.length > 0 && !selectedMetals.some((m) => item.metals.includes(m))) {
        return false;
      }
      if (selectedGemstones.length > 0 && !selectedGemstones.includes(item.gemstone)) {
        return false;
      }
      if (item.price < priceMin || item.price > priceMax) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sortBy === "newest") {
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    }
    if (sortBy === "best-sellers") sorted.sort((a, b) => a.bestSellerRank - b.bestSellerRank);
    return sorted;
  }, [category.products, selectedSubs, selectedMetals, selectedGemstones, priceMin, priceMax, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pageProducts = filteredProducts.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
  const showEditorialBanners = currentPage === 1 && pageProducts.length >= 8;

  const hasActiveFilters =
    selectedSubs.length > 0 ||
    selectedMetals.length > 0 ||
    selectedGemstones.length > 0 ||
    priceMin > minBound ||
    priceMax < maxBound;

  const clearFilters = () => {
    setSelectedSubs([]);
    setSelectedMetals([]);
    setSelectedGemstones([]);
    setPriceMin(minBound);
    setPriceMax(maxBound);
    setPage(1);
  };

  const toggleSub = (id: string) => {
    setSelectedSubs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setPage(1);
  };

  const toggleMetal = (metal: MetalType) => {
    setSelectedMetals((prev) =>
      prev.includes(metal) ? prev.filter((m) => m !== metal) : [...prev, metal]
    );
    setPage(1);
  };

  const toggleGemstone = (gemstone: GemstoneType) => {
    setSelectedGemstones((prev) =>
      prev.includes(gemstone) ? prev.filter((g) => g !== gemstone) : [...prev, gemstone]
    );
    setPage(1);
  };

  const changePage = (next: number) => {
    setPage(next);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const isAllJewellery = category.slug === "jewellery";
  const heroImage = isAllJewellery ? "/images/hero.png" : category.banners[0].image;
  const exploreMore = SIBLING_CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 3);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-[1640px] px-4 pb-14 sm:px-8 sm:pb-16 lg:px-12 2xl:px-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-5 text-[11px] text-muted sm:pt-6">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            {!isAllJewellery && (
              <>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/collections/jewellery" className="transition-colors hover:text-ink">
                    All jewellery
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden>/</li>
            <li className="text-ink">
              {isAllJewellery ? "All jewellery" : category.title}
            </li>
          </ol>
        </nav>

        {isAllJewellery ? (
          <>
            {/* All Jewellery Split Editorial Hero */}
            <header className="mt-4 grid grid-cols-1 items-center gap-5 sm:mt-5 sm:gap-6 lg:mt-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
              <div className="max-w-lg">
                <h1 className="font-serif text-3xl font-normal leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
                  All jewellery
                </h1>
                <p className="mt-2.5 text-xs leading-relaxed text-muted sm:mt-3 sm:text-base">
                  Discover fine diamonds and sculptural gold, from everyday essentials to pieces for
                  life&apos;s defining moments.
                </p>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-sand/40 lg:aspect-[16/8]">
                <SkeletonImage
                  src={heroImage}
                  alt={category.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 52vw, 96vw"
                  className="object-cover object-center"
                />
              </div>
            </header>

            {/* Explore by category */}
            <section className="mt-7 sm:mt-10 lg:mt-12">
              <h2 className="font-serif text-xl font-normal text-ink sm:text-2xl">
                Explore by category
              </h2>

              <div
                className={`no-scrollbar mt-3.5 flex gap-2.5 overflow-x-auto sm:mt-4 sm:gap-4 lg:mt-5 lg:grid lg:gap-5 lg:overflow-visible ${
                  category.subcategories.length >= 6 ? "lg:grid-cols-6" : "lg:grid-cols-5"
                }`}
              >
                {category.subcategories.map((sub) => (
                  <Link
                    key={sub.id}
                    href={sub.href ?? "/collections/jewellery"}
                    className="group block w-[112px] shrink-0 sm:w-[140px] lg:w-auto"
                  >
                    <div className="relative aspect-[5/4] w-full overflow-hidden border border-transparent bg-image-neutral transition-colors duration-300 group-hover:border-ink/40 group-hover:bg-soft">
                      <SkeletonImage
                        src={sub.image}
                        alt={sub.label}
                        fill
                        sizes="(min-width: 1024px) 16vw, 136px"
                        className="object-contain p-1.5 mix-blend-multiply sm:p-2.5"
                      />
                    </div>
                    <span className="mt-2 flex items-center justify-between text-[11px] font-medium text-ink sm:mt-2.5 sm:text-[13px]">
                      <span className="truncate">{sub.label}</span>
                      <Icon
                        name="arrowRight"
                        className="size-3 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink sm:size-3.5"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </>
        ) : (
          /* Particular Category Header: Title + ALL <CATEGORY> on left, Style Cards on right */
          <header className="mt-4 grid grid-cols-1 items-start gap-6 sm:mt-6 lg:grid-cols-[0.34fr_0.66fr] lg:gap-10">
            <div>
              <h1 className="font-serif text-3xl font-normal leading-[1.05] text-ink sm:text-5xl lg:text-[52px]">
                {category.title}
              </h1>
              <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-muted sm:mt-3 sm:text-sm">
                {category.description.charAt(0).toUpperCase() +
                  category.description.slice(1).toLowerCase()}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSubs([]);
                  setPage(1);
                }}
                className={`mt-5 inline-block border-b pb-1 text-[10px] font-medium uppercase tracking-[1.8px] transition-colors ${
                  selectedSubs.length === 0
                    ? "border-ink text-ink"
                    : "border-transparent text-muted hover:border-ink hover:text-ink"
                }`}
              >
                All {category.title}
              </button>
            </div>

            <div
              className={`no-scrollbar flex gap-3 overflow-x-auto sm:gap-4 lg:grid lg:overflow-visible ${
                category.subcategories.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
              }`}
            >
              {category.subcategories.map((sub) => {
                const active = selectedSubs.includes(sub.id);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedSubs(active && selectedSubs.length === 1 ? [] : [sub.id]);
                      setPage(1);
                    }}
                    className="group block w-[132px] shrink-0 text-left sm:w-[164px] lg:w-auto"
                  >
                    <div
                      className={`relative aspect-square w-full overflow-hidden border bg-image-neutral transition-colors duration-300 ${
                        active
                          ? "border-ink bg-soft"
                          : "border-transparent group-hover:border-ink/40 group-hover:bg-soft"
                      }`}
                    >
                      <SkeletonImage
                        src={sub.image}
                        alt={sub.label}
                        fill
                        sizes="(min-width: 1024px) 15vw, 164px"
                        className="object-contain p-2.5 mix-blend-multiply sm:p-3.5"
                      />
                    </div>
                    <span className="mt-2 flex items-center justify-between text-xs font-medium text-ink sm:mt-2.5">
                      <span className="truncate">{sub.label}</span>
                      <Icon
                        name="arrowRight"
                        className="size-3.5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </header>
        )}

        {/* Toolbar */}
        <div
          ref={gridRef}
          className="mt-10 scroll-mt-24 border-t border-line pt-6 sm:mt-12 sm:scroll-mt-28"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                aria-expanded={filtersOpen}
                className="inline-flex h-10 items-center gap-2.5 border border-ink/80 bg-white px-4 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                <span>Filters</span>
                <svg viewBox="0 0 18 18" fill="none" className="size-3.5" aria-hidden>
                  <path
                    d="M2.5 5h13M5.5 9h7M7.5 13h3"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <span className="text-xs text-muted">{filteredProducts.length} pieces</span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="border-b border-ink/50 text-xs text-ink transition-opacity hover:opacity-70"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <label htmlFor="category-sort" className="text-xs text-muted">
                Sort by
              </label>
              <select
                id="category-sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setPage(1);
                }}
                className="h-10 border border-line bg-white px-3.5 text-xs text-ink outline-none transition-colors focus:border-ink"
              >
                <option value="best-sellers">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>

        {/* 4-column Product Grid with Embedded Editorial Split Cards */}
        {pageProducts.length === 0 ? (
          <div className="mt-8 border border-line bg-soft px-6 py-14 text-center">
            <p className="font-serif text-2xl text-ink">No pieces match your selected filters.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 border border-ink bg-white px-6 py-2.5 text-xs uppercase tracking-[1.5px] text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              Reset Filters
            </button>
          </div>
        ) : showEditorialBanners ? (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {pageProducts.slice(0, 4).map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
            <EditorialSplitCard banner={category.banners[0]} tone="dark" />
            {pageProducts.slice(4, 6).map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
            {pageProducts.slice(6, 10).map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
            {pageProducts.slice(10, 12).map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
            <EditorialSplitCard banner={category.banners[1]} tone="light" />
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {pageProducts.map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Pagination & Back to top */}
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-xs text-muted">
            Showing {pageProducts.length} of {filteredProducts.length} &middot; {PER_PAGE} per page
          </p>

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
                const active = num === currentPage;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => changePage(num)}
                    aria-current={active ? "page" : undefined}
                    className={`grid size-9 place-items-center border text-xs transition-colors ${
                      active
                        ? "border-ink bg-ink text-cream"
                        : "border-line bg-white text-ink hover:border-ink"
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </nav>
          )}

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex h-10 items-center gap-2 border border-ink/70 bg-white px-6 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
          >
            <span>Back to top</span>
            <span aria-hidden>&uarr;</span>
          </button>
        </div>
      </div>

      {!isAllJewellery && (
        <>
          {/* Finding your fit FAQ */}
          <section className="border-t border-line bg-cream">
            <div className="mx-auto grid max-w-[1640px] grid-cols-1 gap-8 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12 lg:px-12 2xl:px-16">
              <div>
                <h2 className="font-serif text-3xl font-normal text-ink sm:text-[36px]">
                  Finding your fit
                </h2>
                <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-muted sm:text-sm">
                  Determine which styles, proportions and specifications suit you before choosing
                  your piece.
                </p>
              </div>

              <div className="divide-y divide-line border-t border-b border-line">
                {category.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left text-xs font-medium text-ink transition-opacity hover:opacity-75 sm:text-sm"
                      >
                        <span>{faq.question}</span>
                        <span className="text-base leading-none text-muted" aria-hidden>
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-4 pr-8 text-xs leading-relaxed text-muted sm:text-sm">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Explore more jewellery */}
          <section className="border-t border-line bg-cream">
            <div className="mx-auto max-w-[1640px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 2xl:px-16">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-serif text-2xl font-normal text-ink sm:text-[32px]">
                  Explore more jewellery
                </h2>
                <Link
                  href="/collections/jewellery"
                  className="group inline-flex items-center gap-2 text-xs font-medium text-ink transition-colors hover:text-muted"
                >
                  <span>All jewellery</span>
                  <Icon
                    name="arrowRight"
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:mt-6 sm:gap-5">
                {exploreMore.map((item) => (
                  <Link key={item.slug} href={item.href} className="group block">
                    <div className="relative aspect-[5/4] w-full overflow-hidden border border-transparent bg-image-neutral transition-colors duration-300 group-hover:border-ink/40 group-hover:bg-soft sm:aspect-[16/9]">
                      <SkeletonImage
                        src={item.image}
                        alt={item.label}
                        fill
                        sizes="(min-width: 640px) 30vw, 31vw"
                        className="object-contain p-1.5 mix-blend-multiply sm:p-4"
                      />
                    </div>
                    <span className="mt-2 flex items-center justify-between text-[11px] font-medium text-ink sm:mt-2.5 sm:text-[13px]">
                      <span className="truncate">{item.label}</span>
                      <Icon
                        name="arrowRight"
                        className="size-3 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink sm:size-3.5"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <TrustBar />
      {isAllJewellery && <Support />}

      <CategoryFilterDrawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        resultCount={filteredProducts.length}
        subcategories={category.filterStyles ?? category.subcategories}
        selectedSubs={selectedSubs}
        onToggleSub={toggleSub}
        selectedMetals={selectedMetals}
        onToggleMetal={toggleMetal}
        selectedGemstones={selectedGemstones}
        onToggleGemstone={toggleGemstone}
        minBound={minBound}
        maxBound={maxBound}
        priceMin={priceMin}
        priceMax={priceMax}
        onPriceChange={(nextMin, nextMax) => {
          setPriceMin(nextMin);
          setPriceMax(nextMax);
          setPage(1);
        }}
        hasActiveFilters={hasActiveFilters}
        onClearAll={clearFilters}
      />
    </div>
  );
}
