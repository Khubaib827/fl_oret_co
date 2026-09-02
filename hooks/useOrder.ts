"use client";

import { useOrderContext } from "@/context/OrderContext";

export default function useOrder() {
  return useOrderContext();
}