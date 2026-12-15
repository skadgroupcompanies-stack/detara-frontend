"use client";

import Link from "next/link";
import { useState } from "react";
import SkeletonImage from "@/components/ui/SkeletonImage";
import type { Product } from "@/data/home";
import { formatPrice, useCurrency } from "@/lib/currency";

const gradient = (edge: string, middle: string) =>
  `linear-gradient(30deg, ${edge} 8%, ${middle} 54%, ${middle} 58%, ${edge} 92%)`;

const metals = [
  { name: "Platinum", fill: gradient("#b3b2af", "#f7f7f7") },
  { name: "White gold", fill: gradient("#b3b2af", "#f7f7f7") },
  { name: "18k yellow gold", fill: gradient("#e1b94f", "#faf1d8") },
  { name: "14k yellow gold", fill: gradient("#e1b94f", "#faf1d8") },
  { name: "Rose gold", fill: gradient("#ec8a55", "#fcede2") },
];

export default function ProductCard({
  product,
  badge,
  showWishlist = false,
  catalogCard = false,
}: {
  product: Product;
  badge?: string;
  showWishlist?: boolean;
  catalogCard?: boolean;
}) {
  const [metal, setMetal] = useState(2);
  const [saved, setSaved] = useState(false);
  const currency = useCurrency();

  return (
    <article
      className={`flex w-full flex-col items-center overflow-hidden bg-cream text-center transition-colors duration-300 ${
        catalogCard
          ? "rounded-[6px] border border-transparent px-2.5 pb-4 pt-3 hover:border-ink sm:px-4 sm:pb-6 sm:pt-4"
          : "rounded-[10px] border border-transparent px-4 pb-6 pt-4 hover:border-black"
      }`}
    >
      {(badge || showWishlist) && (
        <div className="mb-1.5 flex min-h-6 w-full items-center justify-between gap-1 sm:mb-2">
          {badge ? (
            <span className="rounded-full bg-ink px-2 py-0.5 text-[8px] uppercase tracking-[0.8px] text-cream sm:px-3 sm:py-1 sm:text-[9px]">
              {badge}
            </span>
          ) : (
            <span />
          )}

          {showWishlist && (
            <button
              type="button"
              onClick={() => setSaved((s) => !s)}
              aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
              aria-pressed={saved}
              className="p-1 text-ink transition-opacity hover:opacity-70"
            >
              <svg
                viewBox="0 0 24 24"
                fill={saved ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3.5 sm:size-4"
                aria-hidden
              >
                <path d="M12 20.5s-7.5-4.7-9.2-9.2A5.3 5.3 0 0 1 12 6.6a5.3 5.3 0 0 1 9.2 4.7c-1.7 4.5-9.2 9.2-9.2 9.2Z" />
              </svg>
            </button>
          )}
        </div>
      )}

      <Link
        href={`/products/${product.id}`}
        className={`relative block w-full flex-1 ${
          catalogCard ? "min-h-[125px] sm:min-h-[210px]" : "min-h-[210px]"
        }`}
      >
        <SkeletonImage
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 44vw"
          className="object-contain mix-blend-multiply"
        />
      </Link>

      <div className={`mt-3 flex justify-center sm:mt-4 ${catalogCard ? "gap-1.5 sm:gap-3" : "gap-3"}`}>
        {metals.map((m, i) => (
          <button
            key={m.name}
            type="button"
            aria-label={m.name}
            aria-pressed={metal === i}
            onClick={() => setMetal(i)}
            className={`rounded-full border border-white ${
              catalogCard ? "size-3.5 sm:size-5" : "size-5"
            } ${metal === i ? "shadow-[0_0_0_1.5px_#0d6363] sm:shadow-[0_0_0_2px_#0d6363]" : ""}`}
            style={{ backgroundImage: m.fill }}
          />
        ))}
      </div>

      <h3
        className={`max-w-[240px] text-balance capitalize ${
          catalogCard
            ? "mt-3 text-xs leading-4 sm:mt-5 sm:text-base sm:leading-6"
            : "mt-5 text-sm leading-5 sm:text-base sm:leading-6"
        }`}
      >
        <Link href={`/products/${product.id}`} className="transition-colors hover:text-muted">
          {product.name}
        </Link>
      </h3>
      <p
        className={`leading-none ${
          catalogCard ? "mt-2 text-sm sm:mt-3 sm:text-xl" : "mt-3 text-lg sm:text-xl"
        }`}
      >
        {formatPrice(product.price, currency)}
      </p>
    </article>
  );
}