export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;

  // Default / starting price
  price: number;

  // Size-based prices
  smallPrice?: number | null;
  largePrice?: number | null;

  // Available sizes
  sizes?: string[];

  image: string;
  categoryId: string;
  category: ProductCategory;

  colors: string[];
  stock: number;
  rating: number;

  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  id: string;
  name: string;
  slug: string;
  description: string;

  // Price of the selected variant
  price: number;

  // Original product prices
  smallPrice?: number | null;
  largePrice?: number | null;

  // Available sizes
  sizes?: string[];

  image: string;
  categoryId: string;
  category: ProductCategory;

  colors: string[];
  stock: number;
  rating: number;

  quantity: number;

  // Selected product options
  selectedColor: string;
  selectedSize?: string;
}