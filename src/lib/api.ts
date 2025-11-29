import axios from 'axios';

// In a real app, this would be an environment variable
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('pmvs_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401/Refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // Mock Refresh Logic Stub
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      // In real app: call refresh endpoint, save new token, retry originalRequest
      // window.location.href = '/login'; // Fallback for now
    }
    return Promise.reject(error);
  }
);
