"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useCartContext } from "@/context/CartContext";
import { Product } from "@/types/product";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({
  product,
}: ProductDetailsProps) {
  const { addToCart } = useCartContext();

  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0] ?? ""
  );

  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    setQuantity((current) =>
      Math.max(1, current - 1)
    );
  };

  const increaseQuantity = () => {
    setQuantity((current) =>
      Math.min(product.stock, current + 1)
    );
  };

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        image: product.image,
        categoryId: product.categoryId,
        category: product.category,
        colors: product.colors,
        stock: product.stock,
        rating: product.rating,
        selectedColor,
      },
      quantity
    );
  };

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <Link
          href="/products"
          className="mb-8 inline-block text-sm text-gray-500 transition hover:text-[#123524]"
        >
          ← Back to Products
        </Link>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <p className="mb-3 text-sm uppercase tracking-[2px] text-gray-500">
              {product.category?.name}
            </p>

            <h1 className="text-4xl font-semibold text-[#123524]">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-2">
              <span className="text-yellow-500">
                {"★".repeat(
                  Math.round(product.rating || 0)
                )}
              </span>

              <span className="text-sm text-gray-500">
                {product.rating.toFixed(1)}
              </span>
            </div>

            <p className="mt-6 text-3xl font-semibold text-[#123524]">
              ${product.price.toFixed(2)}
            </p>

            <p className="mt-6 leading-7 text-gray-600">
              {product.description}
            </p>

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="mt-8">
                <p className="mb-3 font-medium text-gray-900">
                  Color:{" "}
                  <span className="font-normal text-gray-600">
                    {selectedColor}
                  </span>
                </p>

                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() =>
                        setSelectedColor(color)
                      }
                      className={`rounded-full border px-5 py-2 text-sm transition ${
                        selectedColor === color
                          ? "border-[#123524] bg-[#123524] text-white"
                          : "border-gray-300 text-gray-700 hover:border-[#123524]"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-8">
              <p className="mb-3 font-medium text-gray-900">
                Quantity
              </p>

              <div className="flex w-fit items-center overflow-hidden rounded-lg border border-gray-300">
                <button
                  type="button"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                  className="px-4 py-2 text-lg transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>

                <span className="min-w-12 px-4 text-center">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  disabled={quantity >= product.stock}
                  className="px-4 py-2 text-lg transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>

            {/* Stock */}
            <p className="mt-4 text-sm text-gray-500">
              {product.stock > 0
                ? `${product.stock} available`
                : "Out of stock"}
            </p>

            {/* Add to Cart */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="mt-6 w-full rounded-xl bg-[#123524] px-6 py-4 font-medium text-white transition hover:bg-[#1b4d35] disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {product.stock > 0
                ? "Add to Cart"
                : "Out of Stock"}
            </button>

            <Link
              href="/products"
              className="mt-3 block text-center text-sm text-gray-500 transition hover:text-[#123524]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}