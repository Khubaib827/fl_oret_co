"use client";

import { useProductContext } from "@/context/ProductContext";

export default function useProducts() {
  return useProductContext();
}