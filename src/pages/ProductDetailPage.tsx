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

  const loadProducts = () => {
    fetchProducts({
      search: search || undefined,
      category: category || undefined,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
    }).then(setProducts);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="page-container">
      <h1 className="text-3xl font-bold mb-6 text-center">Product Catalog</h1>

      {/* Filters */}
      <div className="filter-box">
        <div className="filter-grid">
          
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            className="filter-input"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            className="filter-select"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option>Electronics</option>
            <option>Clothing</option>
            <option>Books</option>
          </select>

          <input
            type="number"
            className="filter-input"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />

          <input
            type="number"
            className="filter-input"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />

        </div>

        <button
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          onClick={loadProducts}
        >
          Apply Filters
        </button>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <p className="text-center text-gray-500 text-xl py-10">
          No products found.
        </p>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <Link key={p.id} to={`/products/${p.id}`} className="product-card">
              <div className="product-img-box">
                <img src={p.imageUrl} className="product-img" alt={p.name} />
              </div>

              <div className="product-info">
                <h3 className="product-title">{p.name}</h3>
                <p className="product-price">${p.price.toFixed(2)}</p>
                <p className="product-desc line-clamp-2">
                  {p.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
