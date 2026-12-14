"use client";

import Image from "next/image";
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
import Icon from "@/components/ui/Icon";
import ProductCard from "@/components/ui/ProductCard";

type SortOption = "best-sellers" | "price-asc" | "price-desc" | "newest";

const PER_PAGE = 8;

function PromoBannerCard({
  banner,
  className = "",
}: {
  banner: CategoryBanner;
  className?: string;
}) {
  const isTopCenter = banner.variant === "top-center";

  return (
    <div
      className={`relative col-span-2 flex min-h-[220px] flex-col overflow-hidden bg-sand sm:min-h-[340px] lg:min-h-full ${className}`}
    >
      <Image
        src={banner.image}
        alt={banner.title}
        fill
        sizes="(min-width: 1024px) 62vw, 100vw"
        className="object-cover"
      />

      <div
        aria-hidden
        className={
          isTopCenter
            ? "absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/35"
            : "absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent"
        }
      />

      {isTopCenter ? (
        <div className="relative z-10 flex h-full flex-col items-center justify-between p-6 text-center text-white sm:p-8">
          <div>
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">{banner.title}</h2>
            <p className="mt-1 text-base text-white/90 sm:text-lg">{banner.subtitle}</p>
          </div>
          <Link
            href={banner.ctaHref}
            className="mt-6 inline-block bg-ink/85 px-7 py-2.5 text-xs tracking-[0.5px] text-cream transition-colors hover:bg-ink"
          >
            {banner.ctaLabel}
          </Link>
        </div>
      ) : (
        <div className="relative z-10 flex h-full max-w-md flex-col items-start justify-center p-6 text-left text-white sm:p-10">
          <h2 className="font-serif text-3xl leading-[1.1] sm:text-4xl">{banner.title}</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-white/90">
            {banner.description ?? banner.subtitle}
          </p>
          <Link
            href={banner.ctaHref}
            className="mt-6 inline-block bg-ink/90 px-8 py-2.5 text-xs tracking-[0.5px] text-cream transition-colors hover:bg-ink"
          >
            {banner.ctaLabel}
          </Link>
        </div>
      )}
    </div>
  );
}

function renderProduct(product: CategoryProduct) {
  return (
    <div key={product.id} className="flex min-h-[270px] sm:min-h-[380px] lg:min-h-[410px]">
      <ProductCard
        product={product}
        badge={product.isNew ? "New Arrivals" : undefined}
        showWishlist
        catalogCard
      />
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
    if (sortBy === "newest") sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    if (sortBy === "best-sellers") sorted.sort((a, b) => a.bestSellerRank - b.bestSellerRank);
    return sorted;
  }, [category.products, selectedSubs, selectedMetals, selectedGemstones, priceMin, priceMax, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pageProducts = filteredProducts.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
  const showEditorialBanners = currentPage === 1 && pageProducts.length >= 4;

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

  return (
    <div className="bg-cream pb-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-4 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            {category.slug !== "jewellery" && (
              <>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/collections/jewellery" className="transition-colors hover:text-ink">
                    Jewellery
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden>/</li>
            <li className="text-ink">{category.title}</li>
          </ol>
        </nav>

        {/* Category header */}
        <header className="mx-auto mt-4 max-w-3xl text-center sm:mt-8">
          <h1 className="font-serif text-3xl text-ink sm:text-4xl md:text-[50px]">{category.title}</h1>
          <p className="mt-2.5 text-[11px] uppercase leading-relaxed tracking-[1.4px] text-muted sm:mt-3 sm:text-sm sm:tracking-[1.6px]">
            {category.description}
          </p>
        </header>

        {/* Subcategory filters */}
        {category.subcategoryLayout === "card" ? (
          <div className="no-scrollbar mt-6 overflow-x-auto sm:mt-10 lg:overflow-visible">
            <div className="flex w-max min-w-full gap-4 px-1.5 lg:grid lg:w-full lg:grid-cols-5 lg:gap-6 lg:px-0">
              {category.subcategories.map((sub) => {
                const active = selectedSubs.includes(sub.id);
                const content = (
                  <>
                    <span
                      className={`relative block aspect-[16/10] w-full overflow-hidden bg-white transition-colors ${
                        active
                          ? "border-[1.5px] border-ink"
                          : "border border-line group-hover:border-ink/60"
                      }`}
                    >
                      <Image
                        src={sub.image}
                        alt={sub.label}
                        fill
                        sizes="(min-width: 1024px) 18vw, 190px"
                        className="object-contain p-3 mix-blend-multiply sm:p-4"
                      />
                    </span>
                    <span className="mt-2.5 flex w-full items-center justify-between gap-2 pr-1 text-xs text-ink">
                      <span className={active ? "font-medium" : ""}>{sub.label}</span>
                      <Icon
                        name="arrowRight"
                        className="size-3.5 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                      />
                    </span>
                  </>
                );

                return sub.href ? (
                  <Link
                    key={sub.id}
                    href={sub.href}
                    className="group block w-[156px] shrink-0 sm:w-[190px] lg:w-auto"
                  >
                    {content}
                  </Link>
                ) : (
                  <button
                    key={sub.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedSubs(active && selectedSubs.length === 1 ? [] : [sub.id]);
                      setPage(1);
                    }}
                    className="group block w-[156px] shrink-0 text-left sm:w-[190px] lg:w-auto"
                  >
                    {content}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="no-scrollbar mt-6 overflow-x-auto sm:mt-10">
            <div className="mx-auto flex w-max min-w-full items-start justify-start gap-3.5 px-1 sm:min-w-0 sm:justify-center sm:gap-8 sm:px-2 md:gap-12">
              {category.subcategories.map((sub) => {
                const active = selectedSubs.includes(sub.id);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedSubs(
                        active && selectedSubs.length === 1 ? [] : [sub.id]
                      );
                      setPage(1);
                    }}
                    className="group flex shrink-0 flex-col items-center text-center"
                  >
                    <span className="relative block h-[68px] w-[78px] sm:h-[112px] sm:w-[126px] md:h-[136px] md:w-[154px]">
                      <svg viewBox="0 0 160 142" className="absolute inset-0 size-full" aria-hidden>
                        <path
                          d="M80 2 C127.6 2 158 28.9 158 71 C158 113.1 127.6 140 80 140 C32.4 140 2 113.1 2 71 C2 28.9 32.4 2 80 2 Z"
                          fill="#ffffff"
                          vectorEffect="non-scaling-stroke"
                          className={
                            active
                              ? "stroke-ink stroke-[1.75]"
                              : "stroke-line stroke-[1.25] transition-colors group-hover:stroke-ink/50"
                          }
                        />
                      </svg>
                      <Image
                        src={sub.image}
                        alt={sub.label}
                        fill
                        sizes="154px"
                        className="relative z-10 object-contain p-3 mix-blend-multiply sm:p-5 md:p-6"
                      />
                    </span>
                    <span
                      className={`mt-2 w-full whitespace-nowrap border-b pb-1.5 text-[11px] transition-colors sm:mt-2.5 sm:pb-2 sm:text-xs ${
                        active
                          ? "border-ink text-ink"
                          : "border-transparent text-muted group-hover:text-ink"
                      }`}
                    >
                      {sub.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Toolbar */}
        <div ref={gridRef} className="mt-6 scroll-mt-24 sm:mt-10 sm:scroll-mt-28">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              aria-expanded={filtersOpen}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs text-cream transition-opacity hover:opacity-90 sm:gap-2.5 sm:px-5 sm:py-2.5"
            >
              <span>Filters</span>
              <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden>
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.2" />
                <path
                  d="M6.5 8h7M8 8v0M6.5 12h7M12 12v0"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div className="flex min-w-0 items-center gap-3">
              <label htmlFor="category-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="category-sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setPage(1);
                }}
                className="w-full max-w-[185px] truncate border border-line bg-cream px-3 py-2 text-xs text-ink outline-none transition-colors focus:border-ink sm:max-w-none sm:px-4"
              >
                <option value="best-sellers">Sort By: Best Sellers</option>
                <option value="price-asc">Sort By: Price Low to High</option>
                <option value="price-desc">Sort By: Price High to Low</option>
                <option value="newest">Sort By: Newest</option>
              </select>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted">
            <span>{filteredProducts.length} Results</span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="border-b border-ink/50 text-ink transition-opacity hover:opacity-70"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {pageProducts.length === 0 ? (
          <div className="mt-10 border border-line bg-[#f4f1ea] px-6 py-14 text-center">
            <p className="font-serif text-2xl text-ink">No pieces match your selected filters.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 border border-ink px-6 py-2.5 text-xs uppercase tracking-[1.5px] text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              Reset Filters
            </button>
          </div>
        ) : showEditorialBanners ? (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {pageProducts.slice(0, 3).map(renderProduct)}
            {pageProducts.slice(3, 4).map(renderProduct)}
            <PromoBannerCard banner={category.banners[0]} />
            {pageProducts.slice(4, 7).map(renderProduct)}
            <PromoBannerCard banner={category.banners[1]} className="order-last lg:order-none" />
            {pageProducts.slice(7, 8).map(renderProduct)}
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {pageProducts.map(renderProduct)}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
              const active = num === currentPage;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => changePage(num)}
                  aria-current={active ? "page" : undefined}
                  className={`grid size-10 place-items-center border text-sm transition-colors ${
                    active
                      ? "border-ink bg-ink text-cream"
                      : "border-line bg-transparent text-ink hover:border-ink"
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </nav>
        )}

        {/* Category FAQ */}
        <section className="mx-auto mt-16 max-w-5xl sm:mt-20">
          <h2 className="text-center font-serif text-3xl text-ink md:text-[42px]">
            FAQ
          </h2>

          <div className="mt-8 border-t border-line">
            {category.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm text-ink transition-opacity hover:opacity-75 sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className={`size-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    >
                      <path
                        d="M3.5 6 8 10.5 12.5 6"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-8 text-xs leading-relaxed text-muted sm:text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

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
