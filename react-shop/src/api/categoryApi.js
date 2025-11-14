// src/api/categoryApi.js
import axiosClient from './axiosClient';

const categoryApi = {
  getAll: () => axiosClient.get('/admin/categories'),
  getById: (id) => axiosClient.get(`/admin/categories/${id}`),
  create: (category) => axiosClient.post('/admin/categories', category),
  update: (id, category) => axiosClient.put(`/admin/categories/${id}`, category),
  delete: (id) => axiosClient.delete(`/admin/categories/${id}`),
};

export default categoryApi;