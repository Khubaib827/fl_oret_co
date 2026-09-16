import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined in the environment.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

// --------------------------------------------------
// Available colors
// --------------------------------------------------

const COLORS = [
  "Black",
  "White",
  "Mehroon",
  "Blue",
  "Pink",
  "Red",
  "Green",
  "Dark Pink",
];

async function main() {
  console.log("Starting database seed...");

  // --------------------------------------------------
  // Category
  // --------------------------------------------------

  const handbags = await prisma.category.upsert({
    where: {
      slug: "handbags",
    },
    update: {
      name: "Handbags",
    },
    create: {
      name: "Handbags",
      slug: "handbags",
    },
  });

  console.log("Handbags category created/updated.");

  // --------------------------------------------------
  // FINAL SIX PRODUCTS
  // --------------------------------------------------

  const products = [
    {
      name: "Bow & Bead",
      slug: "bow-and-bead",

      description:
        "A beautiful handcrafted beaded bag featuring an elegant bow design.",

      price: 4000,
      smallPrice: 4000,
      largePrice: 7500,

      sizes: ["Small", "Large"],

      image: "/products/bow-and-bead.jpg",

      colors: COLORS,

      stock: 20,
      rating: 0,

      categoryId: handbags.id,
    },

    {
      name: "Royal Pearl Bow Bag 🎀",
      slug: "royal-pearl-bow-bag",

      description:
        "A stylish royal pearl bow bag with an elegant beaded finish.",

      price: 2500,
      smallPrice: 2500,
      largePrice: 4000,

      sizes: ["Small", "Large"],

      image: "/products/royal-pearl-bow-bag.jpg",

      colors: COLORS,

      stock: 20,
      rating: 0,

      categoryId: handbags.id,
    },

    {
      name: "Crystal Beaded Heart Shape Handbag",
      slug: "crystal-beaded-heart-shape-handbag",

      description:
        "A beautiful crystal beaded heart shape handbag with an elegant finish.",

      price: 3500,
      smallPrice: 3500,
      largePrice: 6500,

      sizes: ["Small", "Large"],

      image: "/products/crystal-heart-handbag.jpg",

      colors: COLORS,

      stock: 20,
      rating: 0,

      categoryId: handbags.id,
    },

    {
      name: "Elegant Pearl Beaded Handbag 👜",
      slug: "elegant-pearl-beaded-handbag",

      description:
        "An elegant pearl beaded handbag designed for a stylish and sophisticated look.",

      price: 2200,
      smallPrice: 2200,
      largePrice: 4500,

      sizes: ["Small", "Large"],

      image: "/products/elegant-pearl-handbag.jpg",

      colors: COLORS,

      stock: 20,
      rating: 0,

      categoryId: handbags.id,
    },

    {
      name: "Travel Bag",
      slug: "travel-bag",

      description:
        "A stylish and practical travel bag suitable for trips and everyday use.",

      price: 4500,
      smallPrice: null,
      largePrice: null,

      sizes: [],

      image: "/products/travel-bag.jpg",

      colors: COLORS,

      stock: 20,
      rating: 0,

      categoryId: handbags.id,
    },

    {
      name: "Crystal Beaded Bag",
      slug: "crystal-beaded-bag",

      description:
        "A stunning crystal beaded bag with an elegant finish.",

      price: 3500,
      smallPrice: 3500,
      largePrice: 6500,

      sizes: ["Small", "Large"],

      image: "/products/crystal-beaded-bag.jpg",

      colors: COLORS,

      stock: 20,
      rating: 0,

      categoryId: handbags.id,
    },
  ];

  // --------------------------------------------------
  // Slugs of the final six products
  // --------------------------------------------------

  const finalSlugs = products.map((product) => product.slug);

  // --------------------------------------------------
  // REMOVE ALL PREVIOUS PRODUCTS
  // --------------------------------------------------

  console.log("Checking for old products...");

  const oldProducts = await prisma.product.findMany({
    where: {
      slug: {
        notIn: finalSlugs,
      },
    },
    select: {
      id: true,
      name: true,
      slug: true,

      _count: {
        select: {
          cartItems: true,
          wishlist: true,
          reviews: true,
          orderItems: true,
        },
      },
    },
  });

  for (const oldProduct of oldProducts) {
    // --------------------------------------------------
    // Do not delete products connected to old orders.
    // This protects historical order records.
    // --------------------------------------------------

    if (oldProduct._count.orderItems > 0) {
      console.log(
        `Keeping old product "${oldProduct.name}" because it is connected to existing orders.`
      );

      continue;
    }

    // Remove cart references
    await prisma.cartItem.deleteMany({
      where: {
        productId: oldProduct.id,
      },
    });

    // Remove wishlist references
    await prisma.wishlist.deleteMany({
      where: {
        productId: oldProduct.id,
      },
    });

    // Remove review references
    await prisma.review.deleteMany({
      where: {
        productId: oldProduct.id,
      },
    });

    // Finally remove the product
    await prisma.product.delete({
      where: {
        id: oldProduct.id,
      },
    });

    console.log(
      `Removed old product: ${oldProduct.name}`
    );
  }

  console.log("Old products cleanup completed.");

  // --------------------------------------------------
  // CREATE / UPDATE FINAL SIX PRODUCTS
  // --------------------------------------------------

  for (const product of products) {
    await prisma.product.upsert({
      where: {
        slug: product.slug,
      },

      update: {
        name: product.name,

        description: product.description,

        price: product.price,

        smallPrice: product.smallPrice,

        largePrice: product.largePrice,

        sizes: product.sizes,

        image: product.image,

        colors: product.colors,

        stock: product.stock,

        rating: product.rating,

        categoryId: product.categoryId,
      },

      create: {
        name: product.name,

        slug: product.slug,

        description: product.description,

        price: product.price,

        smallPrice: product.smallPrice,

        largePrice: product.largePrice,

        sizes: product.sizes,

        image: product.image,

        colors: product.colors,

        stock: product.stock,

        rating: product.rating,

        categoryId: product.categoryId,
      },
    });

    console.log(
      `${products.indexOf(product) + 1}. ${product.name} - added/updated`
    );
  }

  // --------------------------------------------------
  // FINAL OUTPUT
  // --------------------------------------------------

  console.log("");
  console.log("==========================================");
  console.log("DATABASE SEED COMPLETED SUCCESSFULLY");
  console.log("==========================================");
  console.log("");

  console.log("Final products:");

  products.forEach((product, index) => {
    console.log(
      `${index + 1}. ${product.name}`
    );
  });

  console.log("");

  console.log("Total final products: 6");

  console.log(
    "Colors: Black, White, Mehroon, Blue, Pink, Red, Green, Dark Pink"
  );

  console.log("");

  console.log("Product images:");

  products.forEach((product, index) => {
    console.log(
      `${index + 1}. ${product.image}`
    );
  });
}

// --------------------------------------------------
// Run seed
// --------------------------------------------------

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });