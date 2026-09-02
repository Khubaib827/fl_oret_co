"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, PackagePlus } from "lucide-react";

import AdminLayout from "@/components/admin/AdminLayout";
import useProducts from "@/hooks/useProducts";

export default function AdminNewProductPage() {
  const { addProduct } = useProducts();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedCategory = category.trim();
    const trimmedDescription = description.trim();

    const numericPrice = Number(price);
    const numericStock = Number(stock);

    if (!trimmedName) {
      return;
    }

    if (!trimmedCategory) {
      return;
    }

    if (
      !price ||
      Number.isNaN(numericPrice) ||
      numericPrice < 0
    ) {
      return;
    }

    if (
      stock === "" ||
      Number.isNaN(numericStock) ||
      numericStock < 0
    ) {
      return;
    }

    addProduct({
      name: trimmedName,
      category: trimmedCategory,
      price: numericPrice,
      stock: numericStock,
      description: trimmedDescription,
    });

    setName("");
    setCategory("");
    setPrice("");
    setStock("");
    setDescription("");
  };

  return (
    <AdminLayout>
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">

          <Link
            href="/admin/products"
            className="mb-5 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-black"
          >
            <ArrowLeft size={16} />
            Back to Products
          </Link>

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white">
              <PackagePlus size={24} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Add Product
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Add a new product to your FL_ORET.CO store.
              </p>
            </div>

          </div>

        </div>

        {/* Form */}
        <section className="rounded-3xl bg-white p-6 shadow-sm md:p-8">

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Product Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-gray-800"
              >
                Product Name
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Enter product name"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
              />
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-semibold text-gray-800"
              >
                Category
              </label>

              <input
                id="category"
                type="text"
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value)
                }
                placeholder="e.g. Tote Bags"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
              />
            </div>

            {/* Price and Stock */}
            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label
                  htmlFor="price"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Price
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    $
                  </span>

                  <input
                    id="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={(event) =>
                      setPrice(event.target.value)
                    }
                    placeholder="0.00"
                    required
                    className="w-full rounded-xl border border-gray-200 py-3 pl-9 pr-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="stock"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Stock
                </label>

                <input
                  id="stock"
                  type="number"
                  min="0"
                  step="1"
                  value={stock}
                  onChange={(event) =>
                    setStock(event.target.value)
                  }
                  placeholder="0"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                />
              </div>

            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-semibold text-gray-800"
              >
                Description
              </label>

              <textarea
                id="description"
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                placeholder="Enter product description"
                rows={6}
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
              />
            </div>

            {/* Form Actions */}
            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">

              <Link
                href="/admin/products"
                className="rounded-xl border border-gray-200 px-6 py-3 text-center font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
              >
                Add Product
              </button>

            </div>

          </form>

        </section>

      </div>
    </AdminLayout>
  );
}