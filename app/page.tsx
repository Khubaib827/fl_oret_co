"use client";

import Hero from "@/components/home/sections/Hero";
import FeaturedCategories from "@/components/home/sections/FeaturedCategories";
import FeaturedProducts from "@/components/home/sections/FeaturedProducts";
import WhyChooseUs from "@/components/home/sections/WhyChooseUs";
import Testimonials from "@/components/home/sections/Testimonials";
import Newsletter from "@/components/home/sections/Newsletter";

export default function HomePage() {
  return (
    <main className="min-h-screen">

      <Hero />

      <FeaturedCategories />

      <FeaturedProducts />

      <WhyChooseUs />

      <Testimonials />

      <Newsletter />

    </main>
  );
}