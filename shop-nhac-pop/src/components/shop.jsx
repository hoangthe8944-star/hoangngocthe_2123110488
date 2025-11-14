// src/pages/AllProducts.jsx
import React, { useState, useEffect, useCallback } from "react";
import api from "../api/api"; // Import file api.js của bạn
import ProductGrid from "../components/ProductGrid"; // Giả sử bạn có component này
import "../styles/AllProducts.css"; // File CSS cho trang

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State cho bộ lọc và phân trang
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("default"); // e.g., 'price-asc', 'price-desc', 'name-asc', 'name-desc'
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState("");

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 12, // Số sản phẩm trên mỗi trang
        category: selectedCategory || undefined,
        sort: sortBy,
        keyword: searchKeyword || undefined,
      };

      // Xóa các params không có giá trị
      Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

      const response = await api.products.list(params);
      
      // Giả sử API trả về dạng { products: [...], totalPages: X }
      // Nếu không, bạn cần điều chỉnh cho phù hợp
      setProducts(response.products || response); // Linh hoạt với cấu trúc API
      setTotalPages(response.totalPages || 1);
      setError(null);
    } catch (err) {
      setError("Không thể tải danh sách sản phẩm.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, selectedCategory, sortBy, searchKeyword]);

  const fetchCategories = async () => {
    try {
      const categoryData = await api.categories.getAll();
      setCategories(categoryData);
    } catch (err) {
      console.error("Lỗi khi tải danh mục:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1); // Reset về trang 1 khi đổi bộ lọc
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };
    
  const handleSearchChange = (e) => {
    setSearchKeyword(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchProducts();
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="all-products-page">
      <aside className="filters-sidebar">
        <h3 className="filter-title">Bộ lọc</h3>
        
        <div className="filter-group">
          <form onSubmit={handleSearchSubmit}>
              <input 
                  type="text" 
                  className="search-input"
                  placeholder="Tìm kiếm sản phẩm..." 
                  value={searchKeyword}
                  onChange={handleSearchChange}
              />
          </form>
        </div>

        <div className="filter-group">
          <label htmlFor="category-select">Danh mục</label>
          <select id="category-select" value={selectedCategory} onChange={handleCategoryChange}>
            <option value="">Tất cả</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-select">Sắp xếp theo</label>
          <select id="sort-select" value={sortBy} onChange={handleSortChange}>
            <option value="default">Mặc định</option>
            <option value="price-asc">Giá: Tăng dần</option>
            <option value="price-desc">Giá: Giảm dần</option>
            <option value="name-asc">Tên: A-Z</option>
            <option value="name-desc">Tên: Z-A</option>
          </select>
        </div>
      </aside>

      <main className="products-main-content">
        <h1 className="page-title">Tất cả sản phẩm</h1>
        {loading && <p>Đang tải sản phẩm...</p>}
        {error && <p className="error-message">{error}</p>}
        {!loading && !error && (
          <>
            <ProductGrid products={products} />
            <div className="pagination">
              <button 
                onClick={() => handlePageChange(currentPage - 1)} 
                disabled={currentPage === 1}
              >
                Trước
              </button>
              <span>Trang {currentPage} / {totalPages}</span>
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Sau
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AllProducts;