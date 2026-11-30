import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import productData from "../data/productData.json";
import ProductCard from "../components/ProductCard";

const categories = ["all", ...new Set(productData.map((p) => p.category))];

export default function Products() {
  // Search term URL me rehta hai: /products?q=rose
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const [category, setCategory] = useState("all");

  const setQuery = (value) => {
    if (value) setParams({ q: value }, { replace: true });
    else setParams({}, { replace: true });
  };

  const term = query.trim().toLowerCase();

  const filtered = productData.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(term);
    const matchesCategory = category === "all" || p.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="flex flex-col sm:flex-row gap-2 mb-5">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="flex-1 border rounded p-2 bg-white"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded p-2 bg-white capitalize"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {term && (
        <p className="text-sm text-gray-500 mb-4">
          {filtered.length} result{filtered.length !== 1 && "s"} for “{query.trim()}”
        </p>
      )}

      {filtered.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6 mb-12">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}