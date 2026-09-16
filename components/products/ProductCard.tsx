"use client";

import Image from "next/image";
import Link from "next/link";

import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const displayPrice =
    product.smallPrice ??
    product.price;

  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <Link
        href={`/products/${product.id}`}
        className="block"
      >
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />

          {/* Out of Stock */}
          {product.stock <= 0 && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900">
                Out of Stock
              </span>
            </div>
          )}

          {/* Stock Badge */}
          {product.stock > 0 &&
            product.stock <= 5 && (
              <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
                Only {product.stock} left
              </span>
            )}
        </div>
      </Link>

      {/* Product Information */}
      <div className="p-5">
        {/* Category */}
        {product.category?.name && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#123524]">
            {product.category.name}
          </p>
        )}

        {/* Product Name */}
        <Link
          href={`/products/${product.id}`}
        >
          <h2 className="line-clamp-2 text-lg font-semibold text-gray-900 transition hover:text-[#123524]">
            {product.name}
          </h2>
        </Link>

        {/* Description */}
        {product.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
            {product.description}
          </p>
        )}

        {/* Rating */}
        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center">
            {Array.from({
              length: 5,
            }).map((_, index) => (
              <span
                key={index}
                className={
                  index <
                  Math.round(
                    product.rating ?? 0
                  )
                    ? "text-yellow-400"
                    : "text-gray-300"
                }
              >
                ★
              </span>
            ))}
          </div>

          <span className="text-sm text-gray-500">
            {product.rating
              ? product.rating.toFixed(1)
              : "0.0"}
          </span>
        </div>

        {/* Colors */}
        {product.colors &&
          product.colors.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-gray-500">
                Available Colors
              </p>

              <div className="flex flex-wrap gap-2">
                {product.colors.map(
                  (color) => (
                    <span
                      key={color}
                      className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs text-gray-600"
                    >
                      {color}
                    </span>
                  )
                )}
              </div>
            </div>
          )}

        {/* Size Information */}
        {product.sizes &&
          product.sizes.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-gray-500">
                Sizes Available
              </p>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map(
                  (size) => (
                    <span
                      key={size}
                      className="rounded-lg border border-gray-200 px-3 py-1 text-xs font-medium text-gray-700"
                    >
                      {size}
                    </span>
                  )
                )}
              </div>
            </div>
          )}

        {/* Price */}
        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            {product.smallPrice != null &&
              product.largePrice != null ? (
              <>
                <p className="text-xs text-gray-500">
                  Starting from
                </p>

                <p className="text-xl font-bold text-[#123524]">
                  Rs{" "}
                  {displayPrice.toLocaleString()}
                </p>
              </>
            ) : (
              <p className="text-xl font-bold text-[#123524]">
                Rs{" "}
                {displayPrice.toLocaleString()}
              </p>
            )}
          </div>

          {/* View Product */}
          <Link
            href={`/products/${product.id}`}
            className="rounded-xl bg-[#123524] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1b4d35]"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}