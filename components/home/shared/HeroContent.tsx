"use client";

import Link from "next/link";

export default function HeroContent() {
  return (
    <div className="max-w-xl space-y-8">

      <span className="inline-block rounded-full bg-amber-100 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-[#8B5E3C]">
        Premium Customized Bags
      </span>

      <h1 className="text-5xl font-extrabold leading-tight text-gray-900 lg:text-6xl">
        Luxury Bags
        <br />
        Crafted For
        <br />
        Every Occasion
      </h1>

      <p className="text-lg leading-8 text-gray-600">
        Discover elegant handbags, tote bags, shoulder bags, travel bags and
        customized collections made with premium materials, modern fashion, and
        timeless craftsmanship.
      </p>

      <div className="flex flex-wrap gap-5">

        <Link
          href="/products"
          className="rounded-full bg-[#8B5E3C] px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:bg-[#6F472B] hover:shadow-xl"
        >
          Shop Now
        </Link>

        <Link
          href="/customize"
          className="rounded-full border-2 border-[#8B5E3C] px-8 py-4 font-semibold text-[#8B5E3C] transition duration-300 hover:bg-[#8B5E3C] hover:text-white"
        >
          Customize Bag
        </Link>

      </div>

    </div>
  );
}