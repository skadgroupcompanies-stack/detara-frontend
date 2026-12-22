"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { megaMenus } from "@/data/home";
import Icon from "@/components/ui/Icon";
import { CURRENCIES, getCurrencyOption, setCurrency, useCurrency } from "@/lib/currency";

const headerNav = [
  { label: "All jewellery", href: "/collections/jewellery", menuKey: null },
  { label: "KISS Collection", href: "/collections/kiss-collection", menuKey: "Kiss Collection" },
  { label: "Rings", href: "/collections/rings", menuKey: "Rings" },
  { label: "Earrings", href: "/collections/earrings", menuKey: "Earrings" },
  { label: "Necklaces", href: "/collections/necklaces", menuKey: "Necklaces" },
  { label: "Bracelets", href: "/collections/bracelets", menuKey: "Bracelets" },
  { label: "Custom jewellery", href: "/custom-jewellery", menuKey: "Custom Jewellery" },
] as const;

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");
const popular = ["Engagement Rings", "Tennis Bracelets", "Diamond Studs", "Eternity Rings", "Pendants", "Custom Jewellery"];

function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const currency = useCurrency();
  const activeCurrency = getCurrencyOption(currency);
  const scrolled = useSyncExternalStore(subscribe, () => window.scrollY > 40, () => false);

  const menu = active ? megaMenus[active] : undefined;
  const wide = menu ? menu.columns.length === 1 : false;

  const show = (menuKey: string | null) => setActive(menuKey && megaMenus[menuKey] ? menuKey : null);

  useEffect(() => {
    if (!currencyOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) {
        setCurrencyOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCurrencyOpen(false);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [currencyOpen]);

  useEffect(() => {
    if (!searching) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearching(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searching]);

  const toggleSearch = () => {
    setActive(null);
    setOpen(false);
    setCurrencyOpen(false);
    setSearching((s) => !s);
  };

  return (
    <>
      {searching && (
        <div className="fixed inset-0 z-40 bg-black/30" onClick={() => setSearching(false)} aria-hidden />
      )}

      <header
        onPointerLeave={() => setActive(null)}
        className={`fixed inset-x-0 top-0 z-50 border-b border-line bg-cream px-4 text-ink transition-all duration-300 md:px-8 lg:px-12 2xl:px-16 ${
          scrolled ? "py-3" : "py-3 lg:pb-3.5 lg:pt-5"
        }`}
      >
        <div className="relative mx-auto max-w-[1640px]">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            {/* Left: Menu (mobile), Search jewellery, Currency */}
            <div className="flex h-8 items-center gap-2.5 sm:gap-5">
              <button
                type="button"
                className="lg:hidden"
                onClick={() => {
                  setCurrencyOpen(false);
                  setOpen(!open);
                }}
                aria-label="Toggle menu"
                aria-expanded={open}
              >
                <Icon name={open ? "close" : "menu"} className="size-5" />
              </button>

              <button
                type="button"
                onClick={toggleSearch}
                className="inline-flex h-8 items-center gap-2 text-xs leading-none text-ink transition-colors hover:text-muted"
                aria-label="Search jewellery"
                aria-expanded={searching}
              >
                <Icon name="search" className="size-4.5" />
                <span className={scrolled ? "hidden xl:inline" : "hidden sm:inline"}>Search jewellery</span>
              </button>

              <div className="relative" ref={currencyRef}>
                <button
                  type="button"
                  onClick={() => {
                    setActive(null);
                    setSearching(false);
                    setCurrencyOpen((o) => !o);
                  }}
                  aria-haspopup="listbox"
                  aria-expanded={currencyOpen}
                  aria-label={`Currency: ${activeCurrency.label}`}
                  className="flex items-center gap-1 whitespace-nowrap text-[11px] uppercase tracking-[0.8px] text-muted transition-colors hover:text-ink"
                >
                  <span>{activeCurrency.label}</span>
                  <svg
                    viewBox="0 0 12 12"
                    className={`size-2.5 transition-transform duration-200 ${currencyOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden
                  >
                    <path d="m2.5 4.5 3.5 3.5 3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {currencyOpen && (
                  <ul
                    role="listbox"
                    aria-label="Select currency"
                    className="absolute left-0 top-full z-50 mt-2.5 min-w-[138px] border border-line bg-cream py-1 text-ink shadow-lg"
                  >
                    {CURRENCIES.map((c) => {
                      const isSelected = c.code === currency;
                      return (
                        <li key={c.code}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setCurrency(c.code);
                              setCurrencyOpen(false);
                            }}
                            className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors hover:bg-soft ${
                              isSelected ? "bg-soft/80 font-medium text-ink" : "text-muted"
                            }`}
                          >
                            <span>{c.label}</span>
                            <span className="text-muted">{c.symbol}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

            {/* Center: DETARA Wordmark */}
            <Link
              href="/"
              aria-label="DETARA home"
              className={`relative block h-7 w-24 sm:w-32 lg:h-9 lg:w-44 ${
                scrolled ? "lg:invisible lg:h-7" : ""
              }`}
            >
              <Image
                src="/images/logo-black.svg"
                alt="DETARA"
                fill
                sizes="(min-width: 1024px) 176px, (min-width: 640px) 128px, 96px"
                loading="eager"
                className="object-contain"
              />
            </Link>

            {/* Right: Concierge, Account, Wishlist, Bag (0) */}
            <div className="flex h-8 items-center justify-end gap-3 text-xs leading-none sm:gap-5">
              <Link
                href="/contact"
                className={`${scrolled ? "hidden xl:inline-flex" : "hidden lg:inline-flex"} h-8 items-center text-ink transition-colors hover:text-muted`}
              >
                Concierge
              </Link>
              <button type="button" aria-label="Account" className="inline-flex h-8 items-center gap-1.5 text-ink transition-colors hover:text-muted">
                <Icon name="user" className="size-5 lg:size-4.5" />
                <span className={scrolled ? "hidden xl:inline" : "hidden lg:inline"}>Account</span>
              </button>
              <Link href="/collections/jewellery" aria-label="Wishlist" className="hidden h-8 items-center gap-1.5 text-ink transition-colors hover:text-muted lg:inline-flex">
                <Icon name="heart" className="size-4.5" />
                <span className={scrolled ? "hidden xl:inline" : "inline"}>Wishlist</span>
              </Link>
              <button type="button" aria-label="Shopping bag" className="inline-flex h-8 items-center gap-1.5 text-ink transition-colors hover:text-muted">
                <Icon name="bag" className="size-5 lg:size-4.5" />
                <span className="hidden lg:inline">Bag (0)</span>
              </button>
            </div>
          </div>

          {/* Primary Navigation */}
          <nav
            className={`${open ? "flex max-h-[calc(100svh-4.5rem)] overflow-y-auto" : "hidden"} mt-3 flex-col gap-4 pb-4 lg:flex lg:max-h-none lg:flex-row lg:items-center lg:justify-center lg:gap-5 lg:overflow-visible lg:pb-0 xl:gap-8 ${
              scrolled
                ? "lg:absolute lg:left-1/2 lg:top-1/2 lg:mt-0 lg:w-max lg:-translate-x-1/2 lg:-translate-y-1/2"
                : "lg:mt-3.5"
            }`}
          >
            {headerNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  setOpen(false);
                  setActive(null);
                }}
                onPointerEnter={(e) => e.pointerType === "mouse" && !searching && show(item.menuKey)}
                onFocus={() => !searching && show(item.menuKey)}
                className={`whitespace-nowrap border-b py-0.5 text-sm transition-colors lg:text-[12.5px] xl:text-[13px] ${
                  item.menuKey && active === item.menuKey
                    ? "border-ink text-ink"
                    : "border-transparent text-ink/90 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {open && (
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="border-t border-line pt-3 text-xs text-muted lg:hidden"
              >
                Concierge &amp; Contact
              </Link>
            )}
          </nav>
        </div>

        {/* Search Panel */}
        {searching && (
          <div className={`border-t border-line py-8 text-ink ${scrolled ? "mt-3" : "mt-3.5"}`}>
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center gap-3 border-b border-ink pb-3">
                <Icon name="search" className="size-5 text-muted" />
                <input
                  ref={inputRef}
                  type="search"
                  placeholder="Search rings, earrings, necklaces, diamonds..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted md:text-base"
                />
                <button type="button" onClick={() => setSearching(false)} aria-label="Close search">
                  <Icon name="close" className="size-5 text-muted hover:text-ink" />
                </button>
              </div>
              <p className="mt-5 text-[10px] uppercase tracking-[2.5px] text-muted">Popular Searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {popular.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      if (inputRef.current) inputRef.current.value = term;
                    }}
                    className="border border-line px-3.5 py-1.5 text-xs tracking-[0.4px] transition hover:border-ink hover:bg-soft"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mega Menu */}
        {menu && !searching && (
          <div className={`hidden border-t border-line text-ink lg:block ${scrolled ? "mt-3" : "mt-3.5"}`}>
            <div className="mx-auto grid max-w-[1640px] grid-cols-12 gap-8 py-8">
              <div className={`${wide ? "col-span-4" : "col-span-7 grid grid-cols-3 gap-6"} text-sm`}>
                {menu.columns.map((col) => (
                  <div key={col.title}>
                    <p className="mb-3 text-[10px] uppercase tracking-[2.5px] text-muted">{col.title}</p>
                    <ul className="space-y-2.5">
                      {col.links.map((link) => (
                        <li key={link}>
                          <Link
                            href={`/collections/${
                              active === "Custom Jewellery"
                                ? "custom-jewellery"
                                : active
                                ? slug(active)
                                : "jewellery"
                            }`}
                            onClick={() => setActive(null)}
                            className="inline-block border-b border-transparent pb-0.5 text-ink/85 transition hover:border-ink hover:text-ink"
                          >
                            {link}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className={`${wide ? "col-span-8" : "col-span-5"} grid grid-cols-2 gap-5`}>
                {menu.cards.map((card) => (
                  <Link
                    key={card.title}
                    href={`/collections/${
                      active === "Custom Jewellery"
                        ? "custom-jewellery"
                        : active
                        ? slug(active)
                        : "jewellery"
                    }`}
                    onClick={() => setActive(null)}
                    className="group relative aspect-[4/3] overflow-hidden bg-soft"
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="260px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm text-white">
                      {card.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
