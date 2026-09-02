import type { Metadata } from "next";

import "./globals.css";

import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { OrderProvider } from "@/context/OrderContext";
import { CheckoutProvider } from "@/context/CheckoutContext";
import { SettingsProvider } from "@/context/SettingsContext";
import { ProductProvider } from "@/context/ProductContext";

import { Toaster } from "react-hot-toast";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Floret",
  description: "Discover beautiful products from Floret.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-white text-black antialiased">
        <AuthProvider>
          <SettingsProvider>
            <ProductProvider>
              <CartProvider>
                <WishlistProvider>
                  <OrderProvider>
                    <CheckoutProvider>
                      <Navbar />

                      <main className="min-h-screen">
                        {children}
                      </main>

                      <Footer />

                      <Toaster
                        position="top-right"
                        toastOptions={{
                          duration: 3000,
                        }}
                      />
                    </CheckoutProvider>
                  </OrderProvider>
                </WishlistProvider>
              </CartProvider>
            </ProductProvider>
          </SettingsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}