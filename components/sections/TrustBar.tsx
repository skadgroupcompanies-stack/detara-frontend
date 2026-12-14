import Icon, { type IconName } from "@/components/ui/Icon";

const items: [IconName, string][] = [
  ["diamond", "IGI & GIA Certified"],
  ["shield", "Insured Shipping"],
  ["globe", "Worldwide Delivery"],
  ["lock", "Secure Checkout"],
  ["returns", "Easy Returns"],
  ["lifetime", "Lifetime Service"],
];

export default function TrustBar() {
  return (
    <ul className="grid min-h-20 grid-cols-2 gap-x-4 gap-y-3 bg-sand px-4 py-4 text-xs tracking-[0.55px] sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6 sm:gap-y-3 sm:px-8 sm:py-5 sm:text-sm md:text-base">
      {items.map(([icon, label], i) => (
        <li key={label} className="flex items-center gap-4 xl:gap-6">
          <span className="flex items-center gap-2">
            <Icon name={icon} className="size-4 sm:size-5" />
            <span>{label}</span>
          </span>
          {i < items.length - 1 && <span aria-hidden className="hidden xl:inline">·</span>}
        </li>
      ))}
    </ul>
  );
}