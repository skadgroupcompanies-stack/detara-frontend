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
    <section className="border-y border-line px-4 py-14 text-center md:py-16">
      <p className="text-sm uppercase tracking-[2.5px] text-muted md:text-base">Custom Jewellery</p>
      <h2 className="mb-4 mt-3 font-serif text-4xl uppercase leading-none tracking-[-1.1px] md:text-[54px]">
        Designed For You
      </h2>
      <p className="mx-auto max-w-5xl text-balance text-sm uppercase leading-relaxed tracking-[2.8px] text-muted md:text-lg">
        From a first sketch to the finished piece, create jewellery around your exact vision.
      </p>

      <ol className="mx-auto mt-12 grid w-fit gap-5 sm:grid-cols-2 xl:flex xl:items-center xl:gap-6">
        {steps.map((step, i) => (
          <li key={step.text} className="contents">
            <div className="relative isolate flex h-[341px] w-[245px] shrink-0 flex-col items-center overflow-hidden border border-line px-6 pt-16">
              <span aria-hidden className="pointer-events-none absolute left-4 top-4 -z-10 font-serif text-[112px] font-medium leading-[0.8] text-ink/[0.07]">
                {i + 1}
              </span>

              <div className="relative h-[150px] w-full">
                <Image src={step.image} alt="" fill sizes="195px" className="object-contain mix-blend-multiply" />
              </div>

              <p className="mt-8 text-balance text-[15px] capitalize leading-6 tracking-[0.8px]">{step.text}</p>
            </div>

            {i < steps.length - 1 && <Icon name="arrowRight" className="hidden size-7 text-ink/60 xl:block" />}
          </li>
        ))}
      </ol>

      <Link href="#" className="group mt-12 inline-flex h-16 items-center gap-3 bg-ink px-8 text-base uppercase tracking-[1px] text-cream transition-colors hover:bg-ink/85 md:text-xl">
        Start Bespoke Design
        <Icon name="arrowRight" className="size-6 transition-transform group-hover:translate-x-1" />
      </Link>
    </section>
  );
}