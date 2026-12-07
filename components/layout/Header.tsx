"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { megaMenus, navLinks } from "@/data/home";
import Icon from "@/components/ui/Icon";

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
  const inputRef = useRef<HTMLInputElement>(null);
  const scrolled = useSyncExternalStore(subscribe, () => window.scrollY > 40, () => false);

  const menu = active ? megaMenus[active] : undefined;
  const wide = menu ? menu.columns.length === 1 : false;
  const solid = hovered || scrolled || open || Boolean(menu) || searching;

  const show = (link: string) => setActive(megaMenus[link] ? link : null);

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
        } ${scrolled ? "py-3" : "pb-0 pt-7"}`}
      >
        <div className="grid grid-cols-[1fr_auto_1fr] items-start">
          <div className="flex h-8 items-center gap-3">
            <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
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
          </div>

          <Link
            href="/"
            aria-label="DETARA home"
            className={`relative block h-8 w-28 sm:w-36 lg:h-14 lg:w-64 ${scrolled ? "invisible lg:h-8" : "lg:mt-2.5"}`}
          >
            <Image
              src="/images/logo-black.svg"
              alt="DETARA"
              fill
              loading="eager"
              className={`object-contain transition-[filter] duration-300 ${solid ? "" : "brightness-0 invert"}`}
            />
          </Link>

          <div className="flex h-8 items-center justify-end gap-3 md:gap-4">
            <Link href="#" className="hidden text-xs uppercase md:inline">Contact Us</Link>
            <button aria-label="Account"><Icon name="user" /></button>
            <button aria-label="Shopping bag"><Icon name="bag" /></button>
          </div>
        </div>

        <nav
          className={`${open ? "flex" : "hidden"} mt-3 flex-col gap-4 pb-4 lg:flex lg:flex-row lg:justify-center lg:gap-7 ${
            scrolled
              ? "lg:pb-0 min-[1360px]:absolute min-[1360px]:left-1/2 min-[1360px]:top-1/2 min-[1360px]:mt-0 min-[1360px]:w-max min-[1360px]:-translate-x-1/2 min-[1360px]:-translate-y-1/2"
              : ""
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link}
              href={`#${slug(link)}`}
              onClick={() => {
                setOpen(false);
                setActive(null);
              }}
              onPointerEnter={(e) => e.pointerType === "mouse" && !searching && show(link)}
              onFocus={() => !searching && show(link)}
              className={`border-b pb-1 text-base uppercase tracking-[1.71px] ${
                active === link ? "border-current" : "border-transparent"
              }`}
            >
              {link}
            </Link>
          ))}
        </nav>

        {/* search panel (display only, nothing is searched) */}
        {searching && (
          <div className="border-t border-line py-8 text-ink">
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
                      href="#"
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
          <div className="hidden max-h-[calc(100svh-8rem)] overflow-y-auto border-t border-line lg:block">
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
                          <Link href="#" onClick={() => setActive(null)} className="hover:opacity-60">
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
                    <Link href="#" onClick={() => setActive(null)} className="block">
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