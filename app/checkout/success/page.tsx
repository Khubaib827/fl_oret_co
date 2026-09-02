"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle } from "lucide-react";

function SuccessContent() {
  const searchParams = useSearchParams();

  const orderId =
    searchParams.get("orderId") ||
    "Unavailable";

  const orderDate = new Date();

  const deliveryDate = new Date(orderDate);

  deliveryDate.setDate(
    deliveryDate.getDate() + 5
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f5f2] px-6 py-16">

      <div className="w-full max-w-2xl rounded-3xl bg-white p-10 text-center shadow-xl">

        {/* Success Icon */}

        <div className="flex justify-center">

          <CheckCircle
            size={90}
            className="text-green-600"
          />

        </div>

        {/* Heading */}

        <h1 className="mt-6 text-4xl font-bold text-gray-900">
          Thank You!
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Your order has been placed successfully.
        </p>

        {/* Order Information */}

        <div className="mt-8 rounded-2xl bg-gray-100 p-6">

          <div className="flex justify-between border-b pb-3">

            <span className="font-medium">
              Order Number
            </span>

            <span className="font-bold">
              #{orderId}
            </span>

          </div>

          <div className="mt-4 flex justify-between border-b pb-3">

            <span className="font-medium">
              Status
            </span>

            <span className="font-semibold text-green-600">
              Pending
            </span>

          </div>

          <div className="mt-4 flex justify-between">

            <span className="font-medium">
              Estimated Delivery
            </span>

            <span className="font-semibold">
              {deliveryDate.toLocaleDateString()}
            </span>

          </div>

        </div>

        {/* Message */}

        <p className="mt-8 text-gray-500">
          Your order has been received successfully.
          You can view and track your order from your
          Orders page.
        </p>

        {/* Actions */}

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">

          <Link
            href="/products"
            className="rounded-xl bg-black px-8 py-3 font-semibold text-white transition hover:bg-gray-800"
          >
            Continue Shopping
          </Link>

          <Link
            href="/orders"
            className="rounded-xl border border-black px-8 py-3 font-semibold transition hover:bg-gray-100"
          >
            View Orders
          </Link>

        </div>

      </div>

    </main>
  );
}

function SuccessFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f5f2] px-6 py-16">

      <div className="rounded-3xl bg-white p-10 text-center shadow-xl">

        <p className="text-lg font-medium text-gray-600">
          Loading order confirmation...
        </p>

      </div>

    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<SuccessFallback />}>
      <SuccessContent />
    </Suspense>
  );
}