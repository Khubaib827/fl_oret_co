"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

export interface WishlistItem {
  id: number;
  name: string;
  price: number;
  image: string;
  description?: string;
  category?: string;
}

interface WishlistContextType {
  wishlist: WishlistItem[];

  addToWishlist: (
    item: WishlistItem
  ) => void;

  removeFromWishlist: (
    id: number
  ) => void;

  toggleWishlist: (
    item: WishlistItem
  ) => void;

  isInWishlist: (
    id: number
  ) => boolean;

  clearWishlist: () => void;

  wishlistCount: number;
}

const WishlistContext = createContext<
  WishlistContextType | undefined
>(undefined);

export function WishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [wishlist, setWishlist] = useState<
    WishlistItem[]
  >([]);

  /*
   * Load wishlist from localStorage
   */
  useEffect(() => {
    try {
      const savedWishlist =
        localStorage.getItem(
          "floret_wishlist"
        );

      if (savedWishlist) {
        setWishlist(
          JSON.parse(savedWishlist)
        );
      }
    } catch (error) {
      console.error(
        "Failed to load wishlist:",
        error
      );
    }
  }, []);

  /*
   * Save wishlist to localStorage
   */
  useEffect(() => {
    try {
      localStorage.setItem(
        "floret_wishlist",
        JSON.stringify(wishlist)
      );
    } catch (error) {
      console.error(
        "Failed to save wishlist:",
        error
      );
    }
  }, [wishlist]);

  /*
   * Add product to wishlist
   */
  const addToWishlist = (
    item: WishlistItem
  ) => {
    setWishlist((currentWishlist) => {
      const alreadyExists =
        currentWishlist.some(
          (wishlistItem) =>
            wishlistItem.id === item.id
        );

      if (alreadyExists) {
        return currentWishlist;
      }

      return [
        ...currentWishlist,
        item,
      ];
    });
  };

  /*
   * Remove product from wishlist
   */
  const removeFromWishlist = (
    id: number
  ) => {
    setWishlist((currentWishlist) =>
      currentWishlist.filter(
        (item) => item.id !== id
      )
    );
  };

  /*
   * Add/remove wishlist item
   */
  const toggleWishlist = (
    item: WishlistItem
  ) => {
    setWishlist((currentWishlist) => {
      const exists =
        currentWishlist.some(
          (wishlistItem) =>
            wishlistItem.id === item.id
        );

      if (exists) {
        return currentWishlist.filter(
          (wishlistItem) =>
            wishlistItem.id !== item.id
        );
      }

      return [
        ...currentWishlist,
        item,
      ];
    });
  };

  /*
   * Check whether product is in wishlist
   */
  const isInWishlist = (
    id: number
  ) => {
    return wishlist.some(
      (item) => item.id === id
    );
  };

  /*
   * Clear wishlist
   */
  const clearWishlist = () => {
    setWishlist([]);
  };

  /*
   * Wishlist item count
   */
  const wishlistCount =
    wishlist.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        wishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistContext;

/*
 * Custom Wishlist Context Hook
 */
export function useWishlistContext() {
  const context =
    useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlistContext must be used inside WishlistProvider"
    );
  }

  return context;
}