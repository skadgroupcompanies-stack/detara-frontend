import type { Metadata } from "next";
import Link from "next/link";
import JournalArticleList, { type JournalArticle } from "@/components/sections/JournalArticleList";
import Icon, { type IconName } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "The Journal | DETARA",
  description:
    "Diamond education, buying guides, and comparisons between lab-grown and natural diamonds from DETARA Editorial.",
};

const ARTICLES: JournalArticle[] = [
  {
    number: "01",
    category: "Buying Guide",
    author: "DETARA Editorial",
    date: "1 March 2026",
    readTime: "6 min read",
    title: "How to Choose a Diamond Engagement Ring",
    summary:
      "Selecting an engagement ring is one of the most considered purchases a person makes. Understanding the relationship between cut, clarity, and carat weight allows you to make a decision grounded in knowledge rather than pressure.",
    sections: [
      {
        heading: "Start with Cut Quality",
        paragraphs: [
          "Cut is the single most important factor in a diamond's appearance. A well-cut diamond will appear more brilliant than a larger, poorly-cut stone. When evaluating cut, look for grades of Excellent or Ideal — these diamonds return the maximum amount of light to the eye.",
          "The cut grade encompasses three visual properties: brightness (white light reflection), fire (dispersion of light into colours), and scintillation (the pattern of light and dark areas when the diamond moves). An Excellent cut optimises all three.",
        ],
      },
      {
        heading: "Understanding Carat Weight",
        paragraphs: [
          "Carat weight measures the mass of the diamond, not its size. Two diamonds of the same carat weight can appear very different in size depending on their cut proportions. A well-cut 1.00 ct diamond will often appear larger than a poorly-cut 1.20 ct stone.",
          "Consider the finger size of the wearer. A 0.70 ct diamond on a size 5 finger will appear proportionally larger than the same stone on a size 8 finger. The visual impact of a diamond is always relative to its setting.",
        ],
      },
      {
        heading: "Clarity and Colour",
        paragraphs: [
          "For engagement rings, DETARA recommends D–G colour and VVS–VS clarity. Diamonds in this range are visually clean to the naked eye and offer exceptional brilliance without the premium of flawless stones.",
          "Colour grades below H begin to show a faint warmth that becomes more visible in white gold or platinum settings. In yellow or rose gold, slightly warmer colours (H–I) can appear beautiful and are often preferred.",
        ],
      },
      {
        heading: "Choosing the Setting",
        paragraphs: [
          "The setting protects the diamond and defines the aesthetic of the ring. Solitaire settings place the diamond at the centre of attention with minimal distraction. Halo settings surround the centre stone with smaller diamonds, creating the appearance of a larger stone. Three-stone settings carry symbolic meaning — representing the past, present, and future.",
          "Metal choice affects both appearance and durability. Platinum is the most durable and maintains its colour permanently. 18K white gold offers a similar appearance at a lower price point. Yellow and rose gold create a warmer, more romantic aesthetic.",
        ],
      },
      {
        heading: "Certification",
        paragraphs: [
          "Every DETARA diamond comes with certification from IGI or GIA — the world's most respected grading laboratories. A certificate confirms the diamond's specifications independently and provides assurance that the stone matches its description.",
          "When purchasing a diamond engagement ring, always request the certificate and verify that the certificate number matches the laser inscription on the diamond's girdle.",
        ],
      },
    ],
  },
  {
    number: "02",
    category: "Diamond Education",
    author: "DETARA Editorial",
    date: "1 February 2026",
    readTime: "5 min read",
    title: "Understanding Diamond Quality",
    summary:
      "The four characteristics that define a diamond — cut, colour, clarity, and carat — each contribute differently to its appearance. Cut is the most critical factor, determining how light moves through the stone and returns to the eye.",
    sections: [
      {
        heading: "Cut: The Most Important Factor",
        paragraphs: [
          "Cut is the only characteristic that is entirely determined by human craftsmanship. A diamond's cut grade reflects the precision of its proportions, symmetry, and polish. An Excellent cut grade means the diamond has been crafted to maximise the return of light to the viewer's eye.",
          "The GIA and IGI cut grading scales range from Excellent to Poor. DETARA works exclusively with Excellent cut diamonds, ensuring every piece in the collection delivers maximum brilliance.",
        ],
      },
      {
        heading: "Colour: The Absence of Colour",
        paragraphs: [
          "Diamond colour is graded on a scale from D (colourless) to Z (light yellow or brown). The most valuable diamonds are those with the least colour — D, E, and F grades are considered colourless and command a premium.",
          "In practice, the difference between adjacent colour grades is extremely subtle and often invisible to the untrained eye. DETARA selects diamonds in the D–G range, which provides exceptional colour quality while remaining accessible.",
        ],
      },
      {
        heading: "Clarity: Internal Characteristics",
        paragraphs: [
          "Clarity refers to the presence of internal characteristics (inclusions) and surface features (blemishes). The GIA clarity scale ranges from Flawless (no inclusions visible under 10× magnification) to Included (inclusions visible to the naked eye).",
          "VVS (Very Very Slightly Included) diamonds have inclusions that are extremely difficult to see even under magnification. VS (Very Slightly Included) diamonds have inclusions that are minor and difficult to see under 10× magnification. Both grades are considered eye-clean — no inclusions are visible without magnification.",
        ],
      },
      {
        heading: "Carat: Weight and Size",
        paragraphs: [
          "One carat equals 0.2 grams. Carat weight is the most straightforward of the four Cs to measure, but it is often misunderstood as a measure of size. Two diamonds of the same carat weight can appear very different in size depending on their cut proportions.",
          "A well-cut 1.00 ct round brilliant diamond will typically measure approximately 6.5mm in diameter. A poorly-cut 1.00 ct diamond might measure only 6.0mm — appearing noticeably smaller despite the same weight.",
        ],
      },
      {
        heading: "How the Four Cs Work Together",
        paragraphs: [
          "The four Cs interact with each other. A diamond with an Excellent cut can compensate for slightly lower colour or clarity grades by maximising the return of light. Conversely, a poorly-cut diamond with exceptional colour and clarity will still appear dull and lifeless.",
          "DETARA's approach is to prioritise cut quality above all other factors, then select diamonds with D–G colour and VVS–VS clarity. This combination ensures every piece delivers the brilliance and quality that defines the DETARA standard.",
        ],
      },
    ],
  },
  {
    number: "03",
    category: "Diamond Education",
    author: "DETARA Editorial",
    date: "1 January 2026",
    readTime: "5 min read",
    title: "Lab vs Natural Diamonds",
    summary:
      "Lab-grown diamonds are chemically and optically identical to natural diamonds. Both are pure crystallised carbon. The distinction lies in origin: one formed over billions of years underground, the other produced in weeks using advanced technology.",
    sections: [
      {
        heading: "What is a Lab-Grown Diamond?",
        paragraphs: [
          "Lab-grown diamonds are created using one of two processes: High Pressure High Temperature (HPHT) or Chemical Vapour Deposition (CVD). Both methods replicate the conditions under which natural diamonds form, producing crystals with the same physical, chemical, and optical properties.",
          "Lab-grown diamonds are not simulants. They are not cubic zirconia or moissanite — they are real diamonds, graded by the same laboratories (IGI, GIA) using the same criteria as natural diamonds.",
        ],
      },
      {
        heading: "What is a Natural Diamond?",
        paragraphs: [
          "Natural diamonds formed between 1 and 3.5 billion years ago, approximately 150–200 kilometres below the Earth's surface, under extreme heat and pressure. They were carried to the surface by volcanic eruptions and have been mined and traded for centuries.",
          "The rarity of natural diamonds — particularly those with exceptional colour and clarity — is a significant part of their value. Each natural diamond is unique, with natural inclusions and characteristics that reflect its geological history.",
        ],
      },
      {
        heading: "The Key Differences",
        paragraphs: [
          "The primary difference between lab-grown and natural diamonds is origin. In terms of appearance, hardness, refractive index, and chemical composition, they are identical. Even trained gemologists cannot distinguish between them without specialised equipment.",
          "Price is a significant differentiator. Lab-grown diamonds typically cost 60–80% less than comparable natural diamonds. This price difference reflects the difference in supply — natural diamonds are finite, while lab-grown diamonds can be produced in unlimited quantities.",
        ],
      },
      {
        heading: "Which Should You Choose?",
        paragraphs: [
          "The choice between lab-grown and natural diamonds is personal. Those who value rarity, geological heritage, and the traditional symbolism of natural diamonds may prefer natural stones. Those who prioritise value, accessibility, and a modern approach to luxury may prefer lab-grown diamonds.",
          "DETARA offers both options across the collection. Both use certified diamonds with the same quality standards — D–G colour, VVS clarity, Excellent cut. The choice is yours.",
        ],
      },
    ],
  },
];

const NEXT_LINKS: { icon: IconName; title: string; subtitle: string; href: string }[] = [
  {
    icon: "diamond",
    title: "Explore Jewellery",
    subtitle: "Browse our full certified collection",
    href: "/collections/jewellery",
  },
  {
    icon: "ring",
    title: "About DETARA",
    subtitle: "Our story, craft & standards",
    href: "/about",
  },
  {
    icon: "custom",
    title: "Custom Jewellery",
    subtitle: "Design a bespoke piece to order",
    href: "/custom-jewellery",
  },
];

export default function JournalPage() {
  return (
    <main className="bg-cream pt-20 text-ink sm:pt-24 lg:pt-44">
      <div className="mx-auto max-w-[1400px] px-4 pb-12 sm:px-8 sm:pb-16 lg:px-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-4 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-ink">Journal</li>
          </ol>
        </nav>

        {/* Category-style centered header */}
        <header className="mx-auto mt-4 max-w-3xl text-center sm:mt-8">
          <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">The Journal</p>
          <h1 className="mt-2 font-serif text-3xl text-ink sm:text-4xl md:text-[50px]">
            Diamond Education. Jewellery Expertise.
          </h1>
          <p className="mt-2.5 text-[11px] uppercase leading-relaxed tracking-[1.4px] text-muted sm:mt-3 sm:text-sm sm:tracking-[1.6px]">
            Guides and insights on diamond grading, fine jewellery design, and the DETARA
            philosophy.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/collections/jewellery"
              className="inline-flex h-12 items-center gap-3 bg-ink px-7 text-xs uppercase tracking-[1.4px] text-cream transition-colors hover:bg-ink/85"
            >
              <span>Explore Jewellery</span>
              <Icon name="arrowRight" className="size-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex h-12 items-center border border-line bg-white px-7 text-xs uppercase tracking-[1.4px] text-ink transition-colors hover:border-ink"
            >
              About DETARA
            </Link>
          </div>
        </header>

        {/* Full-width editorial articles */}
        <section className="mx-auto mt-12 max-w-[1260px]">
          <JournalArticleList articles={ARTICLES} />
        </section>
      </div>

      {/* Bottom 3 seamless Promise-style navigation cards */}
      <section className="border-t border-line px-4 py-12 sm:py-16 md:px-12 xl:px-[90px]">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 border-l border-t border-line md:grid-cols-3">
          {NEXT_LINKS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col items-center justify-center border-b border-r border-line bg-white px-6 py-8 text-center transition-colors hover:bg-sand/30 sm:py-10"
            >
              <Icon name={card.icon} className="mb-3 size-7" />
              <h2 className="font-serif text-2xl font-normal text-ink">{card.title}</h2>
              <p className="mt-1.5 text-xs text-muted sm:text-sm">{card.subtitle}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[1.2px] text-ink">
                <span>Explore</span>
                <Icon
                  name="arrowRight"
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
