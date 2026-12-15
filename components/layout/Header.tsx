"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { megaMenus, navLinks } from "@/data/home";
import Icon from "@/components/ui/Icon";
import { CURRENCIES, getCurrencyOption, setCurrency, useCurrency } from "@/lib/currency";

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

const popular = ["Engagement Rings", "Tennis Bracelets", "Diamond Studs", "Eternity Rings", "Pendants", "Custom Jewellery"];

function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const currency = useCurrency();
  const activeCurrency = getCurrencyOption(currency);
  const scrolled = useSyncExternalStore(subscribe, () => window.scrollY > 40, () => false);

  const pathname = usePathname();
  const isHome = pathname === "/";
  const menu = active ? megaMenus[active] : undefined;
  const wide = menu ? menu.columns.length === 1 : false;
  const solid = !isHome || hovered || scrolled || open || Boolean(menu) || searching || currencyOpen;

  const show = (link: string) => setActive(megaMenus[link] ? link : null);

  // close currency dropdown on outside click or Esc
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

  // focus the input when search opens, and close it with Esc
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
      {/* dark layer behind the open search panel; click it to close */}
      {searching && (
        <div className="fixed inset-0 z-40 bg-black/30" onClick={() => setSearching(false)} aria-hidden />
      )}

      <header
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => {
          setHovered(false);
          setActive(null);
        }}
        className={`fixed inset-x-0 top-0 z-50 px-4 transition-colors duration-300 md:px-7 ${
          solid ? "border-b border-line bg-cream text-ink" : "bg-transparent text-white"
        } ${scrolled ? "py-3" : "py-3 lg:pb-0 lg:pt-7"}`}
      >
        <div className="relative">
          <div className={`grid grid-cols-[1fr_auto_1fr] items-center ${scrolled ? "" : "lg:items-start"}`}>
          <div className="flex h-8 items-center gap-2 sm:gap-4 md:gap-5">
            <button
              className="lg:hidden"
              onClick={() => {
                setCurrencyOpen(false);
                setOpen(!open);
              }}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
            <button
              onClick={toggleSearch}
              className="flex items-center gap-2 text-xs uppercase"
              aria-label="Search"
              aria-expanded={searching}
            >
              <Icon name="search" />
              <span className="hidden sm:inline">Search</span>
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
                className="flex items-center gap-1 whitespace-nowrap text-[11px] uppercase tracking-[0.06em] transition-opacity hover:opacity-75 sm:text-xs"
              >
                <span>{activeCurrency.label}</span>
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  className={`size-3 transition-transform duration-200 ${currencyOpen ? "rotate-180" : ""}`}
                  aria-hidden
                >
                  <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {currencyOpen && (
                <ul
                  role="listbox"
                  aria-label="Select currency"
                  className="absolute left-0 top-full z-50 mt-3 min-w-[140px] border border-line bg-cream py-1.5 text-ink shadow-sm"
                >
                  {CURRENCIES.map((c) => {
                    const selected = c.code === currency;
                    return (
                      <li key={c.code} role="option" aria-selected={selected}>
                        <button
                          type="button"
                          onClick={() => {
                            setCurrency(c.code);
                            setCurrencyOpen(false);
                          }}
                          className={`flex w-full items-center justify-between px-4 py-2 text-left text-xs tracking-[0.06em] transition-colors hover:bg-sand/70 ${
                            selected ? "bg-sand/50 font-medium text-ink" : "text-muted hover:text-ink"
                          }`}
                        >
                          <span>{c.label}</span>
                          <span className="text-[11px] opacity-75">{c.symbol}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          <Link
            href="/"
            aria-label="DETARA home"
            className={`relative block h-8 w-24 sm:w-36 lg:h-14 lg:w-64 ${scrolled ? "lg:invisible lg:h-8" : "lg:mt-2.5"}`}
          >
            <Image
              src="/images/logo-black.svg"
              alt="DETARA"
              fill
              sizes="(min-width: 1024px) 256px, (min-width: 640px) 144px, 96px"
              loading="eager"
              className={`object-contain transition-[filter] duration-300 ${solid ? "" : "brightness-0 invert"}`}
            />
          </Link>

          <div className="flex h-8 items-center justify-end gap-3 md:gap-4">
            <Link href="/contact" className="hidden text-xs uppercase md:inline">Contact Us</Link>
            <button aria-label="Account"><Icon name="user" /></button>
            <button aria-label="Shopping bag"><Icon name="bag" /></button>
          </div>
        </div>

        <nav
          className={`${open ? "flex max-h-[calc(100svh-4.5rem)] overflow-y-auto" : "hidden"} mt-3 flex-col gap-4 pb-4 lg:flex lg:max-h-none lg:flex-row lg:items-center lg:justify-center lg:gap-4 lg:overflow-visible xl:gap-6 min-[1360px]:gap-7 ${
            scrolled
              ? "lg:absolute lg:left-1/2 lg:top-1/2 lg:mt-0 lg:w-max lg:-translate-x-1/2 lg:-translate-y-1/2 lg:pb-0"
              : ""
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link}
              href={link === "Custom Jewellery" ? "/custom-jewellery" : `/collections/${slug(link)}`}
              onClick={() => {
                setOpen(false);
                setActive(null);
              }}
              onPointerEnter={(e) => e.pointerType === "mouse" && !searching && show(link)}
              onFocus={() => !searching && show(link)}
              className={`border-b py-0.5 text-base uppercase tracking-[1.71px] lg:text-xs lg:tracking-[1.3px] xl:text-sm xl:tracking-[1.5px] min-[1360px]:text-base min-[1360px]:tracking-[1.71px] ${
                active === link ? "border-current" : "border-transparent"
              }`}
            >
              {link}
            </Link>
          ))}
            {open && (
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="border-t border-line pt-3 text-xs uppercase tracking-[1.5px] text-muted md:hidden"
              >
                Contact Us
              </Link>
            )}
          </nav>
        </div>

        {/* search panel (display only, nothing is searched) */}
        {searching && (
          <div className={`border-t border-line py-8 text-ink ${scrolled ? "mt-3" : ""}`}>
            <div className="mx-auto max-w-3xl">
              <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-4 border-b border-ink pb-3">
                <Icon name="search" className="size-6" />
                <input
                  ref={inputRef}
                  type="search"
                  placeholder="Search rings, earrings, necklaces..."
                  aria-label="Search"
                  className="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted md:text-xl"
                />
                <button type="button" onClick={() => setSearching(false)} aria-label="Close search">
                  <Icon name="close" />
                </button>
              </form>

              <p className="mt-8 text-xs uppercase tracking-[2.5px] text-muted">Popular searches</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {popular.map((term) => (
                  <li key={term}>
                    <Link
                      href={`/collections/${
                        term.includes("Bracelet")
                          ? "bracelets"
                          : term.includes("Stud")
                          ? "earrings"
                          : term.includes("Pendant")
                          ? "necklaces"
                          : term.includes("Custom")
                          ? "custom-jewellery"
                          : "rings"
                      }`}
                      onClick={() => setSearching(false)}
                      className="block border border-line px-4 py-2 text-sm hover:border-ink"
                    >
                      {term}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* mega menu */}
        {menu && !searching && (
          <div className={`hidden max-h-[calc(100svh-8rem)] overflow-y-auto border-t border-line lg:block ${scrolled ? "mt-3" : ""}`}>
            <div className="mx-auto flex w-fit max-w-full items-start gap-12 py-8 xl:gap-20">
              <div
                className="grid gap-x-10 xl:gap-x-14"
                style={{ gridTemplateColumns: `repeat(${menu.columns.length}, minmax(130px, 200px))` }}
              >
                {menu.columns.map((col) => (
                  <div key={col.title}>
                    <h3 className="text-xs uppercase tracking-[1.5px]">{col.title}</h3>
                    <ul className="mt-4 space-y-2.5 text-sm">
                      {col.links.map((item) => (
                        <li key={item}>
                          <Link
                            href={`/collections/${active ? slug(active) : "rings"}`}
                            onClick={() => setActive(null)}
                            className="hover:opacity-60"
                          >
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <ul className="flex shrink-0 gap-3">
                {menu.cards.map((card) => (
                  <li key={card.title} className={wide ? "w-[min(24vw,380px)]" : "w-[min(15vw,210px)]"}>
                    <Link href={`/collections/${active ? slug(active) : "rings"}`} onClick={() => setActive(null)} className="block">
                      <div className={`relative overflow-hidden bg-sand ${wide ? "aspect-[3/2]" : "aspect-[4/5]"}`}>
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          sizes="(min-width: 1024px) 24vw, 0px"
                          className="object-cover mix-blend-multiply"
                        />
                      </div>
                      <p className="mt-2.5 text-sm">{card.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </header>
    </>
  );
}