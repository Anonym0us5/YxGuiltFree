"use client";
import type { Product } from "@/content/products";
import { YCup } from "@/components/art/YCup";
import { MatchaCup } from "@/components/art/MatchaCup";
import { Fries } from "@/components/art/Fries";

/** Renders product photography when supplied, otherwise the original artwork. */
export function ProductArt({ product }: { product: Product }) {
  if (product.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={product.image} alt={product.name} loading="lazy" />;
  }
  if (product.art === "matcha") return <MatchaCup title={product.name} />;
  if (product.art === "fries") return <Fries title={product.name} detail />;
  return <YCup title={product.name} />;
}
