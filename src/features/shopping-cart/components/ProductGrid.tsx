import { PRODUCTS } from "../constants";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  query: string;
}

export function ProductGrid({ query }: Readonly<ProductGridProps>) {
  const filtered = query.trim()
    ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    : PRODUCTS;

  return (
    <>
      {filtered.length === 0 ? (
        <div className="col-span-full flex flex-col items-center justify-center py-24 text-gray-400 gap-3">
          <span className="text-5xl">🔍</span>
          <p className="text-base">
            Produk &ldquo;<span className="font-semibold text-gray-600">{query}</span>&rdquo; tidak ditemukan
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}
