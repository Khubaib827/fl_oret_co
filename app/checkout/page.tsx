"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import useCart from "@/hooks/useCart";
import { useCheckoutContext } from "@/context/CheckoutContext";

export default function CheckoutPage() {
  const router = useRouter();

  const { totalPrice, cart } = useCart();

  const {
    saveShippingAddress,
    setPaymentMethod,
    updateTotals,
  } = useCheckoutContext();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
    country: "Pakistan",
  });

  const [payment, setPayment] =
    useState("Cash on Delivery");

  const shippingCost = totalPrice >= 5000 ? 0 : 300;

  const tax = Number((totalPrice * 0.05).toFixed(2));

  const total =
    totalPrice + shippingCost + tax;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert(
        "Your cart is empty."
      );
      return;
    }

    saveShippingAddress(form);

    setPaymentMethod(payment);

    updateTotals(
      totalPrice,
      shippingCost,
      tax
    );

    router.push(
      "/checkout/review"
    );
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-10 text-4xl font-bold">
        Checkout
      </h1>

      <div className="grid gap-10 lg:grid-cols-3">
        {/* Left Side */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5 lg:col-span-2"
        >
          <div>
            <label className="mb-2 block font-medium">
              Full Name
            </label>

            <input
              name="fullName"
              required
              value={form.fullName}
              onChange={handleChange}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Phone
            </label>

            <input
              name="phone"
              required
              value={form.phone}
              onChange={handleChange}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Address
            </label>

            <input
              name="address"
              required
              value={form.address}
              onChange={handleChange}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium">
                City
              </label>

              <input
                name="city"
                required
                value={form.city}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Province
              </label>

              <input
                name="province"
                required
                value={form.province}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium">
                Postal Code
              </label>

              <input
                name="postalCode"
                required
                value={form.postalCode}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Country
              </label>

              <input
                name="country"
                value={form.country}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Payment Method
            </label>

            <select
              value={payment}
              onChange={(e) =>
                setPayment(
                  e.target.value
                )
              }
              className="w-full rounded-lg border p-3"
            >
              <option>
                Cash on Delivery
              </option>

              <option>
                Bank Transfer
              </option>

              <option>
                JazzCash
              </option>

              <option>
                EasyPaisa
              </option>
            </select>
          </div>

          <button
            className="rounded-lg bg-black px-8 py-3 text-white hover:bg-gray-800"
          >
            Continue
          </button>
        </form>

        {/* Order Summary */}

        <div className="rounded-xl border p-6 shadow-sm">
          <h2 className="mb-5 text-2xl font-semibold">
            Order Summary
          </h2>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>
                Rs {totalPrice.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>
                {shippingCost === 0
                  ? "Free"
                  : `Rs ${shippingCost.toFixed(2)}`}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Tax</span>
              <span>
                Rs {tax.toFixed(2)}
              </span>
            </div>

            <hr />

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>
                Rs {total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}