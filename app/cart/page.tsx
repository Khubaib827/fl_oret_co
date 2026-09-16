"use client";

import Image from "next/image";
import Link from "next/link";

import useCart from "@/hooks/useCart";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  const shippingCost =
    totalPrice >= 100 || totalPrice === 0
      ? 0
      : 10;

  const tax = totalPrice * 0.08;

  const grandTotal =
    totalPrice + shippingCost + tax;

  /*
   * Empty cart
   */
  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#f8f5f2] px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-3xl bg-white p-10 text-center shadow-lg">
            <h1 className="text-4xl font-bold text-gray-900">
              Your Cart
            </h1>

            <p className="mt-4 text-gray-500">
              Your shopping cart is currently empty.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-xl bg-[#123524] px-8 py-3 font-semibold text-white transition hover:bg-[#1b4d35]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  /*
   * Cart page
   */
  return (
    <main className="min-h-screen bg-[#f8f5f2] px-6 py-16">
      <div className="mx-auto max-w-6xl">

        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Shopping Cart
          </h1>

          <p className="mt-2 text-gray-500">
            {totalItems}{" "}
            {totalItems === 1
              ? "item"
              : "items"}{" "}
            in your cart
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Cart Items */}
          <div className="space-y-5 lg:col-span-2">

            {cart.map((item) => (
              <div
                key={`${item.id}-${item.selectedColor ?? "default"}-${item.selectedSize ?? "default"}`}
                className="rounded-2xl bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col gap-5 sm:flex-row">

                  {/* Product Image */}
                  <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:w-32">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </div>

                  {/* Product Information */}
                  <div className="flex flex-1 flex-col">

                    <div className="flex items-start justify-between gap-4">

                      <div>
                        <h2 className="text-xl font-semibold text-gray-900">
                          {item.name}
                        </h2>

                        <p className="mt-1 text-lg font-semibold text-[#123524]">
                          Rs {item.price.toLocaleString()}
                        </p>

                        {/* Size */}
                        {item.selectedSize && (
                          <p className="mt-2 text-sm text-gray-500">
                            Size:{" "}
                            <span className="font-medium text-gray-700">
                              {item.selectedSize}
                            </span>
                          </p>
                        )}

                        {/* Color */}
                        {item.selectedColor && (
                          <p className="mt-1 text-sm text-gray-500">
                            Color:{" "}
                            <span className="font-medium text-gray-700">
                              {item.selectedColor}
                            </span>
                          </p>
                        )}
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                        className="text-sm font-medium text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>

                    </div>

                    {/* Quantity / Total */}
                    <div className="mt-auto flex items-center justify-between pt-5">

                      {/* Quantity Controls */}
                      <div className="flex items-center rounded-xl border border-gray-200">

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                          disabled={item.quantity <= 1}
                          className="px-4 py-2 text-lg transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>

                        <span className="min-w-10 text-center font-medium">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                          className="px-4 py-2 text-lg transition hover:bg-gray-100"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>

                      </div>

                      {/* Item Total */}
                      <p className="text-lg font-semibold text-gray-900">
                        Rs{" "}
                        {(
                          item.price *
                          item.quantity
                        ).toLocaleString()}
                      </p>

                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear Cart */}
            <button
              type="button"
              onClick={clearCart}
              className="rounded-xl border border-red-200 px-5 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              Clear Cart
            </button>

          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-6">

            <h2 className="text-2xl font-bold text-gray-900">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">

              {/* Subtotal */}
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>

                <span>
                  Rs {totalPrice.toLocaleString()}
                </span>
              </div>

              {/* Shipping */}
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>

                <span>
                  {shippingCost === 0
                    ? "Free"
                    : `Rs ${shippingCost.toLocaleString()}`}
                </span>
              </div>

              {/* Tax */}
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>

                <span>
                  Rs {tax.toLocaleString()}
                </span>
              </div>

              {/* Grand Total */}
              <div className="border-t pt-4">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>

                  <span>
                    Rs {grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

            </div>

            {/* Checkout */}
            <Link
              href="/checkout"
              className="mt-6 block w-full rounded-xl bg-[#123524] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#1b4d35]"
            >
              Proceed to Checkout
            </Link>

            {/* Continue Shopping */}
            <Link
              href="/products"
              className="mt-3 block w-full rounded-xl border border-gray-200 px-5 py-3 text-center font-medium text-gray-900 transition hover:bg-gray-100"
            >
              Continue Shopping
            </Link>

            {/* Free Shipping Message */}
            {totalPrice < 100 && (
              <p className="mt-5 text-center text-sm text-gray-500">
                Add Rs{" "}
                {(100 - totalPrice).toLocaleString()}{" "}
                more to get free shipping.
              </p>
            )}

          </aside>

        </div>
      </div>
    </main>
  );
}