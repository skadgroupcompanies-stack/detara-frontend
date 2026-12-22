"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import SkeletonImage from "@/components/ui/SkeletonImage";

const SLIDES = [
  {
    eyebrow: "The Kiss Collection",
    title: "Made to be\nclose to you.",
    description:
      "Fine diamonds, considered design and pieces made to be worn for a lifetime.",
    cta: "Explore the collection",
    href: "/collections/kiss-collection",
    image: "/images/hero.png",
    alt: "Model wearing fine diamond jewellery from the DETARA Kiss Collection",
  },
  {
    eyebrow: "Signature Rings",
    title: "Crafted for\nevery chapter.",
    description:
      "Certified natural and lab-grown diamonds set in recycled 14K, 18K gold and 950 platinum.",
    cta: "Explore rings",
    href: "/collections/rings",
    image: "/images/collection-rings.webp",
    alt: "Model wearing a solitaire diamond engagement ring",
  },
  {
    eyebrow: "Diamond Earrings",
    title: "Light in every\nmovement.",
    description:
      "Sculptural huggies, drops and classic studs graded D–G colour and VVS clarity.",
    cta: "Explore earrings",
    href: "/collections/earrings",
    image: "/images/collection-earrings.webp",
    alt: "Model wearing diamond hoop and drop earrings",
  },
] as const;

const AUTOPLAY_MS = 5500;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const current = SLIDES[index];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index]);

  const nextSlide = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section className="relative mt-[57px] h-[calc(100svh-57px)] max-h-[840px] min-h-[500px] w-full overflow-hidden bg-dark lg:mt-[106px] lg:h-[calc(100svh-106px)]">
      {/* Full-width smooth sliding editorial images */}
      <div
        className="absolute inset-0 flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, i) => (
          <div
            key={slide.eyebrow}
            aria-hidden={i !== index}
            className="relative h-full w-full shrink-0 overflow-hidden"
          >
            <SkeletonImage
              src={slide.image}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Subtle directional scrim for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/30 to-transparent lg:bg-gradient-to-r lg:from-dark/80 lg:via-dark/35 lg:to-transparent"
      />

      {/* Editorial overlay aligned to site container */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1640px] flex-col justify-end px-4 pb-10 text-cream sm:px-8 sm:pb-14 lg:px-12 lg:pb-20 2xl:px-16">
        <div className="max-w-2xl">
          <div key={current.eyebrow} className="nf-fade-up">
            <p className="text-[11px] uppercase tracking-[2.4px] text-[#d9d5cd] sm:text-[13px] sm:tracking-[2.8px]">
              {current.eyebrow}
            </p>
            <h1 className="mt-3 whitespace-pre-line font-serif text-[40px] font-normal leading-[1.06] tracking-[-0.01em] text-cream sm:mt-3.5 sm:text-6xl lg:mt-4 lg:text-[74px] xl:text-[82px] xl:leading-[88px]">
              {current.title}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#ddd7cd] sm:mt-5 sm:text-lg">
              {current.description}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5 sm:mt-8 sm:gap-7">
            <Link
              href={current.href}
              className="group inline-flex h-12 items-center gap-3 bg-cream px-7 text-xs font-medium tracking-[0.8px] text-ink transition-colors hover:bg-white sm:h-[52px] sm:gap-3.5 sm:px-9 sm:text-sm"
            >
              <span>{current.cta}</span>
              <Icon
                name="arrowRight"
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero collection"
                className="text-xs tabular-nums tracking-[1.6px] text-[#d9d5cd] transition-colors hover:text-cream sm:text-sm"
              >
                0{index + 1} / 0{SLIDES.length}
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                {SLIDES.map((s, i) => {
                  const isActive = i === index;
                  return (
                    <button
                      key={s.eyebrow}
                      type="button"
                      role="tab"
                      aria-label={`Show ${s.eyebrow}`}
                      aria-selected={isActive}
                      onClick={() => setIndex(i)}
                      className="group flex h-6 items-center py-2"
                    >
                      <span
                        className={`relative block h-[2px] overflow-hidden bg-cream/30 transition-[width] duration-300 ${
                          isActive ? "w-10" : "w-4 group-hover:bg-cream/60"
                        }`}
                      >
                        {isActive && (
                          <span
                            key={`progress-${index}`}
                            style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                            className="hero-progress block h-full w-full bg-cream"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
