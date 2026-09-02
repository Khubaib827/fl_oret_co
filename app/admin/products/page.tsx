"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Package,
  Plus,
  Pencil,
  Trash2,
  Boxes,
  Tags,
} from "lucide-react";

import AdminLayout from "@/components/admin/AdminLayout";
import useProducts from "@/hooks/useProducts";

export default function AdminProductsPage() {
  const { products, removeProduct } = useProducts();

  const [deletingId, setDeletingId] = useState<
    string | number | null
  >(null);

  const handleDelete = (id: string | number) => {
    const product = products.find(
      (item) => String(item.id) === String(id)
    );

    if (!product) {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(id);

    try {
      removeProduct(id as never);
    } finally {
      setDeletingId(null);
    }
  };

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const categoryCount = new Set(
    products.map((product) => product.category?.id)
  ).size;

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[3px] text-gray-400">
              FL_ORET.CO
            </p>

            <h1 className="mt-2 text-4xl font-bold text-gray-900">
              Products
            </h1>

            <p className="mt-2 text-gray-500">
              Manage your store products, inventory and pricing.
            </p>
          </div>

          <Link
            href="/admin/products/new"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
          >
            <Plus size={18} />
            Add Product
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Products
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-900">
                  {products.length}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                <Package size={22} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Stock
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-900">
                  {totalStock}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                <Boxes size={22} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Categories
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-900">
                  {categoryCount}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                <Tags size={22} />
              </div>
            </div>
          </div>
        </div>

        {/* Product Table */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {products.length === 0 ? (
            <div className="px-6 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
                <Package
                  size={30}
                  className="text-gray-400"
                />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-gray-900">
                No products found
              </h2>

              <p className="mt-2 text-gray-500">
                Add your first product to your store.
              </p>

              <Link
                href="/admin/products/new"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
              >
                <Plus size={18} />
                Add Product
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Product
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Category
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Price
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Stock
                    </th>

                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => {
                    const isOutOfStock =
                      product.stock === 0;

                    const isLowStock =
                      product.stock > 0 &&
                      product.stock <= 5;

                    return (
                      <tr
                        key={product.id}
                        className="border-t border-gray-100 transition hover:bg-gray-50"
                      >
                        {/* Product */}
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-4">
                            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                              {product.image ? (
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  sizes="56px"
                                  className="object-cover"
                                />
                              ) : (
                                <Package
                                  size={22}
                                  className="text-gray-400"
                                />
                              )}
                            </div>

                            <div>
                              <p className="font-semibold text-gray-900">
                                {product.name}
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                Product #{product.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-6 py-5 text-gray-600">
                          {product.category?.name ||
                            "Uncategorized"}
                        </td>

                        {/* Price */}
                        <td className="px-6 py-5 font-semibold text-gray-900">
                          ${product.price.toFixed(2)}
                        </td>

                        {/* Stock */}
                        <td className="px-6 py-5">
                          <div className="flex flex-col gap-1">
                            <span
                              className={`font-semibold ${
                                isOutOfStock
                                  ? "text-red-600"
                                  : isLowStock
                                  ? "text-orange-600"
                                  : "text-green-600"
                              }`}
                            >
                              {product.stock}
                            </span>

                            <span className="text-xs text-gray-400">
                              {isOutOfStock
                                ? "Out of stock"
                                : isLowStock
                                ? "Low stock"
                                : "Available"}
                            </span>
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-5">
                          <div className="flex justify-center gap-2">
                            <Link
                              href={`/admin/products/${product.id}/edit`}
                              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                            >
                              <Pencil size={15} />
                              Edit
                            </Link>

                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(product.id)
                              }
                              disabled={
                                deletingId === product.id
                              }
                              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Trash2 size={15} />

                              {deletingId === product.id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}