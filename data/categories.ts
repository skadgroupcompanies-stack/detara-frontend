export type MetalType = "Yellow Gold" | "White Gold" | "Rose Gold" | "Silver" | "Platinum";
export type GemstoneType = "Natural Diamond" | "Lab Diamond";

export type CategoryProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
  subcategory: string;
  metals: MetalType[];
  gemstone: GemstoneType;
  isNew?: boolean;
  bestSellerRank: number;
};

export type SubcategoryFilter = {
  id: string;
  label: string;
  image: string;
  href?: string;
};

export type CategoryBanner = {
  title: string;
  subtitle: string;
  description?: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  variant: "top-center" | "left";
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type CategoryData = {
  slug: string;
  title: string;
  description: string;
  faqTitle: string;
  subcategoryLayout?: "squircle" | "card";
  subcategories: SubcategoryFilter[];
  filterStyles?: SubcategoryFilter[];
  banners: [CategoryBanner, CategoryBanner];
  products: CategoryProduct[];
  faqs: FaqItem[];
};

const ALL_METALS: MetalType[] = ["Yellow Gold", "White Gold", "Rose Gold", "Silver", "Platinum"];

function buildProducts(
  prefix: string,
  templates: Array<{
    name: string;
    price: number;
    image: string;
    subcategory: string;
    metals?: MetalType[];
    gemstone?: GemstoneType;
    isNew?: boolean;
  }>,
  total = 24
): CategoryProduct[] {
  return Array.from({ length: total }, (_, i) => {
    const t = templates[i % templates.length];
    const gemstone: GemstoneType =
      t.gemstone ??
      (t.name.toLowerCase().includes("lab diamond")
        ? "Lab Diamond"
        : i % 2 === 0
        ? "Natural Diamond"
        : "Lab Diamond");

    return {
      id: `${prefix}-${i + 1}`,
      name: t.name,
      price: t.price,
      image: t.image,
      subcategory: t.subcategory,
      metals: t.metals ?? (i % 3 === 0 ? ALL_METALS : ["Yellow Gold", "White Gold", "Rose Gold", "Platinum"]),
      gemstone,
      isNew: t.isNew ?? i < 8,
      bestSellerRank: i + 1,
    };
  });
}

export const COMMON_FAQS: FaqItem[] = [
  {
    question: "How long does production take?",
    answer: "Standard production is 3–5 weeks from order confirmation.",
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship worldwide with fully insured express courier.",
  },
  {
    question: "What is your returns policy?",
    answer:
      "We offer a 14-day no-quibble change-of-mind return on all standard (non-custom) items, in accordance with UK Consumer Contracts Regulations 2013. Custom-made and personalised pieces are covered by our 2-year manufacturing warranty instead.",
  },
  {
    question: "Are diamonds certified?",
    answer: "Yes, all diamonds come with IGI or GIA certification.",
  },
];

export const CATEGORIES: Record<string, CategoryData> = {
  jewellery: {
    slug: "jewellery",
    title: "Jewellery",
    description: "ADD AN ELEGANT TOUCH TO ANY LOOK WITH FINELY CRAFTED JEWELLERY.",
    faqTitle: "Diamond Jewellery FAQ",
    subcategoryLayout: "card",
    subcategories: [
      { id: "rings", label: "Rings", image: "/images/ring-3.webp", href: "/collections/rings" },
      { id: "earrings", label: "Earrings", image: "/images/stud-earrings.webp", href: "/collections/earrings" },
      { id: "necklaces", label: "Necklaces", image: "/images/necklace.webp", href: "/collections/necklaces" },
      { id: "mens", label: "Men’s Jewellery", image: "/images/ring-mens.webp", href: "/collections/mens-collection" },
      { id: "gemstone", label: "Gemstone", image: "/images/gemstone.webp" },
    ],
    filterStyles: [
      { id: "rings", label: "Rings", image: "/images/ring-3.webp" },
      { id: "earrings", label: "Earrings", image: "/images/stud-earrings.webp" },
      { id: "necklaces", label: "Necklaces", image: "/images/necklace.webp" },
      { id: "bracelets", label: "Bracelets", image: "/images/bracelet.webp" },
      { id: "mens", label: "Men’s Jewellery", image: "/images/ring-mens.webp" },
      { id: "gemstone", label: "Gemstone", image: "/images/gemstone.webp" },
    ],
    banners: [
      {
        title: "Best Selling Jewellery",
        subtitle: "Our Most Perfect Pair",
        image: "/images/menu-huggie-earrings.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/earrings",
        variant: "top-center",
      },
      {
        title: "Design Your Dream Piece",
        subtitle: "Your style, your choice.",
        description: "Your style, your choice. Customize a piece you’ll wear on repeat.",
        image: "/images/menu-design-your-own.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/custom-jewellery",
        variant: "left",
      },
    ],
    products: buildProducts("jewellery", [
      { name: "Riviera Eternity Lab Diamond Ring (1 Ct. Tw.)", price: 1290, image: "/images/ring-2.webp", subcategory: "rings", isNew: true },
      { name: "Aria Diamond Tennis Bracelet", price: 1190, image: "/images/bracelet.webp", subcategory: "bracelets", isNew: true },
      { name: "Elizabeth Taylor Baguette Lab Diamond Huggies", price: 1290, image: "/images/earring-1.webp", subcategory: "earrings", isNew: true },
      { name: "Riviera Graduated Diamond Tennis Necklace", price: 2490, image: "/images/necklace.webp", subcategory: "necklaces", isNew: true },
      { name: "Classic Four-Prong Diamond Line Bracelet", price: 2290, image: "/images/bracelet.webp", subcategory: "bracelets", isNew: true },
      { name: "Capri Aquamarine & Diamond Drop Earrings", price: 1940, image: "/images/gemstone.webp", subcategory: "gemstone", isNew: true },
      { name: "Aurelia Pear Botanical Diamond Ring", price: 2150, image: "/images/engagement-ring.webp", subcategory: "rings", isNew: true },
      { name: "Noir Baguette Brushed Platinum Band", price: 1350, image: "/images/ring-mens.webp", subcategory: "mens", metals: ["Platinum", "White Gold"], isNew: true },
      { name: "Solstice Round Diamond Stud Earrings", price: 1450, image: "/images/stud-earrings.webp", subcategory: "earrings", isNew: false },
      { name: "Vespera Emerald-Cut Diamond Eternity Band", price: 1890, image: "/images/ring-3.webp", subcategory: "rings", isNew: false },
      { name: "Aureole Halo Gemstone Diamond Studs", price: 1290, image: "/images/earring-gem.webp", subcategory: "gemstone", isNew: false },
      { name: "Onyx Cushion Signet Ring & Curb Chain", price: 1690, image: "/images/mens.webp", subcategory: "mens", isNew: false },
    ]),
    faqs: COMMON_FAQS,
  },

  rings: {
    slug: "rings",
    title: "Rings",
    description:
      "DISCOVER TIMELESS SOLITAIRES, ETERNITY BANDS, AND ARCHITECTURAL DIAMOND RINGS CRAFTED FOR EVERY MILESTONE.",
    faqTitle: "Diamond Rings FAQ",
    subcategories: [
      { id: "solitaire", label: "Solitaire", image: "/images/ring-1.webp" },
      { id: "eternity", label: "Eternity", image: "/images/ring-3.webp" },
      { id: "engagement", label: "Engagement", image: "/images/engagement-ring.webp" },
      { id: "classic-bands", label: "Classic Bands", image: "/images/ring-2.webp" },
      { id: "mens", label: "Men’s", image: "/images/ring-mens.webp" },
    ],
    banners: [
      {
        title: "Best Selling Rings",
        subtitle: "Our Most Loved Silhouettes",
        image: "/images/menu-engagement-rings.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/rings",
        variant: "top-center",
      },
      {
        title: "Design Your Dream Ring",
        subtitle: "Bespoke Craftsmanship",
        description: "Your stone, your setting. Create a ring tailored to your exact vision.",
        image: "/images/menu-design-your-own.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/custom-jewellery",
        variant: "left",
      },
    ],
    products: buildProducts("ring", [
      { name: "Seraphina Pavé Solitaire Diamond Ring (1.2 Ct.)", price: 1490, image: "/images/ring-1.webp", subcategory: "solitaire", isNew: true },
      { name: "Riviera Eternity Lab Diamond Ring (1 Ct. Tw.)", price: 1290, image: "/images/ring-2.webp", subcategory: "classic-bands", isNew: true },
      { name: "Vespera Emerald-Cut Diamond Eternity Band", price: 1890, image: "/images/ring-3.webp", subcategory: "eternity", isNew: true },
      { name: "Aurelia Pear Botanical Diamond Ring (1.5 Ct.)", price: 2150, image: "/images/engagement-ring.webp", subcategory: "engagement", isNew: true },
      { name: "Noir Baguette Brushed Platinum Ring", price: 1350, image: "/images/ring-mens.webp", subcategory: "mens", metals: ["Platinum", "White Gold"], isNew: false },
      { name: "Celeste Marquise & Round Kiss Band", price: 1180, image: "/images/kiss.webp", subcategory: "eternity", isNew: true },
      { name: "Bespoke Six-Prong Solitaire Ring", price: 1750, image: "/images/custom.webp", subcategory: "solitaire", isNew: false },
      { name: "Monaco Channel-Set Diamond Band", price: 1420, image: "/images/ring-2.webp", subcategory: "classic-bands", isNew: false },
    ]),
    faqs: COMMON_FAQS,
  },

  earrings: {
    slug: "earrings",
    title: "Earrings",
    description:
      "ADD AN ELEGANT TOUCH TO ANY LOOK WITH FINELY CRAFTED EARRINGS, FROM SLEEK DIAMOND STUDS TO CLASSIC HOOPS.",
    faqTitle: "Diamond Earrings FAQ",
    subcategories: [
      { id: "stud", label: "Stud", image: "/images/stud-earrings.webp" },
      { id: "huggies-hoop", label: "Huggies & Hoop", image: "/images/earring-1.webp" },
      { id: "halo-cluster", label: "Halo & Cluster", image: "/images/earring-gem.webp" },
      { id: "statement", label: "Statement", image: "/images/gemstone.webp" },
      { id: "pave", label: "Pavé", image: "/images/earring-2.webp" },
    ],
    banners: [
      {
        title: "Best Selling Earrings",
        subtitle: "Our Most Perfect Pair",
        image: "/images/menu-huggie-earrings.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/earrings",
        variant: "top-center",
      },
      {
        title: "Design Your Dream Earrings",
        subtitle: "Your style, your choice.",
        description: "Your style, your choice. Customize a pair you’ll wear on repeat.",
        image: "/images/menu-stud-earrings.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/custom-jewellery",
        variant: "left",
      },
    ],
    products: buildProducts("earring", [
      { name: "Elizabeth Taylor Baguette Lab Diamond Huggies", price: 1290, image: "/images/earring-1.webp", subcategory: "huggies-hoop", isNew: true },
      { name: "Solstice Four-Prong Round Diamond Studs (1 Ct. Tw.)", price: 1450, image: "/images/stud-earrings.webp", subcategory: "stud", isNew: true },
      { name: "Lumière Pavé Diamond Huggie Hoops", price: 1190, image: "/images/earring-2.webp", subcategory: "pave", isNew: true },
      { name: "Aureole Diamond Halo Stud Earrings", price: 1580, image: "/images/earring-gem.webp", subcategory: "halo-cluster", isNew: true },
      { name: "Capri Aquamarine & Diamond Drop Earrings", price: 1940, image: "/images/gemstone.webp", subcategory: "statement", metals: ["Yellow Gold", "White Gold"], isNew: false },
      { name: "Atelier Baguette & Round Huggie Pair", price: 1320, image: "/images/earring-1.webp", subcategory: "huggies-hoop", isNew: false },
      { name: "Clara Classic Martini-Set Diamond Studs", price: 1120, image: "/images/stud-earrings.webp", subcategory: "stud", isNew: false },
      { name: "Etoile Triple-Row Pavé Hoops", price: 1640, image: "/images/earring-2.webp", subcategory: "pave", isNew: true },
    ]),
    faqs: COMMON_FAQS,
  },

  necklaces: {
    slug: "necklaces",
    title: "Necklaces",
    description:
      "LUMINOUS TENNIS LINES AND DELICATE GEMSTONE PENDANTS DESIGNED TO REST CLOSE TO THE HEART.",
    faqTitle: "Diamond Necklaces FAQ",
    subcategories: [
      { id: "tennis", label: "Tennis", image: "/images/necklace.webp" },
      { id: "gemstone", label: "Gemstone", image: "/images/gemstone.webp" },
      { id: "solitaire", label: "Solitaire", image: "/images/custom.webp" },
      { id: "chains", label: "Chains", image: "/images/mens.webp" },
      { id: "pendants", label: "Pendants", image: "/images/earring-gem.webp" },
    ],
    banners: [
      {
        title: "Best Selling Necklaces",
        subtitle: "Effortless Everyday Brilliance",
        image: "/images/menu-tennis-necklaces.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/necklaces",
        variant: "top-center",
      },
      {
        title: "Design Your Dream Pendant",
        subtitle: "Tailored to your neckline.",
        description: "Pair your preferred chain length with a hand-selected diamond or gemstone.",
        image: "/images/menu-gemstone-pendants.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/custom-jewellery",
        variant: "left",
      },
    ],
    products: buildProducts("necklace", [
      { name: "Riviera Graduated Diamond Tennis Necklace", price: 3490, image: "/images/necklace.webp", subcategory: "tennis", isNew: true },
      { name: "Emerald & Aquamarine Drop Suite", price: 1290, image: "/images/gemstone.webp", subcategory: "gemstone", isNew: true },
      { name: "Aquamarine Halo Pendant Necklace", price: 1650, image: "/images/gemstone.webp", subcategory: "pendants", isNew: true },
      { name: "Sovereign Heavy Gold Curb Chain", price: 1890, image: "/images/mens.webp", subcategory: "chains", metals: ["Yellow Gold", "White Gold"], isNew: false },
      { name: "Luna Floating Solitaire Diamond Pendant", price: 980, image: "/images/custom.webp", subcategory: "solitaire", isNew: true },
      { name: "Verona Full-Eternity Diamond Line Necklace", price: 4250, image: "/images/necklace.webp", subcategory: "tennis", isNew: false },
    ]),
    faqs: COMMON_FAQS,
  },

  bracelets: {
    slug: "bracelets",
    title: "Bracelets",
    description:
      "FLUID DIAMOND TENNIS BRACELETS AND FINE GOLD CHAINS CRAFTED TO STACK OR SHINE SOLO.",
    faqTitle: "Diamond Bracelets FAQ",
    subcategories: [
      { id: "tennis", label: "Tennis", image: "/images/bracelet.webp" },
      { id: "chain", label: "Chain", image: "/images/mens.webp" },
      { id: "line", label: "Diamond Line", image: "/images/ring-3.webp" },
      { id: "bangles", label: "Bangles", image: "/images/ring-2.webp" },
      { id: "stacking", label: "Stacking", image: "/images/kiss.webp" },
    ],
    banners: [
      {
        title: "Best Selling Bracelets",
        subtitle: "Iconic Wrist Profiles",
        image: "/images/menu-tennis-bracelets.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/bracelets",
        variant: "top-center",
      },
      {
        title: "Build Your Bracelet Stack",
        subtitle: "Crafted for movement.",
        description: "Combine delicate bezel chains with classic four-prong diamond tennis lines.",
        image: "/images/menu-chain-bracelets.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/custom-jewellery",
        variant: "left",
      },
    ],
    products: buildProducts("bracelet", [
      { name: "Classic Four-Prong Diamond Tennis Bracelet (3 Ct.)", price: 2490, image: "/images/bracelet.webp", subcategory: "tennis", isNew: true },
      { name: "Aria Delicate Diamond Line Bracelet", price: 890, image: "/images/bracelet.webp", subcategory: "chain", isNew: true },
      { name: "Geneva Emerald-Cut Diamond Line Bracelet", price: 3190, image: "/images/ring-3.webp", subcategory: "line", isNew: true },
      { name: "Milanese Channel Diamond Bangle", price: 1950, image: "/images/ring-2.webp", subcategory: "bangles", isNew: false },
      { name: "Sovereign Gold Curb Link Bracelet", price: 1450, image: "/images/mens.webp", subcategory: "chain", isNew: false },
      { name: "Kiss Marquise Diamond Stacking Bracelet", price: 1620, image: "/images/kiss.webp", subcategory: "stacking", isNew: true },
    ]),
    faqs: COMMON_FAQS,
  },

  "mens-collection": {
    slug: "mens-collection",
    title: "Men’s Collection",
    description:
      "ARCHITECTURAL SIGNET RINGS, BRUSHED PLATINUM BANDS, AND BOLD GOLD CHAINS DESIGNED WITH RESTRAINT.",
    faqTitle: "Men’s Jewellery FAQ",
    subcategories: [
      { id: "bands", label: "Bands", image: "/images/ring-mens.webp" },
      { id: "signet", label: "Signet", image: "/images/mens.webp" },
      { id: "chains", label: "Chains", image: "/images/necklace.webp" },
      { id: "diamond-bands", label: "Diamond Bands", image: "/images/ring-2.webp" },
      { id: "bracelets", label: "Bracelets", image: "/images/bracelet.webp" },
    ],
    banners: [
      {
        title: "Best Selling Men’s Pieces",
        subtitle: "Architectural Essentials",
        image: "/images/step-proposal.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/mens-collection",
        variant: "top-center",
      },
      {
        title: "Design a Bespoke Band",
        subtitle: "Precision metal & stone.",
        description: "Choose brushed platinum, 18k gold, and flush-set baguette diamonds.",
        image: "/images/menu-design-your-own.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/custom-jewellery",
        variant: "left",
      },
    ],
    products: buildProducts("mens", [
      { name: "Onyx Cushion Signet Ring & Curb Chain", price: 1690, image: "/images/mens.webp", subcategory: "signet", isNew: true },
      { name: "Brushed Platinum Black Baguette Band", price: 1350, image: "/images/ring-mens.webp", subcategory: "bands", metals: ["Platinum", "White Gold"], isNew: true },
      { name: "Channel-Set Yellow Gold Diamond Band", price: 1490, image: "/images/ring-2.webp", subcategory: "diamond-bands", isNew: true },
      { name: "Classic Men’s Diamond Tennis Bracelet", price: 2490, image: "/images/bracelet.webp", subcategory: "bracelets", isNew: false },
      { name: "Heavy Box-Clasp Diamond Line Chain", price: 3250, image: "/images/necklace.webp", subcategory: "chains", isNew: false },
      { name: "Emerald-Cut Satin Eternity Ring", price: 1790, image: "/images/ring-3.webp", subcategory: "diamond-bands", isNew: true },
    ]),
    faqs: COMMON_FAQS,
  },

  "kiss-collection": {
    slug: "kiss-collection",
    title: "Kiss Collection",
    description:
      "SIGNATURE MARQUISE AND ROUND DIAMOND SILHOUETTES CELEBRATING MODERN LOVE AND CONNECTION.",
    faqTitle: "Kiss Collection FAQ",
    subcategories: [
      { id: "kiss-rings", label: "Kiss Rings", image: "/images/kiss.webp" },
      { id: "kiss-bands", label: "Kiss Bands", image: "/images/ring-3.webp" },
      { id: "kiss-earrings", label: "Kiss Earrings", image: "/images/earring-2.webp" },
      { id: "kiss-pendants", label: "Kiss Pendants", image: "/images/necklace.webp" },
      { id: "gift-sets", label: "Gift Sets", image: "/images/earring-1.webp" },
    ],
    banners: [
      {
        title: "The Signature Kiss Edit",
        subtitle: "Iconic Marquise Brilliance",
        image: "/images/menu-kiss-collection.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/kiss-collection",
        variant: "top-center",
      },
      {
        title: "Stack Your Kiss Bands",
        subtitle: "Designed to interlock.",
        description: "Layer double diamond bands and signature rings tailored to your metal tone.",
        image: "/images/menu-kiss-bands.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/custom-jewellery",
        variant: "left",
      },
    ],
    products: buildProducts("kiss", [
      { name: "Kiss Marquise & Round Diamond Ring", price: 1390, image: "/images/kiss.webp", subcategory: "kiss-rings", isNew: true },
      { name: "Kiss Double Pavé Band Set", price: 1490, image: "/images/ring-1.webp", subcategory: "kiss-bands", isNew: true },
      { name: "Kiss Baguette Diamond Huggies", price: 1290, image: "/images/earring-1.webp", subcategory: "gift-sets", isNew: true },
      { name: "Kiss Pavé Diamond Hoops", price: 1190, image: "/images/earring-2.webp", subcategory: "kiss-earrings", isNew: false },
      { name: "Kiss Emerald-Cut Eternity Band", price: 1890, image: "/images/ring-3.webp", subcategory: "kiss-bands", isNew: true },
      { name: "Kiss Diamond Line Necklace", price: 2950, image: "/images/necklace.webp", subcategory: "kiss-pendants", isNew: false },
    ]),
    faqs: COMMON_FAQS,
  },

  "custom-jewellery": {
    slug: "custom-jewellery",
    title: "Custom Jewellery",
    description:
      "FROM A FIRST SKETCH TO THE FINISHED PIECE, CREATE BESPOKE DIAMOND JEWELLERY AROUND YOUR EXACT VISION.",
    faqTitle: "Custom Jewellery FAQ",
    subcategories: [
      { id: "bespoke-rings", label: "Custom Rings", image: "/images/custom.webp" },
      { id: "diamond-cuts", label: "Diamond Cuts", image: "/images/step-diamond.webp" },
      { id: "metal-choice", label: "Precious Metals", image: "/images/step-metal.webp" },
      { id: "settings", label: "Settings", image: "/images/engagement-ring.webp" },
      { id: "pendants", label: "Pendants", image: "/images/gemstone.webp" },
    ],
    banners: [
      {
        title: "One-of-One Craftsmanship",
        subtitle: "Hand-Set in Our Atelier",
        image: "/images/menu-consultation.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/custom-jewellery",
        variant: "top-center",
      },
      {
        title: "Start With a Loose Diamond",
        subtitle: "IGI & GIA Certified",
        description: "Select your ideal carat, cut, and precious metal with a dedicated specialist.",
        image: "/images/step-setting.webp",
        ctaLabel: "Shop Now",
        ctaHref: "/collections/custom-jewellery",
        variant: "left",
      },
    ],
    products: buildProducts("custom", [
      { name: "Bespoke Solitaire & Loose Diamond Suite", price: 1950, image: "/images/custom.webp", subcategory: "bespoke-rings", isNew: true },
      { name: "Custom Pear Botanical Engagement Setting", price: 2150, image: "/images/engagement-ring.webp", subcategory: "settings", isNew: true },
      { name: "Custom Emerald-Cut Diamond Eternity", price: 1890, image: "/images/ring-3.webp", subcategory: "diamond-cuts", isNew: true },
      { name: "Custom Aquamarine & Diamond Drops", price: 1940, image: "/images/gemstone.webp", subcategory: "pendants", isNew: false },
      { name: "Bespoke Platinum Baguette Band", price: 1450, image: "/images/ring-mens.webp", subcategory: "metal-choice", isNew: false },
      { name: "Custom Diamond Stud Pair", price: 1450, image: "/images/stud-earrings.webp", subcategory: "settings", isNew: true },
    ]),
    faqs: COMMON_FAQS,
  },
};

export const CATEGORY_SLUGS = Object.keys(CATEGORIES);
