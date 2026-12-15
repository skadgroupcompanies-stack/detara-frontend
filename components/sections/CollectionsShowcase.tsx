"use client";

import Link from "next/link";
import { useState } from "react";
import { collectionTabs } from "@/data/home";
import Icon from "@/components/ui/Icon";
import SkeletonImage from "@/components/ui/SkeletonImage";

export default function CollectionsShowcase() {
  const [activeId, setActiveId] = useState(collectionTabs[0].id);
  const current = collectionTabs.find((tab) => tab.id === activeId) ?? collectionTabs[0];

  return (
    <section id="rings" className="bg-cream px-4 py-8 sm:py-12 md:px-10 md:py-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[2.8px] text-muted md:text-sm">Curated Catalogue</p>
          <h2 className="mt-2 font-serif text-3xl tracking-[-0.01em] text-ink sm:text-4xl md:text-[50px] md:leading-[1.12]">
            Discover Our Collections
          </h2>
        </div>

        <div className="no-scrollbar mx-auto mt-6 overflow-x-auto md:mt-10">
          <div
            role="tablist"
            aria-label="Collections"
            className="mx-auto flex w-max min-w-full items-center justify-center gap-x-6 border-b border-line/70 px-1 sm:min-w-0 md:gap-x-10 md:px-0"
          >
            {collectionTabs.map((tab) => {
              const isActive = tab.id === current.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(tab.id)}
                  className={`-mb-px shrink-0 whitespace-nowrap border-b-[1.5px] px-1.5 pb-3 text-xs uppercase tracking-[1.8px] transition-colors md:text-[13px] md:tracking-[2px] ${
                    isActive
                      ? "border-ink text-ink"
                      : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          aria-label={current.label}
          className="mt-4 grid gap-3 sm:mt-7 sm:gap-4 md:mt-9 md:gap-5 lg:grid-cols-[1.42fr_1fr]"
        >
          <Link
            href={`/collections/${current.id}`}
            className="group relative flex flex-col overflow-hidden rounded-[6px] border border-line/60 bg-[#f4f1ea] md:aspect-[16/10] md:flex-row md:items-end md:rounded-[8px] md:border-0 md:bg-sand lg:col-start-1 lg:row-start-1 lg:aspect-auto lg:h-full"
          >
            <div className="relative aspect-[16/10] w-full shrink-0 md:absolute md:inset-0 md:aspect-auto md:h-full">
              <SkeletonImage
                src={current.featured.image}
                alt={current.featured.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-top md:object-center"
              />
            </div>

            <div className="relative z-10 p-4 text-ink sm:p-5 md:max-w-md md:p-8 md:text-white xl:p-11">
              <p className="inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[2px] text-muted before:h-px before:w-5 before:bg-ink/40 sm:gap-3 sm:text-[11px] sm:tracking-[2.8px] sm:before:w-7 md:text-white/85 md:before:bg-white/60">
                {current.featured.eyebrow}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-normal leading-[1.08] tracking-[-0.01em] sm:text-3xl md:mt-3 md:text-[42px] xl:text-[54px]">
                {current.featured.title}
                <span className="block text-ink/90 md:text-white/95">{current.featured.italicTitle}</span>
              </h3>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm md:mt-3.5 md:line-clamp-none md:text-white/85 xl:text-[15px]">
                {current.featured.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-2.5 border border-ink px-4 py-2 text-[11px] uppercase tracking-[1.8px] text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-cream sm:mt-5 sm:px-5 sm:py-2.5 sm:text-xs md:mt-6 md:border-white/80 md:bg-black/25 md:px-6 md:text-white md:backdrop-blur-[2px] md:group-hover:border-white md:group-hover:bg-white md:group-hover:text-ink">
                {current.featured.cta}
                <Icon
                  name="arrowRight"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 lg:col-start-2 lg:row-start-1">
            {current.cards.map((card, i) => (
              <Link
                key={`${current.id}-${i}`}
                href={`/collections/${current.id}`}
                className="group flex aspect-square flex-col items-center justify-between overflow-hidden rounded-[8px] border border-transparent bg-[#f4f1ea] p-3 transition-colors duration-300 hover:border-ink/40 sm:p-5"
              >
                <div className="relative w-full flex-1 overflow-hidden rounded-[6px]">
                  <SkeletonImage
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, 48vw"
                    className={
                      card.cover
                        ? "object-cover"
                        : "object-contain p-2 mix-blend-multiply"
                    }
                  />
                </div>
                <div className="mt-2 flex items-center justify-center gap-1.5 text-center sm:mt-3 sm:gap-2">
                  <p className="font-serif text-base tracking-[0.3px] text-ink sm:text-lg md:text-[21px]">
                    {card.title}
                  </p>
                  <Icon
                    name="arrowRight"
                    className="size-3.5 -translate-x-1 text-muted opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-ink group-hover:opacity-100"
                  />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-2 text-center lg:col-start-2 lg:row-start-2">
            <Link
              href={`/collections/${current.id}`}
              className="group inline-flex items-center gap-3 border border-ink px-8 py-3 text-xs uppercase tracking-[2px] text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
            >
              Explore All
              <Icon
                name="arrowRight"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
