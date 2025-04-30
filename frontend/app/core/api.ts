import axios from 'axios';
import { ACCESS_TOKEN_KEY, API_BASE_URL, REFRESH_TOKEN_KEY } from './constants';

const api = axios.create({ baseURL: API_BASE_URL });

api.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
    if (!accessToken) return config;
    config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
    const isTokenExpired =
      error.response?.status === 401 && !originalRequest._retry;
    if (isTokenExpired && refreshToken) {
      originalRequest._retry = true;
      try {
        const { data } = await axios.post('/auth/refresh', {
          refresh: refreshToken,
        });
        localStorage.setItem(ACCESS_TOKEN_KEY, data.access);
        originalRequest.headers.Authorization = `Bearer ${data.access}`;
        return api(originalRequest);
      } catch (err) {
        console.error('Refresh failed:', err);
        localStorage.clear();
        // TODO: Redirect to login page or show a message
      }
    }
    return Promise.reject(error);
  }
);

export default api;
