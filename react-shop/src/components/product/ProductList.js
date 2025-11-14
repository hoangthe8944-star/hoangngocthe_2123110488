// src/components/product/ProductList.jsx
import React, { useState, useEffect } from 'react';
import productApi from '../../api/productApi';
import {  img } from '../../api/axiosClient';

const ProductList = ({ onEditProduct }) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // State phân trang (tùy chọn)
  const [pageInfo, setPageInfo] = useState({ page: 0, size: 10, totalPages: 1 });

  const fetchProducts = async (page = 0, size = 10) => {
    setLoading(true);
    setError(null);
    try {
      const response = await productApi.getAll({ page, size });

      if (response && response.data && Array.isArray(response.data.content)) {
        setProducts(response.data.content);
        setPageInfo({
          page: response.data.number,
          size: response.data.size,
          totalPages: response.data.totalPages,
        });
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to load products.';
      setError(errorMessage);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(pageInfo.page, pageInfo.size);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setError(null);
      try {
        await productApi.remove(id); // đúng hàm remove từ api
        fetchProducts(pageInfo.page, pageInfo.size);
      } catch (err) {
        const errorMessage = err.response?.data?.message || err.message || 'Failed to delete product.';
        setError(errorMessage);
        console.error(err);
      }
    }
  };

  if (loading) return <div className="text-center p-4">⏳ Loading products...</div>;
  if (error) return <div className="text-center text-red-600 p-4">Error: {error}</div>;

  return (
    <div>
      <h2>Product List</h2>

      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: 'center', padding: '20px' }}>
                No products found.
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>

                {/* Ảnh sản phẩm */}
                <td>
                  <img
                    src={product.imageUrl
                      ? `${img}/uploads/${product.imageUrl}`
                      : `${img}/uploads/default.jpg`} // fallback nếu không có ảnh
                    alt={product.name || "Product image"}
                    style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                  />
                </td>

                <td>{product.name || "N/A"}</td>
                <td>{product.brand || "N/A"}</td>

                {/* Giá sản phẩm format VND */}
                <td>
                  {typeof product.price === "number"
                    ? new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(product.price)
                    : "N/A"}
                </td>

                <td>{product.quantity ?? 0}</td>

                {/* Category: nếu backend trả category object hoặc categoryName */}
                <td>{product.category?.name || product.categoryName || "N/A"}</td>

                <td>
                  <button onClick={() => onEditProduct(product)}>Edit</button>
                  <button onClick={() => handleDelete(product.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
