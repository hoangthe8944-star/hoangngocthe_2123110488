// src/api/productApi.js
import axiosClient from './axiosClient';

const productApi = {
  /**
   * Lấy danh sách sản phẩm của admin với phân trang.
   * @param {object} params - { page: 0, size: 10 }
   */
  getAll: (params) => {
    const url = '/admin/products';
    return axiosClient.get(url, { params });
  },

  /**
   * Tạo sản phẩm mới bằng FormData.
   * @param {FormData} formData - Đối tượng FormData chứa dữ liệu và file.
   */
  create: (formData) => {
    const url = '/admin/products';
    // Rất quan trọng: Không có tham số config thứ 3.
    // Để Axios tự xử lý header cho FormData.
    return axiosClient.post(url, formData);
  },

  /**
   * Cập nhật sản phẩm bằng FormData.
   * @param {number} id - ID sản phẩm
   * @param {FormData} formData - Đối tượng FormData
   */
  update: (id, formData) => {
    const url = `/admin/products/${id}`;
    return axiosClient.put(url, formData);
  },

  /**
   * Xóa sản phẩm theo ID.
   * @param {number} id - ID sản phẩm
   */
  delete: (id) => {
    const url = `/admin/products/${id}`;
    return axiosClient.delete(url);
  },

  // ... các hàm API khác nếu có ...
};

export default productApi;