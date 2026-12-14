import Icon, { type IconName } from "@/components/ui/Icon";

const cards: [IconName, string, string][] = [
  ["ring", "Made to Order", "Your specific diamond is sourced after order confirmation to match the selected specifications."],
  ["report", "IGI or GIA Grading", "Where applicable, the relevant IGI or GIA report details will be provided once the diamond has been allocated to your order."],
  ["verify", "Independently Verifiable", "Every grading report number can be verified directly through the issuing laboratory's official website."],
  ["info", "Natural Diamond Note", "Natural diamonds are individually sourced, so final characteristics and pricing may vary according to the selected stone's specifications."],
];

const reports = [
  ["VERIFY AN IGI REPORT", "https://www.igi.org/verify-your-report/"],
  ["VERIFY A GIA REPORT", "https://www.gia.edu/report-check-landing"],
];

export default function Verification() {
  return (
    <section className="grid gap-8 border-b-2 border-line px-4 py-[50px] md:px-12 lg:grid-cols-2 xl:px-[71px]">
      <div className="space-y-5 py-7">
        <h2 className="font-serif text-3xl leading-[1.05] tracking-[-1px] sm:text-4xl md:text-[54px]">INDEPENDENT DIAMOND VERIFICATION</h2>
        <p className="leading-[26px] text-muted">
          Because our jewellery is made to order, the specific diamond is sourced after your order is confirmed. Where applicable, your diamond will be accompanied by an independent grading report from a recognised laboratory such as IGI or GIA.
        </p>
        <p className="leading-[26px] text-muted">Your diamond report number can be independently verified through the grading laboratory.</p>
        <div className="flex flex-wrap justify-center gap-4 pt-6 sm:gap-8 lg:justify-start xl:gap-14 xl:pt-8">
          {reports.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex h-[50px] w-full items-center justify-center gap-2.5 rounded-sm bg-ink text-[13px] text-cream sm:w-[223px]">
              {label} <Icon name="external" className="size-5" />
            </a>
          ))}
        </div>
      </div>

      <ul className="space-y-6">
        {cards.map(([icon, title, text]) => (
          <li key={title} className="flex items-start gap-5 border border-ink/10 bg-white p-6">
            <Icon name={icon} />
            <div>
              <h3>{title}</h3>
              <p className="mt-1.5 text-xs leading-[21.6px] text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}