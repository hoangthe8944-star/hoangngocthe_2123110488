// src/components/Category/CategoryList.js
import React, { useState, useEffect } from 'react';
import categoryApi from '../../api/categoryApi';

const CategoryList = ({ onEditCategory }) => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true); // Thêm trạng thái loading

  /**
   * Hàm đệ quy để làm phẳng cây danh mục.
   * @param {Array} categories - Mảng danh mục (có thể lồng nhau).
   * @param {number} level - Cấp độ của danh mục hiện tại.
   * @returns {Array} - Một mảng danh mục đã được làm phẳng.
   */
  const flattenCategories = (categories, level = 0) => {
    let flattened = [];
    categories.forEach(category => {
      // Thêm category hiện tại vào mảng, kèm theo cấp độ của nó
      flattened.push({ ...category, level });
      // Nếu có danh mục con, gọi lại hàm này cho chúng với cấp độ tăng lên
      if (category.children && category.children.length > 0) {
        flattened = flattened.concat(flattenCategories(category.children, level + 1));
      }
    });
    return flattened;
  };

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await categoryApi.getAll(); // API trả về dữ liệu dạng cây
      const flattenedData = flattenCategories(response.data || []); // Làm phẳng dữ liệu
      setCategories(flattenedData);
    } catch (err) {
      setError('Failed to load categories. ' + (err.response?.data?.message || err.message));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category? All sub-categories and associated products will also be deleted.')) {
      setError(null);
      try {
        await categoryApi.delete(id);
        fetchCategories(); // Tải lại danh sách
      } catch (err) {
        setError('Failed to delete category. ' + (err.response?.data?.message || err.message));
        console.error(err);
      }
    }
  };

  // Hiển thị trạng thái loading
  if (loading) return <div className="text-center p-4">⏳ Loading categories...</div>;
  // Hiển thị lỗi
  if (error) return <div className="text-center text-red-600 p-4">Error: {error}</div>;

  return (
    <div>
      <h2>Category List</h2>
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center', padding: '20px' }}>
                No categories found.
              </td>
            </tr>
          ) : (
            categories.map((category) => (
              <tr key={category.id}>
                <td>{category.id}</td>
                {/* Thêm style để thụt lề cho các danh mục con */}
                <td style={{ paddingLeft: `${category.level * 20}px` }}>
                  {category.level > 0 && '— '} {/* Thêm gạch đầu dòng cho con */}
                  {category.name}
                </td>
                <td>
                  <button onClick={() => onEditCategory(category)}>Edit</button>
                  <button onClick={() => handleDelete(category.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CategoryList;