import axiosClient from './axiosClient';

const userApi = {
  // Lấy toàn bộ user
  getAll: () => axiosClient.get('/users'),

  // Lấy user theo ID
  getById: (id) => axiosClient.get(`/users/${id}`),

  // Thêm user mới
  create: (data) => axiosClient.post('/users', data),

  // Cập nhật user
  update: (id, data) => axiosClient.put(`/users/${id}`, data),

  // Xóa user
  delete: (id) => axiosClient.delete(`/users/${id}`),
};

export default userApi;
