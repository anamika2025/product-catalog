import axios from "axios";
import type { Product } from "../types/Product";

// const API_URL = "https://localhost:7103/api/products"; // your backend API

// services/api.ts (example)
// export async function fetchProducts(filters: {
//   category?: string;
//   search?: string;
//   minPrice?: string;
//   maxPrice?: string;
// }): Promise<Product[]> {
//   const params = new URLSearchParams();

//   if (filters.category) params.append("category", filters.category);
//   if (filters.search) params.append("search", filters.search);
//   if (filters.minPrice) params.append("minPrice", filters.minPrice);
//   if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);

//   const response = await fetch(`https://localhost:7103/api/products?${params.toString()}`);
//   if (!response.ok) throw new Error("Failed to fetch products");

//   return response.json();
// }



export async function fetchProducts(filters: {
  category?: string;
  search?: string;
  minPrice?: string;
  maxPrice?: string;
}): Promise<Product[]> {
  const params = new URLSearchParams();

  if (filters.category) params.append("category", filters.category);
  if (filters.search) params.append("search", filters.search);

  if (filters.minPrice && !isNaN(Number(filters.minPrice)))
    params.append("minPrice", String(Number(filters.minPrice)));
  
  if (filters.maxPrice && !isNaN(Number(filters.maxPrice)))
    params.append("maxPrice", String(Number(filters.maxPrice)));

  const response = await fetch(`https://localhost:7103/api/products?${params.toString()}`);
  if (!response.ok) throw new Error("Failed to fetch products");

  return response.json();
}


export const fetchProductById = async (id: number) => {
  const response = await axios.get<Product>(`https://localhost:7103/api/products/${id}`);
  return response.data;
};

