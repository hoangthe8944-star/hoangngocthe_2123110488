// src/api/axiosClient.js
import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'http://localhost:8080/api',
  // Header mặc định này sẽ được ghi đè hoặc xóa khi cần.
  headers: { 'Content-Type': 'application/json' },
});
export const baseurl = 'http://localhost:8080/api';

export const img = 'http://localhost:8080';
// ✅ Interceptor cho Request
axiosClient.interceptors.request.use(
  (config) => {
    // === BẮT ĐẦU DEBUG ===

    console.log("Interceptor running for request:", config); // Thêm log để xem config
    // ======================

    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.data instanceof FormData) {
      console.log("Detected FormData, deleting Content-Type header."); // Thêm log
      delete config.headers['Content-Type'];
    }

    return config;
  },
  (error) => Promise.reject(error)

);

// ✅ Interceptor cho Response (phần này đã tốt, giữ nguyên)
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error('API Error:', error.response.status, error.response.data);

      if (error.response.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Error setting up request:', error.message);
    }
    return Promise.reject(error);
  }
);

export default axiosClient;