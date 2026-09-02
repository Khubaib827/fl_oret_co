"use client";

import { useMemo } from "react";

import AdminLayout from "@/components/admin/AdminLayout";
import { useOrderContext } from "@/context/OrderContext";
import { useProductContext } from "@/context/ProductContext";

export default function AdminAnalyticsPage() {
  const { orders } = useOrderContext();
  const { products } =
    useProductContext();

  const analytics = useMemo(() => {
    let revenue = 0;
    let totalItemsSold = 0;

    const productSales: Record<
      string,
      number
    > = {};

    orders.forEach((order) => {
      if (order.status === "Cancelled") {
        return;
      }

      revenue += order.total;

      order.items.forEach((item) => {
        totalItemsSold += item.quantity;

        const productId = item.id;

        productSales[productId] =
          (productSales[productId] || 0) +
          item.quantity;
      });
    });

    const validOrders = orders.filter(
      (order) =>
        order.status !== "Cancelled"
    );

    const topProducts = products
      .map((product) => ({
        ...product,
        sales:
          productSales[product.id] || 0,
      }))
      .sort(
        (a, b) => b.sales - a.sales
      )
      .slice(0, 5);

    const averageOrderValue =
      validOrders.length > 0
        ? revenue / validOrders.length
        : 0;

    return {
      revenue,
      orders: validOrders.length,
      totalItemsSold,
      topProducts,
      averageOrderValue,
    };
  }, [orders, products]);

  const formatCurrency = (
    value: number
  ) => `$${value.toFixed(2)}`;

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Analytics
        </h1>

        <p className="mt-2 text-gray-500">
          Store performance overview
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-green-500 p-6 text-white shadow-lg">
          <p className="text-lg">
            Revenue
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            {formatCurrency(
              analytics.revenue
            )}
          </h2>
        </div>

        <div className="rounded-2xl bg-blue-500 p-6 text-white shadow-lg">
          <p className="text-lg">
            Orders
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            {analytics.orders}
          </h2>
        </div>

        <div className="rounded-2xl bg-purple-500 p-6 text-white shadow-lg">
          <p className="text-lg">
            Products Sold
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            {analytics.totalItemsSold}
          </h2>
        </div>

        <div className="rounded-2xl bg-orange-500 p-6 text-white shadow-lg">
          <p className="text-lg">
            Average Order
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            {formatCurrency(
              analytics.averageOrderValue
            )}
          </h2>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow">
          <h2 className="mb-5 text-2xl font-semibold">
            Best Selling Products
          </h2>

          {analytics.topProducts.length ===
          0 ? (
            <div className="rounded-xl border border-dashed p-8 text-center text-gray-500">
              No product sales yet.
            </div>
          ) : (
            <div className="space-y-4">
              {analytics.topProducts.map(
                (product, index) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between rounded-xl border p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 font-bold">
                        {index + 1}
                      </div>

                      <div>
                        <p className="font-medium">
                          {product.name}
                        </p>

                        <p className="text-sm text-gray-500">
                          {formatCurrency(
                            product.price
                          )}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium">
                      {product.sales}{" "}
                      {product.sales === 1
                        ? "Sale"
                        : "Sales"}
                    </span>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <h2 className="mb-5 text-2xl font-semibold">
            Store Summary
          </h2>

          <div className="space-y-5">
            <div className="flex items-center justify-between border-b pb-4">
              <span className="text-gray-600">
                Total Revenue
              </span>

              <strong>
                {formatCurrency(
                  analytics.revenue
                )}
              </strong>
            </div>

            <div className="flex items-center justify-between border-b pb-4">
              <span className="text-gray-600">
                Completed Orders
              </span>

              <strong>
                {analytics.orders}
              </strong>
            </div>

            <div className="flex items-center justify-between border-b pb-4">
              <span className="text-gray-600">
                Products Sold
              </span>

              <strong>
                {analytics.totalItemsSold}
              </strong>
            </div>

            <div className="flex items-center justify-between border-b pb-4">
              <span className="text-gray-600">
                Average Order Value
              </span>

              <strong>
                {formatCurrency(
                  analytics.averageOrderValue
                )}
              </strong>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-600">
                Total Products
              </span>

              <strong>
                {products.length}
              </strong>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-5 text-2xl font-semibold">
          Product Inventory
        </h2>

        {products.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center text-gray-500">
            No products available.
          </div>
        ) : (
          <div className="space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium">
                    {product.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    {product.category.name}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">
                    {product.stock} in stock
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      product.stock === 0
                        ? "bg-red-100 text-red-700"
                        : product.stock <= 5
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {product.stock === 0
                      ? "Out of Stock"
                      : product.stock <= 5
                      ? "Low Stock"
                      : "In Stock"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}