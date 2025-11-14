// src/api/orderApi.js
import axiosClient from './axiosClient';

const orderApi = {
  // Lấy tất cả đơn hàng (admin) với phân trang và lọc trạng thái
  getMyOrders: ({ page = 0, size = 10, status = '' } = {}) => {
    const params = { page, size };
    if (status) params.status = status;
    return axiosClient.get('/orders', { params });
  },

  // Xem chi tiết một đơn hàng
  getById: (id) => axiosClient.get(`/admin/orders/${id}`),

  // Cập nhật trạng thái đơn hàng
  updateStatus: (id, status) => axiosClient.put(`/admin/orders/${id}/status?status=${status}`),

  // Xóa đơn hàng
  remove: (id) => axiosClient.delete(`/admin/orders/${id}`),
};

export default orderApi;
