import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CustomBuilder, CustomFaqList } from "@/components/sections/CustomJewelleryBuilder";
import Icon, { type IconName } from "@/components/ui/Icon";
import type { FaqItem } from "@/data/categories";

export const metadata: Metadata = {
  title: "Custom Jewellery | Bespoke Diamond Commissions | DETARA",
  description:
    "Commission bespoke diamond rings, earrings, necklaces, and bracelets crafted to order in recycled 14K/18K gold and 950 platinum.",
};

const WHY_CUSTOM: [IconName, string, string][] = [
  [
    "diamond",
    "Direct Atelier Pricing",
    "Work directly with our European cutters and bench setters without traditional retail markups.",
  ],
  [
    "custom",
    "Tailored Proportions",
    "Every gallery, prong, and band is CAD-calibrated to the exact millimetre of your chosen diamond.",
  ],
  [
    "warranty",
    "Master Craftsmanship",
    "Hand-finished in recycled 14K/18K gold or 950 platinum and inspected under 10x magnification.",
  ],
];

const PROCESS_STEPS = [
  {
    title: "Consultation & Diamond Selection",
    text: "Share your vision and choose your diamond shape, carat weight, and origin.",
    image: "/images/step-diamond.webp",
  },
  {
    title: "Precious Metal & CAD",
    text: "Select 14K, 18K Gold or Platinum 950 and review precision 3D CAD renderings.",
    image: "/images/step-metal.webp",
  },
  {
    title: "Atelier Stone Setting",
    text: "Hand-cast, polished, and set by master European bench setters over 3–5 weeks.",
    image: "/images/step-setting.webp",
  },
  {
    title: "Insured Delivery",
    text: "Dispatched worldwide via fully insured express courier with IGI or GIA dossier.",
    image: "/images/step-proposal.webp",
  },
];

const STANDARDS: [IconName, string, string][] = [
  [
    "ring",
    "Precious Metals — 14K, 18K Gold & Platinum 950",
    "Cast in solid recycled Yellow, White, or Rose Gold and 950 Platinum, hallmarked to UK & European Assay Office standards.",
  ],
  [
    "report",
    "Diamond Quality — D–G Colour, VVS–VS Clarity",
    "Every centre diamond is hand-selected for Excellent cut and optical symmetry, with natural and lab-grown options.",
  ],
  [
    "verify",
    "Independent IGI or GIA Certification",
    "Every bespoke piece ships with its official grading report and laser-inscribed girdle number.",
  ],
  [
    "shield",
    "3–5 Weeks Production & 2-Year Warranty",
    "Crafted to order with insured worldwide delivery and comprehensive manufacturing warranty coverage.",
  ],
];

const GALLERY_PIECES = [
  {
    title: "Bespoke Solitaire & Pavé Ring",
    category: "Engagement Rings",
    image: "/images/engagement-ring.webp",
    href: "/collections/rings",
  },
  {
    title: "Graduated Diamond Tennis Necklace",
    category: "Necklaces",
    image: "/images/necklace.webp",
    href: "/collections/necklaces",
  },
  {
    title: "Four-Prong Diamond Tennis Bracelet",
    category: "Bracelets",
    image: "/images/bracelet.webp",
    href: "/collections/bracelets",
  },
  {
    title: "Olive Branch Lab Diamond Drops",
    category: "Earrings",
    image: "/images/earring-2.webp",
    href: "/collections/earrings",
  },
];

const CUSTOM_FAQS: FaqItem[] = [
  {
    question: "How long does a custom piece take to create?",
    answer:
      "Standard bespoke production is 3–5 weeks from final CAD approval and order confirmation.",
  },
  {
    question: "Can I choose between natural and lab-grown diamonds?",
    answer:
      "Yes. We source both conflict-free natural diamonds and certified lab-grown diamonds, each graded by IGI or GIA.",
  },
  {
    question: "Will I see a design preview before casting?",
    answer:
      "Yes. Before your piece enters casting, we share detailed 3D CAD proportions so you can review gallery height, band width, and prong placement.",
  },
  {
    question: "What is your policy on custom-made pieces?",
    answer:
      "Custom-made and personalised pieces are crafted exclusively to your specifications and are covered by our 2-year manufacturing warranty.",
  },
  {
    question: "Do you ship custom commissions internationally?",
    answer:
      "Yes, all bespoke commissions ship worldwide via fully insured express courier with signature-required delivery.",
  },
];

export default function CustomJewelleryPage() {
  return (
    <main className="bg-cream pt-20 text-ink sm:pt-24 lg:pt-44">
      {/* Category-style top header */}
      <div className="mx-auto max-w-[1400px] px-4 pb-10 sm:px-8 sm:pb-14 lg:px-12">
        <nav aria-label="Breadcrumb" className="pt-4 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-ink">Custom Jewellery</li>
          </ol>
        </nav>

        <header className="mx-auto mt-4 max-w-3xl text-center sm:mt-8">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">
            Bespoke Atelier
          </p>
          <h1 className="mt-2 font-serif text-3xl text-ink sm:text-4xl md:text-[50px]">
            Custom Jewellery
          </h1>
          <p className="mt-2.5 text-[11px] uppercase leading-relaxed tracking-[1.4px] text-muted sm:mt-3 sm:text-sm sm:tracking-[1.6px]">
            Bespoke diamond jewellery crafted to order in our European atelier — from first
            sketch to finished heirloom.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#custom-builder"
              className="inline-flex h-12 items-center gap-3 bg-ink px-7 text-xs uppercase tracking-[1.4px] text-cream transition-colors hover:bg-ink/85"
            >
              <span>Design Your Piece</span>
              <Icon name="arrowRight" className="size-4" />
            </a>
            <Link
              href="/collections/custom-jewellery"
              className="inline-flex h-12 items-center border border-line bg-white px-7 text-xs uppercase tracking-[1.4px] text-ink transition-colors hover:border-ink"
            >
              Browse Custom Pieces
            </Link>
          </div>
        </header>
      </div>

      {/* Why Clients Choose Custom Jewellery (Promise.tsx seamless grid style) */}
      <section className="border-y border-line px-4 py-10 text-center sm:py-14 md:px-12 xl:px-[90px]">
        <div className="pb-8 sm:pb-10">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">Bespoke Value</p>
          <h2 className="mt-2 font-serif text-3xl tracking-[-1px] sm:mt-3 sm:text-4xl md:text-[50px]">
            Why Clients Choose Custom Jewellery
          </h2>
        </div>

        <ul className="mx-auto grid max-w-[1260px] grid-cols-1 border-l border-t border-line md:grid-cols-3">
          {WHY_CUSTOM.map(([icon, title, text]) => (
            <li
              key={title}
              className="flex flex-col items-center justify-center border-b border-r border-line bg-white px-6 py-8 sm:px-8 sm:py-10"
            >
              <Icon name={icon} className="mb-3 size-7" />
              <h3 className="text-base tracking-[0.3px] text-ink">{title}</h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted sm:text-sm">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* The DETARA Custom Process (BespokeSteps.tsx style) */}
      <section className="border-b border-line px-4 py-10 text-center sm:py-14 md:py-16">
        <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">
          The DETARA Custom Process
        </p>
        <h2 className="mb-3 mt-2.5 font-serif text-3xl uppercase leading-none tracking-[-1px] sm:mb-4 sm:mt-3 sm:text-4xl md:text-[50px]">
          From Concept To Creation
        </h2>
        <p className="mx-auto max-w-4xl text-balance text-xs uppercase leading-relaxed tracking-[2px] text-muted sm:text-sm sm:tracking-[2.4px]">
          Four transparent stages from initial stone selection to insured worldwide delivery.
        </p>

        <ol className="mx-auto mt-8 grid w-full grid-cols-2 gap-3 sm:mt-12 sm:w-fit sm:gap-5 xl:flex xl:items-center xl:gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.title} className="contents">
              <div className="relative isolate flex min-h-[220px] w-full flex-col items-center justify-between overflow-hidden border border-line bg-white/50 px-3 pb-4 pt-11 sm:h-[330px] sm:w-[250px] sm:shrink-0 sm:px-6 sm:pb-6 sm:pt-16">
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-3 top-2.5 -z-10 font-serif text-4xl font-medium leading-none text-ink/15 sm:left-4 sm:top-3.5 sm:text-6xl"
                >
                  {i + 1}
                </span>

                <div className="relative h-[96px] w-full sm:h-[145px]">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(min-width: 640px) 195px, 42vw"
                    className="object-contain mix-blend-multiply"
                  />
                </div>

                <p className="mt-3 text-balance text-xs leading-5 tracking-[0.4px] sm:mt-6 sm:text-[15px] sm:leading-6 sm:tracking-[0.6px]">
                  {step.text}
                </p>
              </div>

              {i < PROCESS_STEPS.length - 1 && (
                <Icon name="arrowRight" className="hidden size-7 text-ink/60 xl:block" />
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Precious Metals & Diamond Standards (Verification.tsx style 2-column split) */}
      <section className="grid gap-8 border-b border-line px-4 py-12 md:px-12 lg:grid-cols-2 xl:px-[71px]">
        <div className="space-y-5 py-4">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">
            Metals &amp; Diamonds
          </p>
          <h2 className="font-serif text-3xl uppercase leading-[1.05] tracking-[-1px] sm:text-4xl md:text-[50px]">
            Exceptional Standards
          </h2>
          <p className="leading-[26px] text-muted">
            Every bespoke DETARA commission is cast in solid, recycled 14K or 18K gold or 950
            platinum, set with IGI or GIA certified natural or lab-grown diamonds graded D–G in
            colour and VVS–VS in clarity.
          </p>
          <p className="leading-[26px] text-muted">
            All shipments are fully insured from our European workshop to your door, backed by our
            2-year manufacturing warranty.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/contact"
              className="flex h-[50px] w-full items-center justify-center gap-2.5 rounded-sm bg-ink px-6 text-xs uppercase tracking-[1.4px] text-cream transition-colors hover:bg-ink/85 sm:w-auto"
            >
              <span>Speak With Concierge</span>
              <Icon name="arrowRight" className="size-4" />
            </Link>
            <Link
              href="/collections/jewellery"
              className="flex h-[50px] w-full items-center justify-center border border-line bg-white px-6 text-xs uppercase tracking-[1.4px] text-ink transition-colors hover:border-ink sm:w-auto"
            >
              Explore Jewellery
            </Link>
          </div>
        </div>

        <ul className="space-y-5">
          {STANDARDS.map(([icon, title, text]) => (
            <li key={title} className="flex items-start gap-5 border border-ink/10 bg-white p-6">
              <Icon name={icon} />
              <div>
                <h3 className="text-base text-ink">{title}</h3>
                <p className="mt-1.5 text-xs leading-[21.6px] text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Custom Jewellery Gallery (ProductCard grid style) */}
      <section className="border-b border-line px-4 py-12 sm:py-16 md:px-12 xl:px-[71px]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">Portfolio</p>
          <h2 className="mt-2 font-serif text-3xl tracking-[-1px] sm:mt-3 sm:text-4xl md:text-[50px]">
            Custom Jewellery Gallery
          </h2>
        </div>

        <div className="mx-auto mt-8 grid max-w-[1400px] grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-4">
          {GALLERY_PIECES.map((piece) => (
            <Link
              key={piece.title}
              href={piece.href}
              className="group flex flex-col items-center rounded-[6px] border border-transparent bg-cream px-3 pb-5 pt-4 text-center transition-colors duration-300 hover:border-ink sm:px-5 sm:pb-6 sm:pt-5"
            >
              <div className="relative aspect-square w-full">
                <Image
                  src={piece.image}
                  alt={piece.title}
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-contain p-2 mix-blend-multiply"
                />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[1.4px] text-muted">
                {piece.category}
              </p>
              <h3 className="mt-1 text-xs leading-5 text-ink sm:text-base sm:leading-6">
                {piece.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Design Your Custom Piece Configurator */}
      <section
        id="custom-builder"
        className="scroll-mt-28 border-b border-line px-4 py-12 sm:py-16 lg:scroll-mt-36 md:px-12"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">
            Bespoke Configurator
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-[-1px] sm:mt-3 sm:text-4xl md:text-[50px]">
            Design Your Custom Piece
          </h2>
        </div>

        <CustomBuilder />
      </section>

      {/* Custom Jewellery FAQs (CategoryCatalog FAQ style) */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-8 sm:py-20">
        <h2 className="text-center font-serif text-3xl text-ink sm:text-4xl">FAQ</h2>
        <div className="mt-8">
          <CustomFaqList faqs={CUSTOM_FAQS} />
        </div>
      </section>
    </main>
  );
}
