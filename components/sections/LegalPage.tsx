import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Mail } from "lucide-react";

export type LegalSection = {
  number: string;
  id: string;
  title: string;
  body: ReactNode;
};

export default function LegalPage({
  title,
  lastUpdated,
  intro,
  sections,
  crossLink,
}: {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
  crossLink: { label: string; href: string };
}) {
  return (
    <main className="bg-cream pt-20 text-ink sm:pt-24 lg:pt-44">
      <div className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-4 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-ink">{title}</li>
          </ol>
        </nav>

        {/* Centered editorial header matching CategoryCatalog & Promise */}
        <header className="mx-auto mt-4 max-w-3xl text-center sm:mt-8">
          <p className="text-[11px] uppercase tracking-[2.5px] text-muted sm:text-xs">
            Last Updated: {lastUpdated}
          </p>
          <h1 className="mt-2 font-serif text-3xl text-ink sm:mt-3 sm:text-4xl md:text-[50px]">
            {title}
          </h1>
          <p className="mt-2.5 text-[11px] uppercase leading-relaxed tracking-[1.4px] text-muted sm:mt-3 sm:text-sm sm:tracking-[1.6px]">
            {intro}
          </p>
        </header>

        {/* Horizontal quick-jump pills on mobile/tablet, clean grid with white surface cards */}
        <div className="mx-auto mt-8 max-w-5xl sm:mt-12">
          <nav
            aria-label="Page sections"
            className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
          >
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="shrink-0 border border-line bg-white px-3.5 py-2 text-[11px] uppercase tracking-[1.2px] text-muted transition-colors hover:border-ink hover:text-ink"
              >
                <span className="mr-1.5 text-muted">{section.number}</span>
                {section.title}
              </a>
            ))}
          </nav>

          {/* Main white editorial document container matching Promise & Catalog cards */}
          <div className="border border-line bg-white">
            <div className="divide-y divide-line">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="grid scroll-mt-28 grid-cols-1 gap-2 px-5 py-6 sm:grid-cols-[84px_1fr] sm:gap-6 sm:px-10 sm:py-8 lg:scroll-mt-36"
                >
                  <span
                    aria-hidden="true"
                    className="font-serif text-2xl tracking-[0.06em] text-muted sm:pt-0.5 sm:text-[26px]"
                  >
                    {section.number}
                  </span>
                  <div>
                    <h2
                      id={`${section.id}-heading`}
                      className="font-serif text-2xl font-normal text-ink sm:text-[28px]"
                    >
                      {section.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-[1.8] text-muted">{section.body}</p>
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* Concierge / cross-link bar matching Support & Collections */}
          <div className="mt-8 flex flex-col items-start justify-between gap-5 border border-line bg-sand/55 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center border border-line bg-white text-ink">
                <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[1.8px] text-muted">
                  Questions or Requests
                </p>
                <a
                  href="mailto:hello@detara.store"
                  className="mt-0.5 inline-block text-sm text-ink transition-colors hover:text-muted"
                >
                  hello@detara.store
                </a>
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-5">
              <Link
                href={crossLink.href}
                className="group inline-flex items-center justify-center gap-2 border border-line bg-white px-5 py-2.5 text-xs uppercase tracking-[1.4px] text-ink transition-colors hover:border-ink"
              >
                <span>{crossLink.label}</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/collections/jewellery"
                className="inline-flex items-center justify-center bg-ink px-6 py-2.5 text-xs uppercase tracking-[1.4px] text-cream transition-colors hover:bg-ink/85"
              >
                Explore Jewellery
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
