import Link from "next/link";
import Icon from "@/components/ui/Icon";
import SkeletonImage from "@/components/ui/SkeletonImage";

export default function CustomAtelierBanner() {
  return (
    <section className="relative min-h-[500px] w-full overflow-hidden bg-dark text-cream sm:min-h-[540px] lg:min-h-[580px] xl:min-h-[620px]">
      {/* Full-width background atelier image */}
      <SkeletonImage
        src="/images/settings.png"
        alt="Master diamond setter working on a bespoke gold ring"
        fill
        sizes="100vw"
        className="object-cover object-[75%_25%] sm:object-center"
      />

      {/* Directional dark scrim for crisp text legibility without hiding the upper craft detail */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-dark via-dark/75 via-45% to-transparent lg:bg-gradient-to-r lg:from-dark/90 lg:via-dark/50 lg:to-transparent"
      />

      {/* Editorial overlay aligned to site container */}
      <div className="relative z-10 mx-auto flex min-h-[500px] max-w-[1640px] flex-col justify-end px-4 pb-8 pt-44 sm:min-h-[540px] sm:px-8 sm:pb-12 sm:pt-36 lg:min-h-[580px] lg:justify-center lg:px-12 lg:py-20 xl:min-h-[620px] 2xl:px-16">
        <div className="max-w-xl">
          <p className="text-[10px] uppercase tracking-[2.4px] text-[#d9d5cd] sm:text-[11px] sm:tracking-[2.6px]">
            Custom Jewellery
          </p>
          <h2 className="mt-2 font-serif text-[26px] font-normal leading-[1.1] tracking-[-0.01em] text-cream sm:mt-3.5 sm:text-4xl lg:text-[48px] xl:text-[56px]">
            From your story
            <br />
            to a lasting piece.
          </h2>
          <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#ddd7cd] sm:mt-4 sm:text-base">
            Work with our atelier to choose the diamond, setting and precious metal. Every detail
            is considered with you.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-5">
            <Link
              href="/custom-jewellery"
              className="group inline-flex h-10 items-center gap-2 bg-cream px-4 text-[11px] font-medium tracking-[0.4px] text-ink transition-colors hover:bg-white sm:h-[50px] sm:gap-3 sm:px-8 sm:text-sm sm:tracking-[0.6px]"
            >
              <span>Start bespoke design</span>
              <Icon
                name="arrowRight"
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 sm:size-4"
              />
            </Link>

            <Link
              href="/contact"
              className="group inline-flex h-10 items-center gap-2 border border-[#7D7971] bg-dark/50 px-4 text-[11px] tracking-[0.4px] text-cream transition-colors hover:border-cream sm:h-[50px] sm:gap-2.5 sm:px-6 sm:text-sm sm:tracking-[0.6px]"
            >
              <span>Book consultation</span>
              <Icon
                name="arrowRight"
                className="size-3 transition-transform duration-200 group-hover:translate-x-1 sm:size-3.5"
              />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-[#69665E]/70 pt-3.5 text-[10px] uppercase tracking-[1.4px] text-[#d9d5cd]/85 sm:mt-10 sm:gap-x-6 sm:gap-y-2 sm:pt-5 sm:text-[11px] sm:tracking-[1.6px]">
            <span>IGI &amp; GIA Certified</span>
            <span>3–5 Weeks Production</span>
            <span>18K Gold &amp; Platinum 950</span>
          </div>
        </div>
      </div>
    </section>
  );
}
