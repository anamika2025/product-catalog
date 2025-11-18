import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import ProductDetailPage from "./components/Product/ProductDetail";
import ProductsPage from "./pages/ProductsPage";
import "./global.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/products/:id" element={<ProductsPage  />} />
        <Route path="/products" element={<ProductDetailPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
