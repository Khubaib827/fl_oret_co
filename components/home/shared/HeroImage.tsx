import Image from "next/image";

export default function HeroImage() {
  return (
    <div className="relative h-[500px] w-full">
      <Image
        src="/images/hero/hero-new.jpg"
        alt="Luxury Bag"
        fill
        priority
        sizes="(max-width:768px) 100vw, 50vw"
        className="object-contain"
      />
    </div>
  );
}