"use client";

import { useState } from "react";
import type { CheckoutFormState, PaymentMethod } from "../types";
import { cn } from "@/lib/utils";

interface CheckoutFormProps {
  onSubmit: (values: CheckoutFormState) => void;
  isSubmitting: boolean;
}

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string; icon: string }[] = [
  { value: "credit_card", label: "Kartu Kredit / Debit", icon: "💳" },
  { value: "bank_transfer", label: "Transfer Bank", icon: "🏦" },
  { value: "cod", label: "Bayar di Tempat (COD)", icon: "💵" },
];

const INITIAL_STATE: CheckoutFormState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  paymentMethod: "credit_card",
};

export function CheckoutForm({ onSubmit, isSubmitting }: Readonly<CheckoutFormProps>) {
  const [form, setForm] = useState<CheckoutFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormState, string>>>({});

  function validate(): boolean {
    const newErrors: typeof errors = {};
    if (!form.name.trim()) newErrors.name = "Nama wajib diisi";
    if (!form.email.trim()) newErrors.email = "Email wajib diisi";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Format email tidak valid";
    if (!form.phone.trim()) newErrors.phone = "Nomor telepon wajib diisi";
    if (!form.address.trim()) newErrors.address = "Alamat wajib diisi";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(field: keyof CheckoutFormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Shipping Info */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Informasi Pengiriman</h2>
        <div className="space-y-4">
          <Field label="Nama Lengkap" error={errors.name}>
            <input
              type="text"
              placeholder="Masukkan nama lengkap"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className={inputClass(!!errors.name)}
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Email" error={errors.email}>
              <input
                type="email"
                placeholder="email@contoh.com"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className={inputClass(!!errors.email)}
              />
            </Field>
            <Field label="Nomor Telepon" error={errors.phone}>
              <input
                type="tel"
                placeholder="+62 8xx xxxx xxxx"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className={inputClass(!!errors.phone)}
              />
            </Field>
          </div>

          <Field label="Alamat Pengiriman" error={errors.address}>
            <textarea
              rows={3}
              placeholder="Jalan, nomor rumah, kota, kode pos"
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className={cn(inputClass(!!errors.address), "resize-none")}
            />
          </Field>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Metode Pembayaran</h2>
        <div className="space-y-3">
          {PAYMENT_OPTIONS.map((option) => (
            <label
              key={option.value}
              className={cn(
                "flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors",
                form.paymentMethod === option.value
                  ? "border-red-400 bg-red-50"
                  : "border-gray-200 hover:border-gray-300"
              )}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={option.value}
                checked={form.paymentMethod === option.value}
                onChange={() => handleChange("paymentMethod", option.value)}
                className="accent-red-400"
              />
              <span className="text-xl">{option.icon}</span>
              <span className="text-sm font-medium text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-red-400 hover:bg-red-500 disabled:bg-gray-300 text-white py-4 rounded-xl font-bold text-base transition-colors flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Memproses...
          </>
        ) : (
          "Konfirmasi Pesanan"
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full border rounded-lg px-3 py-2 text-sm outline-none transition-colors",
    hasError
      ? "border-red-400 focus:ring-1 focus:ring-red-400"
      : "border-gray-300 focus:border-red-400 focus:ring-1 focus:ring-red-400"
  );
}
