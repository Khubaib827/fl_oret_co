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
  price: number;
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
  price: number;
  image: string;

  categoryId: string;
  category: ProductCategory;

  colors: string[];

  stock: number;
  rating: number;

  quantity: number;
  selectedColor: string;
}