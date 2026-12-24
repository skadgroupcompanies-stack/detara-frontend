"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import TrustBar from "@/components/sections/TrustBar";
import Icon from "@/components/ui/Icon";
import SkeletonImage from "@/components/ui/SkeletonImage";
import { COMMON_FAQS } from "@/data/categories";
import {
  CARAT_MULTIPLIER,
  METAL_OPTIONS,
  MORE_COLLECTIONS,
  type ProductDetail,
} from "@/data/products";
import { formatPrice, useCurrency } from "@/lib/currency";

type DetailTab = "specs" | "delivery" | "payment" | "warranty";

const RELATED_METALS = [
  { name: "14k white gold", fill: "#c5c8c7" },
  { name: "14k yellow gold", fill: "#b49c71" },
  { name: "18k yellow gold", fill: "#b49c71" },
  { name: "18k rose gold", fill: "#d9b19d" },
] as const;

function RelatedCard({
  item,
}: {
  item: ProductDetail["related"][number];
}) {
  const [metalIdx, setMetalIdx] = useState(1);
  const [saved, setSaved] = useState(false);
  const currency = useCurrency();

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden border border-transparent bg-[#f9f9f9] transition-colors duration-300 group-hover:border-ink">
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={saved}
          className="absolute right-2.5 top-2.5 z-10 p-1.5 text-ink/75 transition-colors hover:text-ink"
        >
          <Icon name="heart" className="size-4.5 sm:size-5" filled={saved} />
        </button>

        <Link href={`/products/${item.id}`} className="relative block size-full">
          <SkeletonImage
            src={item.image}
            alt={item.name}
            fill
            sizes="(min-width: 1024px) 22vw, 46vw"
            className="object-contain p-3 mix-blend-multiply sm:p-5 lg:p-6"
          />
        </Link>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {RELATED_METALS.map((m, i) => (
          <button
            key={m.name}
            type="button"
            aria-label={m.name}
            aria-pressed={metalIdx === i}
            onClick={() => setMetalIdx(i)}
            className={`size-3 rounded-full border border-white transition-shadow ${
              metalIdx === i ? "ring-1 ring-ink ring-offset-1" : "ring-1 ring-line"
            }`}
            style={{ backgroundColor: m.fill }}
          />
        ))}
        <span className="ml-1 text-[10px] text-muted">{RELATED_METALS[metalIdx].name}</span>
      </div>

      <h3 className="mt-2 text-xs font-medium text-ink sm:text-sm">
        <Link href={`/products/${item.id}`} className="transition-colors hover:text-muted">
          {item.name}
        </Link>
      </h3>
      <p className="mt-0.5 text-[11px] text-muted sm:text-xs">Fine diamond piece</p>
      <p className="mt-1.5 text-xs font-medium text-ink sm:text-sm">
        {formatPrice(item.price, currency)}
      </p>
    </article>
  );
}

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
  const [detailTab, setDetailTab] = useState<DetailTab>("specs");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const isNecklace =
    product.categorySlug === "necklaces" ||
    product.subcategoryLabel.toLowerCase().includes("necklace") ||
    product.subcategoryLabel.toLowerCase().includes("pendant");

  const isBracelet =
    product.categorySlug === "bracelets" ||
    product.subcategoryLabel.toLowerCase().includes("bracelet");

  const isRing =
    !isNecklace &&
    !isBracelet &&
    (product.categorySlug === "rings" ||
      product.categorySlug === "kiss-collection" ||
      /\brings?\b/i.test(product.subcategoryLabel));

  const selectedMetal = useMemo(
    () => METAL_OPTIONS.find((m) => m.id === selectedMetalId) ?? METAL_OPTIONS[0],
    [selectedMetalId]
  );

  const computedPrice = useMemo(() => {
    const caratFactor = CARAT_MULTIPLIER[selectedCarat] ?? 1;
    const originFactor = selectedOrigin === "Natural" ? 1.45 : 1;
    return (
      Math.round(
        (product.basePrice * caratFactor * selectedMetal.multiplier * originFactor) / 5
      ) * 5
    );
  }, [product.basePrice, selectedCarat, selectedMetal.multiplier, selectedOrigin]);

  const handleAddToBag = () => {
    setAddedToBag(true);
    setAssistanceNotice(null);
    window.setTimeout(() => setAddedToBag(false), 2200);
  };

  const galleryImages = useMemo(
    () => [
      product.images[0],
      product.images[1],
      product.images[2],
      "/images/settings.png",
    ],
    [product.images]
  );

  useEffect(() => {
    if (previewIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewIndex(null);
      if (e.key === "ArrowRight") {
        setPreviewIndex((i) => (i === null ? null : (i + 1) % galleryImages.length));
      }
      if (e.key === "ArrowLeft") {
        setPreviewIndex((i) =>
          i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewIndex, galleryImages.length]);

  const productFaqs = useMemo(
    () => [
      {
        question: "How do I find my exact size?",
        answer:
          "Measure the inside diameter of a piece that fits comfortably and compare it with our size guide, or speak with our concierge for complimentary sizing assistance.",
      },
      ...COMMON_FAQS,
    ],
    []
  );

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-[1640px] px-4 pb-8 sm:px-8 sm:pb-12 lg:px-12 2xl:px-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-5 text-[11px] text-muted sm:pt-6">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/collections/jewellery" className="transition-colors hover:text-ink">
                All jewellery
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

        {/* Main 2-column PDP Hero */}
        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:items-start lg:gap-12">
          {/* Left: Sticky 2x2 Gallery */}
          <div className="lg:sticky lg:top-28">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {galleryImages.map((src, idx) => {
                const isEditorial = idx === 1 || idx === 3;
                return (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => setPreviewIndex(idx)}
                    aria-label={`Preview ${product.name} image ${idx + 1}`}
                    className="group relative aspect-square overflow-hidden border border-transparent bg-[#f9f9f9] text-left transition-colors duration-300 hover:border-ink/60"
                  >
                    <SkeletonImage
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      priority={idx < 2}
                      sizes="(min-width: 1024px) 28vw, 48vw"
                      className={
                        isEditorial
                          ? "object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                          : "object-contain p-3 mix-blend-multiply sm:p-5"
                      }
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
              <span>Shown in {selectedMetal.label.toLowerCase()}</span>
              <button
                type="button"
                onClick={() => setPreviewIndex(0)}
                className="inline-flex items-center gap-1 text-ink transition-opacity hover:opacity-75"
              >
                <span>View full gallery</span>
                <Icon name="external" className="size-3" />
              </button>
            </div>
          </div>

          {/* Right: Configurator */}
          <div>
            <p className="text-[10px] uppercase tracking-[2px] text-muted">
              {isNecklace
                ? "NECKLACES & PENDANTS"
                : isBracelet
                ? "TENNIS BRACELETS"
                : `${product.categoryLabel} / ${product.subcategoryLabel}`}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-normal leading-tight text-ink sm:text-4xl lg:text-[42px]">
              {product.name}
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
              {product.description}
            </p>

            <div className="mt-5 border-b border-line pb-5">
              <p className="font-serif text-2xl font-normal text-ink sm:text-[32px]">
                {formatPrice(computedPrice, currency)}
              </p>
              <p className="mt-1 text-xs text-muted">
                {isNecklace
                  ? "Round diamond · IGI / GIA grading"
                  : isBracelet
                  ? `Round brilliant cut · ${
                      selectedOrigin === "Lab - Grown" ? "Lab-grown" : "Natural"
                    } diamonds`
                  : isRing
                  ? `${
                      product.name.toLowerCase().includes("emerald")
                        ? "Emerald cut"
                        : product.name.toLowerCase().includes("pear")
                        ? "Pear cut"
                        : product.name.toLowerCase().includes("oval")
                        ? "Oval cut"
                        : "Round brilliant cut"
                    } · ${
                      selectedOrigin === "Lab - Grown" ? "Lab-grown" : "Natural"
                    } diamond`
                  : `${selectedCarat.toLowerCase()} · ${selectedOrigin} diamond · ${selectedMetal.label}`}
              </p>
            </div>

            {/* Diamond origin */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-ink">Diamond origin</span>
                <Link
                  href="/journal"
                  className="inline-flex items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink"
                >
                  <span>Compare origins</span>
                  <Icon name="external" className="size-3" />
                </Link>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["Natural", "Lab - Grown"] as const).map((origin) => {
                  const active = selectedOrigin === origin;
                  return (
                    <button
                      key={origin}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedOrigin(origin)}
                      className={`h-10 border px-3 text-xs transition-colors ${
                        active
                          ? "border-ink bg-soft font-medium text-ink"
                          : "border-line bg-white text-muted hover:border-ink/50 hover:text-ink"
                      }`}
                    >
                      {origin === "Lab - Grown" ? "Lab-grown" : "Natural"}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Metal type */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-ink">Metal type</span>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink"
                >
                  <span>Metal guide</span>
                  <Icon name="external" className="size-3" />
                </Link>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {METAL_OPTIONS.map((metal) => {
                  const active = metal.id === selectedMetalId;
                  return (
                    <button
                      key={metal.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedMetalId(metal.id)}
                      className={`flex h-10 items-center gap-2 border px-2.5 text-left text-[11px] transition-colors ${
                        active
                          ? "border-ink bg-soft font-medium text-ink"
                          : "border-line bg-white text-muted hover:border-ink/50 hover:text-ink"
                      }`}
                    >
                      <span
                        className="size-3 shrink-0 rounded-full border border-white ring-1 ring-line"
                        style={{ backgroundImage: metal.swatch }}
                        aria-hidden
                      />
                      <span className="truncate">{metal.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Diamond carat */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-ink">
                  {isBracelet ? "Total diamond carat weight" : "Centre diamond carat"}
                </span>
                <Link
                  href="/journal"
                  className="inline-flex items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink"
                >
                  <span>Compare sizes</span>
                  <Icon name="external" className="size-3" />
                </Link>
              </div>
              <div
                className={`mt-2 grid gap-2 ${
                  product.caratOptions.length === 5
                    ? "grid-cols-3 sm:grid-cols-5"
                    : "grid-cols-3"
                }`}
              >
                {product.caratOptions.map((carat) => {
                  const active = carat === selectedCarat;
                  return (
                    <button
                      key={carat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCarat(carat)}
                      className={`h-10 border px-2 text-xs transition-colors ${
                        active
                          ? "border-ink bg-soft font-medium text-ink"
                          : "border-line bg-white text-muted hover:border-ink/50 hover:text-ink"
                      }`}
                    >
                      {carat.toLowerCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size selector (omitted for necklaces & pendants) */}
            {!isNecklace && (
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink">{product.sizeHeading}</span>
                  <Link
                    href="/custom-jewellery"
                    className="inline-flex items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink"
                  >
                    <span>
                      {isBracelet
                        ? "Bracelet length guide"
                        : isRing
                        ? "Ring size guide"
                        : "Size guide"}
                    </span>
                    <Icon name="external" className="size-3" />
                  </Link>
                </div>
                <div
                  className={`mt-2 grid gap-1.5 ${
                    isBracelet || isRing
                      ? "grid-cols-4 sm:grid-cols-7"
                      : "grid-cols-4 sm:grid-cols-5"
                  }`}
                >
                  {product.sizeOptions.map((size) => {
                    const active = size.primary === selectedSize.primary;
                    return (
                      <button
                        key={size.primary}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedSize(size)}
                        className={`flex min-h-[42px] flex-col items-center justify-center border px-1.5 py-1 text-center transition-colors ${
                          active
                            ? "border-ink bg-soft text-ink"
                            : "border-line bg-white text-muted hover:border-ink/50 hover:text-ink"
                        }`}
                      >
                        <span className={`text-xs leading-tight ${active ? "font-medium" : ""}`}>
                          {size.primary}
                        </span>
                        {size.secondary && (
                          <span className="text-[9px] leading-tight text-muted">
                            {size.secondary}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Selection summary */}
            <div className="mt-5 border-t border-line pt-4 text-xs">
              <p className="text-[10px] uppercase tracking-[1.4px] text-muted">Your selection</p>
              <p className="mt-1 text-ink">
                {selectedCarat.toLowerCase()} &middot; {selectedMetal.label} &middot;{" "}
                {selectedOrigin === "Lab - Grown" ? "Lab-grown" : "Natural"}
                {!isNecklace &&
                  ` · ${
                    isBracelet
                      ? `${selectedSize.primary} cm`
                      : isRing && selectedSize.secondary
                      ? `US ${selectedSize.primary} / ${selectedSize.secondary}`
                      : selectedSize.primary
                  }`}
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-4 space-y-2.5">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="h-12 flex-1 bg-ink px-6 text-xs font-medium text-cream transition-colors hover:bg-ink/85"
                >
                  {addedToBag ? "Added to bag" : "Add to bag"}
                </button>
                <button
                  type="button"
                  onClick={() => setWishlisted((w) => !w)}
                  aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
                  aria-pressed={wishlisted}
                  className="grid size-12 shrink-0 place-items-center border border-ink/80 bg-white text-ink transition-colors hover:bg-soft"
                >
                  <Icon name="heart" className="size-4.5" filled={wishlisted} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setAssistanceNotice(
                      `Reservation noted for ${product.name} (${selectedCarat}, ${selectedMetal.label}). Our concierge will confirm availability.`
                    )
                  }
                  className="h-11 border border-line bg-white px-3 text-xs text-ink transition-colors hover:border-ink"
                >
                  Reserve this piece
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAssistanceNotice(
                      `Invoice request prepared for ${product.name} at ${formatPrice(computedPrice, currency)}.`
                    )
                  }
                  className="h-11 border border-line bg-white px-3 text-xs text-ink transition-colors hover:border-ink"
                >
                  Request invoice
                </button>
              </div>

              {assistanceNotice && (
                <p className="border border-line bg-soft px-3.5 py-2.5 text-xs leading-relaxed text-ink">
                  {assistanceNotice}
                </p>
              )}
            </div>

            {/* Personalised assistance */}
            <div className="mt-6">
              <p className="text-[10px] uppercase tracking-[1.8px] text-muted">
                PERSONALISED ASSISTANCE
              </p>
              <div className="mt-2 divide-y divide-line border-y border-line">
                <a
                  href="https://wa.me/442046148575"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3 text-xs text-ink transition-colors hover:text-muted"
                >
                  <span>Speak with concierge</span>
                  <Icon name="external" className="size-3.5 text-muted" />
                </a>
                <Link
                  href="/contact"
                  className="group flex items-center justify-between py-3 text-xs text-ink transition-colors hover:text-muted"
                >
                  <span>Private consultation</span>
                  <Icon
                    name="arrowRight"
                    className="size-3.5 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width TrustBar */}
      <TrustBar />

      {/* Dark Editorial Story Split */}
      <section className="grid grid-cols-1 bg-dark text-cream lg:grid-cols-2">
        <div className="relative min-h-[280px] sm:min-h-[380px] lg:min-h-[460px]">
          <SkeletonImage
            src={product.images[1]}
            alt={`${product.name} craftsmanship`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 lg:py-20">
          <p className="text-[10px] uppercase tracking-[2.4px] text-[#b49c71]">
            {product.categoryLabel}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-cream sm:text-4xl lg:text-[44px]">
            Held in light.
          </h2>
          <p className="mt-4 max-w-md text-xs leading-relaxed text-[#d9d5cd] sm:text-sm">
            {product.description} Crafted individually to order in our atelier so every facet
            returns maximum brilliance.
          </p>
        </div>
      </section>

      {/* The Finer Details Split Section */}
      <section className="mx-auto max-w-[1640px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 2xl:px-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.44fr_0.56fr] lg:gap-14">
          <div className="relative aspect-[5/4] w-full overflow-hidden bg-dark">
            <SkeletonImage
              src="/images/settings.png"
              alt="Atelier diamond setting detail"
              fill
              sizes="(min-width: 1024px) 42vw, 96vw"
              className="object-cover object-center"
            />
          </div>

          <div>
            <h2 className="font-serif text-3xl font-normal text-ink sm:text-[36px]">
              The finer details
            </h2>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-b border-line text-xs">
              {(
                [
                  { id: "specs", label: "Specifications" },
                  { id: "delivery", label: "Delivery & returns" },
                  { id: "payment", label: "Payment options" },
                  { id: "warranty", label: "Warranty & care" },
                ] as const
              ).map((tab) => {
                const active = detailTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDetailTab(tab.id)}
                    className={`border-b-2 pb-2.5 transition-colors ${
                      active
                        ? "border-ink font-medium text-ink"
                        : "border-transparent text-muted hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {detailTab === "specs" && (
              <div className="mt-2">
                <dl className="divide-y divide-line text-xs">
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-muted">Diamond origin</dt>
                    <dd className="font-medium text-ink">
                      {selectedOrigin === "Lab - Grown" ? "Lab-grown" : "Natural"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-muted">Category</dt>
                    <dd className="font-medium text-ink">{product.subcategoryLabel}</dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-muted">Total carat weight</dt>
                    <dd className="font-medium text-ink">{selectedCarat.toLowerCase()}</dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-muted">Metal</dt>
                    <dd className="font-medium text-ink">{selectedMetal.label}</dd>
                  </div>
                  {!isNecklace && (
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-muted">
                        {isBracelet ? "Bracelet length" : "Selected size"}
                      </dt>
                      <dd className="font-medium text-ink">
                        {isBracelet
                          ? `${selectedSize.primary} cm`
                          : isRing && selectedSize.secondary
                          ? `US ${selectedSize.primary} / ${selectedSize.secondary}`
                          : selectedSize.primary}
                      </dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-muted">Grading report</dt>
                    <dd className="font-medium text-ink">Independent IGI / GIA certification</dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-xs font-medium text-ink">Diamond certification</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Request the independent grading report for your selected diamond, and verify
                    its details before purchase.
                  </p>
                  <Link
                    href="/contact"
                    className="group mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-ink transition-colors hover:text-muted"
                  >
                    <span>Ask the concierge</span>
                    <Icon
                      name="arrowRight"
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            )}

            {detailTab === "delivery" && (
              <div className="mt-5 space-y-3 text-xs leading-relaxed text-muted sm:text-sm">
                <p>
                  Standard production is 3–5 weeks from order confirmation, as each piece is made
                  to order.
                </p>
                <p>
                  All orders ship worldwide via fully insured express courier with signature on
                  delivery. Standard non-custom items include a 14-day return window.
                </p>
              </div>
            )}

            {detailTab === "payment" && (
              <div className="mt-5 space-y-3 text-xs leading-relaxed text-muted sm:text-sm">
                <p>
                  We accept Visa, Mastercard, PayPal, Apple Pay, Klarna, and bank wire transfer
                  across GBP, EUR, USD, and NOK.
                </p>
                <p>Custom invoice links are available upon request from our concierge team.</p>
              </div>
            )}

            {detailTab === "warranty" && (
              <div className="mt-5 space-y-3 text-xs leading-relaxed text-muted sm:text-sm">
                <p>
                  Every DETARA piece is hallmarked to UK Assay Office standards and covered by our
                  2-year manufacturing warranty.
                </p>
                <p>
                  Complimentary ultrasonic cleaning and prong checks are available through our
                  atelier care service.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* You may also like */}
      <section className="mx-auto max-w-[1640px] border-t border-line px-4 py-12 sm:px-8 sm:py-16 lg:px-12 2xl:px-16">
        <div>
          <h2 className="font-serif text-2xl font-normal text-ink sm:text-[32px]">
            You may also like
          </h2>
          <p className="mt-1 text-xs text-muted sm:text-sm">Discover more diamond jewellery.</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {product.related.slice(0, 4).map((item) => (
            <RelatedCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* More from our collection */}
      <section className="mx-auto max-w-[1640px] border-t border-line px-4 py-12 sm:px-8 sm:py-16 lg:px-12 2xl:px-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-2xl font-normal text-ink sm:text-[32px]">
            More from our collection
          </h2>
          <Link
            href="/collections/jewellery"
            className="group inline-flex items-center gap-2 text-xs font-medium text-ink transition-colors hover:text-muted"
          >
            <span>Explore all jewellery</span>
            <Icon
              name="arrowRight"
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="no-scrollbar mt-5 flex gap-3 overflow-x-auto sm:gap-4 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible">
          {MORE_COLLECTIONS.map((col) => (
            <Link
              key={col.label}
              href={col.href}
              className="group block w-[132px] shrink-0 sm:w-[164px] lg:w-auto"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden border border-transparent bg-[#f9f9f9] transition-colors duration-300 group-hover:border-ink">
                <SkeletonImage
                  src={col.image}
                  alt={col.label}
                  fill
                  sizes="(min-width: 1024px) 18vw, 164px"
                  className="object-contain p-2 mix-blend-multiply sm:p-3"
                />
              </div>
              <span className="mt-2.5 flex items-center justify-between text-xs font-medium text-ink">
                <span className="truncate">{col.label}</span>
                <Icon
                  name="arrowRight"
                  className="size-3.5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Category Questions */}
      <section className="border-t border-line bg-cream">
        <div className="mx-auto grid max-w-[1640px] grid-cols-1 gap-8 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12 lg:px-12 2xl:px-16">
          <div>
            <h2 className="font-serif text-3xl font-normal text-ink sm:text-[36px]">
              {product.categoryLabel} questions
            </h2>
            <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-muted sm:text-sm">
              Sizing, certification and care for your diamond piece.
            </p>
          </div>

          <div className="divide-y divide-line border-t border-b border-line">
            {productFaqs.map((faq, idx) => {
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

      {/* Private Single-Image Preview Lightbox */}
      {previewIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} image ${previewIndex + 1} preview`}
          onClick={() => setPreviewIndex(null)}
        >
          <div
            className="relative flex w-full max-w-3xl flex-col bg-cream p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div>
                <p className="font-serif text-lg text-ink">{product.name}</p>
                <p className="text-[11px] text-muted">
                  0{previewIndex + 1} / 0{galleryImages.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewIndex(null)}
                aria-label="Close preview"
                className="p-1.5 text-ink transition-opacity hover:opacity-70"
              >
                <Icon name="close" className="size-5" />
              </button>
            </div>

            <div className="relative mt-4 aspect-square max-h-[68vh] w-full bg-[#f9f9f9]">
              <SkeletonImage
                key={`preview-${previewIndex}`}
                src={galleryImages[previewIndex]}
                alt={`${product.name} preview ${previewIndex + 1}`}
                fill
                sizes="(min-width: 768px) 680px, 92vw"
                className={
                  previewIndex === 1 || previewIndex === 3
                    ? "object-cover object-center"
                    : "object-contain p-6 mix-blend-multiply sm:p-10"
                }
              />

              <button
                type="button"
                onClick={() =>
                  setPreviewIndex(
                    (previewIndex - 1 + galleryImages.length) % galleryImages.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center border border-line bg-white/90 text-ink transition-colors hover:border-ink hover:bg-white"
              >
                <Icon name="arrowLeft" className="size-4" />
              </button>

              <button
                type="button"
                onClick={() => setPreviewIndex((previewIndex + 1) % galleryImages.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center border border-line bg-white/90 text-ink transition-colors hover:border-ink hover:bg-white"
              >
                <Icon name="arrowRight" className="size-4" />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {galleryImages.map((src, idx) => {
                const active = idx === previewIndex;
                return (
                  <button
                    key={`thumb-${src}-${idx}`}
                    type="button"
                    onClick={() => setPreviewIndex(idx)}
                    aria-label={`Select image ${idx + 1}`}
                    className={`relative aspect-square overflow-hidden border bg-[#f9f9f9] transition-colors ${
                      active ? "border-ink" : "border-line/60 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <SkeletonImage
                      src={src}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      sizes="120px"
                      className={
                        idx === 1 || idx === 3
                          ? "object-cover object-center"
                          : "object-contain p-2 mix-blend-multiply"
                      }
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
