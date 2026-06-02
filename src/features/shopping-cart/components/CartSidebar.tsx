"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../hooks/useCart";
import { CartItem } from "./CartItem";
import { cn } from "@/lib/utils";

export function CartSidebar() {
  const { cart, totalPrice, isCartOpen, toggleCart } = useCart();
  const router = useRouter();
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (isCartOpen && sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        toggleCart();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isCartOpen, toggleCart]);

  function handleCheckout() {
    toggleCart();
    router.push("/checkout");
  }

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/30 z-40 transition-opacity" />
      )}

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={cn(
          "fixed top-0 right-0 w-96 h-full bg-white shadow-xl z-50 flex flex-col transition-transform duration-300",
          isCartOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg font-bold">購物車</h2>
          <button
            onClick={toggleCart}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none transition-colors"
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5">
          {cart.length === 0 ? (
            <p className="text-center text-gray-400 mt-16">購物車是空的</p>
          ) : (
            cart.map((item) => <CartItem key={item.product.id} item={item} />)
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t-2 border-gray-200">
          <p className="text-center text-2xl font-bold text-gray-800 mb-4">
            總計: NT$ {totalPrice.toLocaleString()}
          </p>
          <button
            onClick={handleCheckout}
            className="w-full bg-red-400 hover:bg-red-500 text-white py-4 rounded font-bold text-base transition-colors"
          >
            結帳
          </button>
        </div>
      </div>
    </>
  );
}
