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
    <section className="border-b border-line px-4 pb-[50px] text-center md:px-[90px]">
      <div className="py-12">
        <p className="uppercase tracking-[2.5px] text-muted">Service</p>
        <h2 className="mt-3 font-serif text-4xl tracking-[-1.1px] md:text-[54px]">Our Promise To You</h2>
      </div>
      <ul className="mx-auto grid max-w-[1260px] grid-cols-2 border-l-2 border-t-2 border-line lg:grid-cols-5">
        {promises.map(([icon, title, text]) => (
          <li key={title} className="flex min-h-[140px] flex-col items-center border-b-2 border-r-2 border-line bg-white px-3 py-6">
            <Icon name={icon} className="mb-3 size-7" />
            <h3 className="tracking-[0.3px]">{title}</h3>
            <p className="text-sm text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}