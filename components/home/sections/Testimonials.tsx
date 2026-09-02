import { Quote, Star } from "lucide-react";

import Container from "@/components/layout/Container";

const reviews = [
  {
    name: "Sarah",
    review:
      "Beautiful craftsmanship and amazing quality!",
  },
  {
    name: "Ayesha",
    review:
      "Exactly what I wanted. Highly recommended.",
  },
  {
    name: "Fatima",
    review:
      "Elegant designs with premium finishing.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-[#123524]">
            Customer Love
          </p>

          <h2 className="mt-3 font-serif text-4xl font-bold text-[#123524] sm:text-5xl">
            What Customers Say
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Real words from customers who chose FL_ORET.CO for
            their everyday style.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {reviews.map((item) => (
            <article
              key={item.name}
              className="relative rounded-3xl border border-gray-100 bg-[#faf8f5] p-8 shadow-[0_8px_30px_rgba(18,53,36,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(18,53,36,0.1)]"
            >
              <Quote
                size={32}
                strokeWidth={1.5}
                className="absolute right-7 top-7 text-[#c7a66b]/50"
              />

              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill="currentColor"
                    className="text-[#c7a66b]"
                  />
                ))}
              </div>

              <p className="mt-7 text-base leading-7 text-gray-600">
                &quot;{item.review}&quot;
              </p>

              <div className="mt-7 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#123524] font-serif font-bold text-[#c7a66b]">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4 className="font-semibold text-[#123524]">
                    {item.name}
                  </h4>

                  <p className="text-xs text-gray-500">
                    Verified Customer
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}