import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function OfferBanner() {
  return (
    <section className="relative w-full bg-[#f4f1ec] lg:aspect-[3/1]">
      {/* image: on top for phones and tablets, full background on desktop */}
      <div className="relative h-48 w-full sm:h-64 lg:absolute lg:inset-0 lg:h-auto">
        <Image
          src="/images/offer.webp"
          alt="Diamond tennis bracelet on an ivory gift box with satin ribbon"
          fill
          sizes="100vw"
          className="object-cover object-center sm:object-right"
        />
      </div>

      {/* text block */}
      <div className="relative flex flex-col items-center px-4 py-8 text-center sm:px-6 sm:py-10 lg:absolute lg:inset-y-0 lg:left-[7.5%] lg:w-[41%] lg:justify-center lg:p-0">
        <p className="flex w-full items-center gap-3 text-[11px] uppercase tracking-[0.22em] before:h-px before:flex-1 before:bg-ink/20 after:h-px after:flex-1 after:bg-ink/20 sm:gap-[1.6vw] sm:text-xs sm:tracking-[0.25em] lg:text-[clamp(11px,1vw,15px)]">
          Limited Time Offer
        </p>

        <h2 className="mt-3 font-serif text-3xl leading-[1.06] sm:mt-4 sm:text-4xl lg:mt-[1.8vw] lg:text-[clamp(32px,4.6vw,68px)]">
          Elevate Your Elegance
          <span className="block text-2xl sm:text-3xl lg:text-[clamp(26px,3.5vw,52px)]">with Exclusive Offer</span>
        </h2>

        <div className="mt-5 flex items-center gap-4 sm:mt-6 sm:gap-8 lg:mt-[1.6vw] lg:gap-[3.2vw]">
          <div className="uppercase">
            <p className="text-[11px] tracking-[0.22em] sm:text-xs sm:tracking-[0.25em] lg:text-[clamp(11px,1vw,15px)]">Up to</p>
            <p className="font-serif text-4xl leading-none sm:text-5xl lg:text-[clamp(38px,5.2vw,76px)]">
              20% <span className="text-2xl sm:text-3xl lg:text-[clamp(24px,3vw,44px)]">off</span>
            </p>
            <p className="mt-1 text-[10px] tracking-[0.16em] sm:text-[11px] sm:tracking-[0.2em] lg:text-[clamp(10px,0.9vw,14px)]">On selected styles</p>
          </div>

          <span aria-hidden className="h-16 w-px bg-ink/30 sm:h-24 lg:h-[7vw]" />

          <div className="flex flex-col items-center gap-1.5 uppercase sm:gap-2 lg:gap-[0.8vw]">
            <Icon name="diamond" className="size-6 sm:size-8 lg:size-[clamp(26px,2.6vw,40px)]" />
            <p className="text-xs leading-5 tracking-[0.16em] sm:text-sm sm:leading-6 sm:tracking-[0.2em] lg:text-[clamp(12px,1.25vw,18px)] lg:leading-[1.6]">
              A timeless gift<br />of luxury
            </p>
          </div>
        </div>

        <Link
          href="/collections/jewellery"
          className="mt-6 inline-flex w-full max-w-[260px] items-center justify-center gap-3 bg-[#ddd5c9] px-7 py-3 font-serif text-base transition-colors hover:bg-[#d0c6b7] sm:mt-8 sm:w-auto sm:max-w-none sm:gap-4 sm:px-12 sm:text-xl lg:mt-[2.4vw] lg:px-[3.6vw] lg:py-[0.9vw] lg:text-[clamp(14px,1.3vw,19px)]"
        >
          Shop The Offer <Icon name="arrowRight" className="size-4 sm:size-5 lg:size-[1.2em]" />
        </Link>
      </div>
    </section>
  );
}