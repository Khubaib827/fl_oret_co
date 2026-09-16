import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function createSlug(name: string) {
  return (
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") +
    "-" +
    Date.now()
  );
}

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
      },
      orderBy: [
        {
          displayOrder: "asc",
        },
        {
          createdAt: "asc",
        },
      ],
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Failed to fetch products:", error);

    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      category,
      price,
      smallPrice,
      largePrice,
      sizes,
      stock,
      description,
      image,
      colors,
    } = body;

    if (!name || !category || !description) {
      return NextResponse.json(
        {
          error: "Name, category, and description are required",
        },
        { status: 400 }
      );
    }

    const categoryName =
      typeof category === "string" ? category : category.name;

    const categorySlug = categoryName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const existingCategory = await prisma.category.findUnique({
      where: {
        slug: categorySlug,
      },
    });

    const productCategory =
      existingCategory ??
      (await prisma.category.create({
        data: {
          name: categoryName,
          slug: categorySlug,
        },
      }));

    const product = await prisma.product.create({
      data: {
        name,
        slug: createSlug(name),

        description,

        price: Number(price ?? 0),

        smallPrice:
          smallPrice !== undefined && smallPrice !== null
            ? Number(smallPrice)
            : null,

        largePrice:
          largePrice !== undefined && largePrice !== null
            ? Number(largePrice)
            : null,

        sizes: Array.isArray(sizes) ? sizes : [],

        image: image || "/placeholder-product.jpg",

        colors: Array.isArray(colors) ? colors : [],

        stock: Number(stock ?? 0),

        // New products are placed after the six main products.
        displayOrder: 9999,

        categoryId: productCategory.id,
      },
      include: {
        category: true,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Failed to create product:", error);

    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}