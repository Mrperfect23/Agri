import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If error is 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const response = await axios.post(`${API_URL}/token/refresh/`, {
          refresh: refreshToken,
        });

        const { access } = response.data;
        localStorage.setItem('token', access);

        originalRequest.headers.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, logout user
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// API methods
export const cropAPI = {
  predictCrop: (data) => api.post('/predict-crop/', data),
  getHistory: () => api.get('/history/?type=crop'),
};

export const fertilizerAPI = {
  getAdvice: (data) => api.post('/fertilizer-advice/', data),
  getHistory: () => api.get('/history/?type=fertilizer'),
};

export const weatherAPI = {
  getWeather: (params) => api.get('/weather/', { params }),
};

export const chatAPI = {
  sendMessage: (message) => api.post('/chatbot/', { message }),
  getHistory: () => api.get('/chat-history/'),
};

export const farmAPI = {
  getFarms: () => api.get('/farms/'),
  createFarm: (data) => api.post('/farms/', data),
  updateFarm: (id, data) => api.put(`/farms/${id}/`, data),
  deleteFarm: (id) => api.delete(`/farms/${id}/`),
};

export default api;
