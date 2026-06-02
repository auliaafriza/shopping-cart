"use client";

import { useCart } from "../hooks/useCart";

export function Header() {
  const { totalItems, toggleCart } = useCart();

  return (
    <header className="bg-gray-800 text-white px-6 py-5 mb-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold">精品商店</h1>
        <button
          onClick={toggleCart}
          className="relative bg-red-400 hover:bg-red-500 transition-colors px-4 py-2 rounded-md flex items-center gap-2 cursor-pointer"
        >
          <span>🛒</span>
          <span>購物車</span>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-white text-red-400 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
