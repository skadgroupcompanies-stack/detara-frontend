import type { Metadata } from "next";
import Link from "next/link";
import ContactContent from "@/components/sections/ContactContent";
import { COMMON_FAQS } from "@/data/categories";

export const metadata: Metadata = {
  title: "Contact Us | DETARA",
  description:
    "Contact DETARA client care via WhatsApp, email, or our inquiry form for orders, custom diamond jewellery, and consultations.",
};

export default function ContactPage() {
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
            <li className="text-ink">Contact Us</li>
          </ol>
        </nav>

        {/* Centered Editorial Header */}
        <header className="mx-auto mt-6 max-w-3xl text-center sm:mt-10">
          <p className="text-[11px] uppercase tracking-[2.5px] text-muted sm:text-xs">
            Client Concierge
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal leading-[1.08] text-ink sm:mt-3 sm:text-5xl md:text-[56px]">
            Contact Us
          </h1>
          <p className="mt-3 text-xs leading-relaxed tracking-[0.04em] text-muted sm:mt-4 sm:text-sm">
            Our diamond specialists are available Monday to Friday to assist with orders, custom
            jewellery commissions, and product guidance.
          </p>
        </header>

        <ContactContent faqs={COMMON_FAQS} />
      </div>
    </main>
  );
}
