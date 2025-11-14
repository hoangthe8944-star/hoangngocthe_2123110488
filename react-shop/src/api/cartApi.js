// src/api/cartApi.js
import axiosClient from './axiosClient';

const cartApi = {
  // Lấy giỏ hàng của người dùng hiện tại
  getMyCart: () => axiosClient.get('/cart'),

  // Thêm sản phẩm vào giỏ hàng
  addCartItem: (data) => axiosClient.post('/cart/items', data),

  // Cập nhật số lượng sản phẩm trong giỏ hàng
  updateCartItem: (itemId, data) => axiosClient.put(`/cart/items/${itemId}`, data),

  // Xóa một sản phẩm khỏi giỏ hàng
  removeCartItem: (itemId) => axiosClient.delete(`/cart/items/${itemId}`),

  // Xóa toàn bộ giỏ hàng
  clearMyCart: () => axiosClient.delete('/cart'),
};

export default cartApi;
