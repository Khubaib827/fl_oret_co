import { PackageOpen } from "lucide-react";

import { Product } from "@/types/product";
import ProductCard from "../ProductCard";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({
  products,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#123524]/20 bg-white px-6 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f8f5ef]">
          <PackageOpen
            size={30}
            className="text-[#123524]"
          />
        </div>

        <h2 className="mt-6 font-serif text-2xl font-bold text-[#123524]">
          No Products Found
        </h2>

        <p className="mx-auto mt-3 max-w-md leading-7 text-gray-500">
          We could not find any products at the moment.
          Please check back soon for new arrivals.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}