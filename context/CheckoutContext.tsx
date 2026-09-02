"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import toast from "react-hot-toast";

import {
  CheckoutState,
  ShippingAddress,
} from "@/types/checkout";

import {
  getFromStorage,
  saveToStorage,
} from "@/lib/storage";

interface CheckoutContextType {
  checkout: CheckoutState;

  saveShippingAddress: (
    address: ShippingAddress
  ) => void;

  setPaymentMethod: (
    method: string
  ) => void;

  updateTotals: (
    subtotal: number,
    shipping: number,
    tax: number
  ) => void;

  clearCheckout: () => void;
}

const defaultCheckout: CheckoutState = {
  shippingAddress: null,
  paymentMethod: "Cash on Delivery",
  shippingCost: 0,
  tax: 0,
  subtotal: 0,
  total: 0,
};

const CheckoutContext = createContext<
  CheckoutContextType | undefined
>(undefined);

export function CheckoutProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [checkout, setCheckout] =
    useState<CheckoutState>(defaultCheckout);

  useEffect(() => {
    const savedCheckout =
      getFromStorage<CheckoutState>(
        "floret-checkout",
        defaultCheckout
      );

    setCheckout(savedCheckout);
  }, []);

  useEffect(() => {
    saveToStorage(
      "floret-checkout",
      checkout
    );
  }, [checkout]);

  const saveShippingAddress = (
    address: ShippingAddress
  ) => {
    setCheckout((previous) => ({
      ...previous,
      shippingAddress: address,
    }));

    toast.success(
      "Shipping address saved"
    );
  };

  const setPaymentMethod = (
    method: string
  ) => {
    setCheckout((previous) => ({
      ...previous,
      paymentMethod: method,
    }));

    toast.success(
      "Payment method updated"
    );
  };

  const updateTotals = (
    subtotal: number,
    shipping: number,
    tax: number
  ) => {
    setCheckout((previous) => ({
      ...previous,
      subtotal,
      shippingCost: shipping,
      tax,
      total: subtotal + shipping + tax,
    }));
  };

  const clearCheckout = () => {
    setCheckout(defaultCheckout);

    toast.success(
      "Checkout cleared"
    );
  };

  return (
    <CheckoutContext.Provider
      value={{
        checkout,
        saveShippingAddress,
        setPaymentMethod,
        updateTotals,
        clearCheckout,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckoutContext() {
  const context =
    useContext(CheckoutContext);

  if (!context) {
    throw new Error(
      "useCheckoutContext must be used inside CheckoutProvider"
    );
  }

  return context;
}

export default CheckoutContext;