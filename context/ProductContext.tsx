"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";

import { Product } from "@/types/product";

interface NewProduct {
  name: string;
  category: string;

  price: number;

  smallPrice?: number | null;
  largePrice?: number | null;

  sizes?: string[];
  colors?: string[];

  stock: number;

  description: string;

  image?: string;
}

interface ProductContextType {
  products: Product[];

  addProduct: (
    product: NewProduct
  ) => Promise<void>;

  updateProduct: (
    id: string,
    updates: Partial<Product>
  ) => Promise<void>;

  removeProduct: (
    id: string
  ) => Promise<void>;

  getProductById: (
    id: string
  ) => Product | undefined;

  clearProducts: () => void;

  loading: boolean;
}

const ProductContext = createContext<
  ProductContextType | undefined
>(undefined);

export function ProductProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [products, setProducts] =
    useState<Product[]>([]);

  const [loading, setLoading] =
    useState(true);

  const loadProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/products",
        {
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch products"
        );
      }

      const data: Product[] =
        await response.json();

      setProducts(data);
    } catch (error) {
      console.error(
        "Failed to load products:",
        error
      );

      toast.error(
        "Failed to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = async (
    product: NewProduct
  ) => {
    try {
      const response = await fetch(
        "/api/products",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(product),
        }
      );

      if (!response.ok) {
        const errorData =
          await response
            .json()
            .catch(() => null);

        throw new Error(
          errorData?.error ||
            "Failed to create product"
        );
      }

      const newProduct: Product =
        await response.json();

      setProducts((currentProducts) => [
        newProduct,
        ...currentProducts,
      ]);

      toast.success(
        "Product added successfully."
      );
    } catch (error) {
      console.error(
        "Failed to add product:",
        error
      );

      toast.error(
        "Failed to add product."
      );

      throw error;
    }
  };

  const updateProduct = async (
    id: string,
    updates: Partial<Product>
  ) => {
    try {
      const response = await fetch(
        `/api/products/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(updates),
        }
      );

      if (!response.ok) {
        const errorData =
          await response
            .json()
            .catch(() => null);

        throw new Error(
          errorData?.error ||
            "Failed to update product"
        );
      }

      const updatedProduct: Product =
        await response.json();

      setProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.id === id
            ? updatedProduct
            : product
        )
      );

      toast.success(
        "Product updated successfully."
      );
    } catch (error) {
      console.error(
        "Failed to update product:",
        error
      );

      toast.error(
        "Failed to update product."
      );

      throw error;
    }
  };

  const removeProduct = async (
    id: string
  ) => {
    try {
      const response = await fetch(
        `/api/products/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const errorData =
          await response
            .json()
            .catch(() => null);

        throw new Error(
          errorData?.error ||
            "Failed to delete product"
        );
      }

      setProducts((currentProducts) =>
        currentProducts.filter(
          (product) =>
            product.id !== id
        )
      );

      toast.success(
        "Product deleted successfully."
      );
    } catch (error) {
      console.error(
        "Failed to delete product:",
        error
      );

      toast.error(
        "Failed to delete product."
      );

      throw error;
    }
  };

  const getProductById = (
    id: string
  ) => {
    return products.find(
      (product) =>
        product.id === id
    );
  };

  const clearProducts = () => {
    setProducts([]);

    toast.success(
      "Products cleared from the current view."
    );
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        removeProduct,
        getProductById,
        clearProducts,
        loading,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProductContext() {
  const context =
    useContext(ProductContext);

  if (!context) {
    throw new Error(
      "useProductContext must be used inside ProductProvider."
    );
  }

  return context;
}

export default ProductContext;