"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Check,
  Star,
} from "lucide-react";

import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const isInStock = product.stock > 0;

  return (
    <article className="group overflow-hidden rounded-3xl border border-[#123524]/10 bg-white shadow-[0_8px_30px_rgba(18,53,36,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(18,53,36,0.14)]">
      <Link
        href={`/products/${product.id}`}
        className="block"
      >
        <div className="relative h-72 overflow-hidden bg-[#f8f5ef] sm:h-80">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#123524] shadow-sm backdrop-blur">
            {product.category.name}
          </span>

          <span
            className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm ${
              isInStock
                ? "bg-[#123524] text-white"
                : "bg-red-100 text-red-700"
            }`}
          >
            {isInStock
              ? "In Stock"
              : "Sold Out"}
          </span>

          <div className="absolute inset-x-4 bottom-4 translate-y-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#123524] shadow-lg">
              View Details

              <ArrowRight size={17} />
            </span>
          </div>
        </div>
      </Link>

      <div className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1">
            <Star
              size={16}
              fill="currentColor"
              className="text-[#c7a66b]"
            />

            <span className="text-sm font-semibold text-[#123524]">
              {product.rating.toFixed(1)}
            </span>
          </div>

          <span className="text-xs text-gray-500">
            {product.stock} available
          </span>
        </div>

        <Link
          href={`/products/${product.id}`}
        >
          <h3 className="mt-4 font-serif text-xl font-bold text-[#123524] transition hover:text-[#c7a66b]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-600">
          {product.description}
        </p>

        <div className="mt-5">
          <p className="mb-2 text-xs font-medium uppercase tracking-[2px] text-gray-400">
            Available Colors
          </p>

          <div className="flex flex-wrap gap-2">
            {product.colors.map(
              (color) => (
                <span
                  key={color}
                  className="rounded-full border border-[#123524]/10 bg-[#f8f5ef] px-3 py-1 text-xs font-medium text-[#123524]"
                >
                  {color}
                </span>
              )
            )}
          </div>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#123524]/10 pt-5">
          <div>
            <p className="text-xs text-gray-500">
              Starting from
            </p>

            <p className="mt-1 text-2xl font-bold text-[#123524]">
              ${product.price.toFixed(2)}
            </p>
          </div>

          <Link
            href={`/products/${product.id}`}
            className="flex items-center gap-2 rounded-xl bg-[#123524] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1c4b35]"
          >
            Details

            <ArrowRight size={16} />
          </Link>
        </div>

        {isInStock && (
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-green-700">
            <Check size={15} />

            Ready to order
          </div>
        )}
      </div>
    </article>
  );
}