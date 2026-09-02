import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined in the environment.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting database seed...");

  // --------------------------------------------------
  // Categories
  // --------------------------------------------------

  const handbags = await prisma.category.upsert({
    where: { slug: "handbags" },
    update: {
      name: "Handbags",
    },
    create: {
      name: "Handbags",
      slug: "handbags",
    },
  });

  const shoulderBags = await prisma.category.upsert({
    where: { slug: "shoulder-bags" },
    update: {
      name: "Shoulder Bags",
    },
    create: {
      name: "Shoulder Bags",
      slug: "shoulder-bags",
    },
  });

  const toteBags = await prisma.category.upsert({
    where: { slug: "tote-bags" },
    update: {
      name: "Tote Bags",
    },
    create: {
      name: "Tote Bags",
      slug: "tote-bags",
    },
  });

  const crossbodyBags = await prisma.category.upsert({
    where: { slug: "crossbody-bags" },
    update: {
      name: "Crossbody Bags",
    },
    create: {
      name: "Crossbody Bags",
      slug: "crossbody-bags",
    },
  });

  console.log("Categories created/updated");

  // --------------------------------------------------
  // Products
  // --------------------------------------------------

  const products = [
    {
      name: "Classic Leather Handbag",
      slug: "classic-leather-handbag",
      description:
        "A timeless everyday handbag designed with a clean silhouette, practical storage, and an elegant finish.",
      price: 89.99,
      image: "/products/bag1.jpeg",
      colors: ["Black", "Brown", "Beige"],
      stock: 25,
      rating: 4.8,
      categoryId: handbags.id,
    },
    {
      name: "Elegant Shoulder Bag",
      slug: "elegant-shoulder-bag",
      description:
        "A sophisticated shoulder bag that combines everyday functionality with a refined modern look.",
      price: 74.99,
      image: "/products/bag2.jpeg",
      colors: ["Black", "Cream", "Tan"],
      stock: 20,
      rating: 4.7,
      categoryId: shoulderBags.id,
    },
    {
      name: "Everyday Tote Bag",
      slug: "everyday-tote-bag",
      description:
        "A spacious tote designed for work, shopping, travel, and everyday essentials.",
      price: 69.99,
      image: "/products/bag3.jpeg",
      colors: ["Black", "Brown", "White"],
      stock: 30,
      rating: 4.6,
      categoryId: toteBags.id,
    },
    {
      name: "Minimal Crossbody Bag",
      slug: "minimal-crossbody-bag",
      description:
        "A compact crossbody bag with a minimalist design for effortless everyday styling.",
      price: 59.99,
      image: "/products/bag4.jpg",
      colors: ["Black", "Tan", "Grey"],
      stock: 18,
      rating: 4.8,
      categoryId: crossbodyBags.id,
    },
    {
      name: "Premium Fashion Bag",
      slug: "premium-fashion-bag",
      description:
        "A statement fashion bag created for customers who want a polished and contemporary accessory.",
      price: 109.99,
      image: "/products/bag5.jpg",
      colors: ["Black", "Burgundy", "Cream"],
      stock: 15,
      rating: 4.9,
      categoryId: handbags.id,
    },
    {
      name: "Modern Daily Bag",
      slug: "modern-daily-bag",
      description:
        "A versatile daily bag with a modern shape and enough room for your everyday essentials.",
      price: 79.99,
      image: "/products/bag6.jpg",
      colors: ["Black", "Beige", "Brown"],
      stock: 22,
      rating: 4.7,
      categoryId: shoulderBags.id,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: {
        slug: product.slug,
      },
      update: product,
      create: product,
    });
  }

  console.log(`${products.length} bag products created/updated`);

  console.log("\nDatabase seed completed!");
  console.log("Categories: 4");
  console.log(`Products: ${products.length}`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });