import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../types/Product";
import { fetchProducts } from "../services/api";

const ProductDetailPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [debouncedFilters, setDebouncedFilters] = useState({
    search,
    category,
    minPrice,
    maxPrice,
  });

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedFilters({ search, category, minPrice, maxPrice });
    }, 400);

    return () => clearTimeout(handler);
  }, [search, category, minPrice, maxPrice]);

  useEffect(() => {
    fetchProducts(debouncedFilters).then(setProducts).catch(console.error);
  }, [debouncedFilters]);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Products</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 md:gap-4 mb-6 items-end">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 flex-grow min-w-[150px]"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 min-w-[150px]"
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
        </select>

        <input
          type="number"
          value={minPrice}
          placeholder="Min"
          className="border px-3 py-2 w-24"
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          type="number"
          value={maxPrice}
          placeholder="Max"
          className="border px-3 py-2 w-24"
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      {/* Grid */}
      {/* <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-4 
          xl:grid-cols-5
          gap-4 
          md:gap-6"
      > */}
        <div className="bg-white dark:bg-gray-800 flex justify-center items-center w-screen h-screen p-5">
  <div className="border shadow-teal-300 shadow-md max-w-2xl p-6 rounded-lg dark:bg-gray-700 dark:text-gray-300">
    
        {products.length === 0 ? (
          <p className="col-span-full text-center py-8">No products found.</p>
        ) : (
          products.map((p) => (
            <Link
              key={p.id}
              to={`/products/${p.id}`}
              className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white block"
            >
              <div className="w-full h-40 md:h-48 bg-gray-100 flex items-center justify-center">
                <img src={p.imageUrl} className="w-full h-full object-contain p-2" />
              </div>

              <div className="p-3 md:p-4">
                <h2 className="text-sm md:text-base font-semibold mb-1 truncate">{p.name}</h2>
                <p className="text-green-600 font-bold text-sm md:text-base">${p.price.toFixed(2)}</p>
                <p className="text-xs md:text-sm text-gray-600 truncate mt-1">{p.description}</p>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
    </div>
  );
};

export default ProductDetailPage;
