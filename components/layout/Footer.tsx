"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const shopLinks = [
  { label: "Rings", href: "/collections/rings" },
  { label: "Earrings", href: "/collections/earrings" },
  { label: "Necklaces", href: "/collections/necklaces" },
  { label: "Bracelets", href: "/collections/bracelets" },
  { label: "Men’s Collection", href: "/collections/mens-collection" },
  { label: "Kiss Collection", href: "/collections/kiss-collection" },
  { label: "Custom Jewellery", href: "/custom-jewellery" },
];

const infoColumns = [
  {
    title: "Diamonds",
    links: [
      { label: "Natural Diamonds", href: "#" },
      { label: "Lab-Grown Diamonds", href: "#" },
      { label: "Diamond Education", href: "#" },
      { label: "Diamond Guide", href: "#" },
      { label: "Certification", href: "#" },
      { label: "Our Standards", href: "#" },
    ],
  },
  {
    title: "Client Care",
    links: [
      { label: "Concierge", href: "#" },
      { label: "Shipping & Delivery", href: "#" },
      { label: "Returns & Exchanges", href: "#" },
      { label: "Warranty", href: "#" },
      { label: "Lifetime Service", href: "#" },
      { label: "Jewellery Care", href: "#" },
      { label: "FAQs", href: "#" },
    ],
  },
  {
    title: "House of DETARA",
    links: [
      { label: "About DETARA", href: "/about" },
      { label: "The Journal", href: "/journal" },
      { label: "Contact Us", href: "/contact" },
      { label: "Bespoke Atelier", href: "/custom-jewellery" },
    ],
  },
];

const payments = [
  { name: "Mastercard", src: "/images/logos/mastercard.svg" },
  { name: "Visa", src: "/images/logos/visa.svg" },
  { name: "PayPal", src: "/images/logos/paypal.svg" },
  { name: "Apple Pay", src: "/images/logos/apple-pay.svg" },
  { name: "Klarna", src: "/images/logos/klarna.svg" },
];

const couriers = [
  { name: "DHL", src: "/images/logos/dhl.svg" },
  { name: "UPS", src: "/images/logos/ups.svg" },
  { name: "Brink's", src: "/images/logos/brinks.svg" },
  { name: "PostNord", src: "/images/logos/postnord.svg" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/privacy-policy#cookies" },
];

function Instagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="size-4" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </svg>
  );
}

function Facebook() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
      <path d="M14 21v-8h2.8l.5-3.3H14V7.6c0-1 .5-1.7 1.8-1.7h1.6V3.1c-.4-.1-1.4-.2-2.3-.2-2.4 0-4.2 1.5-4.2 4.1v2.7H8V13h2.9v8" />
    </svg>
  );
}

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/detara.store/", Mark: Instagram },
  { name: "Facebook", href: "https://www.facebook.com/detara.store/", Mark: Facebook },
];

function PartnerGroup({ title, items }: { title: string; items: { name: string; src: string }[] }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
      <p className="text-[10px] uppercase tracking-[2.5px] text-muted">{title}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.name} className="relative h-8 w-12 overflow-hidden rounded border border-ink/10 bg-white">
            <div className="absolute inset-1.5">
              <Image src={item.src} alt={item.name} fill sizes="48px" className="object-contain" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const headingClass = "text-[10px] uppercase tracking-[3px] text-muted";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-line bg-[#f4f1ea] px-4 pb-10 pt-14 text-ink sm:px-8 lg:px-12 lg:pt-16">
      <div className="mx-auto max-w-[1320px]">
        {/* Top brand + journal row */}
        <div className="grid gap-10 border-b border-line pb-12 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="DETARA home" className="relative block h-9 w-40">
              <Image
                src="/images/logo-black.svg"
                alt="DETARA"
                fill
                sizes="160px"
                className="object-contain object-left"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/80">
              Precision-crafted diamond jewellery. Natural and lab-grown diamonds, selected for brilliance and crafted with restraint.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ name, href, Mark }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="inline-flex items-center gap-2.5 border border-line bg-cream/70 px-4 py-2 text-xs text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                >
                  <Mark />
                  <span>{name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <p className={headingClass}>The DETARA Journal</p>
            <h2 className="mt-2.5 max-w-xl font-serif text-2xl leading-snug text-ink sm:text-3xl">
              Private access to new collections, diamond education &amp; selected releases.
            </h2>

            {subscribed ? (
              <p className="mt-5 border border-line bg-cream px-4 py-3 text-xs tracking-[0.4px] text-ink">
                Thank you — you’re subscribed to The DETARA Journal.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 border border-line bg-cream px-4 py-3 text-xs tracking-[0.5px] text-ink placeholder:text-muted outline-none transition-colors focus:border-ink"
                />
                <button
                  type="submit"
                  className="group inline-flex shrink-0 items-center justify-center gap-2.5 bg-ink px-7 py-3 text-xs uppercase tracking-[2px] text-cream transition-colors hover:bg-ink/85"
                >
                  Subscribe
                  <Icon name="arrowRight" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            )}
            <p className="mt-2.5 text-[11px] text-muted">No spam. Unsubscribe anytime.</p>
          </div>
        </div>

        {/* Middle navigation + concierge directory */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-line py-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
          <div>
            <h3 className={headingClass}>Collections</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {shopLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-ink/80 transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {infoColumns.map((col) => (
            <div key={col.title}>
              <h3 className={headingClass}>{col.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-ink/80 transition-colors hover:text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <h3 className={headingClass}>Concierge</h3>
            <div className="mt-4 space-y-3 text-xs leading-5 text-muted">
              <p className="text-ink">DETARA LTD · England &amp; Wales</p>
              <a
                href="mailto:hello@detara.store"
                className="flex items-center gap-2.5 text-ink/85 transition-colors hover:text-ink"
              >
                <Icon name="mail" className="size-4 text-muted" />
                <span className="break-all">hello@detara.store</span>
              </a>
              <a
                href="https://wa.me/442046148575"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-ink/85 transition-colors hover:text-ink"
              >
                <WhatsAppIcon className="size-4 text-muted" />
                <span>+44 20 4614 8575</span>
              </a>
              <div className="flex items-start gap-2.5 text-muted">
                <Icon name="clock" className="mt-0.5 size-4 text-muted" />
                <span>Mon–Fri, 9:00 AM – 6:00 PM UK Time</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payments & Couriers */}
        <div className="flex flex-col gap-6 border-b border-line py-8 lg:flex-row lg:items-center lg:justify-between">
          <PartnerGroup title="Secure Payments" items={payments} />
          <PartnerGroup title="Insured Couriers" items={couriers} />
        </div>

        {/* Legal bottom bar */}
        <div className="flex flex-col justify-between gap-4 pt-8 text-[11px] leading-relaxed text-muted md:flex-row md:items-end">
          <p>
            <span className="text-ink">
              © 2026 DETARA LTD · Registered in England &amp; Wales · Company No. 17362491
            </span>
            <br />
            Registered Office: Unit A, 82 James Carter Road, Mildenhall, United Kingdom, IP28 7DE
            <br />
            Our journey in the diamond and jewellery business began in 2020. DETARA was born in 2026.
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-muted">
            {legal.map((item) => (
              <Link key={item.label} href={item.href} className="transition-colors hover:text-ink">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
