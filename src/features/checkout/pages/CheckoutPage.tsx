"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/features/shopping-cart/hooks/useCart";
import { CheckoutForm } from "../components/CheckoutForm";
import { OrderSummary } from "../components/OrderSummary";
import { OrderSuccess } from "../components/OrderSuccess";
import type { CheckoutFormState, OrderConfirmation } from "../types";

function generateOrderId() {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}

export function CheckoutPage() {
  const { cart, totalPrice, totalItems } = useCart();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [order, setOrder] = useState<OrderConfirmation | null>(null);

  // Redirect if cart is empty and not already on success
  if (cart.length === 0 && !order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-gray-500">
        <span className="text-6xl">🛒</span>
        <p className="text-lg font-medium">Keranjang kamu kosong</p>
        <Link
          href="/"
          className="bg-red-400 hover:bg-red-500 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Lihat Produk
        </Link>
      </div>
    );
  }

  if (order) {
    return (
      <main className="min-h-screen bg-gray-100 py-10">
        <OrderSuccess order={order} />
      </main>
    );
  }

  async function handleSubmit(values: CheckoutFormState) {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setOrder({
      orderId: generateOrderId(),
      form: values,
      totalPrice,
      totalItems,
    });
    setIsSubmitting(false);
  }

  return (
    <main className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gray-800 text-white px-6 py-5 mb-8">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button onClick={() => router.back()} className="text-gray-300 hover:text-white transition-colors text-sm">
            ← Kembali
          </button>
          <h1 className="text-xl font-bold">Checkout</h1>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Form — takes 2 cols */}
          <div className="lg:col-span-2">
            <CheckoutForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
          </div>

          {/* Order summary — sticky */}
          <div className="lg:sticky lg:top-6">
            <OrderSummary />
          </div>
        </div>
      </div>
    </main>
  );
}
