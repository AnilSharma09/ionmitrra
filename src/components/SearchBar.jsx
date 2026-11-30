import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import productData from "../data/productData.json";
import { slugify } from "../utils/slug";
import { getDiscount } from "../utils/discount";


const MAX_RESULTS = 5;

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const term = query.trim().toLowerCase();

  
  const results = useMemo(() => {
    if (!term) return [];
    return productData.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
  }, [term]);

  // Page badalne par dropdown band + input saaf
  useEffect(() => {
    setOpen(false);
    setQuery("");
  }, [pathname]);

  // Bahar click ya Esc par band
  useEffect(() => {
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Enter -> poori search results /products?q=... par
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!term) return;
    setOpen(false);
    navigate(`/products?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div ref={wrapRef} className="relative w-full">
      <form onSubmit={handleSubmit} role="search">
        <i className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 bi bi-search pointer-events-none"></i>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search for products"
          aria-label="Search products"
          className="w-full bg-[#f8fafc] pl-11 pr-10 py-2.5 rounded-full text-sm outline-none border border-gray-200 focus:border-green-600 focus:bg-white transition-colors shadow-sm"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <i className="bi bi-x-lg text-sm"></i>
          </button>
        )}
      </form>

      {/* Results dropdown */}
      {open && term && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {results.length === 0 ? (
            <p className="px-4 py-5 text-sm text-gray-500 text-center">
              No products found for “{query.trim()}”
            </p>
          ) : (
            <>
              <ul className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                {results.slice(0, MAX_RESULTS).map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/product/${slugify(p.name)}`}
                      className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50"
                    >
                      <img
                        src={p.image}
                        alt={p.title || p.name}
                        className="w-12 h-12 rounded-lg object-cover bg-gray-100 flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {p.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{p.category}</p>
                      </div>
                      <span className="text-sm font-bold text-green-700">
                        {getDiscount(p.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              {results.length > MAX_RESULTS && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full px-4 py-3 text-sm font-semibold text-green-700 bg-gray-50 hover:bg-green-50"
                >
                  View all {results.length} results
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}