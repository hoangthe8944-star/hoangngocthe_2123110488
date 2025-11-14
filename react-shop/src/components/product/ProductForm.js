// src/components/product/ProductForm.jsx
import React, { useState, useEffect } from 'react';
import productApi from '../../api/productApi';
import categoryApi from '../../api/categoryApi';

const ProductForm = ({ productToEdit, onSaveSuccess }) => {
  // State cho các trường input trong form
  const [product, setProduct] = useState({
    name: '',
    brand: '',
    price: '',
    description: '',
    quantity: '',
    category: { id: '' },
    imageUrl: '', // Dùng để lưu tên file ảnh của sản phẩm đang được edit
  });

  // State để lưu trữ đối tượng File mà người dùng chọn
  const [imageFile, setImageFile] = useState(null);
  
  // State để tạo URL tạm thời cho ảnh preview
  const [imagePreview, setImagePreview] = useState('');

  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Lấy danh sách categories khi component được mount
  useEffect(() => {
    const fetchCategories = async () => {
      setLoadingCategories(true);
      setError(null);
      try {
        const res = await categoryApi.getAll();
        setCategories(res.data || []);
      } catch (err) {
        setError('Failed to load categories.');
        console.error(err);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Điền dữ liệu vào form khi `productToEdit` thay đổi
  useEffect(() => {
    if (productToEdit) {
      setProduct({
        ...productToEdit,
        category: { id: productToEdit.categoryId || '' },
      });
      setImagePreview(productToEdit.imageUrl ? `http://localhost:8080/uploads/${productToEdit.imageUrl}` : '');
      setImageFile(null); // Reset file đang chọn khi edit sản phẩm khác
    } else {
      // Reset form về trạng thái trống
      setProduct({ name: '', brand: '', price: '', description: '', quantity: '', category: { id: '' }, imageUrl: '' });
      setImageFile(null);
      setImagePreview('');
    }
  }, [productToEdit]);

  // Xử lý thay đổi cho các input text, number
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'category') {
      setProduct({ ...product, category: { id: value } });
    } else {
      setProduct({ ...product, [name]: value });
    }
  };

  // Xử lý khi người dùng chọn file ảnh
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file); // Lưu đối tượng File thật
      setImagePreview(URL.createObjectURL(file)); // Tạo URL tạm thời để preview
    }
  };

  // --- HÀM QUAN TRỌNG NHẤT: Xử lý khi submit form ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // 1. Tạo đối tượng FormData để chứa cả dữ liệu và file
    const formData = new FormData();

    // 2. Chuẩn bị payload JSON cho dữ liệu sản phẩm
    const productPayload = {
      name: product.name,
      brand: product.brand,
      description: product.description,
      price: parseFloat(product.price),
      quantity: parseInt(product.quantity, 10),
      categoryId: product.category.id ? parseInt(product.category.id, 10) : null,
      imageUrl: product.imageUrl // Gửi kèm imageUrl cũ
    };

    // 3. Gắn payload JSON vào FormData
    formData.append('product', new Blob([JSON.stringify(productPayload)], { type: 'application/json' }));

    // 4. Gắn file ảnh (nếu có file mới được chọn) vào FormData
    if (imageFile) {
      formData.append('imageFile', imageFile);
    }

    try {
      if (productToEdit) {
        // Gửi formData lên API update
        await productApi.update(productToEdit.id, formData);
      } else {
        // Gửi formData lên API create
        await productApi.create(formData);
      }

      onSaveSuccess(); // Gọi hàm callback để báo cho component cha biết đã thành công
      // Reset form sau khi lưu thành công
      setProduct({ name: '', brand: '', price: '', description: '', quantity: '', category: { id: '' }, imageUrl: '' });
      setImageFile(null);
      setImagePreview('');

    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to save product.';
      setError(errorMessage);
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-md space-y-4">
      <h2 className="text-xl font-bold">{productToEdit ? 'Edit Product' : 'Add New Product'}</h2>

      {error && <p className="text-red-600">Error: {error}</p>}

      {/* Các trường input... (thêm name="brand" nếu cần) */}
      <div>
        <label>Name:</label>
        <input type="text" name="name" value={product.name} onChange={handleChange} required />
      </div>
      <div>
        <label>Brand:</label>
        <input type="text" name="brand" value={product.brand} onChange={handleChange} />
      </div>
      <div>
        <label>Price:</label>
        <input type="number" name="price" value={product.price} onChange={handleChange} required />
      </div>
      <div>
        <label>Description:</label>
        <textarea name="description" value={product.description} onChange={handleChange} />
      </div>
      <div>
        <label>Quantity:</label>
        <input type="number" name="quantity" value={product.quantity} onChange={handleChange} required />
      </div>
      <div>
        <label>Category:</label>
        <select name="category" value={product.category.id} onChange={handleChange} required disabled={loadingCategories}>
          <option value="">Select a Category</option>
          {categories.map((cat) => ( <option key={cat.id} value={cat.id}>{cat.name}</option> ))}
        </select>
      </div>

      <div>
        <label className="block font-semibold">Image:</label>
        <input type="file" accept="image/*" onChange={handleFileChange} />
        {imagePreview && (
          <div className="mt-2">
            <img src={imagePreview} alt="Preview" className="max-w-xs max-h-52 object-cover" />
          </div>
        )}
      </div>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Save Product
      </button>
    </form>
  );
};

export default ProductForm;