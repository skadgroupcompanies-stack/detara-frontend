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

export const categories = [
  { title: "Necklaces", image: "/images/necklace.webp" },
  { title: "Bracelets", image: "/images/bracelet.webp" },
  { title: "Men’s Jewellery", image: "/images/mens.webp" },
  { title: "Kiss Collection", image: "/images/kiss.webp" },
  { title: "Custom Jewellery", image: "/images/custom.webp" },
  { title: "Gemstone Jewellery", image: "/images/gemstone.webp" },
];