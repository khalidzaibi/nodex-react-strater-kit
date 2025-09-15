import axios from 'axios';
import { message, notification } from 'antd';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err.response?.status;
    const msg = err.response?.data?.message || err.message || 'Something went wrong, please try again.';  
    if (status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // message.error('Session expired, please log in again');
      notification.error({ message: 'Session expired, please log in again' });
      window.location.href = '/login';
    }

    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
      return Promise.reject(err);
    }

    // message.error(msg);
    notification.error({ message: msg });
    return Promise.reject(err);
  }
);

export default api;
