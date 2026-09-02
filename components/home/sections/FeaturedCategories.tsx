import Container from "@/components/layout/Container";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Tote Bags",
    image: "/images/categories/tote.jpg",
    href: "/products?category=Tote+Bag",
  },
  {
    id: 2,
    name: "Hand Bags",
    image: "/images/categories/handbag.jpg",
    href: "/products?category=Hand+Bag",
  },
  {
    id: 3,
    name: "Travel Bags",
    image: "/images/categories/travel.jpg",
    href: "/products?category=Travel+Bag",
  },
  {
    id: 4,
    name: "Office Bags",
    image: "/images/categories/office.jpg",
    href: "/products?category=Office+Bag",
  },
];

export default function FeaturedCategories() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-[#123524]">
            Collections
          </p>

          <h2 className="mt-3 font-serif text-4xl font-bold text-[#123524] sm:text-5xl">
            Shop by Category
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            Discover thoughtfully designed bags made for everyday
            moments, work, travel, and everything in between.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group"
            >
              <article className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_8px_30px_rgba(18,53,36,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(18,53,36,0.14)]">
                <div className="relative h-72 w-full overflow-hidden bg-[#f8f5ef]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />
                </div>

                <div className="flex items-center justify-between p-6">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#123524]">
                      {category.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Explore collection
                    </p>
                  </div>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#123524]/15 text-[#123524] transition duration-300 group-hover:border-[#123524] group-hover:bg-[#123524] group-hover:text-white">
                    <ArrowRight size={17} />
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}