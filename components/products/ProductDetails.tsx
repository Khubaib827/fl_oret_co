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

  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[0] ?? ""
  );

  const [quantity, setQuantity] = useState(1);

  const getPrice = () => {
    if (
      selectedSize.toLowerCase() === "small" &&
      product.smallPrice !== null &&
      product.smallPrice !== undefined
    ) {
      return product.smallPrice;
    }

    if (
      selectedSize.toLowerCase() === "large" &&
      product.largePrice !== null &&
      product.largePrice !== undefined
    ) {
      return product.largePrice;
    }

    return product.price;
  };

  const currentPrice = getPrice();

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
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
        price: currentPrice,
        smallPrice: product.smallPrice,
        largePrice: product.largePrice,
        sizes: product.sizes,
        image: product.image,
        categoryId: product.categoryId,
        category: product.category,
        colors: product.colors,
        stock: product.stock,
        rating: product.rating,
        selectedColor,
        selectedSize,
      },
      quantity
    );
  };

  const hasSizes = (product.sizes?.length ?? 0) > 0;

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
            {/* Category */}
            <p className="mb-3 text-sm uppercase tracking-[2px] text-gray-500">
              {product.category?.name}
            </p>

            {/* Product Name */}
            <h1 className="text-4xl font-semibold text-[#123524]">
              {product.name}
            </h1>

            {/* Rating */}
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

            {/* Price */}
            <p className="mt-6 text-3xl font-semibold text-[#123524]">
              Rs {currentPrice.toLocaleString()}
            </p>

            {/* Size Price Information */}
            {hasSizes && (
              <p className="mt-2 text-sm text-gray-500">
                Select a size to see its price.
              </p>
            )}

            {/* Description */}
            <p className="mt-6 leading-7 text-gray-600">
              {product.description}
            </p>

            {/* Sizes */}
            {hasSizes && (
              <div className="mt-8">
                <p className="mb-3 font-medium text-gray-900">
                  Size:{" "}
                  <span className="font-normal text-gray-600">
                    {selectedSize}
                  </span>
                </p>

                <div className="flex flex-wrap gap-3">
                  {product.sizes?.map((size) => {
                    const sizePrice =
                      size.toLowerCase() === "small"
                        ? product.smallPrice
                        : size.toLowerCase() === "large"
                          ? product.largePrice
                          : product.price;

                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() =>
                          setSelectedSize(size)
                        }
                        className={`rounded-lg border px-5 py-3 text-sm transition ${
                          selectedSize === size
                            ? "border-[#123524] bg-[#123524] text-white"
                            : "border-gray-300 text-gray-700 hover:border-[#123524]"
                        }`}
                      >
                        <span className="font-medium">
                          {size}
                        </span>

                        {sizePrice !== null &&
                          sizePrice !== undefined && (
                            <span className="ml-2">
                              Rs{" "}
                              {sizePrice.toLocaleString()}
                            </span>
                          )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Colors */}
            {(product.colors?.length ?? 0) > 0 && (
              <div className="mt-8">
                <p className="mb-3 font-medium text-gray-900">
                  Color:{" "}
                  <span className="font-normal text-gray-600">
                    {selectedColor}
                  </span>
                </p>

                <div className="flex flex-wrap gap-3">
                  {product.colors?.map((color) => (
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
                ? `Add to Cart — Rs ${(
                    currentPrice * quantity
                  ).toLocaleString()}`
                : "Out of Stock"}
            </button>

            {/* Continue Shopping */}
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