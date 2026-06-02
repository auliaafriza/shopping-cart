import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Toaster } from "sonner";
import { CartProvider } from "@/features/shopping-cart/providers/CartProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "精品商店",
  description: "Shopping cart built with Next.js",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-TW">
      <body className="bg-gray-100 font-sans">
        <CartProvider>
          {children}
          <Toaster position="top-right" />
        </CartProvider>
      </body>
    </html>
  );
}
