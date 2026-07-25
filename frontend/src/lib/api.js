import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081/api",
  headers: { "Content-Type": "application/json" },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 403 && !original._retry) {
      original._retry = true;
      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${API.defaults.baseURL}/auth/refresh`, { refreshToken });
          localStorage.setItem("token", data.token);
          original.headers.Authorization = `Bearer ${data.token}`;
          return API(original);
        } catch {
          clearAuth();
        }
      }
    }
    return Promise.reject(error);
  }
);

function clearAuth() {
  ["token", "refreshToken", "role", "name", "email"].forEach((k) => localStorage.removeItem(k));
}

export function saveAuth(data) {
  if (data.token) localStorage.setItem("token", data.token);
  if (data.refreshToken) localStorage.setItem("refreshToken", data.refreshToken);
  if (data.role) localStorage.setItem("role", data.role);
  if (data.name) localStorage.setItem("name", data.name);
  if (data.email) localStorage.setItem("email", data.email);
}

export function logout() {
  clearAuth();
}

export function isAuthenticated() {
  return !!localStorage.getItem("token");
}

export function isAdmin() {
  return localStorage.getItem("role") === "ADMIN";
}

// Auth
export const register = (data) => API.post("/auth/register", data).then((r) => { saveAuth(r.data); return r.data; });
export const login = (data) => API.post("/auth/login", data).then((r) => { saveAuth(r.data); return r.data; });
export const forgotPassword = (email) => API.post("/auth/forgot-password", { email }).then((r) => r.data);
export const resetPassword = (data) => API.post("/auth/reset-password", data).then((r) => r.data);

// Products
export const getProducts = (params) => API.get("/products", { params }).then((r) => r.data);
export const searchProducts = (query, page = 0) => API.get("/products/search", { params: { query, page } }).then((r) => r.data);
export const getProduct = (id) => API.get(`/products/${id}`).then((r) => r.data);
export const getFeatured = () => API.get("/products/featured").then((r) => r.data);
export const getTrending = () => API.get("/products/trending").then((r) => r.data);
export const getFlashDeals = () => API.get("/products/flash-deals").then((r) => r.data);
export const getProductsByCategory = (categoryId, page = 0) =>
  API.get(`/products/category/${categoryId}`, { params: { page } }).then((r) => r.data);

// Categories
export const getCategories = () => API.get("/categories").then((r) => r.data);

// Cart
export const getCart = () => API.get("/cart").then((r) => r.data);
export const getSavedForLater = () => API.get("/cart/saved").then((r) => r.data);
export const addToCart = (productId) => API.post(`/cart/add/${productId}`).then((r) => r.data);
export const updateCartItem = (id, quantity) => API.put(`/cart/update/${id}`, { quantity }).then((r) => r.data);
export const incrementCart = (id) => API.post(`/cart/increment/${id}`).then((r) => r.data);
export const decrementCart = (id) => API.post(`/cart/decrement/${id}`).then((r) => r.data);
export const removeFromCart = (id) => API.delete(`/cart/remove/${id}`);
export const saveForLater = (id) => API.post(`/cart/save-for-later/${id}`).then((r) => r.data);
export const moveToCart = (id) => API.post(`/cart/move-to-cart/${id}`).then((r) => r.data);

// Wishlist
export const getWishlist = () => API.get("/wishlist").then((r) => r.data);
export const addToWishlist = (productId) => API.post(`/wishlist/${productId}`).then((r) => r.data);
export const removeFromWishlist = (productId) => API.delete(`/wishlist/${productId}`);
export const moveWishlistToCart = (productId) => API.post(`/wishlist/${productId}/move-to-cart`);

// Orders
export const checkout = (data) => API.post("/orders/checkout", data).then((r) => r.data);
export const getOrders = () => API.get("/orders").then((r) => r.data);
export const getOrder = (id) => API.get(`/orders/${id}`).then((r) => r.data);

// Reviews
export const getReviews = (productId) => API.get(`/products/${productId}/reviews`).then((r) => r.data);
export const addReview = (productId, data) => API.post(`/products/${productId}/reviews`, data).then((r) => r.data);

// Admin
export const getDashboardStats = () => API.get("/admin/dashboard").then((r) => r.data);
export const getAdminUsers = () => API.get("/admin/users").then((r) => r.data);
export const updateUserRole = (id, role) => API.patch(`/admin/users/${id}/role`, { role }).then((r) => r.data);
export const toggleUserEnabled = (id) => API.patch(`/admin/users/${id}/toggle-enabled`).then((r) => r.data);
export const createProduct = (data) => API.post("/admin/products", data).then((r) => r.data);
export const updateProduct = (id, data) => API.put(`/admin/products/${id}`, data).then((r) => r.data);
export const deleteProduct = (id) => API.delete(`/admin/products/${id}`);
export const updateOrderStatus = (id, status) => API.patch(`/admin/orders/${id}/status`, { status }).then((r) => r.data);

export default API;
