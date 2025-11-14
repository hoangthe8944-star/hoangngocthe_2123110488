// src/components/CategoryForm.js
import React, { useState, useEffect } from 'react';
import categoryApi from '../../api/categoryApi';

const CategoryForm = ({ categoryToEdit, onSaveSuccess }) => {
  // 1. Cập nhật state để chứa thêm các trường mới
  const [category, setCategory] = useState({
    name: '',
    description: '',
    parentId: '', // ID của danh mục cha
  });

  // State để chứa danh sách tất cả các category có sẵn cho dropdown
  const [availableCategories, setAvailableCategories] = useState([]);
  const [error, setError] = useState(null);
  const [loadingCategories, setLoadingCategories] = useState(true);

  /**
   * Hàm đệ quy để làm phẳng cây danh mục, dùng cho dropdown.
   */
  const flattenCategories = (categories, level = 0) => {
    let flattened = [];
    categories.forEach(cat => {
      flattened.push({ ...cat, level });
      if (cat.children && cat.children.length > 0) {
        flattened = flattened.concat(flattenCategories(cat.children, level + 1));
      }
    });
    return flattened;
  };

  // Lấy tất cả các danh mục để hiển thị trong dropdown chọn cha
  useEffect(() => {
    const fetchAllCategories = async () => {
      setLoadingCategories(true);
      try {
        const response = await categoryApi.getAll(); // API trả về cây danh mục
        const flattened = flattenCategories(response.data || []);
        setAvailableCategories(flattened);
      } catch (err) {
        setError('Failed to load categories for selection.');
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchAllCategories();
  }, []);

  // Điền dữ liệu vào form khi edit
  useEffect(() => {
    if (categoryToEdit) {
      setCategory({
        id: categoryToEdit.id,
        name: categoryToEdit.name || '',
        description: categoryToEdit.description || '',
        parentId: categoryToEdit.parentId || '', // Lấy parentId
      });
    } else {
      // Reset form khi tạo mới
      setCategory({ name: '', description: '', parentId: '' });
    }
  }, [categoryToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategory({ ...category, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    // 2. Chuẩn bị payload để gửi đi
    const payload = {
      name: category.name,
      description: category.description,
      // Chuyển parentId rỗng thành null để backend hiểu là category gốc
      parentId: category.parentId ? parseInt(category.parentId, 10) : null,
    };

    try {
      if (categoryToEdit) {
        await categoryApi.update(categoryToEdit.id, payload);
      } else {
        await categoryApi.create(payload);
      }
      onSaveSuccess(); // Thông báo cho component cha đã lưu thành công
      setCategory({ name: '', description: '', parentId: '' }); // Reset form
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.response?.data || err.message;
      setError('Failed to save category. ' + errorMessage);
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-md space-y-4">
      <h2 className="text-xl font-bold">{categoryToEdit ? 'Edit Category' : 'Add New Category'}</h2>
      {error && <p className="text-red-600">Error: {error}</p>}
      
      <div>
        <label>Name:</label>
        <input type="text" name="name" value={category.name} onChange={handleChange} required />
      </div>

      {/* 3. Thêm ô nhập cho Description */}
      <div>
        <label>Description:</label>
        <textarea name="description" value={category.description} onChange={handleChange} />
      </div>

      {/* 4. Thêm dropdown để chọn Parent Category */}
      <div>
        <label>Parent Category:</label>
        <select
          name="parentId"
          value={category.parentId}
          onChange={handleChange}
          disabled={loadingCategories}
        >
          <option value="">-- Root Category --</option>
          {availableCategories
            // Ngăn không cho một category tự làm cha của chính nó
            .filter(cat => cat.id !== category.id) 
            .map((cat) => (
              <option key={cat.id} value={cat.id}>
                {/* Thụt lề để hiển thị cấu trúc cây */}
                {'—'.repeat(cat.level)} {cat.name}
              </option>
            ))}
        </select>
      </div>

      <button type="submit">Save Category</button>
    </form>
  );
};

export default CategoryForm;