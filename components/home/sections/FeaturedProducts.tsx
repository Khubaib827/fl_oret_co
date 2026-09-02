"use client";

import Container from "@/components/layout/Container";
import ProductCard from "@/components/products/ProductCard";
import { useProductContext } from "@/context/ProductContext";

export default function FeaturedProducts() {
  const {
    products,
    loading,
  } = useProductContext();

  const featuredProducts =
    products.slice(0, 4);

  return (
    <section className="bg-[#faf8f5] py-24">
      <Container>

        <div className="mb-14 text-center">

          <p className="uppercase tracking-[4px] text-[var(--primary)]">
            Best Sellers
          </p>

          <h2 className="mt-3 text-5xl font-bold">
            Featured Products
          </h2>

          <p className="mt-4 text-gray-600">
            Discover our premium customized
            bags.
          </p>

        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-500">
            Loading products...
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

            {featuredProducts.map(
              (product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              )
            )}

          </div>
        )}

      </Container>
    </section>
  );
}