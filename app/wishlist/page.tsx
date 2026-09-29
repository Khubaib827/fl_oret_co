"use client";

import Link from "next/link";
import useWishlist from "@/hooks/useWishlist";

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <main className="min-h-screen bg-[#f8f5f2] py-16">
      <div className="mx-auto max-w-6xl px-6">

        <h1 className="mb-10 text-center text-5xl font-bold">
          My Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow">
            <h2 className="text-2xl font-semibold">
              Your wishlist is empty.
            </h2>

            <p className="mt-4 text-gray-600">
              Save your favorite bags here.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-xl bg-black px-6 py-3 text-white hover:bg-gray-800"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white p-6 shadow"
              >
                <h2 className="text-xl font-semibold">
                  {item.name}
                </h2>

                <p className="font-bold">
                  Rs {item.price}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}