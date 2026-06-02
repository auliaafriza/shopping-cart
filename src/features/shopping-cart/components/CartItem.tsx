"use client";

import { useState } from "react";
import type { CartItem as CartItemType } from "../types";
import { useCart } from "../hooks/useCart";
import { PRODUCT_ICONS } from "../constants";
import { Dialog, DialogTitle, DialogDescription, DialogActions } from "@/components/ui/dialog";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: Readonly<CartItemProps>) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  function handleRemoveConfirmed() {
    removeFromCart(product.id);
    setIsConfirmOpen(false);
  }

  return (
    <>
      <div className="flex items-center py-4 border-b border-gray-100">
        <div className="w-14 h-14 bg-gray-100 rounded flex items-center justify-center text-2xl mr-4 shrink-0">
          {PRODUCT_ICONS[product.image] ?? "📦"}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-800 mb-1 truncate">{product.name}</p>
          <p className="text-sm font-bold text-red-400">NT$ {product.price.toLocaleString()}</p>
          <div className="flex items-center mt-2 gap-2">
            <button
              onClick={() => quantity === 1 ? setIsConfirmOpen(true) : updateQuantity(product.id, -1)}
              className="w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded flex items-center justify-center text-sm transition-colors"
            >
              −
            </button>
            <span className="font-bold text-sm w-4 text-center">{quantity}</span>
            <button
              onClick={() => updateQuantity(product.id, 1)}
              className="w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded flex items-center justify-center text-sm transition-colors"
            >
              +
            </button>
            <button
              onClick={() => setIsConfirmOpen(true)}
              className="ml-auto text-gray-400 hover:text-red-400 text-xs transition-colors"
            >
              移除
            </button>
          </div>
        </div>
      </div>

      <Dialog open={isConfirmOpen} onClose={() => setIsConfirmOpen(false)}>
        <DialogTitle>Hapus item?</DialogTitle>
        <DialogDescription>
          <span className="font-medium text-gray-700">{product.name}</span> akan dihapus dari keranjang.
          Tindakan ini tidak bisa dibatalkan.
        </DialogDescription>
        <DialogActions>
          <button
            onClick={() => setIsConfirmOpen(false)}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={handleRemoveConfirmed}
            className="px-4 py-2 text-sm bg-red-400 hover:bg-red-500 text-white rounded-lg font-medium transition-colors"
          >
            Ya, Hapus
          </button>
        </DialogActions>
      </Dialog>
    </>
  );
}
