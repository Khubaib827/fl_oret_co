"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  ShoppingCart,
  Heart,
  User,
  Package,
  LogOut,
} from "lucide-react";

import useAuth from "@/hooks/useAuth";
import useCart from "@/hooks/useCart";
import useWishlist from "@/hooks/useWishlist";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistCount = wishlist.length;

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e7eb] bg-[#f8f5f2]/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="font-serif text-2xl font-bold tracking-[0.12em] text-[#123524] transition hover:text-[#c7a66b] sm:text-3xl"
        >
          FL_ORET.CO
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          <Link
            href="/"
            className="font-medium text-[#1b1b1b] transition hover:text-[#123524]"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="font-medium text-[#1b1b1b] transition hover:text-[#123524]"
          >
            Products
          </Link>

          <Link
            href="/customize"
            className="font-medium text-[#1b1b1b] transition hover:text-[#123524]"
          >
            Customize
          </Link>

          <Link
            href="/about"
            className="font-medium text-[#1b1b1b] transition hover:text-[#123524]"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="font-medium text-[#1b1b1b] transition hover:text-[#123524]"
          >
            Contact
          </Link>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative text-[#123524] transition hover:text-[#c7a66b]"
          >
            <Heart size={21} strokeWidth={1.8} />

            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c7a66b] px-1 text-[11px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative text-[#123524] transition hover:text-[#c7a66b]"
          >
            <ShoppingCart size={21} strokeWidth={1.8} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#123524] px-1 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {!user ? (
            <>
              <Link
                href="/login"
                className="rounded-full border border-[#123524] px-5 py-2 text-sm font-semibold text-[#123524] transition hover:bg-[#123524] hover:text-white"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-full bg-[#123524] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1d5138]"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="hidden font-medium text-[#123524] xl:block">
                Hi, {user.name}
              </span>

              <Link
                href="/profile"
                className="flex items-center gap-2 text-sm font-medium text-[#1b1b1b] transition hover:text-[#123524]"
              >
                <User size={18} />
                Profile
              </Link>

              <Link
                href="/orders"
                className="flex items-center gap-2 text-sm font-medium text-[#1b1b1b] transition hover:text-[#123524]"
              >
                <Package size={18} />
                Orders
              </Link>

              <button
                type="button"
                onClick={logout}
                className="flex items-center gap-2 rounded-full bg-[#123524] px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded-lg p-2 text-[#123524] transition hover:bg-[#ebe6df] lg:hidden"
        >
          {open ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-[#e5e7eb] bg-[#f8f5f2] lg:hidden">
          <nav className="mx-auto max-w-7xl space-y-1 px-5 py-5">

            <Link
              href="/"
              onClick={closeMenu}
              className="block rounded-lg px-4 py-3 font-medium text-[#1b1b1b] transition hover:bg-[#ebe6df] hover:text-[#123524]"
            >
              Home
            </Link>

            <Link
              href="/products"
              onClick={closeMenu}
              className="block rounded-lg px-4 py-3 font-medium text-[#1b1b1b] transition hover:bg-[#ebe6df] hover:text-[#123524]"
            >
              Products
            </Link>

            <Link
              href="/customize"
              onClick={closeMenu}
              className="block rounded-lg px-4 py-3 font-medium text-[#1b1b1b] transition hover:bg-[#ebe6df] hover:text-[#123524]"
            >
              Customize
            </Link>

            <Link
              href="/about"
              onClick={closeMenu}
              className="block rounded-lg px-4 py-3 font-medium text-[#1b1b1b] transition hover:bg-[#ebe6df] hover:text-[#123524]"
            >
              About
            </Link>

            <Link
              href="/contact"
              onClick={closeMenu}
              className="block rounded-lg px-4 py-3 font-medium text-[#1b1b1b] transition hover:bg-[#ebe6df] hover:text-[#123524]"
            >
              Contact
            </Link>

            <div className="my-3 border-t border-[#e5e7eb]" />

            <Link
              href="/wishlist"
              onClick={closeMenu}
              className="flex items-center justify-between rounded-lg px-4 py-3 font-medium text-[#1b1b1b] transition hover:bg-[#ebe6df] hover:text-[#123524]"
            >
              <span className="flex items-center gap-3">
                <Heart size={19} />
                Wishlist
              </span>

              {wishlistCount > 0 && (
                <span className="rounded-full bg-[#c7a66b] px-2 py-0.5 text-xs font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              onClick={closeMenu}
              className="flex items-center justify-between rounded-lg px-4 py-3 font-medium text-[#1b1b1b] transition hover:bg-[#ebe6df] hover:text-[#123524]"
            >
              <span className="flex items-center gap-3">
                <ShoppingCart size={19} />
                Cart
              </span>

              {cartCount > 0 && (
                <span className="rounded-full bg-[#123524] px-2 py-0.5 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {!user ? (
              <div className="grid gap-3 pt-3 sm:grid-cols-2">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="rounded-full border border-[#123524] px-4 py-3 text-center font-semibold text-[#123524] transition hover:bg-[#123524] hover:text-white"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={closeMenu}
                  className="rounded-full bg-[#123524] px-4 py-3 text-center font-semibold text-white transition hover:bg-[#1d5138]"
                >
                  Register
                </Link>
              </div>
            ) : (
              <div className="space-y-2 pt-3">
                <div className="rounded-lg bg-[#ebe6df] px-4 py-3 font-semibold text-[#123524]">
                  Hi, {user.name}
                </div>

                <Link
                  href="/profile"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition hover:bg-[#ebe6df]"
                >
                  <User size={19} />
                  Profile
                </Link>

                <Link
                  href="/orders"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition hover:bg-[#ebe6df]"
                >
                  <Package size={19} />
                  Orders
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                  className="flex w-full items-center gap-3 rounded-lg bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                  <LogOut size={19} />
                  Logout
                </button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}