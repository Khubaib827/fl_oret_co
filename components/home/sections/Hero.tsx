import Container from "@/components/layout/Container";
import HeroContent from "../shared/HeroContent";
import HeroImage from "../shared/HeroImage";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f8f5ef] py-16 sm:py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#c7a66b]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#123524]/10 blur-3xl"
      />

      <Container>
        <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <HeroContent />

          <div className="relative">
            <HeroImage />

            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 hidden h-24 w-24 rounded-full border border-[#c7a66b]/40 lg:block"
            />

            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 hidden h-16 w-16 rounded-full bg-[#c7a66b]/15 lg:block"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}