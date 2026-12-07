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
    <ul className="flex min-h-20 flex-wrap items-center justify-center gap-6 bg-sand px-8 py-5 tracking-[0.55px]">
      {items.map(([icon, label], i) => (
        <li key={label} className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <Icon name={icon} className="size-5" />
            {label}
          </span>
          {i < items.length - 1 && <span aria-hidden className="hidden xl:inline">·</span>}
        </li>
      ))}
    </ul>
  );
}