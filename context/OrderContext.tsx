"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import toast from "react-hot-toast";

import { Order, OrderStatus } from "@/types/order";

import {
  getFromStorage,
  saveToStorage,
} from "@/lib/storage";

interface OrderContextType {
  orders: Order[];

  addOrder: (order: Order) => void;

  removeOrder: (id: string) => void;

  updateOrderStatus: (
    id: string,
    status: OrderStatus
  ) => void;

  getOrderById: (
    id: string
  ) => Order | undefined;

  clearOrders: () => void;
}

const OrderContext = createContext<
  OrderContextType | undefined
>(undefined);

export function OrderProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [orders, setOrders] = useState<Order[]>(
    []
  );

  useEffect(() => {
    const savedOrders =
      getFromStorage<Order[]>(
        "floret-orders",
        []
      );

    setOrders(savedOrders);
  }, []);

  useEffect(() => {
    saveToStorage(
      "floret-orders",
      orders
    );
  }, [orders]);

  const addOrder = (
    order: Order
  ) => {
    setOrders((previous) => [
      order,
      ...previous,
    ]);

    toast.success(
      "Order placed successfully!"
    );
  };

  const removeOrder = (
    id: string
  ) => {
    setOrders((previous) =>
      previous.filter(
        (order) => order.id !== id
      )
    );

    toast.success(
      "Order removed."
    );
  };

  const updateOrderStatus = (
    id: string,
    status: OrderStatus
  ) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id
          ? {
              ...order,
              status,
            }
          : order
      )
    );

    toast.success(
      "Order updated."
    );
  };

  const getOrderById = (
    id: string
  ) => {
    return orders.find(
      (order) => order.id === id
    );
  };

  const clearOrders = () => {
    setOrders([]);

    toast.success(
      "All orders cleared."
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        removeOrder,
        updateOrderStatus,
        getOrderById,
        clearOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrderContext() {
  const context = useContext(
    OrderContext
  );

  if (!context) {
    throw new Error(
      "useOrderContext must be used inside OrderProvider."
    );
  }

  return context;
}

export default OrderContext;