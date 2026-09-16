"use client";

import {
  FormEvent,
  useEffect,
  useState,
} from "react";
import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import AdminLayout from "@/components/admin/AdminLayout";
import useProducts from "@/hooks/useProducts";

const AVAILABLE_COLORS = [
  "Black",
  "White",
  "Maroon",
  "Blue",
  "Pink",
  "Red",
  "Green",
  "Dark Pink",
];

const AVAILABLE_SIZES = [
  "Small",
  "Large",
];

export default function AdminEditProductPage() {
  const params = useParams();
  const router = useRouter();

  const {
    products,
    updateProduct,
  } = useProducts();

  const rawId = params.id;

  const productId = Array.isArray(rawId)
    ? rawId[0]
    : rawId;

  const product = products.find(
    (item) => item.id === productId
  );

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  const [price, setPrice] = useState("");
  const [smallPrice, setSmallPrice] =
    useState("");
  const [largePrice, setLargePrice] =
    useState("");

  const [sizes, setSizes] = useState<
    string[]
  >([]);

  const [colors, setColors] = useState<
    string[]
  >([]);

  const [stock, setStock] = useState("");
  const [description, setDescription] =
    useState("");
  const [image, setImage] = useState("");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  useEffect(() => {
    if (!product) {
      return;
    }

    setName(product.name);

    setCategory(
      product.category?.name || ""
    );

    setPrice(String(product.price));

    setSmallPrice(
      product.smallPrice != null
        ? String(product.smallPrice)
        : ""
    );

    setLargePrice(
      product.largePrice != null
        ? String(product.largePrice)
        : ""
    );

    setSizes(product.sizes ?? []);

    setColors(product.colors ?? []);

    setStock(String(product.stock));

    setDescription(
      product.description || ""
    );

    setImage(product.image || "");

    setLoading(false);
  }, [product]);

  const toggleSize = (size: string) => {
    setSizes((currentSizes) =>
      currentSizes.includes(size)
        ? currentSizes.filter(
            (item) => item !== size
          )
        : [...currentSizes, size]
    );
  };

  const toggleColor = (color: string) => {
    setColors((currentColors) =>
      currentColors.includes(color)
        ? currentColors.filter(
            (item) => item !== color
          )
        : [...currentColors, color]
    );
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!product) {
      return;
    }

    const trimmedName = name.trim();

    const trimmedCategory =
      category.trim();

    const trimmedDescription =
      description.trim();

    const trimmedImage =
      image.trim();

    const numericPrice = Number(price);

    const numericSmallPrice =
      Number(smallPrice);

    const numericLargePrice =
      Number(largePrice);

    const numericStock = Number(stock);

    if (!trimmedName) {
      return;
    }

    if (!trimmedCategory) {
      return;
    }

    if (
      price === "" ||
      Number.isNaN(numericPrice) ||
      numericPrice < 0
    ) {
      return;
    }

    if (
      smallPrice !== "" &&
      (Number.isNaN(
        numericSmallPrice
      ) ||
        numericSmallPrice < 0)
    ) {
      return;
    }

    if (
      largePrice !== "" &&
      (Number.isNaN(
        numericLargePrice
      ) ||
        numericLargePrice < 0)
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

    try {
      setSaving(true);

      await updateProduct(
        product.id,
        {
          name: trimmedName,

          price: numericPrice,

          smallPrice:
            smallPrice === ""
              ? null
              : numericSmallPrice,

          largePrice:
            largePrice === ""
              ? null
              : numericLargePrice,

          sizes,

          colors,

          stock: numericStock,

          description:
            trimmedDescription,

          image:
            trimmedImage ||
            "/placeholder-product.jpg",

          category: {
            ...product.category,
            name: trimmedCategory,
          },
        }
      );

      router.push(
        "/admin/products"
      );
    } catch (error) {
      console.error(
        "Failed to save product:",
        error
      );
    } finally {
      setSaving(false);
    }
  };

  if (
    typeof productId !== "string" ||
    productId.length === 0
  ) {
    return (
      <AdminLayout>
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">
            Invalid Product
          </h1>

          <p className="mt-2 text-gray-500">
            The requested product ID is
            invalid.
          </p>

          <Link
            href="/admin/products"
            className="mt-6 inline-block rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
          >
            Back to Products
          </Link>
        </div>
      </AdminLayout>
    );
  }

  if (loading && !product) {
    return (
      <AdminLayout>
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-black" />

          <p className="mt-4 text-gray-500">
            Loading product...
          </p>
        </div>
      </AdminLayout>
    );
  }

  if (!product) {
    return (
      <AdminLayout>
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100">
            <Package size={26} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Product Not Found
          </h1>

          <p className="mt-2 text-gray-500">
            This product does not exist or
            has been removed.
          </p>

          <Link
            href="/admin/products"
            className="mt-6 inline-block rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
          >
            Back to Products
          </Link>
        </div>
      </AdminLayout>
    );
  }

  const isInStock =
    product.stock > 0;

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
              <Package size={24} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Edit Product
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Update product information
                for FL_ORET.CO.
              </p>
            </div>
          </div>
        </div>

        {/* Product ID */}
        <div className="mb-6 rounded-2xl bg-gray-100 px-5 py-4">
          <p className="text-xs uppercase tracking-wider text-gray-500">
            Product ID
          </p>

          <p className="mt-1 font-semibold text-gray-900">
            #{product.id}
          </p>
        </div>

        {/* Stock Status */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Current Stock
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {product.stock} units
              </p>
            </div>

            <span
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                isInStock
                  ? product.stock <= 5
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {!isInStock
                ? "Out of Stock"
                : product.stock <= 5
                ? "Low Stock"
                : "In Stock"}
            </span>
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
                  setName(
                    event.target.value
                  )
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
                  setCategory(
                    event.target.value
                  )
                }
                placeholder="e.g. Handbags"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
              />

              <p className="mt-2 text-xs text-gray-500">
                The category name will be
                updated while keeping the
                existing category ID.
              </p>
            </div>

            {/* Base Price + Stock */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Base Price */}
              <div>
                <label
                  htmlFor="price"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Base Price
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-medium text-gray-500">
                    Rs
                  </span>

                  <input
                    id="price"
                    type="number"
                    min="0"
                    step="1"
                    value={price}
                    onChange={(event) =>
                      setPrice(
                        event.target.value
                      )
                    }
                    placeholder="0"
                    required
                    className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                  />
                </div>

                <p className="mt-1 text-xs text-gray-400">
                  Used when there is no
                  size-specific price.
                </p>
              </div>

              {/* Stock */}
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
                    setStock(
                      event.target.value
                    )
                  }
                  placeholder="0"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                />
              </div>
            </div>

            {/* Size Prices */}
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <h2 className="text-lg font-semibold text-gray-900">
                Size Prices
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Set different prices for
                Small and Large sizes.
              </p>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {/* Small Price */}
                <div>
                  <label
                    htmlFor="smallPrice"
                    className="mb-2 block text-sm font-semibold text-gray-800"
                  >
                    Small Price
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-medium text-gray-500">
                      Rs
                    </span>

                    <input
                      id="smallPrice"
                      type="number"
                      min="0"
                      step="1"
                      value={smallPrice}
                      onChange={(event) =>
                        setSmallPrice(
                          event.target.value
                        )
                      }
                      placeholder="e.g. 4000"
                      className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                    />
                  </div>
                </div>

                {/* Large Price */}
                <div>
                  <label
                    htmlFor="largePrice"
                    className="mb-2 block text-sm font-semibold text-gray-800"
                  >
                    Large Price
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-medium text-gray-500">
                      Rs
                    </span>

                    <input
                      id="largePrice"
                      type="number"
                      min="0"
                      step="1"
                      value={largePrice}
                      onChange={(event) =>
                        setLargePrice(
                          event.target.value
                        )
                      }
                      placeholder="e.g. 7500"
                      className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sizes */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-gray-800">
                Available Sizes
              </label>

              <div className="flex flex-wrap gap-3">
                {AVAILABLE_SIZES.map(
                  (size) => {
                    const selected =
                      sizes.includes(size);

                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() =>
                          toggleSize(size)
                        }
                        className={`rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                          selected
                            ? "border-black bg-black text-white"
                            : "border-gray-200 bg-white text-gray-700 hover:border-black"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  }
                )}
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Select no sizes for a
                one-size product.
              </p>
            </div>

            {/* Colors */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-gray-800">
                Available Colors
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {AVAILABLE_COLORS.map(
                  (color) => {
                    const selected =
                      colors.includes(color);

                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() =>
                          toggleColor(color)
                        }
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                          selected
                            ? "border-[#123524] bg-[#123524] text-white"
                            : "border-gray-200 bg-white text-gray-700 hover:border-[#123524]"
                        }`}
                      >
                        {color}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Image */}
            <div>
              <label
                htmlFor="image"
                className="mb-2 block text-sm font-semibold text-gray-800"
              >
                Image URL
              </label>

              <input
                id="image"
                type="url"
                value={image}
                onChange={(event) =>
                  setImage(
                    event.target.value
                  )
                }
                placeholder="https://example.com/product-image.jpg"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
              />

              <p className="mt-2 text-xs text-gray-500">
                Optional. You can add the
                product pictures later.
              </p>
            </div>

            {/* Image Preview */}
            {image.trim() && (
              <div>
                <p className="mb-2 text-sm font-semibold text-gray-800">
                  Image Preview
                </p>

                <div className="flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-gray-100">
                  <img
                    src={image}
                    alt={
                      name ||
                      "Product preview"
                    }
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            )}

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
                  setDescription(
                    event.target.value
                  )
                }
                placeholder="Enter product description"
                rows={6}
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
              />
            </div>

            {/* Current Product Information */}
            <div className="rounded-2xl bg-gray-50 p-5">
              <h2 className="text-sm font-semibold text-gray-900">
                Current Product Information
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Slug
                  </p>

                  <p className="mt-1 break-all text-sm font-medium text-gray-700">
                    {product.slug}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Category Slug
                  </p>

                  <p className="mt-1 break-all text-sm font-medium text-gray-700">
                    {product.category?.slug ||
                      "—"}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Category ID
                  </p>

                  <p className="mt-1 break-all text-sm font-medium text-gray-700">
                    {product.category?.id ||
                      product.categoryId}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Rating
                  </p>

                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {(
                      product.rating ?? 0
                    ).toFixed(1)}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
              <Link
                href="/admin/products"
                className="rounded-xl border border-gray-200 px-6 py-3 text-center font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : "Save Changes"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </AdminLayout>
  );
}