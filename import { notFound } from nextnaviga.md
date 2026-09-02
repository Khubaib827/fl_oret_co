import { notFound } from "next/navigation";

import ProductDetails from "@/components/products/ProductDetails";

import prisma from "@/lib/prisma";



interface ProductPageProps {

&#x20; params: Promise<{

&#x20;   id: string;

&#x20; }>;

}



export default async function ProductPage({ params }: ProductPageProps) {

&#x20; const { id } = await params;



&#x20; const product = await prisma.product.findUnique({

&#x20;   where: {

&#x20;     id,

&#x20;   },

&#x20;   include: {

&#x20;     category: true,

&#x20;   },

&#x20; });



&#x20; if (!product) {

&#x20;   notFound();

&#x20; }



&#x20; const formattedProduct = {

&#x20;   ...product,

&#x20;   createdAt: product.createdAt.toISOString(),

&#x20;   updatedAt: product.updatedAt.toISOString(),

&#x20; };



&#x20; return <ProductDetails product={formattedProduct} />;

}

