"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { CURRENCIES, setCurrency, useCurrency } from "@/lib/currency";

const FOOTER_COLUMNS = [
  {
    title: "SHOP",
    links: [
      { label: "Rings", href: "/collections/rings" },
      { label: "Engagement Rings", href: "/collections/rings" },
      { label: "Diamond Stud Earrings", href: "/collections/earrings" },
      { label: "Earrings", href: "/collections/earrings" },
      { label: "Tennis Bracelets", href: "/collections/bracelets" },
      { label: "Bracelets", href: "/collections/bracelets" },
      { label: "Diamond Bands", href: "/collections/rings" },
      { label: "Diamond Pendants", href: "/collections/necklaces" },
      { label: "Necklaces", href: "/collections/necklaces" },
      { label: "Men's Jewellery", href: "/collections/jewellery" },
      { label: "Men's Cufflinks", href: "/collections/jewellery" },
      { label: "Custom Jewellery", href: "/custom-jewellery" },
    ],
  },
  {
    title: "DIAMONDS",
    links: [
      { label: "Natural Diamonds", href: "/journal" },
      { label: "Lab-Grown Diamonds", href: "/journal" },
      { label: "Diamond Education", href: "/journal" },
      { label: "Diamond Guide", href: "/journal" },
      { label: "Certification", href: "/about" },
      { label: "Our Standards", href: "/about" },
    ],
  },
  {
    title: "SERVICES",
    links: [
      { label: "Custom Jewellery", href: "/custom-jewellery" },
      { label: "Concierge", href: "/contact" },
      { label: "Shipping", href: "/contact" },
      { label: "Returns", href: "/contact" },
      { label: "Warranty", href: "/about" },
      { label: "Lifetime Service", href: "/about" },
      { label: "Jewellery Care", href: "/about" },
      { label: "FAQs", href: "/contact" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About DETARA", href: "/about" },
      { label: "Journal", href: "/journal" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/privacy-policy#cookies" },
    ],
  },
] as const;

const PAYMENT_LOGOS = [
  { name: "Mastercard", src: "/images/logos/mastercard.svg" },
  { name: "Visa", src: "/images/logos/visa.svg" },
  { name: "PayPal", src: "/images/logos/paypal.svg" },
  { name: "Apple Pay", src: "/images/logos/apple-pay.svg" },
  { name: "Klarna", src: "/images/logos/klarna.svg" },
] as const;

const COURIER_LOGOS = [
  { name: "DHL Express", src: "/images/logos/dhl.svg" },
  { name: "UPS", src: "/images/logos/ups.svg" },
  { name: "Brinks", src: "/images/logos/brinks.svg" },
  { name: "PostNord", src: "/images/logos/postnord.svg" },
] as const;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const currency = useCurrency();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-dark text-cream">
      <div className="mx-auto max-w-[1640px] px-4 pb-8 pt-14 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20 2xl:px-16">
        {/* Top brand info + 4 link columns */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1fr] lg:gap-10">
          {/* Brand column */}
          <div className="max-w-xs">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo-white.svg"
                alt="DETARA"
                width={120}
                height={28}
                className="h-6 w-auto"
              />
            </Link>

            <h2 className="mt-5 font-serif text-xl font-normal leading-snug text-cream sm:text-[22px]">
              Precision-crafted diamond jewellery.
            </h2>

            <p className="mt-3 text-xs leading-relaxed text-[#d9d5cd]">
              Natural and lab-grown diamonds, selected for brilliance and crafted
              with restraint.
            </p>

            <div className="mt-6 space-y-1.5 text-xs leading-relaxed text-[#d9d5cd]/90">
              <p className="font-medium text-cream">DETARA LTD</p>
              <p>Registered in England &amp; Wales</p>
              <p>
                <a
                  href="mailto:hello@detara.store"
                  className="transition-colors hover:text-cream"
                >
                  hello@detara.store
                </a>
              </p>
              <p>
                <a
                  href="https://wa.me/442046148575"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cream"
                >
                  WhatsApp: +44 20 4614 8575
                </a>
              </p>
              <p className="pt-1">Monday–Friday</p>
              <p>9:00 AM – 6:00 PM UK Time</p>
            </div>
          </div>

          {/* 4 navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[10px] font-medium uppercase tracking-[2px] text-[#b49c71]">
                  {col.title}
                </h3>
                <div className="mt-2 h-px w-5 bg-[#b49c71]/70" />
                <ul className="mt-4 space-y-2.5 text-xs">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-cream/85 transition-colors hover:text-cream"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Journal newsletter + Follow DETARA */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#69665e]/50 pt-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[2px] text-[#b49c71]">
              THE DETARA JOURNAL
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#d9d5cd]">
              Private access to new collections, diamond education and selected
              releases.
            </p>

            {subscribed ? (
              <p className="mt-5 border border-[#69665e] bg-[#1a1918]/50 px-4 py-3 text-xs text-cream">
                Thank you for subscribing to The DETARA Journal.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex max-w-md items-stretch"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                  placeholder="EMAIL ADDRESS"
                  className="h-11 min-w-0 flex-1 border border-[#69665e] bg-cream px-3.5 text-[11px] tracking-[1.2px] text-ink placeholder:text-muted outline-none focus:border-cream sm:px-4"
                />
                <button
                  type="submit"
                  className="h-11 shrink-0 border border-l-0 border-cream bg-ink px-4 text-[11px] font-medium uppercase tracking-[2px] text-cream transition-colors hover:bg-cream hover:text-ink sm:px-6"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}

            <p className="mt-2.5 text-[11px] text-[#d9d5cd]/75">
              No spam. Unsubscribe anytime.
            </p>
          </div>

          <div className="lg:justify-self-start">
            <p className="text-[10px] font-medium uppercase tracking-[2px] text-[#b49c71]">
              FOLLOW DETARA
            </p>
            <ul className="mt-4 space-y-3 text-xs">
              <li>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-cream/85 transition-colors hover:text-cream"
                >
                  <Icon name="instagram" className="size-[18px] text-[#d9d5cd]" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-cream/85 transition-colors hover:text-cream"
                >
                  <Icon name="facebook" className="size-[18px] text-[#d9d5cd]" />
                  <span>Facebook</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Secure payment methods & courier partners */}
        <div className="mt-10 divide-y divide-[#69665e]/50 border-t border-[#69665e]/50">
          <div className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
            <p className="text-[10px] font-medium uppercase tracking-[2px] text-[#d9d5cd]/85">
              SECURE PAYMENT METHODS
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {PAYMENT_LOGOS.map((item) => (
                <div
                  key={item.name}
                  className="flex h-8 w-14 items-center justify-center bg-white px-2 py-1"
                >
                  <Image
                    src={item.src}
                    alt={item.name}
                    width={44}
                    height={20}
                    className="h-4 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
            <p className="text-[10px] font-medium uppercase tracking-[2px] text-[#d9d5cd]/85">
              COURIER PARTNERS
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {COURIER_LOGOS.map((item) => (
                <div
                  key={item.name}
                  className="flex h-8 w-14 items-center justify-center bg-white px-2 py-1"
                >
                  <Image
                    src={item.src}
                    alt={item.name}
                    width={44}
                    height={20}
                    className="h-4 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom legal & company details */}
        <div className="flex flex-col justify-between gap-6 border-t border-[#69665e]/60 pt-6 text-[11px] text-[#d9d5cd]/85 lg:flex-row lg:items-end">
          <div className="space-y-1 leading-relaxed">
            <p>
              &copy; 2026 DETARA LTD &middot; Registered in England &amp; Wales
              &middot; Company No. 17362491
            </p>
            <p>
              Registered Office: Unit A, 82 James Carter Road, Mildenhall,
              United Kingdom, IP28 7DE
            </p>
            <p className="text-[#d9d5cd]/70">
              Our journey in the diamond and jewellery business began in 2020.
              DETARA was born in 2026.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-cream"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-cream"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/privacy-policy#cookies"
              className="transition-colors hover:text-cream"
            >
              Cookie Policy
            </Link>

            <label className="inline-flex items-center gap-1.5 text-[11px] text-[#d9d5cd]/85">
              <span>Currency:</span>
              <select
                aria-label="Select currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as typeof currency)}
                className="cursor-pointer bg-transparent text-cream outline-none"
              >
                {CURRENCIES.map((c) => (
                  <option
                    key={c.code}
                    value={c.code}
                    className="bg-dark text-cream"
                  >
                    {c.label} {c.symbol}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>
    </footer>
  );
}
