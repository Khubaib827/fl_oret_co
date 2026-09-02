"use client";

import Container from "@/components/layout/Container";
import ProductGrid from "@/components/products/layout/ProductGrid";
import { useProductContext } from "@/context/ProductContext";

export default function ProductsPage() {
  const {
    products,
    loading,
  } = useProductContext();

  return (
    <main className="min-h-screen bg-[#f8f5ef] py-16 sm:py-20 lg:py-24">
      <Container>

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[4px] text-[#123524]">
            FL_ORET.CO Collection
          </p>

          <h1 className="mt-4 font-serif text-4xl font-bold text-[#123524] sm:text-5xl lg:text-6xl">
            Find Your Perfect Bag
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            Discover premium bags designed
            for everyday elegance, work,
            travel, and the moments that
            matter most.
          </p>

        </div>

        <div className="mt-10 flex flex-col gap-3 border-y border-[#123524]/10 py-5 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm font-medium text-[#123524]">
            {loading
              ? "Loading products..."
              : `${products.length} Products Available`}
          </p>

          <p className="text-sm text-gray-500">
            Premium quality. Thoughtfully
            designed.
          </p>

        </div>

        <div className="mt-10">

          {loading ? (
            <div className="py-20 text-center text-gray-500">
              Loading products...
            </div>
          ) : (
            <ProductGrid
              products={products}
            />
          )}

        </div>

      </Container>
    </main>
  );
}