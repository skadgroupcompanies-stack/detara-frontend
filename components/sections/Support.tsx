const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function WhatsApp({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`shrink-0 ${className}`} aria-hidden>
      <path
        fillRule="evenodd"
        d="M12 2.500a9.500 9.500 0 0 0-8.100 14.400L2.500 21.500l4.700-1.300A9.500 9.500 0 1 0 12 2.500ZM8.700 7.300c-.5 0-1 .3-1.200.9-.4 1.200 0 2.700 1.200 4.200 1.300 1.800 3 3 4.800 3.500.9.200 1.700-.2 2-.9l.2-.6c.1-.3 0-.6-.3-.7l-1.500-.7c-.3-.1-.5 0-.7.2l-.6.7c-1.100-.4-2.100-1.300-2.600-2.400l.7-.6c.2-.2.3-.5.2-.8l-.7-1.600c-.1-.3-.3-.4-.6-.4h-.2Z"
      />
    </svg>
  );
}

function Mail({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden {...strokeProps}>
      <rect x="3" y="5" width="18" height="14" rx="1.500" />
      <path d="m3.500 6.500 8.500 6.500 8.500-6.500" />
    </svg>
  );
}

function Clock({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden {...strokeProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.500 2" />
    </svg>
  );
}

function ArrowUpRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden {...strokeProps}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

const contacts = [
  { icon: <Mail />, label: "Email", value: "hello@detara.store", tone: "bg-white text-ink" },
  { icon: <WhatsApp />, label: "WhatsApp", value: "+44 20 4614 8575", tone: "bg-[#25D366] text-white" },
  { icon: <Clock />, label: "Support Hours", value: "Monday–Friday, 9:00 AM – 6:00 PM UK Time", tone: "bg-white text-ink" },
];

const button = "flex h-[50px] w-full items-center justify-center gap-2.5 rounded-sm border-2 border-line px-6 text-[13px] sm:w-auto";

export default function Support() {
  return (
    <section className="grid items-center gap-10 border-b-2 border-line px-4 py-[50px] md:px-12 lg:grid-cols-2 xl:px-[63px]">
      <div className="space-y-2">
        <p className="uppercase tracking-[2.5px] text-muted">Human Support</p>
        <h2 className="max-w-[580px] font-serif text-3xl leading-[1.15] tracking-[-1px] sm:text-4xl md:text-5xl">Questions about your diamond or jewellery?</h2>
        <p className="text-sm">Speak with the DETARA team before placing your order.</p>
        <div className="flex flex-wrap gap-3 pt-2 sm:gap-5">
          <a href="https://wa.me/442046148575" target="_blank" rel="noopener noreferrer" className={`${button} bg-ink text-cream`}>
            <WhatsApp className="size-5" /> WHATSAPP <ArrowUpRight />
          </a>
          <a href="#" className={`${button} bg-[#e5ddd3]`}>
            CONTACT FORM <ArrowUpRight />
          </a>
        </div>
      </div>

      <ul className="space-y-2.5">
        {contacts.map(({ icon, label, value, tone }) => (
          <li key={label} className="flex items-center gap-4 border-2 border-line bg-white p-4 sm:p-5">
            <span className={`grid size-10 shrink-0 place-items-center rounded-full border border-line ${tone}`}>{icon}</span>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[2.1px] text-muted">{label}</p>
              <p className="mt-1 break-words text-sm">{value}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}