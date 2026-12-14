import Icon, { type IconName } from "@/components/ui/Icon";

const promises: [IconName, string, string][] = [
  ["diamond", "Certified Diamonds", "IGI & GIA certified"],
  ["lock", "Secure Checkout", "Encrypted payment"],
  ["shield", "Insured Shipping", "Fully insured delivery"],
  ["globe", "Worldwide Delivery", "Ship to any country"],
  ["returns", "Easy Returns", "Hassle-free process"],
  ["lifetime", "Lifetime Service", "Complimentary care"],
  ["warranty", "Jewellery Warranty", "Craftsmanship covered"],
  ["care", "Jewellery Care", "Expert guidance"],
  ["custom", "Custom Jewellery", "Bespoke designs"],
  ["concierge", "Concierge Support", "Personal assistance"],
];

export default function PromiseSection() {
  return (
    <section className="border-b border-line px-4 pb-10 text-center sm:pb-[50px] md:px-12 xl:px-[90px]">
      <div className="py-8 sm:py-12">
        <p className="text-xs uppercase tracking-[2.5px] text-muted sm:text-sm">Service</p>
        <h2 className="mt-2 font-serif text-3xl tracking-[-1.1px] sm:mt-3 sm:text-4xl md:text-[54px]">Our Promise To You</h2>
      </div>
      <ul className="mx-auto grid max-w-[1260px] grid-cols-2 border-l border-t border-line lg:grid-cols-5">
        {promises.map(([icon, title, text]) => (
          <li key={title} className="flex min-h-[108px] flex-col items-center justify-center border-b border-r border-line bg-white px-2.5 py-4 sm:min-h-[140px] sm:px-4 sm:py-6">
            <Icon name={icon} className="mb-2 size-6 sm:mb-3 sm:size-7" />
            <h3 className="text-[13px] leading-snug tracking-[0.2px] sm:text-base sm:tracking-[0.3px]">{title}</h3>
            <p className="mt-0.5 text-[11px] leading-snug text-muted sm:mt-1 sm:text-sm">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}