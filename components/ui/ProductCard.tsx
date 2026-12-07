"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/home";

const gradient = (edge: string, middle: string) =>
  `linear-gradient(30deg, ${edge} 8%, ${middle} 54%, ${middle} 58%, ${edge} 92%)`;

const metals = [
  { name: "Platinum", fill: gradient("#b3b2af", "#f7f7f7") },
  { name: "White gold", fill: gradient("#b3b2af", "#f7f7f7") },
  { name: "18k yellow gold", fill: gradient("#e1b94f", "#faf1d8") },
  { name: "14k yellow gold", fill: gradient("#e1b94f", "#faf1d8") },
  { name: "Rose gold", fill: gradient("#ec8a55", "#fcede2") },
];

export default function ProductCard({ product }: { product: Product }) {
  const [metal, setMetal] = useState(2);

  return (
    <article className="flex h-full flex-col items-center overflow-hidden rounded-[10px] border border-line bg-cream px-4 pb-6 pt-4 text-center transition-colors duration-300 hover:border-black">
      <div className="relative min-h-[220px] w-full flex-1">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="280px"
          className="object-contain mix-blend-multiply"
        />
      </div>

      <div className="mt-4 flex justify-center gap-3">
        {metals.map((m, i) => (
          <button
            key={m.name}
            aria-label={m.name}
            aria-pressed={metal === i}
            onClick={() => setMetal(i)}
            className={`size-5 rounded-full border border-white ${metal === i ? "shadow-[0_0_0_2px_#0d6363]" : ""}`}
            style={{ backgroundImage: m.fill }}
          />
        ))}
      </div>

      <h3 className="mt-5 max-w-[220px] text-balance text-base capitalize leading-6">
        {product.name}
      </h3>
      <p className="mt-3 text-xl leading-none">$ {product.price.toLocaleString("en-US")}</p>
    </article>
  );
}