import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon, { type IconName } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "About DETARA | European Diamond Jewellery",
  description:
    "Discover the story, craftsmanship, ethical diamond sourcing, and independent IGI/GIA certification behind DETARA.",
};

const FOUNDATIONS: [IconName, string, string][] = [
  [
    "diamond",
    "Certified Diamonds",
    "Every centre diamond is independently graded by IGI or GIA with full laser-inscribed dossier verification.",
  ],
  [
    "shield",
    "Ethical Sourcing",
    "100% conflict-free natural diamonds and certified lab-grown stones paired with recycled solid gold and 950 platinum.",
  ],
  [
    "custom",
    "Bespoke Craftsmanship",
    "Made to order in our European partner ateliers and inspected under 10x magnification before insured dispatch.",
  ],
];

const QUALITY_DETAILS: [IconName, string, string][] = [
  [
    "ring",
    "Comfort-Fit Profiles",
    "Gently contoured inner shanks engineered for effortless all-day wear without sharp edges.",
  ],
  [
    "care",
    "Micro-Pavé Precision",
    "Diamonds set under stereo-microscope for minimal visible metal and uninterrupted light return.",
  ],
  [
    "warranty",
    "Hallmarked Purity",
    "Solid 14K, 18K gold, and 950 platinum stamped to UK and European Assay Office standards.",
  ],
  [
    "lifetime",
    "2-Year Warranty & Care",
    "Comprehensive manufacturing coverage alongside complimentary cleaning and prong inspection.",
  ],
];

const STATS = [
  { value: "2020", label: "Diamond Trade Origins" },
  { value: "IGI & GIA", label: "Independent Certification" },
  { value: "3–5 Weeks", label: "Made-to-Order Production" },
  { value: "100%", label: "Insured Worldwide Courier" },
];

const TIMELINE = [
  {
    year: "2020",
    title: "Antwerp & Hatton Garden Foundations",
    description:
      "Entered the European diamond trade, forging direct relationships with master cutters and gemmologists.",
  },
  {
    year: "2022",
    title: "Lab-Grown & Ethical Expansion",
    description:
      "Integrated certified CVD and HPHT lab-grown diamonds alongside traceable natural stones.",
  },
  {
    year: "2023",
    title: "Bespoke Atelier Partnerships",
    description:
      "Established dedicated small-batch bench production for custom engagement and eternity commissions.",
  },
  {
    year: "2024",
    title: "Scandinavian Design Language",
    description:
      "Refined our signature minimal silhouettes, balancing delicate prongs with lasting structural integrity.",
  },
  {
    year: "2025",
    title: "UK & European Registry",
    description:
      "Formalised DETARA LTD in England & Wales with insured international courier fulfilment.",
  },
  {
    year: "2026",
    title: "DETARA Launches",
    description:
      "Opened our direct-to-collector digital house, bringing certified diamond jewellery to clients worldwide.",
  },
];

const ATELIER_STEPS = [
  { text: "Curated IGI & GIA diamond matching", image: "/images/step-diamond.webp" },
  { text: "Cast in recycled 14K, 18K Gold or Platinum 950", image: "/images/step-metal.webp" },
  { text: "Hand-polished & set under 10x loupe", image: "/images/step-setting.webp" },
  { text: "Delivered worldwide with full insurance", image: "/images/step-proposal.webp" },
];

const CERT_CARDS: [IconName, string, string][] = [
  [
    "report",
    "IGI or GIA Grading Dossier",
    "Every centre stone arrives with an internationally recognised grading report detailing Cut, Colour, Clarity, and Carat.",
  ],
  [
    "verify",
    "Laser-Inscribed Verification",
    "Each diamond girdle carries a microscopic report number verifiable directly through official IGI and GIA registries.",
  ],
  [
    "globe",
    "Insured Global Delivery",
    "Dispatched worldwide via tracked, signature-required courier with 100% transit insurance.",
  ],
  [
    "concierge",
    "Dedicated Diamond Concierge",
    "Direct access to specialists in London and Antwerp for sizing, metal, and bespoke guidance.",
  ],
];

export default function AboutPage() {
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
            <li className="text-ink">About DETARA</li>
          </ol>
        </nav>

        <header className="mx-auto mt-4 max-w-3xl text-center sm:mt-8">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">
            About DETARA
          </p>
          <h1 className="mt-2 font-serif text-3xl text-ink sm:text-4xl md:text-[50px]">
            Exceptional Quality. Timeless Design.
          </h1>
          <p className="mt-2.5 text-[11px] uppercase leading-relaxed tracking-[1.4px] text-muted sm:mt-3 sm:text-sm sm:tracking-[1.6px]">
            Certified diamond jewellery crafted to order with lasting precision, quiet elegance,
            and transparent European standards.
          </p>
        </header>
      </div>

      {/* Philosophy Split (Verification.tsx style) */}
      <section className="grid items-center gap-8 border-y border-line px-4 py-12 md:px-12 lg:grid-cols-2 xl:px-[71px]">
        <div className="space-y-5 py-4">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">Our Philosophy</p>
          <h2 className="font-serif text-3xl uppercase leading-[1.05] tracking-[-1px] sm:text-4xl md:text-[50px]">
            Modern Elegance, Permanent Presence
          </h2>
          <p className="leading-[26px] text-muted">
            DETARA was founded with a clear conviction: fine diamond jewellery should honour both
            architectural clarity and enduring craftsmanship. Every ring, earring, necklace, and
            bracelet is made to order using certified natural and lab-grown diamonds.
          </p>
          <p className="leading-[26px] text-muted">
            Our journey began in the diamond trade in 2020 before launching DETARA as a
            direct-to-collector house in 2026 — uniting Antwerp and Hatton Garden sourcing with
            Scandinavian restraint.
          </p>
          <blockquote className="border-l-2 border-ink pl-5 font-serif text-xl leading-relaxed text-ink">
            &ldquo;Every diamond carries a story; our craft is simply to set it in light.&rdquo;
          </blockquote>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-white">
          <Image
            src="/images/step-setting.webp"
            alt="Craftsmanship and diamond setting at DETARA"
            fill
            priority
            sizes="(min-width: 1024px) 44vw, 95vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Foundations (Promise.tsx seamless grid) */}
      <section className="border-b border-line px-4 py-10 text-center sm:py-14 md:px-12 xl:px-[90px]">
        <div className="pb-8 sm:pb-10">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">Foundations</p>
          <h2 className="mt-2 font-serif text-3xl tracking-[-1px] sm:mt-3 sm:text-4xl md:text-[50px]">
            The Foundations Of Every Piece
          </h2>
        </div>

        <ul className="mx-auto grid max-w-[1260px] grid-cols-1 border-l border-t border-line md:grid-cols-3">
          {FOUNDATIONS.map(([icon, title, text]) => (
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

      {/* Quality Not Seen, Felt Every Day (Verification.tsx split) */}
      <section className="grid gap-8 border-b border-line px-4 py-12 md:px-12 lg:grid-cols-2 xl:px-[71px]">
        <div className="space-y-5 py-4">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">Quiet Craft</p>
          <h2 className="font-serif text-3xl uppercase leading-[1.05] tracking-[-1px] sm:text-4xl md:text-[50px]">
            Quality Not Seen, Felt Every Day
          </h2>
          <p className="leading-[26px] text-muted">
            True luxury reveals itself in proportion, weight, and the effortless comfort of a piece
            designed to be worn for decades.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/collections/jewellery"
              className="flex h-[50px] w-full items-center justify-center gap-2.5 rounded-sm bg-ink px-6 text-xs uppercase tracking-[1.4px] text-cream transition-colors hover:bg-ink/85 sm:w-auto"
            >
              <span>Explore Jewellery</span>
              <Icon name="arrowRight" className="size-4" />
            </Link>
            <Link
              href="/journal"
              className="flex h-[50px] w-full items-center justify-center border border-line bg-white px-6 text-xs uppercase tracking-[1.4px] text-ink transition-colors hover:border-ink sm:w-auto"
            >
              Read The Journal
            </Link>
          </div>
        </div>

        <ul className="space-y-5">
          {QUALITY_DETAILS.map(([icon, title, text]) => (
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

      {/* Key Metrics (Promise.tsx seamless 4-col grid) */}
      <section className="border-b border-line px-4 py-10 text-center sm:py-12 md:px-12 xl:px-[90px]">
        <ul className="mx-auto grid max-w-[1260px] grid-cols-2 border-l border-t border-line lg:grid-cols-4">
          {STATS.map((stat) => (
            <li
              key={stat.label}
              className="flex flex-col items-center justify-center border-b border-r border-line bg-white px-4 py-7 sm:py-9"
            >
              <span className="font-serif text-3xl text-ink sm:text-4xl">{stat.value}</span>
              <span className="mt-1.5 text-[11px] uppercase tracking-[1.4px] text-muted">
                {stat.label}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Journey Timeline 2020 - 2026 */}
      <section className="border-b border-line px-4 py-12 sm:py-16 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">Heritage</p>
          <h2 className="mt-2 font-serif text-3xl tracking-[-1px] sm:mt-3 sm:text-4xl md:text-[50px]">
            Our Journey Began In 2020
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-4xl border-t border-line">
          {TIMELINE.map((item) => (
            <div
              key={item.year}
              className="grid grid-cols-1 gap-2 border-b border-line py-6 sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-6"
            >
              <span className="font-serif text-2xl text-muted sm:text-3xl">{item.year}</span>
              <div>
                <h3 className="text-base text-ink sm:text-lg">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How Your DETARA Jewellery Is Created (BespokeSteps.tsx style) */}
      <section className="border-b border-line px-4 py-10 text-center sm:py-14 md:py-16">
        <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">Atelier Process</p>
        <h2 className="mb-3 mt-2.5 font-serif text-3xl uppercase leading-none tracking-[-1px] sm:mb-4 sm:mt-3 sm:text-4xl md:text-[50px]">
          How Your Jewellery Is Created
        </h2>

        <ol className="mx-auto mt-8 grid w-full grid-cols-2 gap-3 sm:mt-12 sm:w-fit sm:gap-5 xl:flex xl:items-center xl:gap-6">
          {ATELIER_STEPS.map((step, i) => (
            <li key={step.text} className="contents">
              <div className="relative isolate flex min-h-[216px] w-full flex-col items-center justify-between overflow-hidden border border-line bg-white/50 px-3 pb-4 pt-11 sm:h-[330px] sm:w-[250px] sm:shrink-0 sm:px-6 sm:pb-6 sm:pt-16">
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-3 top-2.5 -z-10 font-serif text-4xl font-medium leading-none text-ink/15 sm:left-4 sm:top-3.5 sm:text-6xl"
                >
                  {i + 1}
                </span>

                <div className="relative h-[96px] w-full sm:h-[145px]">
                  <Image
                    src={step.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 195px, 42vw"
                    className="object-contain mix-blend-multiply"
                  />
                </div>

                <p className="mt-3 text-balance text-xs capitalize leading-5 tracking-[0.4px] sm:mt-6 sm:text-[15px] sm:leading-6 sm:tracking-[0.8px]">
                  {step.text}
                </p>
              </div>

              {i < ATELIER_STEPS.length - 1 && (
                <Icon name="arrowRight" className="hidden size-7 text-ink/60 xl:block" />
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Independent Certification (Verification.tsx style) */}
      <section className="grid gap-8 px-4 py-12 md:px-12 lg:grid-cols-2 xl:px-[71px]">
        <div className="space-y-5 py-4">
          <h2 className="font-serif text-3xl uppercase leading-[1.05] tracking-[-1px] sm:text-4xl md:text-[50px]">
            Independent Diamond Certification
          </h2>
          <p className="leading-[26px] text-muted">
            Every diamond set by DETARA is accompanied by an independent grading report from IGI
            or GIA, verifiable online at any time.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="https://www.igi.org/verify-your-report/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[50px] w-full items-center justify-center gap-2.5 rounded-sm bg-ink px-6 text-[13px] text-cream transition-colors hover:bg-ink/85 sm:w-[223px]"
            >
              VERIFY AN IGI REPORT <Icon name="external" className="size-4" />
            </a>
            <a
              href="https://www.gia.edu/report-check-landing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[50px] w-full items-center justify-center gap-2.5 rounded-sm bg-ink px-6 text-[13px] text-cream transition-colors hover:bg-ink/85 sm:w-[223px]"
            >
              VERIFY A GIA REPORT <Icon name="external" className="size-4" />
            </a>
          </div>
        </div>

        <ul className="space-y-5">
          {CERT_CARDS.map(([icon, title, text]) => (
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
    </main>
  );
}
