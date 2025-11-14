import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../api/api";

export default function SearchPage() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const keyword = queryParams.get("keyword");

  const [product, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchResults = async () => {
      if (!keyword) return;
      setLoading(true);
      try {
        const response = await api.product.search(keyword);
        setProducts(response || []);
      } catch (error) {
        console.error("Error fetching search results:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [keyword]);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">
        Kết quả tìm kiếm cho: "{keyword}"
      </h2>

      {loading ? (
        <p>Đang tải...</p>
      ) : product.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {product.map((p) => (
            <div key={p.id} className="border p-2 rounded-lg">
              <img src={p.image || "/no-image.jpg"} alt={p.name} className="w-full h-40 object-cover" />
              <h3 className="font-semibold mt-2">{p.name}</h3>
              <p>{p.price} đ</p>
            </div>
          ))}
        </div>
      ) : (
        <p>Không tìm thấy sản phẩm nào.</p>
      )}
    </div>
  );
}
