import Link from "next/link";
import SkeletonImage from "@/components/ui/SkeletonImage";

const steps = [
  {
    step: "STEP 1",
    title: "Choose your diamond",
    description: "Explore shapes, origin and carat weight.",
    image: "/images/step-diamond.png",
  },
  {
    step: "STEP 2",
    title: "Select the metal",
    description: "Choose white, yellow or rose gold.",
    image: "/images/step-metal.png",
  },
  {
    step: "STEP 3",
    title: "Define the setting",
    description: "Refine the proportions and design.",
    image: "/images/step-setting.png",
  },
  {
    step: "STEP 4",
    title: "Review your proposal",
    description: "Approve your personal design with our atelier.",
    image: "/images/step-proposal.png",
  },
] as const;

export default function BespokeSteps() {
  return (
    <section className="mx-auto max-w-[1640px] border-b border-line px-4 py-12 sm:px-8 sm:py-16 lg:px-12 2xl:px-16">
      <div>
        <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl lg:text-[34px]">
          Your design, brought to life
        </h2>
        <p className="mt-1 text-xs text-muted sm:text-sm">
          A simple path from first conversation to your finished jewellery.
        </p>
      </div>

      <ol className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
        {steps.map((item) => (
          <li key={item.step}>
            <Link href="/custom-jewellery" className="block">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-image-neutral">
                <SkeletonImage
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 23vw, 46vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[1.6px] text-muted">{item.step}</p>
              <h3 className="mt-1 font-serif text-base font-normal text-ink sm:text-lg lg:text-xl">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{item.description}</p>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
