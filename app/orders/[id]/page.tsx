"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useOrderContext } from "@/context/OrderContext";
import useAuth from "@/hooks/useAuth";

function OrderDetailsContent() {
  const params = useParams();

  const { user } = useAuth();
  const { getOrderById } = useOrderContext();

  const rawOrderId = params.id;

  const orderId = Array.isArray(rawOrderId)
    ? rawOrderId[0]
    : rawOrderId;

  if (!orderId) {
    notFound();
  }

  const order = getOrderById(orderId);

  /*
   * The order must exist and belong to the
   * currently authenticated user.
   */
  if (!order || !user || order.userId !== user.id) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f8f5f2] px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">

          <div>

            <p className="text-sm uppercase tracking-[4px] text-[var(--primary)]">
              Order Details
            </p>

            <h1 className="mt-2 text-4xl font-bold">
              Order #{order.id}
            </h1>

            <p className="mt-2 text-gray-500">
              {new Date(
                order.createdAt
              ).toLocaleString()}
            </p>

          </div>

          <span className="w-fit rounded-full bg-green-100 px-5 py-2 font-semibold text-green-700">
            {order.status}
          </span>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Left column */}

          <div className="space-y-6 lg:col-span-2">

            {/* Shipping Address */}

            <div className="rounded-2xl bg-white p-6 shadow">

              <h2 className="mb-4 text-2xl font-semibold">
                Shipping Address
              </h2>

              <div className="space-y-2">

                <p>
                  <strong>Name:</strong>{" "}
                  {order.shippingAddress.fullName}
                </p>

                <p>
                  <strong>Phone:</strong>{" "}
                  {order.shippingAddress.phone}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {order.shippingAddress.email}
                </p>

                <p>
                  <strong>Address:</strong>{" "}
                  {order.shippingAddress.address}
                </p>

                <p>
                  {order.shippingAddress.city},{" "}
                  {order.shippingAddress.province}
                </p>

                <p>
                  {order.shippingAddress.country}
                </p>

                <p>
                  <strong>Postal Code:</strong>{" "}
                  {order.shippingAddress.postalCode}
                </p>

              </div>

            </div>

            {/* Ordered Products */}

            <div className="rounded-2xl bg-white p-6 shadow">

              <h2 className="mb-5 text-2xl font-semibold">
                Ordered Products
              </h2>

              <div className="space-y-5">

                {order.items.map((item, index) => (

                  <div
                    key={`${item.id}-${item.selectedColor}-${index}`}
                    className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center"
                  >

                    <div>

                      <h3 className="font-semibold">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      {item.selectedColor && (
                        <p className="mt-1 text-gray-500">
                          Color: {item.selectedColor}
                        </p>
                      )}

                    </div>

                    <div className="text-right">

                      <p className="text-sm text-gray-500">
                        Rs {item.price.toFixed(2)} each
                      </p>

                      <p className="font-semibold">
                        Rs{" "}
                        {(
                          item.price *
                          item.quantity
                        ).toFixed(2)}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

          {/* Right column */}

          <div className="space-y-6">

            {/* Payment */}

            <div className="rounded-2xl bg-white p-6 shadow">

              <h2 className="mb-4 text-2xl font-semibold">
                Payment
              </h2>

              <p className="text-gray-600">
                {order.paymentMethod}
              </p>

            </div>

            {/* Order Summary */}

            <div className="rounded-2xl bg-white p-6 shadow">

              <h2 className="mb-5 text-2xl font-semibold">
                Order Summary
              </h2>

              <div className="space-y-3">

                <div className="flex justify-between">
                  <span>Subtotal</span>

                  <span>
                    Rs {order.subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping</span>

                  <span>
                    Rs {order.shippingCost.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Tax</span>

                  <span>
                    Rs {order.tax.toFixed(2)}
                  </span>
                </div>

                <hr />

                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>

                  <span>
                    Rs {order.total.toFixed(2)}
                  </span>
                </div>

              </div>

            </div>

            {/* Navigation */}

            <div className="rounded-2xl bg-white p-6 shadow">

              <Link
                href="/orders"
                className="block w-full rounded-lg bg-black py-3 text-center font-medium text-white transition hover:bg-gray-800"
              >
                Back to Orders
              </Link>

              <Link
                href="/products"
                className="mt-3 block w-full rounded-lg border py-3 text-center font-medium transition hover:bg-gray-100"
              >
                Continue Shopping
              </Link>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}

export default function OrderDetailsPage() {
  return (
    <ProtectedRoute>
      <OrderDetailsContent />
    </ProtectedRoute>
  );
}