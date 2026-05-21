import axios from 'axios';

// Base URL — update this to your ASP.NET Core backend URL
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7001/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor — add auth token if present
apiClient.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — global error handling
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      console.error(`API Error [${status}]:`, data?.message || data);
      return Promise.reject({ status, message: data?.message || 'Something went wrong.' });
    } else if (error.request) {
      console.error('Network Error: No response received.');
      return Promise.reject({ status: 0, message: 'Network error. Please check your connection.' });
    }
    return Promise.reject({ status: -1, message: error.message });
  }
);

export default apiClient;
