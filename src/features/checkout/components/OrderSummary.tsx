"use client";

import { useCart } from "@/features/shopping-cart/hooks/useCart";
import { PRODUCT_ICONS } from "@/features/shopping-cart/constants";

export function OrderSummary() {
  const { cart, totalItems, totalPrice } = useCart();

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-lg font-bold text-gray-800 mb-4">Ringkasan Pesanan</h2>

      <div className="divide-y divide-gray-100">
        {cart.map((item) => (
          <div key={item.product.id} className="flex items-center gap-3 py-3">
            <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-xl shrink-0">
              {PRODUCT_ICONS[item.product.image] ?? "📦"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-800 truncate">{item.product.name}</p>
              <p className="text-xs text-gray-400">
                NT$ {item.product.price.toLocaleString()} × {item.quantity}
              </p>
            </div>
            <p className="text-sm font-bold text-gray-800 shrink-0">
              NT$ {(item.product.price * item.quantity).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t-2 border-gray-200 space-y-2">
        <div className="flex justify-between text-sm text-gray-500">
          <span>Jumlah barang</span>
          <span>{totalItems} item</span>
        </div>
        <div className="flex justify-between text-sm text-gray-500">
          <span>Ongkos kirim</span>
          <span className="text-green-500 font-medium">Gratis</span>
        </div>
        <div className="flex justify-between text-base font-bold text-gray-800 pt-2 border-t border-gray-100">
          <span>Total</span>
          <span className="text-red-400">NT$ {totalPrice.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
