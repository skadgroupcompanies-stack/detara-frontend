export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export type MenuColumn = { title: string; links: string[] };
export type MenuCard = { title: string; image: string };
export type MegaMenu = { columns: MenuColumn[]; cards: MenuCard[] };

const ring = "Riviera Eternity Lab Diamond Ring (1 Ct. Tw.)";
const huggie = "Elizabeth Taylor Baguette Lab Diamond Huggie Earrings";

const make = (prefix: string, name: string, images: string[]): Product[] =>
  images.map((img, i) => ({
    id: `${prefix}-${i}`,
    name,
    price: 1290,
    image: `/images/${img}.webp`,
  }));

export const rings = make("ring", ring, ["ring-1", "ring-2", "ring-3", "ring-1", "ring-2"]);

export const earrings = make("ear", huggie, [
  "earring-1", "earring-2", "earring-gem", "earring-1", "earring-2",
]);

export const newArrivals = make("new", ring, [
  "ring-1", "ring-2", "ring-3", "ring-mens", "earring-gem", "ring-2", "ring-1",
]);

export const navLinks = [
  "Kiss Collection", "Rings", "Earrings", "Necklaces", "Bracelets", "Custom Jewellery",
];

const metal: MenuColumn = {
  title: "Metal",
  links: ["White Gold", "Yellow Gold", "Rose Gold", "Platinum"],
};

// keys must match the names in navLinks exactly
export const megaMenus: Record<string, MegaMenu> = {
  "Kiss Collection": {
    columns: [
      {
        title: "Kiss Collection",
        links: ["Shop The Collection", "Kiss Rings", "Kiss Bands", "Kiss Earrings", "Kiss Pendants", "Gift Sets", "Find Out More"],
      },
    ],
    cards: [
      { title: "The Kiss Collection", image: "/images/menu-kiss-collection.webp" },
      { title: "Kiss Bands", image: "/images/menu-kiss-bands.webp" },
    ],
  },

  Rings: {
    columns: [
      {
        title: "Style",
        links: ["All Rings", "Engagement Rings", "Wedding Bands", "Diamond Bands", "Solitaire Rings", "Eternity Rings", "Gemstone Rings", "Men's Rings"],
      },
      metal,
      {
        title: "Trending",
        links: ["Lab Diamond Rings", "Pear Shaped Rings", "Stacking Rings", "Signet Rings", "Build Your Own Ring"],
      },
    ],
    cards: [
      { title: "Engagement Rings", image: "/images/menu-engagement-rings.webp" },
      { title: "Eternity Rings", image: "/images/menu-eternity-rings.webp" },
    ],
  },

  Earrings: {
    columns: [
      {
        title: "Style",
        links: ["All Earrings", "Huggies & Hoops", "Drop Earrings", "Stud Earrings", "Halo & Cluster", "Statement Earrings", "Men's Earrings", "Gemstone Earrings"],
      },
      metal,
      {
        title: "Trending",
        links: ["Diamond Earrings", "Hoop Charms", "Single Earrings", "Birthstone Earrings", "Earring Gift Sets"],
      },
    ],
    cards: [
      { title: "Stud Earrings", image: "/images/menu-stud-earrings.webp" },
      { title: "Huggie Earrings", image: "/images/menu-huggie-earrings.webp" },
    ],
  },

  Necklaces: {
    columns: [
      {
        title: "Style",
        links: ["All Necklaces", "Pendant Necklaces", "Solitaire Pendants", "Halo Pendants", "Diamond Pendants", "Men's Necklaces & Chains", "Contemporary Necklaces", "Gemstone Pendants"],
      },
      metal,
      {
        title: "Trending",
        links: ["Necklace Charms", "Zodiac Necklaces", "Birthstone Necklaces", "Necklace Stacking Sets", "Initial Pendant Necklaces", "Build Your Own Necklace"],
      },
    ],
    cards: [
      { title: "Tennis Necklaces", image: "/images/menu-tennis-necklaces.webp" },
      { title: "Gemstone Pendants", image: "/images/menu-gemstone-pendants.webp" },
    ],
  },

  Bracelets: {
    columns: [
      {
        title: "Style",
        links: ["All Bracelets", "Tennis Bracelets", "Diamond Bracelets", "Diamond Bangles", "Diamond Line Bracelets", "Gemstone Bracelets"],
      },
      metal,
      {
        title: "Trending",
        links: ["Bracelet Charms", "Chain Bracelets", "Zodiac Bracelets", "Welded Bracelets", "Build Your Own Bracelet"],
      },
    ],
    cards: [
      { title: "Tennis Bracelets", image: "/images/menu-tennis-bracelets.webp" },
      { title: "Chain Bracelets", image: "/images/menu-chain-bracelets.webp" },
    ],
  },

  "Custom Jewellery": {
    columns: [
      {
        title: "Custom Jewellery",
        links: ["Design Your Own Ring", "Design Your Own Earrings", "Design Your Own Pendant", "Engraving", "Book A Consultation", "How It Works"],
      },
    ],
    cards: [
      { title: "Design Your Own", image: "/images/menu-design-your-own.webp" },
      { title: "Book A Consultation", image: "/images/menu-consultation.webp" },
    ],
  },
};

export type CollectionCard = {
  title: string;
  image: string;
  alt: string;
  cover?: boolean;
};

export type CollectionTab = {
  id: string;
  label: string;
  featured: {
    image: string;
    alt: string;
    eyebrow: string;
    title: string;
    italicTitle: string;
    description: string;
    cta: string;
  };
  cards: [CollectionCard, CollectionCard, CollectionCard, CollectionCard];
};

export const collectionTabs: CollectionTab[] = [
  {
    id: "rings",
    label: "Rings",
    featured: {
      image: "/images/collection-rings.webp",
      alt: "Hand holding a gold pear-shaped diamond engagement ring",
      eyebrow: "The Ring Edit",
      title: "Rings for",
      italicTitle: "Every Story",
      description: "From timeless solitaires to modern icons, find the ring that feels uniquely yours.",
      cta: "Explore Rings",
    },
    cards: [
      { title: "The Solitaire", image: "/images/ring-1.webp", alt: "White gold solitaire pavé diamond ring" },
      { title: "The Eternity", image: "/images/ring-3.webp", alt: "Yellow gold emerald-cut diamond eternity band" },
      { title: "The Pear", image: "/images/engagement-ring.webp", alt: "Yellow gold pear diamond engagement ring" },
      { title: "The Classic", image: "/images/ring-2.webp", alt: "Yellow gold channel-set diamond band ring" },
    ],
  },
  {
    id: "earrings",
    label: "Earrings",
    featured: {
      image: "/images/collection-earrings.webp",
      alt: "Model wearing gold diamond huggie earrings",
      eyebrow: "The Earring Edit",
      title: "Earrings for",
      italicTitle: "Every Moment",
      description: "Effortless diamond studs and sculpted huggies crafted for everyday radiance.",
      cta: "Explore Earrings",
    },
    cards: [
      { title: "The Baguette", image: "/images/earring-1.webp", alt: "Yellow gold baguette diamond huggie earrings" },
      { title: "The Pavé Huggie", image: "/images/earring-2.webp", alt: "White gold pavé diamond huggie earrings" },
      { title: "The Classic Stud", image: "/images/stud-earrings.webp", alt: "White gold round diamond stud earrings" },
      { title: "The Halo", image: "/images/earring-gem.webp", alt: "Yellow gold halo diamond stud earrings" },
    ],
  },
  {
    id: "necklaces",
    label: "Necklaces",
    featured: {
      image: "/images/collection-necklace.webp",
      alt: "Model wearing a diamond tennis necklace",
      eyebrow: "The Necklace Edit",
      title: "Necklaces for",
      italicTitle: "Every Layer",
      description: "Luminous tennis lines and delicate gemstone pendants designed to rest close to the heart.",
      cta: "Explore Necklaces",
    },
    cards: [
      { title: "The Tennis", image: "/images/necklace.webp", alt: "White gold diamond tennis necklace" },
      { title: "The Aquamarine", image: "/images/gemstone.webp", alt: "Aquamarine and diamond drop pendant earrings" },
      { title: "The Gemstone", image: "/images/menu-gemstone-pendants.webp", alt: "Gold emerald and sapphire gemstone pendants", cover: true },
      { title: "The Diamond Line", image: "/images/menu-tennis-necklaces.webp", alt: "Diamond line necklace detail", cover: true },
    ],
  },
  {
    id: "bracelets",
    label: "Bracelets",
    featured: {
      image: "/images/bracelet.png",
      alt: "Wrist wearing a diamond tennis bracelet",
      eyebrow: "The Bracelet Edit",
      title: "Bracelets for",
      italicTitle: "Every Gesture",
      description: "Fluid diamond tennis bracelets and fine chains made to stack or shine solo.",
      cta: "Explore Bracelets",
    },
    cards: [
      { title: "The Tennis", image: "/images/bracelet.webp", alt: "White gold diamond tennis bracelet" },
      { title: "The Bezel Chain", image: "/images/menu-chain-bracelets.webp", alt: "Gold bezel diamond chain bracelet", cover: true },
      { title: "The Line Bracelet", image: "/images/menu-tennis-bracelets.webp", alt: "Diamond tennis bracelet worn on wrist", cover: true },
      { title: "The Curb Chain", image: "/images/mens.webp", alt: "Yellow gold curb chain and signet" },
    ],
  },
  {
    id: "mens-collection",
    label: "Men’s Collection",
    featured: {
      image: "/images/man-collection.webp",
      alt: "Bespoke men's ring sketch, diamonds, and sizing tools",
      eyebrow: "The Men’s Edit",
      title: "Crafted for",
      italicTitle: "Modern Style",
      description: "Architectural signet rings, brushed platinum bands, and bold gold chains.",
      cta: "Explore Men’s",
    },
    cards: [
      { title: "The Signet", image: "/images/mens.webp", alt: "Yellow gold onyx signet ring and curb chain" },
      { title: "The Baguette Band", image: "/images/ring-mens.webp", alt: "Brushed white gold black diamond men's band" },
      { title: "The Channel Band", image: "/images/ring-2.webp", alt: "Yellow gold channel-set diamond band" },
      { title: "The Tennis Line", image: "/images/bracelet.webp", alt: "White gold diamond tennis bracelet" },
    ],
  },
  {
    id: "kiss-collection",
    label: "Kiss Collection",
    featured: {
      image: "/images/collection-kiss.webp",
      alt: "Kiss Collection diamond band resting on silk fabric",
      eyebrow: "The Kiss Edit",
      title: "Icons of",
      italicTitle: "Modern Love",
      description: "Signature marquise and round diamond silhouettes celebrating connection.",
      cta: "Explore Kiss Collection",
    },
    cards: [
      { title: "The Signature", image: "/images/kiss.webp", alt: "Kiss Collection marquise and round diamond ring" },
      { title: "The Double Band", image: "/images/menu-kiss-bands.webp", alt: "Hand wearing Kiss Collection stacked diamond bands", cover: true },
      { title: "The Emerald", image: "/images/menu-eternity-rings.webp", alt: "Yellow gold eternity band on stone", cover: true },
      { title: "The Solitaire", image: "/images/ring-1.webp", alt: "White gold solitaire pavé diamond ring" },
    ],
  },
];