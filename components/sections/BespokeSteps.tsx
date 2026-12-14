import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";

const steps = [
  { text: "Choose your diamond shape and carat weight", image: "/images/step-diamond.webp" },
  { text: "Select your metal — 18K Gold or Platinum 950", image: "/images/step-metal.webp" },
  { text: "Specify your setting style and design details", image: "/images/step-setting.webp" },
  { text: "Receive a personalised design proposal", image: "/images/step-proposal.webp" },
];

export default function BespokeSteps() {
  return (
    <section className="border-y border-line px-4 py-10 text-center sm:py-14 md:py-16">
      <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm md:text-base">Custom Jewellery</p>
      <h2 className="mb-3 mt-2.5 font-serif text-3xl uppercase leading-none tracking-[-1.1px] sm:mb-4 sm:mt-3 sm:text-4xl md:text-[54px]">
        Designed For You
      </h2>
      <p className="mx-auto max-w-5xl text-balance text-xs uppercase leading-relaxed tracking-[2.2px] text-muted sm:text-sm sm:tracking-[2.8px] md:text-lg">
        From a first sketch to the finished piece, create jewellery around your exact vision.
      </p>

      <ol className="mx-auto mt-8 grid w-full grid-cols-2 gap-3 sm:mt-12 sm:w-fit sm:gap-5 xl:flex xl:items-center xl:gap-6">
        {steps.map((step, i) => (
          <li key={step.text} className="contents">
            <div className="relative isolate flex min-h-[216px] w-full flex-col items-center justify-between overflow-hidden border border-line bg-white/50 px-3 pb-4 pt-11 sm:h-[330px] sm:w-[250px] sm:shrink-0 sm:px-6 sm:pb-6 sm:pt-16">
              <span aria-hidden className="pointer-events-none absolute left-3 top-2.5 -z-10 font-serif text-4xl font-medium leading-none text-ink/15 sm:left-4 sm:top-3.5 sm:text-6xl">
                {i + 1}
              </span>

              <div className="relative h-[96px] w-full sm:h-[145px]">
                <Image src={step.image} alt="" fill sizes="(min-width: 640px) 195px, 42vw" className="object-contain mix-blend-multiply" />
              </div>

              <p className="mt-3 text-balance text-xs capitalize leading-5 tracking-[0.4px] sm:mt-6 sm:text-[15px] sm:leading-6 sm:tracking-[0.8px]">{step.text}</p>
            </div>

            {i < steps.length - 1 && <Icon name="arrowRight" className="hidden size-7 text-ink/60 xl:block" />}
          </li>
        ))}
      </ol>

      <Link href="/custom-jewellery" className="group mt-8 inline-flex h-12 items-center gap-3 bg-ink px-6 text-xs uppercase tracking-[1.2px] text-cream transition-colors hover:bg-ink/85 sm:mt-12 sm:h-16 sm:px-8 sm:text-base sm:tracking-[1px] md:text-xl">
        Start Bespoke Design
        <Icon name="arrowRight" className="size-5 transition-transform group-hover:translate-x-1 sm:size-6" />
      </Link>
    </section>
  );
}