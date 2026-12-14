import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function OfferBanner() {
  return (
    <section className="relative w-full bg-[#f4f1ec] lg:aspect-[3/1]">
      {/* image: on top for phones and tablets, full background on desktop */}
      <div className="relative h-60 w-full sm:h-72 lg:absolute lg:inset-0 lg:h-auto">
        <Image
          src="/images/offer.webp"
          alt="Diamond tennis bracelet on an ivory gift box with satin ribbon"
          fill
          sizes="100vw"
          className="object-cover object-right"
        />
      </div>

      {/* text block */}
      <div className="relative flex flex-col items-center px-4 py-10 text-center sm:px-6 lg:absolute lg:inset-y-0 lg:left-[7.5%] lg:w-[41%] lg:justify-center lg:p-0">
        <p className="flex w-full items-center gap-[1.6vw] text-xs uppercase tracking-[0.25em] before:h-px before:flex-1 before:bg-ink/20 after:h-px after:flex-1 after:bg-ink/20 lg:text-[clamp(11px,1vw,15px)]">
          Limited Time Offer
        </p>

        <h2 className="mt-4 font-serif text-4xl leading-[1.05] lg:mt-[1.8vw] lg:text-[clamp(32px,4.6vw,68px)]">
          Elevate Your Elegance
          <span className="block text-3xl lg:text-[clamp(26px,3.5vw,52px)]">with Exclusive Offer</span>
        </h2>

        <div className="mt-6 flex items-center gap-4 sm:gap-8 lg:mt-[1.6vw] lg:gap-[3.2vw]">
          <div className="uppercase">
            <p className="text-xs tracking-[0.25em] lg:text-[clamp(11px,1vw,15px)]">Up to</p>
            <p className="font-serif text-5xl leading-none lg:text-[clamp(38px,5.2vw,76px)]">
              20% <span className="text-3xl lg:text-[clamp(24px,3vw,44px)]">off</span>
            </p>
            <p className="mt-1 text-[11px] tracking-[0.2em] lg:text-[clamp(10px,0.9vw,14px)]">On selected styles</p>
          </div>

          <span aria-hidden className="h-24 w-px bg-ink/30 lg:h-[7vw]" />

          <div className="flex flex-col items-center gap-2 uppercase lg:gap-[0.8vw]">
            <Icon name="diamond" className="size-8 lg:size-[clamp(26px,2.6vw,40px)]" />
            <p className="text-sm leading-6 tracking-[0.2em] lg:text-[clamp(12px,1.25vw,18px)] lg:leading-[1.6]">
              A timeless gift<br />of luxury
            </p>
          </div>
        </div>

        <Link
          href="#"
          className="mt-8 inline-flex items-center gap-4 bg-[#ddd5c9] px-8 py-3 font-serif text-lg transition-colors hover:bg-[#d0c6b7] sm:px-12 sm:text-xl lg:mt-[2.4vw] lg:px-[3.6vw] lg:py-[0.9vw] lg:text-[clamp(14px,1.3vw,19px)]"
        >
          Shop The Offer <Icon name="arrowRight" className="size-5 lg:size-[1.2em]" />
        </Link>
      </div>
    </section>
  );
}