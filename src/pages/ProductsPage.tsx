import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Product } from "../types/Product";
import { fetchProductById } from "../services/api";

const ProductsPage: React.FC = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchProductById(Number(id))
        .then((res) => {
          setProduct(res);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <p className="page-container">Loading...</p>;
  if (!product) return <p className="page-container">Product not found</p>;

  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to products</Link>

      <div className="product-detail-layout">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-detail-img"
        />

        <div className="product-detail-text">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-green-600 text-2xl font-semibold mt-3">
            ${product.price}
          </p>

          <p className="mt-4 text-gray-700">{product.description}</p>

          <p className="mt-4"><strong>Category:</strong> {product.category}</p>
          <p><strong>Stock:</strong> {product.stockQuantity}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
