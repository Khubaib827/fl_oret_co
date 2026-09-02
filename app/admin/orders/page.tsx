"use client";

import { useState } from "react";
import Link from "next/link";

import AdminLayout from "@/components/admin/AdminLayout";
import { useOrderContext } from "@/context/OrderContext";
import { OrderStatus } from "@/types/order";

const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export default function AdminOrdersPage() {
  const {
    orders,
    updateOrderStatus,
  } = useOrderContext();

  const [editingOrderId, setEditingOrderId] =
    useState<string | null>(null);

  const [selectedStatus, setSelectedStatus] =
    useState<OrderStatus>("Pending");

  const startEditing = (
    orderId: string,
    status: OrderStatus
  ) => {
    setEditingOrderId(orderId);
    setSelectedStatus(status);
  };

  const saveStatus = (orderId: string) => {
    updateOrderStatus(
      orderId,
      selectedStatus
    );

    setEditingOrderId(null);
  };

  const cancelEditing = () => {
    setEditingOrderId(null);
  };

  return (
    <AdminLayout>

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Orders
          </h1>

          <p className="mt-2 text-gray-500">
            Manage customer orders and update
            their status.
          </p>

        </div>

        <div className="rounded-xl bg-gray-100 px-4 py-3">

          <p className="text-sm text-gray-500">
            Total Orders
          </p>

          <p className="text-2xl font-bold">
            {orders.length}
          </p>

        </div>

      </div>

      {/* Orders Table */}

      <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow">

        <table className="w-full min-w-[900px]">

          <thead className="bg-gray-100">

            <tr>

              <th className="px-6 py-4 text-left">
                Order ID
              </th>

              <th className="px-6 py-4 text-left">
                Customer
              </th>

              <th className="px-6 py-4 text-left">
                Date
              </th>

              <th className="px-6 py-4 text-left">
                Status
              </th>

              <th className="px-6 py-4 text-left">
                Total
              </th>

              <th className="px-6 py-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {orders.length === 0 ? (

              <tr>

                <td
                  colSpan={6}
                  className="py-12 text-center text-gray-500"
                >
                  No orders found.
                </td>

              </tr>

            ) : (

              orders.map((order) => (

                <tr
                  key={order.id}
                  className="border-t"
                >

                  {/* Order ID */}

                  <td className="px-6 py-5 font-medium">
                    #{order.id}
                  </td>

                  {/* Customer */}

                  <td className="px-6 py-5">
                    {order.shippingAddress.fullName}
                  </td>

                  {/* Date */}

                  <td className="px-6 py-5">
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </td>

                  {/* Status */}

                  <td className="px-6 py-5">

                    {editingOrderId ===
                    order.id ? (

                      <select
                        value={selectedStatus}
                        onChange={(event) =>
                          setSelectedStatus(
                            event.target.value as OrderStatus
                          )
                        }
                        className="rounded-lg border px-3 py-2 text-sm"
                      >

                        {ORDER_STATUSES.map(
                          (status) => (
                            <option
                              key={status}
                              value={status}
                            >
                              {status}
                            </option>
                          )
                        )}

                      </select>

                    ) : (

                      <span
                        className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                          order.status ===
                          "Delivered"
                            ? "bg-green-100 text-green-700"
                            : order.status ===
                              "Cancelled"
                            ? "bg-red-100 text-red-700"
                            : order.status ===
                              "Shipped"
                            ? "bg-blue-100 text-blue-700"
                            : order.status ===
                              "Processing"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {order.status}
                      </span>

                    )}

                  </td>

                  {/* Total */}

                  <td className="px-6 py-5 font-semibold">
                    ${order.total.toFixed(2)}
                  </td>

                  {/* Actions */}

                  <td className="px-6 py-5">

                    {editingOrderId ===
                    order.id ? (

                      <div className="flex justify-center gap-2">

                        <button
                          type="button"
                          onClick={() =>
                            saveStatus(
                              order.id
                            )
                          }
                          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
                        >
                          Save
                        </button>

                        <button
                          type="button"
                          onClick={
                            cancelEditing
                          }
                          className="rounded-lg border px-4 py-2 text-sm font-medium transition hover:bg-gray-100"
                        >
                          Cancel
                        </button>

                      </div>

                    ) : (

                      <div className="flex justify-center gap-3">

                        <Link
                          href={`/orders/${order.id}`}
                          className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
                        >
                          View
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            startEditing(
                              order.id,
                              order.status
                            )
                          }
                          className="rounded-lg bg-orange-500 px-4 py-2 text-white transition hover:bg-orange-600"
                        >
                          Update
                        </button>

                      </div>

                    )}

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </AdminLayout>
  );
}