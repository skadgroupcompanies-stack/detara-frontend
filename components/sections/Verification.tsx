import Icon, { type IconName } from "@/components/ui/Icon";

const cards: [IconName, string, string][] = [
  ["report", "IGI & GIA Dossier", "Official laboratory report included."],
  ["verify", "Laser Inscription", "Girdle number matches your report."],
  ["ring", "Made to Order", "Individually sourced after confirmation."],
];

const reports = [
  ["Verify IGI", "https://www.igi.org/verify-your-report/"],
  ["Verify GIA", "https://www.gia.edu/report-check-landing"],
];

export default function Verification() {
  return (
    <section className="grid items-center gap-8 border-b border-line px-4 py-12 sm:py-16 md:px-12 lg:grid-cols-2 xl:px-[71px]">
      <div className="space-y-4 text-center lg:text-left">
        <p className="text-[11px] uppercase tracking-[2.5px] text-muted sm:text-xs">
          Certification
        </p>
        <h2 className="font-serif text-3xl uppercase leading-[1.08] tracking-[-0.5px] sm:text-4xl md:text-[50px]">
          Diamond Verification
        </h2>
        <p className="mx-auto max-w-lg text-sm leading-relaxed text-muted lg:mx-0">
          Every centre stone is accompanied by an independent IGI or GIA report verifiable online.
        </p>
        <div className="grid grid-cols-2 gap-3 pt-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-4 lg:justify-start">
          {reports.map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 bg-ink px-5 text-xs uppercase tracking-[1.4px] text-cream transition-colors hover:bg-ink/85 sm:min-w-[180px]"
            >
              <span>{label}</span>
              <Icon name="external" className="size-4" />
            </a>
          ))}
        </div>
      </div>

      <ul className="space-y-3">
        {cards.map(([icon, title, text]) => (
          <li key={title} className="flex items-center gap-4 border border-line bg-white p-4 sm:p-5">
            <Icon name={icon} className="size-6" />
            <div>
              <h3 className="text-sm text-ink sm:text-base">{title}</h3>
              <p className="mt-0.5 text-xs text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
