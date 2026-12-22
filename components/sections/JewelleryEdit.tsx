"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import SkeletonImage from "@/components/ui/SkeletonImage";
import { formatPrice, useCurrency } from "@/lib/currency";

type EditItem = {
  id: string;
  name: string;
  spec: string;
  price: number;
  image: string;
  defaultMetal: number;
};

const METALS = [
  { name: "14k white gold", fill: "#c5c8c7" },
  { name: "14k yellow gold", fill: "#b49c71" },
  { name: "18k yellow gold", fill: "#b49c71" },
  { name: "18k rose gold", fill: "#d9b19d" },
] as const;

const TABS: { id: "new" | "best" | "recent"; label: string; items: EditItem[] }[] = [
  {
    id: "new",
    label: "New arrivals",
    items: [
      {
        id: "kiss-1",
        name: "Kiss Oval Ring",
        spec: "Oval-cut diamond · Lab-grown",
        price: 1290,
        image: "/images/ring-2.webp",
        defaultMetal: 1,
      },
      {
        id: "ear-3",
        name: "Kiss Drop Earrings",
        spec: "Pear-cut diamonds · Lab-grown",
        price: 1890,
        image: "/images/earring-gem.webp",
        defaultMetal: 1,
      },
      {
        id: "jewellery-4",
        name: "Sola Pendant",
        spec: "Round-cut diamond",
        price: 790,
        image: "/images/gemstone.webp",
        defaultMetal: 0,
      },
      {
        id: "jewellery-2",
        name: "Lumière Tennis Bracelet",
        spec: "Round brilliant diamonds",
        price: 2450,
        image: "/images/bracelet.webp",
        defaultMetal: 2,
      },
    ],
  },
  {
    id: "best",
    label: "Best sellers",
    items: [
      {
        id: "ring-1",
        name: "Riviera Eternity Ring",
        spec: "Channel-set diamonds · 1.00 ct",
        price: 1290,
        image: "/images/ring-1.webp",
        defaultMetal: 1,
      },
      {
        id: "ear-1",
        name: "Baguette Diamond Huggies",
        spec: "Baguette & round pavé",
        price: 1290,
        image: "/images/earring-1.webp",
        defaultMetal: 2,
      },
      {
        id: "jewellery-9",
        name: "Solstice Diamond Studs",
        spec: "Four-prong round studs",
        price: 1450,
        image: "/images/stud-earrings.webp",
        defaultMetal: 0,
      },
      {
        id: "ring-3",
        name: "Vespera Emerald Eternity",
        spec: "Emerald-cut diamonds",
        price: 1890,
        image: "/images/ring-3.webp",
        defaultMetal: 1,
      },
    ],
  },
  {
    id: "recent",
    label: "Recently viewed",
    items: [
      {
        id: "olive-branch-drop-earrings",
        name: "Olive Branch Drop Earrings",
        spec: "Olive leaf pavé · Lab-grown",
        price: 1850,
        image: "/images/earring-2.webp",
        defaultMetal: 2,
      },
      {
        id: "jewellery-7",
        name: "Aurelia Pear Solitaire",
        spec: "Pear-cut diamond · Botanical",
        price: 2150,
        image: "/images/engagement-ring.webp",
        defaultMetal: 0,
      },
      {
        id: "jewellery-8",
        name: "Noir Brushed Band",
        spec: "Brushed platinum · Onyx accent",
        price: 1350,
        image: "/images/ring-mens.webp",
        defaultMetal: 0,
      },
      {
        id: "jewellery-6",
        name: "Capri Gemstone Drops",
        spec: "Aquamarine & diamond halo",
        price: 1940,
        image: "/images/gemstone.webp",
        defaultMetal: 1,
      },
    ],
  },
];

function EditCard({ item }: { item: EditItem }) {
  const [metalIndex, setMetalIndex] = useState(item.defaultMetal);
  const [saved, setSaved] = useState(false);
  const currency = useCurrency();

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden border border-line/50 bg-image-neutral transition-colors duration-300 group-hover:border-ink">
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={saved}
          className="absolute right-2.5 top-2.5 z-10 p-1.5 text-ink/75 transition-colors hover:text-ink"
        >
          <Icon name="heart" className="size-5" filled={saved} />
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

      {/* Swatches + selected metal label */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {METALS.map((m, i) => (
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
        <span className="ml-1 text-[10px] text-muted">{METALS[metalIndex].name}</span>
      </div>

      <h3 className="mt-2 text-sm font-medium text-ink">
        <Link href={`/products/${item.id}`} className="transition-colors hover:text-muted">
          {item.name}
        </Link>
      </h3>
      <p className="mt-0.5 text-xs text-muted">{item.spec}</p>
      <p className="mt-1.5 text-sm font-medium text-ink">
        {formatPrice(item.price, currency)}
      </p>
    </article>
  );
}

export default function JewelleryEdit() {
  const [activeTab, setActiveTab] = useState<"new" | "best" | "recent">("new");
  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <section className="mx-auto max-w-[1640px] px-4 pb-12 pt-4 sm:px-8 sm:pb-16 lg:px-12 2xl:px-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl lg:text-[34px]">
          The jewellery edit
        </h2>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs sm:gap-x-6">
          {TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveTab(tab.id)}
                className={`border-b pb-1 transition-colors ${
                  active
                    ? "border-ink font-medium text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}

          <Link
            href="/collections/jewellery"
            className="group inline-flex items-center gap-1.5 pb-1 text-ink transition-colors hover:text-muted"
          >
            <span>Shop all</span>
            <Icon
              name="arrowRight"
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
        {current.items.map((item) => (
          <EditCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
