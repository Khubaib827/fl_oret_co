"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import toast from "react-hot-toast";

import { CartItem } from "@/types/product";

interface CartContextType {
  items: CartItem[];

  // Compatibility aliases used by existing pages/components
  cart: CartItem[];
  totalItems: number;
  totalPrice: number;

  addToCart: (
    product: Omit<CartItem, "quantity">,
    quantity?: number
  ) => void;

  removeFromCart: (id: string) => void;

  updateQuantity: (
    id: string,
    quantity: number
  ) => void;

  clearCart: () => void;

  getCartTotal: () => number;
  getCartCount: () => number;
}

const CartContext = createContext<
  CartContextType | undefined
>(undefined);

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  /*
   * Load cart from localStorage.
   */
  useEffect(() => {
    try {
      const savedCart =
        localStorage.getItem("floret-cart");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          setItems(parsedCart);
        }
      }
    } catch (error) {
      console.error(
        "Failed to load cart:",
        error
      );
    } finally {
      setHydrated(true);
    }
  }, []);

  /*
   * Save cart after hydration.
   */
  useEffect(() => {
    if (!hydrated) {
      return;
    }

    try {
      localStorage.setItem(
        "floret-cart",
        JSON.stringify(items)
      );
    } catch (error) {
      console.error(
        "Failed to save cart:",
        error
      );
    }
  }, [items, hydrated]);

  /*
   * Add product to cart.
   *
   * A cart item is considered the same only when:
   * - Product ID matches
   * - Selected color matches
   * - Selected size matches
   *
   * This means:
   *
   * Bow & Bead / Black / Small
   *
   * and
   *
   * Bow & Bead / Black / Large
   *
   * remain separate cart items.
   */
  const addToCart = (
    product: Omit<CartItem, "quantity">,
    quantity = 1
  ) => {
    setItems((currentItems) => {
      const existingItem =
        currentItems.find(
          (item) =>
            item.id === product.id &&
            item.selectedColor ===
              product.selectedColor &&
            item.selectedSize ===
              product.selectedSize
        );

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id &&
          item.selectedColor ===
            product.selectedColor &&
          item.selectedSize ===
            product.selectedSize
            ? {
                ...item,
                quantity:
                  item.quantity + quantity,
                price: product.price,
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity,
        },
      ];
    });

    toast.success(
      "Product added to cart."
    );
  };

  /*
   * Remove all variants of a product by ID.
   *
   * Example:
   * Removing Bow & Bead removes both Small
   * and Large variants.
   */
  const removeFromCart = (id: string) => {
    setItems((currentItems) =>
      currentItems.filter(
        (item) => item.id !== id
      )
    );

    toast.success(
      "Product removed from cart."
    );
  };

  /*
   * Update quantity.
   *
   * The current API uses product ID, so all
   * variants with that product ID are updated
   * together if an existing cart page calls it
   * this way.
   */
  const updateQuantity = (
    id: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity,
            }
          : item
      )
    );
  };

  /*
   * Empty cart.
   */
  const clearCart = () => {
    setItems([]);

    toast.success("Cart cleared.");
  };

  /*
   * Total price.
   *
   * The price stored on each cart item is the
   * price of its selected size.
   */
  const totalPrice = useMemo(() => {
    return items.reduce(
      (total, item) =>
        total +
        item.price * item.quantity,
      0
    );
  }, [items]);

  /*
   * Total number of products.
   */
  const totalItems = useMemo(() => {
    return items.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );
  }, [items]);

  /*
   * Backwards-compatible functions.
   */
  const getCartTotal = () => totalPrice;

  const getCartCount = () => totalItems;

  return (
    <CartContext.Provider
      value={{
        items,

        // Compatibility aliases
        cart: items,
        totalItems,
        totalPrice,

        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context =
    useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCartContext must be used inside CartProvider."
    );
  }

  return context;
}

export default CartContext;