// src/api/api.js
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
export const baseUrl = BASE_URL;
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

/* -------------------------
   Token helpers
------------------------- */
export function setToken(token, user = null) {
  if (token) {
    localStorage.setItem("token", token);
    apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    localStorage.removeItem("token");
    delete apiClient.defaults.headers.common["Authorization"];
  }

  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  }
}

export function getToken() {
  return localStorage.getItem("token");
}

export function getUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

/* Attach token to requests if present */
apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* Response interceptor: auto-logout on 401 */
apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;
    if (status === 401) {
      setToken(null);
      localStorage.removeItem("user");
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(err);
  }
);

/* Normalize errors */
async function handleRequest(promise) {
  try {
    const res = await promise;
    return res.data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data ||
      error?.message ||
      "Lỗi khi gọi API";
    const err = new Error(message);
    err.status = error?.response?.status;
    err.original = error;
    throw err;
  }
}

/* -------------------------
   Auth endpoints
------------------------- */
export const authApi = {
  login: async (payload) => {
    const data = await handleRequest(apiClient.post("/api/auth/login", payload));
    // nếu backend trả token + user object, lưu luôn
    if (data && data.token) {
      setToken(data.token, data.user || null);
    } else if (typeof data === "string") {
      // backend trả token như string
      setToken(data, null);
    }
    return data;
  },
  register: (payload) => handleRequest(apiClient.post("/api/auth/register", payload)),
  logout: () => {
    setToken(null);
    localStorage.removeItem("user");
    return Promise.resolve();
  },
};

/* -------------------------
   Category endpoints
------------------------- */
export const categoryApi = {
  getAll: (params = {}) => handleRequest(apiClient.get("/api/categories", { params })),
  getById: (id) => handleRequest(apiClient.get(`/api/categories/${id}`)),
};

/* -------------------------
   Product endpoints
------------------------- */
export const productApi = {
  list: (params = {}) => handleRequest(apiClient.get("/api/products", { params })),
  get: (id) => handleRequest(apiClient.get(`/api/products/${id}`)),
  create: (payload) => handleRequest(apiClient.post("/api/products", payload)),
  update: (id, payload) => handleRequest(apiClient.put(`/api/products/${id}`, payload)),
  remove: (id) => handleRequest(apiClient.delete(`/api/products/${id}`)),
};

/* -------------------------
   Order endpoints
------------------------- */
export const orderApi = {
  list: (params = {}) => handleRequest(apiClient.get("/api/orders", { params })),
  get: (id) => handleRequest(apiClient.get(`/api/orders/${id}`)),
  create: (payload) => handleRequest(apiClient.post("/api/orders", payload)),
};

/* -------------------------
   cart endpoints
------------------------- */
export const cartApi = {
  getMyCart: () => handleRequest(apiClient.get("/api/cart")),
  addCartItem: (payload) => handleRequest(apiClient.post("/api/cart/items", payload)),
  updateCartItem: (itemId, payload) => handleRequest(apiClient.put(`/api/cart/items/${itemId}`, payload)),
};

/* -------------------------
   payment endpoints
------------------------- */
export const paymentApi = {
  createMomo: () => handleRequest(apiClient.post("/api/payment/create-momo-payment")),
};

/* -------------------------
   User / Profile endpoints
   NOTE: use /api/profile to match your ProfileController mapping
------------------------- */
export const userApi = {
  // gọi đúng /api/profile (controller của bạn dùng RequestMapping("/api/profile"))
  profile: () => handleRequest(apiClient.get("/api/profile")),
  // alias (nếu các component khác gọi getProfile)
  getProfile: () => handleRequest(apiClient.get("/api/profile")),

  updateProfile: (payload) => handleRequest(apiClient.put("/api/profile", payload)),
  changePassword: (payload) => handleRequest(apiClient.put("/api/profile/change-password", payload)),
};

/* -------------------------
   Export default
------------------------- */
const api = {
  client: apiClient,
  setToken,
  getToken,
  getUser,
  auth: authApi,
  categories: categoryApi,
  products: productApi,
  orders: orderApi,
  user: userApi,
  cart: cartApi,
  payment: paymentApi,
  product: {
  async search(keyword) {
    const response = await fetch(`http://localhost:8080/api/products/search?keyword=${encodeURIComponent(keyword)}`);
    return await response.json();
  },
},
};

export default api;

/* -------------------------
   Debug: show what api.user contains
------------------------- */
console.debug("api.user methods:", api.user);