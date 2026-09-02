"use client";

import Link from "next/link";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import useAuth from "@/hooks/useAuth";

function AccountContent() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[#f8f5f2] px-6 py-16">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10">
          <p className="text-sm uppercase tracking-[4px] text-[var(--primary)]">
            Account
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Welcome, {user.name}
          </h1>

          <p className="mt-3 text-gray-600">
            Manage your account and shopping activity.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          <Link
            href="/profile"
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="text-xl font-semibold">
              My Profile
            </h2>

            <p className="mt-2 text-gray-600">
              View and manage your personal information.
            </p>
          </Link>

          <Link
            href="/orders"
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="text-xl font-semibold">
              My Orders
            </h2>

            <p className="mt-2 text-gray-600">
              View your previous orders and order details.
            </p>
          </Link>

          <Link
            href="/wishlist"
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="text-xl font-semibold">
              Wishlist
            </h2>

            <p className="mt-2 text-gray-600">
              View products you have saved for later.
            </p>
          </Link>

          <Link
            href="/cart"
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="text-xl font-semibold">
              Shopping Cart
            </h2>

            <p className="mt-2 text-gray-600">
              Review the items currently in your cart.
            </p>
          </Link>

          <Link
            href="/products"
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="text-xl font-semibold">
              Continue Shopping
            </h2>

            <p className="mt-2 text-gray-600">
              Browse our latest bags and collections.
            </p>
          </Link>

        </div>

      </div>
    </main>
  );
}

export default function AccountPage() {
  return (
    <ProtectedRoute>
      <AccountContent />
    </ProtectedRoute>
  );
}