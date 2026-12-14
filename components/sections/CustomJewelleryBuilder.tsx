"use client";

import { useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import type { FaqItem } from "@/data/categories";

const STEPS = [
  { num: 1, label: "Type" },
  { num: 2, label: "Diamond" },
  { num: 3, label: "Design" },
  { num: 4, label: "Inspiration" },
  { num: 5, label: "Details" },
  { num: 6, label: "Submit" },
] as const;

const JEWELRY_TYPES = [
  { id: "ring", label: "Ring" },
  { id: "necklace", label: "Necklace" },
  { id: "earrings", label: "Earrings" },
  { id: "bracelet", label: "Bracelet" },
  { id: "pendant", label: "Pendant" },
  { id: "other", label: "Other" },
] as const;

const DIAMOND_ORIGINS = [
  {
    id: "Natural Diamond",
    title: "Natural Diamond",
    subtitle: "Formed by nature over millions of years",
  },
  {
    id: "Lab-Grown Diamond",
    title: "Lab-Grown Diamond",
    subtitle: "Same brilliance, more accessible",
  },
  {
    id: "Not Sure",
    title: "Not Sure",
    subtitle: "Our team will guide you",
  },
] as const;

const DIAMOND_SHAPES = [
  "Round",
  "Oval",
  "Cushion",
  "Radiant",
  "Pear",
  "Princess",
  "Emerald",
  "Marquise",
  "Asscher",
  "Heart",
] as const;

const METALS = [
  {
    label: "14K White Gold",
    swatch: "radial-gradient(circle at 35% 32%, #ffffff 0%, #dcdbd8 52%, #a6a5a2 100%)",
  },
  {
    label: "14K Yellow Gold",
    swatch: "radial-gradient(circle at 35% 32%, #fff6d1 0%, #e1bd55 55%, #b38922 100%)",
  },
  {
    label: "14K Rose Gold",
    swatch: "radial-gradient(circle at 35% 32%, #fde7db 0%, #e19b79 55%, #b86c4b 100%)",
  },
  {
    label: "18K White Gold",
    swatch: "radial-gradient(circle at 35% 32%, #ffffff 0%, #e4e3e0 52%, #b0afac 100%)",
  },
  {
    label: "18K Yellow Gold",
    swatch: "radial-gradient(circle at 35% 32%, #fff8dc 0%, #e8c358 55%, #bd9122 100%)",
  },
  {
    label: "18K Rose Gold",
    swatch: "radial-gradient(circle at 35% 32%, #feece2 0%, #e7a381 55%, #bf7250 100%)",
  },
  {
    label: "Platinum 950",
    swatch: "radial-gradient(circle at 35% 32%, #ffffff 0%, #d4d3d0 55%, #9d9c99 100%)",
  },
] as const;

const PIECE_STYLES = ["Solitaire", "Halo", "Cluster", "Bezel", "Cross", "Initial"] as const;

const COLOURS = [
  { grade: "D", desc: "Colourless" },
  { grade: "E", desc: "Colourless" },
  { grade: "F", desc: "Colourless" },
  { grade: "G", desc: "Near Colourless" },
  { grade: "H", desc: "Near Colourless" },
  { grade: "I–J", desc: "Near Colourless" },
] as const;

const CLARITIES = ["FL", "IF", "VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2"] as const;

const CONTACT_METHODS = ["Email", "WhatsApp", "Phone Call", "Video Consultation"] as const;
const PAYMENT_METHODS = ["Card Payment", "Bank Transfer", "Concierge Payment"] as const;

function JewelryTypeIcon({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#f9f7f4" : "#1a1918";
  const common = {
    viewBox: "0 0 32 32",
    fill: "none",
    stroke,
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "size-7",
    "aria-hidden": true as const,
  };

  switch (id) {
    case "ring":
      return (
        <svg {...common}>
          <circle cx="16" cy="19" r="7.5" />
          <path d="M12.5 9.5 16 5l3.5 4.5-3.5 2.5-3.5-2.5Z" />
          <path d="M12.5 9.5h7" />
        </svg>
      );
    case "necklace":
      return (
        <svg {...common}>
          <path d="M7 7c2.5 8 5.8 12.5 9 12.5S22.5 15 25 7" />
          <path d="M16 19.5 18.8 23 16 26.5 13.2 23 16 19.5Z" />
        </svg>
      );
    case "earrings":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="2.2" />
          <path d="M11 13.5 13.8 19.5 11 25 8.2 19.5 11 13.5Z" />
          <circle cx="21" cy="11" r="2.2" />
          <path d="M21 13.5 23.8 19.5 21 25 18.2 19.5 21 13.5Z" />
        </svg>
      );
    case "bracelet":
      return (
        <svg {...common}>
          <ellipse cx="16" cy="16" rx="10.5" ry="7" />
          <circle cx="9.5" cy="21.2" r="1.2" />
          <circle cx="13.8" cy="22.6" r="1.2" />
          <circle cx="18.2" cy="22.6" r="1.2" />
          <circle cx="22.5" cy="21.2" r="1.2" />
        </svg>
      );
    case "pendant":
      return (
        <svg {...common}>
          <path d="M16 5v4" />
          <circle cx="16" cy="18" r="7" />
          <path d="M16 13.5 19.2 18 16 22.5 12.8 18 16 13.5Z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M16 5.5q0 10.5 10.5 10.5q-10.5 0-10.5 10.5q0-10.5-10.5-10.5q10.5 0 10.5-10.5Z" />
        </svg>
      );
  }
}

function DiamondShapeIcon({ shape }: { shape: string }) {
  const props = {
    viewBox: "0 0 36 36",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.15,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "size-8 text-ink",
    "aria-hidden": true as const,
  };

  switch (shape) {
    case "Round":
      return (
        <svg {...props}>
          <circle cx="18" cy="18" r="11" />
          <polygon points="18,11 24,14.5 23,21.5 18,25 13,21.5 12,14.5" />
          <path d="M18 7v4M27.5 12.5 24 14.5M27.5 23.5 23 21.5M18 29v-4M8.5 23.5 13 21.5M8.5 12.5 12 14.5" />
        </svg>
      );
    case "Oval":
      return (
        <svg {...props}>
          <ellipse cx="18" cy="18" rx="8" ry="12" />
          <ellipse cx="18" cy="18" rx="4.2" ry="6.8" />
          <path d="M18 6v5.2M18 24.8V30M10 18h3.8M22.2 18H26" />
        </svg>
      );
    case "Cushion":
      return (
        <svg {...props}>
          <rect x="7.5" y="7.5" width="21" height="21" rx="6" />
          <rect x="12.5" y="12.5" width="11" height="11" rx="3" />
          <path d="M9.5 9.5 13 13M26.5 9.5 23 13M26.5 26.5 23 23M9.5 26.5 13 23" />
        </svg>
      );
    case "Radiant":
      return (
        <svg {...props}>
          <polygon points="11,6.5 25,6.5 28.5,10 28.5,26 25,29.5 11,29.5 7.5,26 7.5,10" />
          <polygon points="13.5,10.5 22.5,10.5 24.5,12.5 24.5,23.5 22.5,25.5 13.5,25.5 11.5,23.5 11.5,12.5" />
          <path d="M11 6.5 13.5 10.5M25 6.5 22.5 10.5M28.5 26 24.5 23.5M7.5 26 11.5 23.5" />
        </svg>
      );
    case "Pear":
      return (
        <svg {...props}>
          <path d="M18 5.5c5.5 7 8 12.2 8 16.5a8 8 0 0 1-16 0c0-4.3 2.5-9.5 8-16.5Z" />
          <path d="M18 11c3 4 4.2 7 4.2 9.8a4.2 4.2 0 0 1-8.4 0c0-2.8 1.2-5.8 4.2-9.8Z" />
          <path d="M18 5.5v5.5M18 25v5M10.5 22h3.3M22.2 22h3.3" />
        </svg>
      );
    case "Princess":
      return (
        <svg {...props}>
          <rect x="7.5" y="7.5" width="21" height="21" />
          <rect x="12.5" y="12.5" width="11" height="11" />
          <path d="M7.5 7.5 12.5 12.5M28.5 7.5 23.5 12.5M28.5 28.5 23.5 23.5M7.5 28.5 12.5 23.5" />
        </svg>
      );
    case "Emerald":
      return (
        <svg {...props}>
          <polygon points="12,6.5 24,6.5 27.5,10 27.5,26 24,29.5 12,29.5 8.5,26 8.5,10" />
          <rect x="13" y="11" width="10" height="14" />
          <path d="M12 6.5 13 11M24 6.5 23 11M27.5 26 23 25M8.5 26 13 25" />
        </svg>
      );
    case "Marquise":
      return (
        <svg {...props}>
          <path d="M18 5.5c6 6 6 19 0 25-6-6-6-19 0-25Z" />
          <path d="M18 10.5c3 3.8 3 11.2 0 15-3-3.8-3-11.2 0-15Z" />
          <path d="M18 5.5v5M18 25.5v5M12.2 18h2.8M21 18h2.8" />
        </svg>
      );
    case "Asscher":
      return (
        <svg {...props}>
          <polygon points="11.5,7.5 24.5,7.5 28.5,11.5 28.5,24.5 24.5,28.5 11.5,28.5 7.5,24.5 7.5,11.5" />
          <rect x="13" y="13" width="10" height="10" />
          <path d="M11.5 7.5 13 13M24.5 7.5 23 13M28.5 24.5 23 23M7.5 24.5 13 23" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M18 28.5s-10-6.2-10-13.2A5.6 5.6 0 0 1 18 11.5a5.6 5.6 0 0 1 10 3.8c0 7-10 13.2-10 13.2Z" />
          <path d="M18 23.5s-5.2-3.4-5.2-7.2a3 3 0 0 1 5.2-2 3 3 0 0 1 5.2 2c0 3.8-5.2 7.2-5.2 7.2Z" />
        </svg>
      );
  }
}

export function CustomBuilder() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState(1);
  const [jewelryType, setJewelryType] = useState<string>("Ring");
  const [diamondPreference, setDiamondPreference] = useState<string>("Natural Diamond");
  const [diamondShape, setDiamondShape] = useState<string>("");
  const [metal, setMetal] = useState<string>("");
  const [style, setStyle] = useState<string>("");
  const [carat, setCarat] = useState<number>(1.0);
  const [colour, setColour] = useState<string>("");
  const [clarity, setClarity] = useState<string>("");
  const [sizeOrLength, setSizeOrLength] = useState<string>("");
  const [targetDate, setTargetDate] = useState<string>("");
  const [designNotes, setDesignNotes] = useState<string>("");

  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [contactMethod, setContactMethod] = useState<string>("Email");
  const [paymentMethod, setPaymentMethod] = useState<string>("Card Payment");
  const [additionalMessage, setAdditionalMessage] = useState("");

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const resetDesignChoices = () => {
    setDiamondShape("");
    setMetal("");
    setStyle("");
    setCarat(1.0);
    setColour("");
    setClarity("");
    setSizeOrLength("");
    setTargetDate("");
    setDesignNotes("");
  };

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const valid = Array.from(incoming).filter((f) => f.size <= 10 * 1024 * 1024);
    setFiles((prev) => [...prev, ...valid].slice(0, 5));
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    addFiles(e.dataTransfer.files);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    addFiles(e.target.files);
    e.target.value = "";
  };

  const selectionBadges = [
    diamondShape && `${diamondShape}`,
    carat && `${carat.toFixed(2)} ct`,
    metal && `${metal}`,
    style && `${style}`,
    colour && `Colour ${colour}`,
    clarity && `${clarity}`,
  ].filter(Boolean);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setStep(5);
      return;
    }
    const suffix = Math.floor(100000 + (fullName.length * 7919) % 899999);
    setSubmittedRef(`DET-${suffix}`);
  };

  const resetAll = () => {
    setSubmittedRef(null);
    setStep(1);
    resetDesignChoices();
    setFiles([]);
    setFullName("");
    setEmail("");
    setPhone("");
    setCountry("");
    setAdditionalMessage("");
  };

  return (
    <div className="mx-auto mt-8 max-w-4xl border border-line bg-cream/70 p-5 sm:p-10">
      {/* 6-step header with numbered/checked boxes, labels, and moving track */}
      <div className="relative pb-7">
        <div className="grid grid-cols-6 gap-1 sm:gap-2">
          {STEPS.map((item) => {
            const isCompleted = item.num < step || Boolean(submittedRef);
            const isActive = item.num === step && !submittedRef;

            return (
              <button
                key={item.num}
                type="button"
                onClick={() => !submittedRef && setStep(item.num)}
                className="group flex flex-col items-center text-center"
              >
                <span
                  className={`flex size-8 items-center justify-center text-xs transition-colors sm:size-9 ${
                    isActive
                      ? "bg-ink font-medium text-cream ring-4 ring-sand"
                      : isCompleted
                      ? "bg-forest text-cream"
                      : "bg-sand/80 text-muted group-hover:bg-sand"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                  ) : (
                    item.num
                  )}
                </span>
                <span
                  className={`mt-2 text-[9px] uppercase tracking-[1.2px] sm:text-[10px] ${
                    isActive
                      ? "font-medium text-ink"
                      : isCompleted
                      ? "text-ink"
                      : "text-muted"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Hairline progress track with indicator dot */}
        <div className="relative mt-4 h-px w-full bg-line">
          <div
            className="h-px bg-ink transition-all duration-300"
            style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink ring-4 ring-sand transition-all duration-300"
            style={{ left: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
          />
        </div>
      </div>

      {submittedRef ? (
        <div className="border border-line bg-white px-6 py-12 text-center sm:px-10">
          <CheckCircle2 className="mx-auto size-9 text-forest" strokeWidth={1.5} aria-hidden="true" />
          <p className="mt-4 text-[10px] uppercase tracking-[2px] text-muted">
            Reference {submittedRef}
          </p>
          <h3 className="mt-2 font-serif text-3xl font-normal text-ink">
            Custom Request Submitted
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted">
            Thank you, {fullName}. A DETARA specialist will review your{" "}
            <span className="text-ink">{jewelryType}</span> commission ({diamondPreference}) and
            contact you via <span className="text-ink">{contactMethod}</span> within 24 hours.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-7 border border-line bg-cream px-6 py-3 text-xs uppercase tracking-[1.6px] text-ink transition-colors hover:border-ink"
          >
            Start Another Commission
          </button>
        </div>
      ) : (
        <div className="pt-2">
          {/* STEP 1: TYPE */}
          {step === 1 && (
            <div>
              <p className="text-[10px] uppercase tracking-[1.8px] text-muted">Step 1 of 6</p>
              <h3 className="mt-1.5 font-serif text-3xl font-normal text-ink">
                What Are You Creating?
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                Select the type of jewellery you would like to commission.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                {JEWELRY_TYPES.map((item) => {
                  const active = jewelryType === item.label;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setJewelryType(item.label)}
                      className={`relative flex min-h-[126px] flex-col items-center justify-center gap-3 border px-4 py-6 transition-all duration-200 ${
                        active
                          ? "border-ink bg-ink text-cream shadow-sm"
                          : "border-line bg-white text-ink hover:border-ink/50"
                      }`}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-cream text-ink"
                        >
                          <Check className="size-3" strokeWidth={2.4} />
                        </span>
                      )}
                      <JewelryTypeIcon id={item.id} active={active} />
                      <span className="text-[11px] uppercase tracking-[2px]">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: DIAMOND PREFERENCE */}
          {step === 2 && (
            <div>
              <p className="text-[10px] uppercase tracking-[1.8px] text-muted">Step 2 of 6</p>
              <h3 className="mt-1.5 font-serif text-3xl font-normal text-ink">
                Diamond Preference
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                Choose your preferred diamond origin. Our team can guide you if you are unsure.
              </p>

              <div className="mt-6 space-y-3">
                {DIAMOND_ORIGINS.map((item) => {
                  const active = diamondPreference === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDiamondPreference(item.id)}
                      className={`flex w-full items-center gap-4 border px-5 py-5 text-left transition-colors ${
                        active
                          ? "border-ink bg-ink text-cream"
                          : "border-line bg-white text-ink hover:border-ink/50"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex size-5 shrink-0 items-center justify-center border ${
                          active
                            ? "border-cream bg-cream text-ink"
                            : "border-line bg-cream"
                        }`}
                      >
                        {active && <Check className="size-3.5" strokeWidth={2.4} />}
                      </span>
                      <div>
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className={`mt-0.5 text-xs ${active ? "text-cream/75" : "text-muted"}`}>
                          {item.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: REFINE YOUR DESIGN */}
          {step === 3 && (
            <div className="space-y-7">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[1.8px] text-muted">
                    Step 3 of 6
                  </p>
                  <h3 className="mt-1.5 font-serif text-3xl font-normal text-ink">
                    Refine Your Design
                  </h3>
                  <p className="mt-1 text-xs text-muted sm:text-sm">
                    Tap an option to select it. Nothing is locked in &mdash; your DETARA specialist
                    will confirm every detail with you.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetDesignChoices}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[1.5px] text-muted transition-colors hover:text-ink"
                >
                  <RotateCcw className="size-3" strokeWidth={1.6} aria-hidden="true" />
                  <span>Reset Choices</span>
                </button>
              </div>

              {/* Diamond Shape (10 faceted icons) */}
              <div>
                <p className="text-[10px] uppercase tracking-[1.6px] text-muted">Diamond Shape</p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {DIAMOND_SHAPES.map((shape) => {
                    const active = diamondShape === shape;
                    return (
                      <button
                        key={shape}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDiamondShape(active ? "" : shape)}
                        className={`flex flex-col items-center justify-center gap-2 border py-4 transition-colors ${
                          active
                            ? "border-ink bg-sand/50 text-ink ring-1 ring-ink/15"
                            : "border-line bg-white text-ink hover:border-ink/50"
                        }`}
                      >
                        <DiamondShapeIcon shape={shape} />
                        <span className="text-[10px] uppercase tracking-[1.5px]">{shape}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Metal (7 spherical metal swatches) */}
              <div>
                <p className="text-[10px] uppercase tracking-[1.6px] text-muted">Preferred Metal</p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
                  {METALS.map((m) => {
                    const active = metal === m.label;
                    return (
                      <button
                        key={m.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setMetal(active ? "" : m.label)}
                        className={`flex flex-col items-center justify-center gap-2.5 border px-2 py-4 text-center transition-colors ${
                          active
                            ? "border-ink bg-sand/50 text-ink ring-1 ring-ink/15"
                            : "border-line bg-white text-ink hover:border-ink/50"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="size-8 rounded-full border border-black/10 shadow-inner"
                          style={{ backgroundImage: m.swatch }}
                        />
                        <span className="text-[9px] uppercase leading-tight tracking-[1.1px]">
                          {m.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Piece Style */}
              <div>
                <p className="text-[10px] uppercase tracking-[1.6px] text-muted">
                  {jewelryType} Style
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {PIECE_STYLES.map((s) => {
                    const active = style === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setStyle(active ? "" : s)}
                        className={`border py-4 text-[10px] uppercase tracking-[1.5px] transition-colors ${
                          active
                            ? "border-ink bg-sand/50 font-medium text-ink ring-1 ring-ink/15"
                            : "border-line bg-white text-ink hover:border-ink/50"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Approximate Carat Weight Slider */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-[1.6px] text-muted">
                    Approximate Carat Weight
                  </p>
                  <span className="text-xs font-medium text-ink">{carat.toFixed(2)} ct</span>
                </div>
                <div className="mt-3">
                  <input
                    type="range"
                    min={0.25}
                    max={5}
                    step={0.25}
                    value={carat}
                    onChange={(e) => setCarat(Number(e.target.value))}
                    aria-label="Approximate Carat Weight"
                    className="range-slider-thumb h-0.5 w-full cursor-pointer appearance-none bg-line accent-ink"
                  />
                  <div className="mt-2 flex justify-between text-[10px] text-muted">
                    <span>0.25 ct</span>
                    <span>1 ct</span>
                    <span>5 ct</span>
                  </div>
                </div>
              </div>

              {/* Diamond Colour */}
              <div>
                <p className="text-[10px] uppercase tracking-[1.6px] text-muted">Diamond Colour</p>
                <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {COLOURS.map((c) => {
                    const active = colour === c.grade;
                    return (
                      <button
                        key={c.grade}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setColour(active ? "" : c.grade)}
                        className={`border px-2 py-3 text-center transition-colors ${
                          active
                            ? "border-ink bg-sand/50 text-ink ring-1 ring-ink/15"
                            : "border-line bg-white text-ink hover:border-ink/50"
                        }`}
                      >
                        <p className="font-serif text-base">{c.grade}</p>
                        <p className="mt-0.5 text-[8px] uppercase tracking-[0.8px] text-muted">
                          {c.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clarity */}
              <div>
                <p className="text-[10px] uppercase tracking-[1.6px] text-muted">Clarity</p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {CLARITIES.map((cl) => {
                    const active = clarity === cl;
                    return (
                      <button
                        key={cl}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setClarity(active ? "" : cl)}
                        className={`border py-2.5 text-[11px] uppercase tracking-[1.3px] transition-colors ${
                          active
                            ? "border-ink bg-sand/50 font-medium text-ink ring-1 ring-ink/15"
                            : "border-line bg-white text-ink hover:border-ink/50"
                        }`}
                      >
                        {cl}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size/Length + Target Date */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="builder-size-length"
                    className="block text-[10px] uppercase tracking-[1.6px] text-muted"
                  >
                    {jewelryType === "Ring" ? "Ring Size" : "Chain / Fit Length"}
                  </label>
                  <input
                    id="builder-size-length"
                    type="text"
                    value={sizeOrLength}
                    onChange={(e) => setSizeOrLength(e.target.value)}
                    placeholder={jewelryType === "Ring" ? "e.g. UK K, US 5.5" : 'e.g. 16", 18", 45 cm'}
                    className="mt-1.5 w-full border-b border-line bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-ink"
                  />
                </div>
                <div>
                  <label
                    htmlFor="builder-target-date"
                    className="block text-[10px] uppercase tracking-[1.6px] text-muted"
                  >
                    Desired Completion Date
                  </label>
                  <input
                    id="builder-target-date"
                    type="text"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    placeholder="e.g. December 2026, No rush"
                    className="mt-1.5 w-full border-b border-line bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-ink"
                  />
                </div>
              </div>

              {/* Additional Design Requirements */}
              <div>
                <label
                  htmlFor="builder-design-notes"
                  className="block text-[10px] uppercase tracking-[1.6px] text-muted"
                >
                  Additional Design Requirements
                </label>
                <textarea
                  id="builder-design-notes"
                  rows={3}
                  value={designNotes}
                  onChange={(e) => setDesignNotes(e.target.value)}
                  placeholder="Describe your vision, inspiration, occasion, engraving, or any specific details..."
                  className="mt-2 w-full border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-ink"
                />
              </div>

              {/* Live Selection Bar */}
              <div className="border border-line bg-sand/45 px-4 py-3.5">
                <p className="text-[10px] uppercase tracking-[1.6px] text-muted">
                  Your Selections
                </p>
                <p className="mt-1 text-xs text-ink">
                  {selectionBadges.length > 0
                    ? selectionBadges.join("  ·  ")
                    : "No preferences selected yet — that is completely fine."}
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: UPLOAD INSPIRATION */}
          {step === 4 && (
            <div>
              <p className="text-[10px] uppercase tracking-[1.8px] text-muted">Step 4 of 6</p>
              <h3 className="mt-1.5 font-serif text-3xl font-normal text-ink">
                Upload Inspiration
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                Share reference images, sketches, or inspiration photos. Our designers will use
                these to understand your vision.
              </p>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`mt-6 flex cursor-pointer flex-col items-center justify-center border border-dashed px-6 py-12 text-center transition-colors ${
                  dragActive
                    ? "border-ink bg-sand/50"
                    : "border-line bg-white hover:border-ink/60"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <span className="flex size-10 items-center justify-center rounded-full border border-ink text-ink">
                  <Plus className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="mt-4 text-sm text-ink">
                  Drop files here or <span className="text-ink underline">click to browse</span>
                </p>
                <p className="mt-1 text-[11px] text-muted">
                  JPG, PNG, WEBP, PDF &middot; Max 10MB per file &middot; Up to 5 files
                </p>
              </div>

              {files.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {files.map((f, idx) => (
                    <li
                      key={`${f.name}-${idx}`}
                      className="flex items-center justify-between border border-line bg-white px-4 py-2.5 text-xs text-ink"
                    >
                      <span className="truncate">{f.name}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${f.name}`}
                        onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                        className="ml-3 text-muted hover:text-ink"
                      >
                        <X className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-4 text-xs text-muted">
                Inspiration images are optional but help our designers understand your vision.
                Files are handled securely and not shared publicly.
              </p>
            </div>
          )}

          {/* STEP 5: YOUR DETAILS */}
          {step === 5 && (
            <form
              id="custom-details-form"
              onSubmit={(e) => {
                e.preventDefault();
                setStep(6);
              }}
              className="space-y-6"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[1.8px] text-muted">
                  Step 5 of 6
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-normal text-ink">Your Details</h3>
                <p className="mt-1 text-sm text-muted">How should our team reach you?</p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cust-full-name"
                    className="block text-[10px] uppercase tracking-[1.6px] text-muted"
                  >
                    Full Name *
                  </label>
                  <input
                    id="cust-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full border-b border-line bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-ink"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-email"
                    className="block text-[10px] uppercase tracking-[1.6px] text-muted"
                  >
                    Email Address *
                  </label>
                  <input
                    id="cust-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="mt-1.5 w-full border-b border-line bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-ink"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-phone"
                    className="block text-[10px] uppercase tracking-[1.6px] text-muted"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 20 0000 0000"
                    className="mt-1.5 w-full border-b border-line bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-ink"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-country"
                    className="block text-[10px] uppercase tracking-[1.6px] text-muted"
                  >
                    Country
                  </label>
                  <input
                    id="cust-country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="United Kingdom"
                    className="mt-1.5 w-full border-b border-line bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-ink"
                  />
                </div>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[1.6px] text-muted">
                  Preferred Contact Method
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {CONTACT_METHODS.map((method) => {
                    const active = contactMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setContactMethod(method)}
                        className={`border py-3 text-[10px] uppercase tracking-[1.4px] transition-colors ${
                          active
                            ? "border-ink bg-ink text-cream"
                            : "border-line bg-white text-ink hover:border-ink/50"
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[1.6px] text-muted">
                  Preferred Payment Method
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {PAYMENT_METHODS.map((method) => {
                    const active = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPaymentMethod(method)}
                        className={`border py-3 text-[10px] uppercase tracking-[1.4px] transition-colors ${
                          active
                            ? "border-ink bg-ink text-cream"
                            : "border-line bg-white text-ink hover:border-ink/50"
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="cust-additional-msg"
                  className="block text-[10px] uppercase tracking-[1.6px] text-muted"
                >
                  Additional Message (optional)
                </label>
                <textarea
                  id="cust-additional-msg"
                  rows={3}
                  value={additionalMessage}
                  onChange={(e) => setAdditionalMessage(e.target.value)}
                  placeholder="Anything else you would like us to know..."
                  className="mt-2 w-full border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-ink"
                />
              </div>
            </form>
          )}

          {/* STEP 6: REVIEW & SUBMIT */}
          {step === 6 && (
            <form id="custom-review-form" onSubmit={handleSubmit}>
              <p className="text-[10px] uppercase tracking-[1.8px] text-muted">Step 6 of 6</p>
              <h3 className="mt-1.5 font-serif text-3xl font-normal text-ink">
                Review &amp; Submit
              </h3>
              <p className="mt-1 text-sm text-muted">
                Please review your request before submitting.
              </p>

              <dl className="mt-6 divide-y divide-line border-y border-line bg-white px-5">
                {[
                  ["Jewelry Type", jewelryType],
                  ["Diamond Preference", diamondPreference],
                  ["Diamond Shape", diamondShape || "To be discussed"],
                  ["Carat Weight", `${carat.toFixed(2)} ct`],
                  ["Metal", metal || "To be discussed"],
                  ["Style", style || "To be discussed"],
                  ["Colour", colour || "To be discussed"],
                  ["Clarity", clarity || "To be discussed"],
                  ["Inspiration Files", files.length > 0 ? `${files.length} attached` : "None"],
                  ["Name", fullName || "Not provided"],
                  ["Email", email || "Not provided"],
                  ["Phone", phone || "Not provided"],
                  ["Country", country || "Not provided"],
                  ["Preferred Contact", contactMethod],
                  ["Preferred Payment", paymentMethod],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[190px_1fr] sm:items-center"
                  >
                    <dt className="text-[10px] uppercase tracking-[1.5px] text-muted">{label}</dt>
                    <dd className="text-xs text-ink sm:text-sm">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border border-line bg-sand/45 p-5">
                <p className="text-[10px] uppercase tracking-[1.6px] text-muted">
                  What Happens Next
                </p>
                <ul className="mt-3 space-y-2 text-xs text-ink">
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 text-forest" strokeWidth={2} aria-hidden="true" />
                    <span>A DETARA specialist will review your request within 24 hours</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 text-forest" strokeWidth={2} aria-hidden="true" />
                    <span>You will receive a confirmation email with your reference number</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 text-forest" strokeWidth={2} aria-hidden="true" />
                    <span>We will contact you via your preferred method to begin the consultation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 text-forest" strokeWidth={2} aria-hidden="true" />
                    <span>No payment is required at this stage</span>
                  </li>
                </ul>
              </div>
            </form>
          )}

          {/* Bottom navigation controls */}
          <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[1.6px] text-muted transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowLeft className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Back</span>
            </button>

            {step < 5 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(6, s + 1))}
                className="inline-flex items-center gap-2 bg-ink px-7 py-3 text-xs uppercase tracking-[1.8px] text-cream transition-colors hover:bg-ink/85"
              >
                <span>Continue</span>
                <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}

            {step === 5 && (
              <button
                type="submit"
                form="custom-details-form"
                className="inline-flex items-center gap-2 bg-ink px-7 py-3 text-xs uppercase tracking-[1.8px] text-cream transition-colors hover:bg-ink/85"
              >
                <span>Continue</span>
                <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}

            {step === 6 && (
              <button
                type="submit"
                form="custom-review-form"
                className="inline-flex items-center gap-2 bg-ink px-7 py-3 text-xs uppercase tracking-[1.8px] text-cream transition-colors hover:bg-ink/85"
              >
                <span>Submit Custom Request</span>
                <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function CustomFaqList({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-line">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="border-b border-line">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between py-5 text-left text-sm text-ink transition-colors hover:text-muted sm:text-base"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`size-4 shrink-0 text-muted transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-8 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
