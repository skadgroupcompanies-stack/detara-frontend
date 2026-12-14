"use client";

import { useEffect, useState } from "react";
import type { GemstoneType, MetalType, SubcategoryFilter } from "@/data/categories";
import Icon from "@/components/ui/Icon";
import { formatPrice, useCurrency } from "@/lib/currency";

const METALS: MetalType[] = ["Yellow Gold", "White Gold", "Rose Gold", "Silver", "Platinum"];
const GEMSTONES: GemstoneType[] = ["Natural Diamond", "Lab Diamond"];

type SectionKey = "style" | "metal" | "gemstone" | "price";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`size-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path
        d="M3.5 6 8 10.5 12.5 6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FilterCheckbox({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className="group flex w-full items-center gap-3 text-left text-xs text-ink transition-opacity hover:opacity-80"
    >
      <span
        className={`grid size-4 shrink-0 place-items-center border transition-colors duration-200 ${
          checked
            ? "border-ink bg-ink text-white"
            : "border-line bg-white group-hover:border-ink/60"
        }`}
      >
        <svg
          viewBox="0 0 12 12"
          fill="none"
          className={`size-3 transition-transform duration-150 ${checked ? "scale-100" : "scale-0"}`}
          aria-hidden
        >
          <path
            d="M2.5 6 5 8.5 9.5 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={checked ? "font-medium" : ""}>{label}</span>
    </button>
  );
}

function AccordionSection({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-line py-4">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-sm text-ink transition-opacity hover:opacity-75"
      >
        <span>{title}</span>
        <Chevron open={open} />
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export default function CategoryFilterDrawer({
  open,
  onClose,
  resultCount,
  subcategories,
  selectedSubs,
  onToggleSub,
  selectedMetals,
  onToggleMetal,
  selectedGemstones,
  onToggleGemstone,
  minBound,
  maxBound,
  priceMin,
  priceMax,
  onPriceChange,
  hasActiveFilters,
  onClearAll,
}: {
  open: boolean;
  onClose: () => void;
  resultCount: number;
  subcategories: SubcategoryFilter[];
  selectedSubs: string[];
  onToggleSub: (id: string) => void;
  selectedMetals: MetalType[];
  onToggleMetal: (metal: MetalType) => void;
  selectedGemstones: GemstoneType[];
  onToggleGemstone: (gemstone: GemstoneType) => void;
  minBound: number;
  maxBound: number;
  priceMin: number;
  priceMax: number;
  onPriceChange: (nextMin: number, nextMax: number) => void;
  hasActiveFilters: boolean;
  onClearAll: () => void;
}) {
  const [expanded, setExpanded] = useState<Record<SectionKey, boolean>>({
    style: true,
    metal: true,
    gemstone: true,
    price: true,
  });
  const currency = useCurrency();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const toggleSection = (key: SectionKey) =>
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const span = Math.max(1, maxBound - minBound);
  const minPct = ((priceMin - minBound) / span) * 100;
  const maxPct = ((priceMax - minBound) / span) * 100;
  const minStepGap = Math.min(200, Math.floor(span / 4));

  return (
    <div
      className={`fixed inset-0 z-50 flex transition-[visibility] duration-300 ${
        open ? "visible" : "invisible pointer-events-none"
      }`}
      role={open ? "dialog" : undefined}
      aria-modal={open || undefined}
      inert={!open}
      aria-label="Filters"
    >
      <div
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
        aria-hidden
      />

      <aside
        className={`relative z-10 flex h-full w-full max-w-[380px] flex-col bg-white text-ink shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="border-b border-line px-6 pb-4 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-3xl leading-none text-ink">Filters</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="p-1 text-ink transition-opacity hover:opacity-65"
            >
              <Icon name="close" className="size-5" />
            </button>
          </div>
          <div className="mt-2.5 flex items-center justify-between text-xs text-muted">
            <span>{resultCount} Results</span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClearAll}
                className="border-b border-ink/50 text-ink transition-opacity hover:opacity-70"
              >
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* Accordions */}
        <div className="flex-1 overflow-y-auto px-6">
          <AccordionSection title="Style" open={expanded.style} onToggle={() => toggleSection("style")}>
            <div className="space-y-3 pt-4">
              {subcategories.map((sub) => (
                <FilterCheckbox
                  key={sub.id}
                  label={sub.label}
                  checked={selectedSubs.includes(sub.id)}
                  onToggle={() => onToggleSub(sub.id)}
                />
              ))}
            </div>
          </AccordionSection>

          <AccordionSection title="Metal" open={expanded.metal} onToggle={() => toggleSection("metal")}>
            <div className="space-y-3 pt-4">
              {METALS.map((metal) => (
                <FilterCheckbox
                  key={metal}
                  label={metal}
                  checked={selectedMetals.includes(metal)}
                  onToggle={() => onToggleMetal(metal)}
                />
              ))}
            </div>
          </AccordionSection>

          <AccordionSection
            title="Gemstone"
            open={expanded.gemstone}
            onToggle={() => toggleSection("gemstone")}
          >
            <div className="space-y-3 pt-4">
              {GEMSTONES.map((gem) => (
                <FilterCheckbox
                  key={gem}
                  label={gem}
                  checked={selectedGemstones.includes(gem)}
                  onToggle={() => onToggleGemstone(gem)}
                />
              ))}
            </div>
          </AccordionSection>

          <AccordionSection title="Price" open={expanded.price} onToggle={() => toggleSection("price")}>
            <div className="pb-2 pt-5">
              <div className="relative flex h-6 items-center">
                <div className="h-0.5 w-full rounded bg-line" />
                <div
                  className="absolute h-0.5 bg-ink"
                  style={{ left: `${minPct}%`, right: `${100 - maxPct}%` }}
                />
                <input
                  type="range"
                  aria-label="Minimum price"
                  min={minBound}
                  max={maxBound}
                  step={50}
                  value={priceMin}
                  onChange={(e) => {
                    const next = Math.min(Number(e.target.value), priceMax - minStepGap);
                    onPriceChange(next, priceMax);
                  }}
                  className="range-slider-thumb pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent"
                />
                <input
                  type="range"
                  aria-label="Maximum price"
                  min={minBound}
                  max={maxBound}
                  step={50}
                  value={priceMax}
                  onChange={(e) => {
                    const next = Math.max(Number(e.target.value), priceMin + minStepGap);
                    onPriceChange(priceMin, next);
                  }}
                  className="range-slider-thumb pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="w-28 border border-line px-3 py-2 text-center text-xs text-ink">
                  {formatPrice(priceMin, currency)}
                </div>
                <div className="w-28 border border-line px-3 py-2 text-center text-xs text-ink">
                  {formatPrice(priceMax, currency)}
                </div>
              </div>
            </div>
          </AccordionSection>
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-line bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-ink py-3.5 text-xs uppercase tracking-[2px] text-cream transition-opacity hover:opacity-90"
          >
            View Results
          </button>
        </div>
      </aside>
    </div>
  );
}
