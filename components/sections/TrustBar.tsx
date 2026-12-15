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
    <ul className="no-scrollbar flex items-center gap-5 overflow-x-auto whitespace-nowrap bg-sand px-4 py-3.5 text-xs tracking-[0.5px] sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-3 sm:overflow-visible sm:px-8 sm:py-5 sm:text-sm md:text-base">
      {items.map(([icon, label], i) => (
        <li key={label} className="flex shrink-0 items-center gap-4 xl:gap-6">
          <span className="flex items-center gap-2">
            <Icon name={icon} className="size-4 sm:size-5" />
            <span>{label}</span>
          </span>
          {i < items.length - 1 && <span aria-hidden className="text-ink/30 xl:inline">·</span>}
        </li>
      ))}
    </ul>
  );
}