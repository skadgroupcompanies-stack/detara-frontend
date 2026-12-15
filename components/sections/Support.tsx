import Link from "next/link";
import Icon from "@/components/ui/Icon";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const contacts = [
  {
    icon: <Icon name="mail" className="size-4 text-ink" />,
    label: "Email",
    value: "hello@detara.store",
    tone: "bg-cream text-ink",
  },
  {
    icon: <WhatsAppIcon className="size-4" />,
    label: "WhatsApp",
    value: "+44 20 4614 8575",
    tone: "bg-[#25D366] text-white border-[#25D366]",
  },
  {
    icon: <Icon name="clock" className="size-4 text-ink" />,
    label: "Hours",
    value: "Mon–Fri, 9:00 AM – 6:00 PM UK",
    tone: "bg-cream text-ink",
  },
];

export default function Support() {
  return (
    <section className="grid items-center gap-8 border-b border-line px-4 py-12 sm:py-16 md:px-12 lg:grid-cols-2 xl:px-[71px]">
      <div className="space-y-3 text-center lg:text-left">
        <p className="text-[11px] uppercase tracking-[2.5px] text-muted sm:text-xs">
          Human Support
        </p>
        <h2 className="mx-auto max-w-[520px] font-serif text-3xl leading-[1.12] tracking-[-0.5px] sm:text-4xl md:text-[46px] lg:mx-0">
          Speak With Our Specialists
        </h2>
        <p className="text-sm text-muted">
          Guidance on diamonds, sizing, and bespoke orders.
        </p>
        <div className="grid grid-cols-2 gap-3 pt-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-4 lg:justify-start">
          <a
            href="https://wa.me/442046148575"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 bg-ink px-5 text-xs uppercase tracking-[1.4px] text-cream transition-colors hover:bg-ink/85 sm:min-w-[170px]"
          >
            <WhatsAppIcon className="size-4" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/contact"
            className="flex h-12 items-center justify-center gap-2 border border-line bg-white px-5 text-xs uppercase tracking-[1.4px] text-ink transition-colors hover:border-ink sm:min-w-[170px]"
          >
            <span>Contact Us</span>
            <Icon name="arrowRight" className="size-4" />
          </Link>
        </div>
      </div>

      <ul className="space-y-3">
        {contacts.map(({ icon, label, value, tone }) => (
          <li key={label} className="flex items-center gap-4 border border-line bg-white p-4">
            <span className={`grid size-9 shrink-0 place-items-center rounded-full border border-line ${tone}`}>
              {icon}
            </span>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[2px] text-muted">{label}</p>
              <p className="mt-0.5 break-words text-sm text-ink">{value}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
