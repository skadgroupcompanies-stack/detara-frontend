import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Page Not Found | DETARA",
  description: "The requested page could not be found. Explore our certified diamond collections.",
};

const QUICK_COLLECTIONS = [
  { label: "Rings", href: "/collections/rings" },
  { label: "Earrings", href: "/collections/earrings" },
  { label: "Necklaces", href: "/collections/necklaces" },
  { label: "Bracelets", href: "/collections/bracelets" },
  { label: "Custom Jewellery", href: "/collections/custom-jewellery" },
];

export default function NotFound() {
  return (
    <main className="relative overflow-hidden bg-cream pt-20 text-ink sm:pt-24 lg:pt-44">
      <div className="mx-auto flex min-h-[calc(100svh-11rem)] max-w-[1400px] flex-col items-center justify-center px-4 py-16 text-center sm:px-8 sm:py-24 lg:px-12">
        {/* Delicate diamond emblem with slow orbital halo */}
        <div
          className="nf-fade-up relative mb-7 flex size-24 items-center justify-center sm:mb-9 sm:size-28"
          aria-hidden="true"
        >
          <svg viewBox="0 0 120 120" className="nf-orbit absolute inset-0 size-full text-line">
            <circle
              cx="60"
              cy="60"
              r="55"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="3 6"
            />
          </svg>

          <div className="nf-float relative flex size-16 items-center justify-center rounded-full border border-line/80 bg-white/75 backdrop-blur-xs sm:size-[74px]">
            <Icon name="diamond" className="size-7 text-ink sm:size-8" />
            <svg
              viewBox="0 0 24 24"
              className="nf-sparkle absolute -right-1.5 -top-1.5 size-4 text-[#c9a96e]"
            >
              <path
                d="M12 2q0 10 10 10q-10 0-10 10q0-10-10-10q10 0 10-10Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>

        {/* Eyebrow */}
        <p
          style={{ animationDelay: "90ms" }}
          className="nf-fade-up text-[11px] uppercase tracking-[0.26em] text-muted sm:text-xs"
        >
          Error 404 &mdash; Page Not Found
        </p>

        {/* Sculptural 404 numeral */}
        <h1
          style={{ animationDelay: "160ms" }}
          className="nf-fade-up mt-3 font-serif text-[76px] leading-[0.92] font-normal tracking-[0.04em] text-ink sm:text-[116px] md:text-[138px]"
        >
          404
        </h1>

        {/* Hairline expanding accent divider */}
        <div
          style={{ animationDelay: "250ms" }}
          className="nf-line-reveal my-6 h-px w-20 bg-line sm:my-7 sm:w-28"
          aria-hidden="true"
        />

        {/* Editorial heading & calm guidance */}
        <h2
          style={{ animationDelay: "300ms" }}
          className="nf-fade-up font-serif text-2xl font-normal text-ink sm:text-[32px]"
        >
          This piece has left the gallery
        </h2>

        <p
          style={{ animationDelay: "380ms" }}
          className="nf-fade-up mt-3 max-w-md text-xs leading-relaxed tracking-[0.04em] text-muted sm:text-sm"
        >
          The page you are looking for may have moved, been retired from our collection, or the
          address may have been entered incorrectly.
        </p>

        {/* Primary & secondary CTAs */}
        <div
          style={{ animationDelay: "460ms" }}
          className="nf-fade-up mt-8 flex w-full max-w-sm flex-col items-center justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:gap-4"
        >
          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-2.5 bg-ink px-7 py-3.5 text-xs uppercase tracking-[0.16em] text-cream transition-all duration-300 hover:bg-ink/85 sm:w-auto"
          >
            <span>Return Home</span>
            <Icon
              name="arrowRight"
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/collections/jewellery"
            className="inline-flex w-full items-center justify-center border border-line bg-transparent px-7 py-3.5 text-xs uppercase tracking-[0.16em] text-ink transition-all duration-300 hover:border-ink hover:bg-sand/50 sm:w-auto"
          >
            Explore Jewellery
          </Link>
        </div>

        {/* Quiet collection shortcuts */}
        <nav
          aria-label="Popular collections"
          style={{ animationDelay: "560ms" }}
          className="nf-fade-up mt-12 border-t border-line/70 pt-6 sm:mt-14"
        >
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[11px] uppercase tracking-[0.16em] text-muted">
            {QUICK_COLLECTIONS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors duration-200 hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
