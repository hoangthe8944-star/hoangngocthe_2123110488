import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import api from "../api/api";
import {baseUrl} from "../api/api";
export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");
        const res = await api.products.list();
        console.log("API response:", res); // debug

        // ✅ Nếu backend trả mảng JSON thông thường
        const productsArray = Array.isArray(res) ? res : res?.content || [];
        setProducts(productsArray);
      } catch (err) {
        console.error("Lỗi khi lấy sản phẩm:", err);
        setError("Không thể tải sản phẩm.");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading)
    return <div className="text-center p-4">⏳ Đang tải sản phẩm...</div>;

  if (error)
    return <div className="text-center text-red-600 p-4">{error}</div>;

  if (!products.length)
    return <div className="text-center p-4">Không có sản phẩm nào.</div>;

  return (
    <div className="product-grid container mx-auto px-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          id={p.id}
          title={p.name}
          price={p.price}
          img={`${baseUrl}/uploads/${p.imageUrl}`}
          badge={p.quality || null} // ✅ dùng quality thay vì badge
        />
      ))}
    </div>
  );
}
