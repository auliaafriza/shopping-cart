"use client";

import type { Product } from "../types";
import { useCart } from "../hooks/useCart";
import { PRODUCT_ICONS } from "../constants";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: Readonly<ProductCardProps>) {
  const { addToCart } = useCart();

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm hover:-translate-y-0.5 transition-transform">
      <div className="w-full h-48 bg-gray-100 rounded mb-3 flex items-center justify-center text-5xl">
        {PRODUCT_ICONS[product.image] ?? "📦"}
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-2">{product.name}</h3>
      <p className="text-xl font-bold text-red-400 mb-4">NT$ {product.price.toLocaleString()}</p>
      <button
        onClick={() => addToCart(product)}
        className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded transition-colors text-sm font-medium"
      >
        加入購物車
      </button>
    </div>
  );
}
