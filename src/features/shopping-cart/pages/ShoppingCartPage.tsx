"use client";

import { useState } from "react";
import { Header } from "../components/Header";
import { SearchBar } from "../components/SearchBar";
import { ProductGrid } from "../components/ProductGrid";
import { CartSidebar } from "../components/CartSidebar";

export function ShoppingCartPage() {
  const [query, setQuery] = useState("");

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 pb-10">
        <SearchBar value={query} onChange={setQuery} />
        <ProductGrid query={query} />
      </main>
      <CartSidebar />
    </>
  );
}
