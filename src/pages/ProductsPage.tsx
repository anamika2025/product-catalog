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
        .then((data) => {
          setProduct(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <p className="p-4">Loading...</p>;
  if (!product) return <p className="p-4">Product not found</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/" className="text-blue-600 underline">
        Back to products
      </Link>

      <div className="flex flex-col md:flex-row gap-6 mt-6">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full md:w-1/3 object-contain bg-gray-100 p-4 rounded"
        />

        <div className="flex-1">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-green-600 text-xl mt-2">${product.price}</p>

          <p className="mt-3 text-gray-700">{product.description}</p>

          <p className="mt-4">
            <strong>Category:</strong> {product.category}
          </p>

          <p className="mt-1">
            <strong>Stock:</strong> {product.stockQuantity}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
