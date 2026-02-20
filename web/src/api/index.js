import api from './axios';

/**
 * Authentication API calls
 */
export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

/**
 * Product API calls
 */
export const productAPI = {
  getProducts: async (params) => {
    const response = await api.get('/products', { params });
    return response.data;
  },

  getProduct: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  createProduct: async (productData) => {
    const response = await api.post('/products', productData);
    return response.data;
  },

  updateProduct: async (id, productData) => {
    const response = await api.put(`/products/${id}`, productData);
    return response.data;
  },

  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },

  addToFavorites: async (id) => {
    const response = await api.post(`/products/${id}/favorite`);
    return response.data;
  },

  removeFromFavorites: async (id) => {
    const response = await api.delete(`/products/${id}/favorite`);
    return response.data;
  },

  getFavorites: async () => {
    const response = await api.get('/products/favorites');
    return response.data;
  },
};
