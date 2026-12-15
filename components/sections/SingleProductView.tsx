"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Gem,
  Headset,
  Heart,
  Info,
  Lock,
  MessageCircle,
  RotateCcw,
  Truck,
} from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import SkeletonImage from "@/components/ui/SkeletonImage";
import {
  CARAT_MULTIPLIER,
  METAL_OPTIONS,
  MORE_COLLECTIONS,
  type ProductDetail,
} from "@/data/products";
import { formatPrice, useCurrency } from "@/lib/currency";

const PROMISE_ITEMS = [
  { Icon: Truck, label: "Free Insured Shipping" },
  { Icon: Gem, label: "IGI/GIA Certified" },
  { Icon: RotateCcw, label: "30-Day Returns" },
  { Icon: Lock, label: "Secure Checkout" },
] as const;

export default function SingleProductView({ product }: { product: ProductDetail }) {
  const currency = useCurrency();

  const [selectedCarat, setSelectedCarat] = useState(product.defaultCarat);
  const [selectedMetalId, setSelectedMetalId] = useState(product.defaultMetalId);
  const [selectedOrigin, setSelectedOrigin] = useState<"Natural" | "Lab - Grown">(
    product.defaultOrigin
  );
  const [selectedSize, setSelectedSize] = useState(product.defaultSize);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);
  const [assistanceNotice, setAssistanceNotice] = useState<string | null>(null);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const selectedMetal = useMemo(
    () => METAL_OPTIONS.find((m) => m.id === selectedMetalId) ?? METAL_OPTIONS[0],
    [selectedMetalId]
  );

  const computedPrice = useMemo(() => {
    const caratFactor = CARAT_MULTIPLIER[selectedCarat] ?? 1;
    const originFactor = selectedOrigin === "Natural" ? 1.45 : 1;
    return Math.round((product.basePrice * caratFactor * selectedMetal.multiplier * originFactor) / 5) * 5;
  }, [product.basePrice, selectedCarat, selectedMetal.multiplier, selectedOrigin]);

  const accordions = useMemo(
    () => [
      {
        title: "Product Details",
        body: `${product.name} is individually set to order in ${selectedMetal.label} with ${selectedCarat} ${selectedOrigin.toLowerCase()} diamonds graded D-G colour and VVS clarity. Every piece arrives with its official IGI or GIA dossier.`,
      },
      {
        title: "Shipping & Delivery",
        body: "Complimentary worldwide express courier delivery with full transit insurance. Handcrafted to order with standard dispatch in 3–5 weeks and signature-required tracking.",
      },
      {
        title: "Payment Options",
        body: "We accept all major cards, Apple Pay, wire transfer, and interest-free split payments on eligible orders. Custom invoice links are also available on request.",
      },
      {
        title: "Metal & Craftsmanship",
        body: "Cast and hand-finished in recycled solid 14K or 18K gold and hallmarked to European and UK Assay Office standards, backed by our 2-year manufacturing warranty.",
      },
    ],
    [product.name, selectedCarat, selectedMetal.label, selectedOrigin]
  );

  const handleAddToBag = () => {
    setAddedToBag(true);
    setAssistanceNotice(null);
    window.setTimeout(() => setAddedToBag(false), 2200);
  };

  return (
    <div className="bg-cream pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-4 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/collections/jewellery" className="transition-colors hover:text-ink">
                Jewellery
              </Link>
            </li>
            {product.categorySlug !== "jewellery" && (
              <>
                <li aria-hidden>/</li>
                <li>
                  <Link
                    href={`/collections/${product.categorySlug}`}
                    className="transition-colors hover:text-ink"
                  >
                    {product.categoryLabel}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden>/</li>
            <li className="text-ink">{product.name}</li>
          </ol>
        </nav>

        {/* Main 2-column product layout */}
        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-[1.24fr_0.96fr] lg:items-start lg:gap-12">
          {/* Left column: 2x2 gallery + Promise bar + Accordions */}
          <div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {product.images.map((src, idx) => {
                const isLifestyle = idx === 1;
                return (
                  <div
                    key={`${src}-${idx}`}
                    className="relative aspect-square overflow-hidden bg-white"
                  >
                    <SkeletonImage
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      priority={idx < 2}
                      sizes="(min-width: 1024px) 28vw, 48vw"
                      className={
                        isLifestyle
                          ? "object-cover"
                          : "object-contain p-2 mix-blend-multiply sm:p-4"
                      }
                    />
                  </div>
                );
              })}
            </div>

            {/* The DETARA Promise */}
            <section className="mt-8 sm:mt-10" aria-labelledby="detara-promise-heading">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h2
                  id="detara-promise-heading"
                  className="font-serif text-xl font-normal text-ink sm:text-2xl"
                >
                  The DETARA Promise
                </h2>
                <Info className="size-4 text-ink" strokeWidth={1.6} aria-hidden="true" />
              </div>

              <div className="grid grid-cols-2 gap-y-4 py-5 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-line">
                {PROMISE_ITEMS.map(({ Icon: PromiseIcon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 px-2 first:pl-0 sm:justify-center sm:px-3"
                  >
                    <PromiseIcon className="size-5 shrink-0 text-ink" strokeWidth={1.35} aria-hidden="true" />
                    <span className="text-[11px] leading-tight text-ink sm:text-xs">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Product information accordions */}
            <div className="border-t border-line">
              {accordions.map((item, idx) => {
                const isOpen = openAccordion === idx;
                return (
                  <div key={item.title} className="border-b border-line">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenAccordion(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between py-4 text-left font-serif text-lg text-ink transition-colors hover:text-muted sm:text-xl"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={`size-4 shrink-0 text-muted transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-4 pr-6 text-xs leading-relaxed text-muted sm:text-sm">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Product configurator */}
          <aside className="lg:sticky lg:top-28">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
              {product.categoryLabel}
            </p>
            <h1 className="mt-1.5 font-serif text-3xl leading-[1.12] font-normal text-ink sm:text-[36px]">
              {product.name}
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-[13px]">
              {product.description}
            </p>
            <p className="mt-3 border-b border-line pb-4 text-[11px] tracking-[0.04em] text-ink/85">
              {product.specs.join("  |  ")}
            </p>

            {/* Total Diamond Carat Weight */}
            <div className="mt-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                Total Diamond Carat Weight
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {product.caratOptions.map((carat) => {
                  const active = selectedCarat === carat;
                  return (
                    <button
                      key={carat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCarat(carat)}
                      className={`border py-2.5 text-xs tracking-[0.06em] transition-colors ${
                        active
                          ? "border-ink bg-white font-medium text-ink ring-1 ring-ink/15"
                          : "border-line bg-transparent text-ink/80 hover:border-ink/50"
                      }`}
                    >
                      {carat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Metal Type */}
            <div className="mt-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Metal Type</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {METAL_OPTIONS.map((metal) => {
                  const active = selectedMetalId === metal.id;
                  return (
                    <button
                      key={metal.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedMetalId(metal.id)}
                      className={`flex items-center justify-center gap-2 border px-3 py-2.5 text-xs transition-colors ${
                        active
                          ? "border-ink bg-white font-medium text-ink ring-1 ring-ink/15"
                          : "border-line bg-transparent text-ink/85 hover:border-ink/50"
                      }`}
                    >
                      <span
                        aria-hidden
                        className="size-3 shrink-0 rounded-full border border-black/10"
                        style={{ backgroundImage: metal.swatch }}
                      />
                      <span className="truncate">{metal.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Diamond Origin */}
            <div className="mt-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Diamond Origin</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(["Natural", "Lab - Grown"] as const).map((origin) => {
                  const active = selectedOrigin === origin;
                  return (
                    <button
                      key={origin}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedOrigin(origin)}
                      className={`border py-2.5 text-xs tracking-[0.05em] transition-colors ${
                        active
                          ? "border-ink bg-white font-medium text-ink ring-1 ring-ink/15"
                          : "border-line bg-transparent text-ink/85 hover:border-ink/50"
                      }`}
                    >
                      {origin}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size / Length */}
            <div className="mt-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                {product.sizeHeading}
              </p>
              <div className="mt-2.5 grid grid-cols-5 gap-2">
                {product.sizeOptions.map((size) => {
                  const active = selectedSize.primary === size.primary;
                  return (
                    <button
                      key={size.primary}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSize(size)}
                      className={`flex flex-col items-center justify-center border py-2 text-center transition-colors ${
                        active
                          ? "border-ink bg-white text-ink ring-1 ring-ink/15"
                          : "border-line bg-transparent text-ink/85 hover:border-ink/50"
                      }`}
                    >
                      <span className={`text-xs ${active ? "font-medium" : ""}`}>
                        {size.primary}
                      </span>
                      {size.secondary && (
                        <span className="mt-0.5 text-[9px] uppercase tracking-[0.06em] text-muted">
                          {size.secondary}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Starting From + Live Selection Summary */}
            <div className="mt-6 flex items-center justify-between gap-4 border-y border-line py-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                  Starting From
                </p>
                <p className="mt-1 font-[family-name:var(--font-sans)] text-3xl leading-none text-ink sm:text-[34px]">
                  {formatPrice(computedPrice, currency)}
                  
                </p>
              </div>
              <div className="border-l border-line pl-4 text-[10px] uppercase leading-relaxed tracking-[0.08em] text-muted">
                <p>
                  {selectedCarat} &ndash; {selectedMetal.label}
                </p>
                <p>{selectedOrigin} Diamond</p>
                <p>
                  Size &ndash; {selectedSize.primary}
                  {selectedSize.secondary ? ` ${selectedSize.secondary}` : ""}
                </p>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={handleAddToBag}
                className="flex-1 bg-ink py-3.5 text-xs uppercase tracking-[0.16em] text-cream transition-colors hover:bg-ink/85"
              >
                {addedToBag ? "Added to Bag" : "Add to Bag"}
              </button>
              <button
                type="button"
                aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
                aria-pressed={wishlisted}
                onClick={() => setWishlisted((w) => !w)}
                className="flex size-[46px] shrink-0 items-center justify-center border border-line bg-transparent text-ink transition-colors hover:border-ink"
              >
                <Heart
                  className="size-4"
                  strokeWidth={1.5}
                  fill={wishlisted ? "currentColor" : "none"}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setAssistanceNotice(
                    "Your reservation inquiry has been noted. A specialist can hold this piece for 48 hours."
                  )
                }
                className="border border-line bg-transparent py-3 text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
              >
                Reserve the Piece
              </button>
              <button
                type="button"
                onClick={() =>
                  setAssistanceNotice(
                    "Pro-forma invoice details are prepared upon concierge confirmation."
                  )
                }
                className="border border-line bg-transparent py-3 text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
              >
                Request Invoice
              </button>
            </div>

            {assistanceNotice && (
              <p className="mt-3 border border-line bg-sand/55 px-3.5 py-2.5 text-xs leading-relaxed text-ink">
                {assistanceNotice}
              </p>
            )}

            {/* Personalised Assistance */}
            <div className="mt-6 border-t border-line pt-4">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                Personalised Assistance
              </p>
              <div className="mt-2 divide-y divide-line">
                <button
                  type="button"
                  onClick={() =>
                    setAssistanceNotice(
                      "Our Hatton Garden & Antwerp diamond concierge is available Monday–Saturday, 9am–7pm GMT."
                    )
                  }
                  className="flex w-full items-center justify-between py-3 text-left text-sm text-ink transition-colors hover:text-muted"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="size-4 text-ink" strokeWidth={1.5} aria-hidden="true" />
                    <span>Speak With Concierge</span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAssistanceNotice(
                      "Private virtual and showroom consultations can be arranged for custom carat or sizing requests."
                    )
                  }
                  className="flex w-full items-center justify-between py-3 text-left text-sm text-ink transition-colors hover:text-muted"
                >
                  <span className="flex items-center gap-3">
                    <Headset className="size-4 text-ink" strokeWidth={1.5} aria-hidden="true" />
                    <span>Private Consultation</span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* You May Also Like */}
        <section className="mt-16 sm:mt-20" aria-labelledby="you-may-also-like">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id="you-may-also-like"
              className="font-serif text-2xl font-normal text-ink sm:text-[32px]"
            >
              You May Also Like
            </h2>
            <Link
              href={`/collections/${product.categorySlug}`}
              className="inline-flex items-center gap-2 border-b border-ink/60 pb-1 text-xs tracking-[0.06em] text-ink transition-colors hover:border-ink"
            >
              <span>View All {product.categoryLabel}</span>
              <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
            {product.related.map((item, idx) => (
              <div key={item.id} className={idx === 2 ? "col-span-2 sm:col-span-1" : ""}>
                <ProductCard
                  product={item}
                  badge="NEW ARRIVALS"
                  showWishlist
                  catalogCard
                />
              </div>
            ))}
          </div>
        </section>

        {/* More From Our Collection */}
        <section className="mt-16 sm:mt-20" aria-labelledby="more-from-collection">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id="more-from-collection"
              className="font-serif text-2xl font-normal text-ink sm:text-[32px]"
            >
              More From Our Collection
            </h2>
            <Link
              href="/collections/jewellery"
              className="inline-flex items-center gap-2 border-b border-ink/60 pb-1 text-xs tracking-[0.06em] text-ink transition-colors hover:border-ink"
            >
              <span>Explore All Jewellery</span>
              <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="no-scrollbar mt-6 overflow-x-auto lg:overflow-visible">
            <div className="flex w-max min-w-full gap-4 px-0.5 lg:grid lg:w-full lg:grid-cols-5 lg:gap-6 lg:px-0">
              {MORE_COLLECTIONS.map((col) => (
                <Link
                  key={col.label}
                  href={col.href}
                  className="group block w-[156px] shrink-0 sm:w-[190px] lg:w-auto"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-white transition-colors group-hover:border-ink/60">
                    <SkeletonImage
                      src={col.image}
                      alt={col.label}
                      fill
                      sizes="(min-width: 1024px) 18vw, 190px"
                      className="object-contain p-4 mix-blend-multiply"
                    />
                  </div>
                  <span className="mt-2.5 flex items-center justify-between text-xs tracking-[0.2px] text-ink">
                    <span>{col.label}</span>
                    <ArrowRight
                      className="size-3.5 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
