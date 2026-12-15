import Icon, { type IconName } from "@/components/ui/Icon";

const promises: [IconName, string][] = [
  ["diamond", "IGI & GIA Certified"],
  ["shield", "Insured Shipping"],
  ["returns", "14-Day Returns"],
  ["warranty", "2-Year Warranty"],
  ["custom", "Made to Order"],
  ["concierge", "Concierge Support"],
];

export default function PromiseSection() {
  return (
    <section className="border-b border-line px-4 py-12 text-center sm:py-16 md:px-12 xl:px-[90px]">
      <div className="pb-7 sm:pb-10">
        <p className="text-[11px] uppercase tracking-[2.5px] text-muted sm:text-xs">Service</p>
        <h2 className="mt-2 font-serif text-3xl tracking-[-0.5px] sm:mt-3 sm:text-4xl md:text-[50px]">
          Our Promise To You
        </h2>
      </div>

      <ul className="mx-auto grid max-w-[1260px] grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-6">
        {promises.map(([icon, title]) => (
          <li
            key={title}
            className="flex min-h-[100px] flex-col items-center justify-center border-b border-r border-line bg-white px-3 py-5 sm:min-h-[128px] sm:px-4"
          >
            <Icon name={icon} className="mb-2.5 size-6" />
            <h3 className="text-xs leading-snug tracking-[0.4px] text-ink sm:text-sm">
              {title}
            </h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
