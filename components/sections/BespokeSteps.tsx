import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";

const steps = [
  { text: "Choose Diamond", image: "/images/step-diamond.webp" },
  { text: "Select Metal", image: "/images/step-metal.webp" },
  { text: "Define Setting", image: "/images/step-setting.webp" },
  { text: "Review Proposal", image: "/images/step-proposal.webp" },
];

export default function BespokeSteps() {
  return (
    <section className="border-y border-line px-4 py-12 text-center sm:py-16">
      <p className="text-[11px] uppercase tracking-[2.5px] text-muted sm:text-xs">
        Custom Jewellery
      </p>
      <h2 className="mt-2 font-serif text-3xl uppercase leading-none tracking-[-0.5px] sm:mt-3 sm:text-4xl md:text-[50px]">
        Designed For You
      </h2>

      <ol className="mx-auto mt-8 grid max-w-[1160px] grid-cols-2 gap-3 sm:mt-12 sm:gap-5 xl:flex xl:items-center xl:justify-center xl:gap-5">
        {steps.map((step, i) => (
          <li key={step.text} className="contents">
            <div className="relative isolate flex min-h-[168px] w-full flex-col items-center justify-between overflow-hidden border border-line bg-white px-3 pb-4 pt-8 sm:h-[280px] sm:w-[235px] sm:shrink-0 sm:px-5 sm:pb-6 sm:pt-12">
              <span
                aria-hidden
                className="pointer-events-none absolute left-3 top-2 -z-10 font-serif text-3xl leading-none text-ink/15 sm:left-4 sm:top-3 sm:text-5xl"
              >
                {i + 1}
              </span>

              <div className="relative h-[78px] w-full sm:h-[135px]">
                <Image
                  src={step.image}
                  alt={step.text}
                  fill
                  sizes="(min-width: 640px) 185px, 40vw"
                  className="object-contain mix-blend-multiply"
                />
              </div>

              <p className="mt-3 text-xs uppercase tracking-[1.2px] text-ink sm:mt-5 sm:text-sm sm:tracking-[1.4px]">
                {step.text}
              </p>
            </div>

            {i < steps.length - 1 && (
              <Icon name="arrowRight" className="hidden size-6 text-ink/45 xl:block" />
            )}
          </li>
        ))}
      </ol>

      <Link
        href="/custom-jewellery"
        className="group mt-8 inline-flex h-12 items-center gap-3 bg-ink px-7 text-xs uppercase tracking-[1.6px] text-cream transition-colors hover:bg-ink/85 sm:mt-12 sm:h-14 sm:px-9"
      >
        Start Bespoke Design
        <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </section>
  );
}
