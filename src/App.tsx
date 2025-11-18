import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "./types/Product";
import { fetchProducts } from "./services/api";
import "./global.css";

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");

  const loadProducts = async () => {
    const data = await fetchProducts({
      category: category || undefined,
      search: search || undefined,
      minPrice: minPrice === "" ? undefined : String(minPrice),
      maxPrice: maxPrice === "" ? undefined : String(maxPrice),
    });
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="page-container">
      {/* HEADER */}
      <h1 className="text-3xl font-bold text-center mb-8">Product Catalog</h1>

      {/* FILTERS */}
      <div className="filter-box">
        <div className="filter-grid">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="filter-input"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="filter-select"
          >
            <option value="">All Categories</option>
            <option>Electronics</option>
            <option>Clothing</option>
            <option>Books</option>
          </select>

          <input
            type="number"
            placeholder="Min Price"
            value={minPrice}
            min={0}
            onChange={(e) =>
              setMinPrice(e.target.value === "" ? "" : Number(e.target.value))
            }
            className="filter-input"
          />

          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            min={0}
            onChange={(e) =>
              setMaxPrice(e.target.value === "" ? "" : Number(e.target.value))
            }
            className="filter-input"
          />
        </div>

       <button onClick={loadProducts} className="filter-btn">
      Apply Filters
    </button>
      </div>

      {/* PRODUCT GRID */}
      {products.length === 0 ? (
        <p className="text-center text-gray-500 text-lg py-10">
          No products found
        </p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="product-card"
            >
              <div className="product-img-box">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="product-img"
                />
              </div>

              <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <p className="product-desc line-clamp-2">{product.description}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
