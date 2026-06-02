"use client";

import Link from "next/link";
import type { OrderConfirmation } from "../types";

const PAYMENT_LABEL: Record<string, string> = {
  credit_card: "Kartu Kredit / Debit",
  bank_transfer: "Transfer Bank",
  cod: "Bayar di Tempat (COD)",
};

interface OrderSuccessProps {
  order: OrderConfirmation;
}

export function OrderSuccess({ order }: Readonly<OrderSuccessProps>) {
  return (
    <div className="max-w-lg mx-auto text-center py-16 px-4">
      <div className="text-7xl mb-6">✅</div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Pesanan Berhasil!</h1>
      <p className="text-gray-500 mb-8">
        Terima kasih <span className="font-semibold text-gray-700">{order.form.name}</span>. Pesanan kamu sedang kami proses.
      </p>

      <div className="bg-white rounded-xl border border-gray-200 p-6 text-left space-y-3 mb-8">
        <Detail label="ID Pesanan" value={`#${order.orderId}`} mono />
        <Detail label="Email Konfirmasi" value={order.form.email} />
        <Detail label="Nomor Telepon" value={order.form.phone} />
        <Detail label="Alamat Pengiriman" value={order.form.address} />
        <Detail label="Metode Pembayaran" value={PAYMENT_LABEL[order.form.paymentMethod]} />
        <div className="pt-3 mt-3 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm text-gray-500">Total Pembayaran</span>
          <span className="text-lg font-bold text-red-400">
            NT$ {order.totalPrice.toLocaleString()}
          </span>
        </div>
      </div>

      <Link
        href="/"
        className="inline-block bg-red-400 hover:bg-red-500 text-white px-8 py-3 rounded-xl font-bold transition-colors"
      >
        Kembali Belanja
      </Link>
    </div>
  );
}

function Detail({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-sm text-gray-400 shrink-0">{label}</span>
      <span className={`text-sm text-gray-700 text-right ${mono ? "font-mono font-bold" : ""}`}>
        {value}
      </span>
    </div>
  );
}
