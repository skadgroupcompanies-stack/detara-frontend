import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SingleProductView from "@/components/sections/SingleProductView";
import { getAllProductIds, getProductById } from "@/data/products";

export function generateStaticParams() {
  return getAllProductIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return {};

  return {
    title: `${product.name} | DETARA`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  return (
    <main className="bg-cream pt-20 sm:pt-24 lg:pt-44">
      <SingleProductView key={product.id} product={product} />
    </main>
  );
}
