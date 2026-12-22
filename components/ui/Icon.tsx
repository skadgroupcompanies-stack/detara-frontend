// four-point sparkle centred at x,y
const sparkle = (x: number, y: number, r: number) =>
  `M${x} ${y - r}q0 ${r} ${r} ${r}q-${r} 0-${r} ${r}q0-${r}-${r}-${r}q${r} 0 ${r}-${r}Z`;

const circle = "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z";
const seal = "M8.5 3h7L19 6.5v6L15.5 16h-7L5 12.5v-6L8.5 3Z";
const octagon = "M8 3h8l5 5v8l-5 5H8l-5-5V8l5-5Z";
const dome = "M5 19a7 7 0 0 1 14 0Z";
const drop = "M10 4c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.500 3-7 6-11Z";
const infinity = "M12 14c-2-2.600-3.400-4-5.500-4a4 4 0 0 0 0 8c2.100 0 3.500-1.400 5.500-4Zm0 0c2 2.600 3.400 4 5.500 4a4 4 0 0 0 0-8c-2.100 0-3.500 1.400-5.500 4Z";
const globe = "M11 6a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15Z";

type Art = { line: string; tint?: string };

const icons = {
  diamond: { line: "M7 5h10l4 5-9 10-9-10 4-5ZM3 10h18M7 5l2 5 3-5 3 5 2-5M9 10l3 10 3-10", tint: "M9 10h6l-3 10-3-10Z" },
  fourCs: {
    line: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 6.5l4.5 3-1.3 6H8.8l-1.3-6 4.5-3ZM12 3.5v3M19.5 8l-3 1.5M19.5 16l-4.3-.5M12 20.5v-5M4.5 16l4.3-.5M4.5 8l3 1.5",
    tint: "M12 6.5l4.5 3-1.3 6H8.8l-1.3-6 4.5-3Z",
  },
  shield: { line: "M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6l8-3ZM9 9h6l2 2.500-5 5-5-5L9 9Z", tint: "M9 9h6l2 2.500-5 5-5-5L9 9Z" },
  globe: { line: `${globe}M3.500 13.500h15M11 6c-4 4.500-4 10.500 0 15 4-4.500 4-10.500 0-15${sparkle(19.5, 4.5, 3)}`, tint: globe },
  lock: { line: "M6 10h12v8l-3 3H9l-3-3v-8ZM8.500 10V7a3.500 3.500 0 0 1 7 0v3M12 13l2 2.500-2 2.500-2-2.500 2-2.500Z", tint: "M12 13l2 2.500-2 2.500-2-2.500 2-2.500Z" },
  returns: { line: "M4 12a8 8 0 1 1 2.300 5.700M1.800 9.800 4 12l2.200-2.200M12 8.500l3 3.500-3 3.500L9 12l3-3.500Z", tint: "M12 8.500l3 3.500-3 3.500L9 12l3-3.500Z" },
  lifetime: { line: `${infinity}${sparkle(12, 5.5, 3)}`, tint: infinity },
  warranty: { line: `${seal}M9 9.500l2 2 4-4M8.500 16 7 21.500l3-1.500M15.500 16l1.500 5.500-3-1.500`, tint: seal },
  care: { line: `${drop}M7 15a3 3 0 0 0 3 3${sparkle(18.5, 6, 3.5)}`, tint: drop },
  custom: { line: "M12 5.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM12 3v2.500M11 9.300 6 21M13 9.300 18 21M7.800 16.500c2.600 1.800 5.800 1.800 8.400 0", tint: "M12 5.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" },
  concierge: { line: `M3 19h18${dome}M12 12v-1.500${sparkle(12, 6, 3)}`, tint: dome },
  ring: { line: "M12 8.500a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13ZM9.500 3h5L16 5.500 12 8.500 8 5.500 9.500 3ZM8 5.500h8", tint: "M9.500 3h5L16 5.500 12 8.500 8 5.500 9.500 3Z" },
  report: { line: "M5 3h14v18H5V3ZM8 7h8M8 10h5M12 12.500l3 2.500-3 3.500L9 15l3-2.500Z", tint: "M12 12.500l3 2.500-3 3.500L9 15l3-2.500Z" },
  verify: { line: "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM15 15l6 6M8 7.500h4L13.500 10 10 13.500 6.500 10 8 7.500Z", tint: "M8 7.500h4L13.500 10 10 13.500 6.500 10 8 7.500Z" },
  info: { line: `${octagon}M12 11v6M12 7.500v.500`, tint: octagon },
  mail: { line: "M3 5h18v14H3V5ZM3 5l9 7 9-7M12 12l2.500 2.500L12 17l-2.500-2.500L12 12Z", tint: "M12 12l2.500 2.500L12 17l-2.500-2.500L12 12Z" },
  chat: { line: "M12 3a9 9 0 1 1-4.500 16.800L3 21l1.200-4.500A9 9 0 0 1 12 3ZM8 12h.010M12 12h.010M16 12h.010", tint: circle },
  clock: { line: `${circle}M12 7v5l4 2M12 3v1.500M21 12h-1.500M12 21v-1.500M3 12h1.500`, tint: circle },
  truck: {
    line: "M2.5 6.5h12v10h-12v-10ZM14.5 9.5h4.2l2.8 3.2v3.8h-7v-7ZM7 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
    tint: "M2.5 6.5h12v10h-12v-10Z",
  },
  checkCircle: {
    line: `${circle}M8.5 12.2l2.3 2.3 4.7-4.8`,
    tint: circle,
  },

  // interface icons: line only, so they stay crisp at small sizes
  search: { line: "M10.500 3.500a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM7.500 10.500a3 3 0 0 1 3-3M15.500 15.500 21 21" },
  user: { line: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21c1-4.500 4-6.500 8-6.500s7 2 8 6.500" },
  bag: { line: "M6 8h12l2 13H4L6 8ZM8.500 11V7a3.500 3.500 0 0 1 7 0v4" },
  heart: { line: "M12 20.5s-7.5-4.7-9.2-9.2A5.3 5.3 0 0 1 12 6.6a5.3 5.3 0 0 1 9.2 4.7c-1.7 4.5-9.2 9.2-9.2 9.2Z" },
  menu: { line: "M3 7h18M7 12h14M3 17h18" },
  close: { line: "M6 6l12 12M18 6 6 18" },
  check: { line: "M5 12.5l4.2 4.2L19 7" },
  plus: { line: "M12 5v14M5 12h14" },
  reset: { line: "M4 12a8 8 0 1 1 2.3 5.7M2 10l2 2.2L6.2 10" },
  chevronDown: { line: "m6 9 6 6 6-6" },
  arrowRight: { line: "M3 12h18M16 7c.500 2.500 2.500 4.500 5 5-2.500.500-4.500 2.500-5 5" },
  arrowLeft: { line: "M21 12H3M8 7c-.500 2.500-2.500 4.500-5 5 2.500.500 4.500 2.500 5 5" },
  external: { line: "M7 17 17 7M9 7h8v8" },
  instagram: {
    line: "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3ZM12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5ZM17.25 6.75h.01",
  },
  facebook: {
    line: "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3ZM15.5 7.5h-1.75A2.25 2.25 0 0 0 11.5 9.75V21M9.5 13h5",
  },
} satisfies Record<string, Art>;

export type IconName = keyof typeof icons;

export default function Icon({
  name,
  className = "size-6",
  filled = false,
}: {
  name: IconName;
  className?: string;
  filled?: boolean;
}) {
  const { line, tint }: Art = icons[name];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden
    >
      {tint && !filled && <path d={tint} fill="#b49c71" fillOpacity="0.3" />}
      <path d={line} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
