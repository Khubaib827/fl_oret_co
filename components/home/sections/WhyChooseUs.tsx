import {
  ShieldCheck,
  Truck,
  Palette,
  Headphones,
} from "lucide-react";

import Container from "@/components/layout/Container";

const features = [
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description:
      "Every bag is crafted with high-quality materials and attention to detail.",
  },
  {
    icon: Palette,
    title: "Custom Designs",
    description:
      "Personalize your bags with colors, names, logos, and unique styles.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Reliable nationwide shipping with secure and thoughtful packaging.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Our team is here to help before, during, and after your purchase.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#f8f5ef] py-20 sm:py-24">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-[#123524]">
            The FL_ORET.CO Difference
          </p>

          <h2 className="mt-3 font-serif text-4xl font-bold text-[#123524] sm:text-5xl">
            Made With You in Mind
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            From quality materials to personalized designs, every
            detail is considered to give you a better shopping
            experience.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-[#123524]/5 bg-white p-7 text-center shadow-[0_8px_30px_rgba(18,53,36,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(18,53,36,0.12)]"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123524]/5 transition duration-300 group-hover:bg-[#123524]">
                  <Icon
                    size={30}
                    strokeWidth={1.7}
                    className="text-[#123524] transition duration-300 group-hover:text-[#c7a66b]"
                  />
                </div>

                <h3 className="mt-6 font-serif text-xl font-bold text-[#123524]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}