"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import useAuth from "@/hooks/useAuth";

function ProfileContent() {
  const router = useRouter();

  const {
    user,
    logout,
  } = useAuth();

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-[#f8f5f2] px-6 py-16">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-lg">

        {/* Profile Header */}
        <div className="flex flex-col items-center">

          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[var(--primary)] text-4xl font-bold text-white">
            {user.name
              .charAt(0)
              .toUpperCase()}
          </div>

          <h1 className="mt-6 text-4xl font-bold">
            {user.name}
          </h1>

          <p className="mt-2 text-gray-500">
            {user.email}
          </p>

        </div>

        {/* Profile Information */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">

          {/* Account Information */}
          <div className="rounded-2xl border p-6">

            <h2 className="mb-4 text-xl font-semibold">
              Account Information
            </h2>

            <div className="space-y-3 text-gray-700">

              <p>
                <strong>Name:</strong>{" "}
                {user.name}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {user.email}
              </p>

              <p>
                <strong>Member Since:</strong>{" "}
                {new Date(
                  user.createdAt
                ).toLocaleDateString()}
              </p>

            </div>

          </div>

          {/* Quick Actions */}
          <div className="rounded-2xl border p-6">

            <h2 className="mb-4 text-xl font-semibold">
              Quick Actions
            </h2>

            <div className="space-y-3">

              <Link
                href="/products"
                className="block rounded-xl bg-black px-5 py-3 text-center text-white transition hover:bg-gray-800"
              >
                Continue Shopping
              </Link>

              <Link
                href="/cart"
                className="block rounded-xl border px-5 py-3 text-center transition hover:bg-gray-100"
              >
                View Cart
              </Link>

              <Link
                href="/orders"
                className="block rounded-xl border px-5 py-3 text-center transition hover:bg-gray-100"
              >
                My Orders
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full rounded-xl bg-red-600 px-5 py-3 text-white transition hover:bg-red-700"
              >
                Logout
              </button>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}