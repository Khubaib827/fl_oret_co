"use client";

import Link from "next/link";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useOrderContext } from "@/context/OrderContext";

function OrdersContent() {
  const { orders } = useOrderContext();

  return (
    <main className="min-h-screen bg-[#f8f5f2] px-6 py-16">
      <div className="mx-auto max-w-6xl">

        <div className="mb-10">
          <p className="text-sm uppercase tracking-[4px] text-[var(--primary)]">
            Account
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            My Orders
          </h1>

          <p className="mt-3 text-gray-600">
            View your order history and track your purchases.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm">

            <h2 className="text-2xl font-semibold">
              No orders yet
            </h2>

            <p className="mt-3 text-gray-500">
              Your completed orders will appear here.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
            >
              Start Shopping
            </Link>

          </div>
        ) : (
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-3xl bg-white p-6 shadow-sm"
              >

                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                  <div>
                    <p className="text-sm text-gray-500">
                      Order
                    </p>

                    <h2 className="mt-1 text-xl font-bold">
                      #{order.id}
                    </h2>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Date
                    </p>

                    <p className="mt-1 font-medium">
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Status
                    </p>

                    <span className="mt-1 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                      {order.status}
                    </span>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Total
                    </p>

                    <p className="mt-1 text-lg font-bold">
                      Rs {order.total.toFixed(2)}
                    </p>
                  </div>

                  <Link
                    href={`/orders/${order.id}`}
                    className="rounded-xl bg-black px-5 py-3 text-center font-medium text-white transition hover:bg-gray-800"
                  >
                    View Order
                  </Link>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </main>
  );
}

export default function OrdersPage() {
  return (
    <ProtectedRoute>
      <OrdersContent />
    </ProtectedRoute>
  );
}