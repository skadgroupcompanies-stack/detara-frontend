import Link from "next/link";
import Icon from "@/components/ui/Icon";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function Support() {
  return (
    <section className="border-y border-line bg-soft">
      <div className="mx-auto max-w-[1640px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 2xl:px-16">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-12">
          <div className="max-w-xl">
            <p className="text-[10px] font-medium uppercase tracking-[2px] text-[#b49c71]">
              PRIVATE CONCIERGE
            </p>
            <h2 className="mt-3 font-serif text-2xl font-normal leading-tight text-ink sm:text-[32px]">
              Questions about your diamond or jewellery?
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
              Our diamond specialists can help you compare stones, review IGI or
              GIA reports, or plan a private consultation.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-muted">
              <span className="inline-flex items-center gap-2">
                <Icon name="clock" className="size-3.5 text-ink/75" />
                <span>Mon–Fri, 9:00 AM – 6:00 PM UK Time</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="concierge" className="size-3.5 text-ink/75" />
                <span>Dedicated specialist reply within 4 hours</span>
              </span>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="https://wa.me/442046148575"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center justify-center gap-2.5 bg-ink px-7 text-xs font-medium text-cream transition-colors hover:bg-ink/85"
            >
              <WhatsAppIcon className="size-4" />
              <span>Speak with concierge</span>
              <Icon
                name="arrowRight"
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
            <Link
              href="/contact"
              className="group inline-flex h-12 items-center justify-center gap-2.5 border border-line bg-white px-7 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              <Icon name="mail" className="size-4 text-ink" />
              <span>Contact us</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
