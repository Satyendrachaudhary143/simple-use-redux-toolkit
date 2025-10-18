import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:5000/api',
  timeout: 15000,
});

// Read token from localStorage at request time to avoid circular imports
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  } catch (e) {
    // ignore
  }
  return config;
}, (error) => Promise.reject(error));

// Optional: handle 401 globally but avoid importing store statically
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    // optionally you can dynamic import store to dispatch logout on 401
    if (error.response?.status === 401) {
      try {
        const { store } = await import('../app/store'); // dynamic import at runtime
        store.dispatch({ type: 'auth/logout' });
      } catch (e) { /* ignore */ }
    }
    return Promise.reject(error);
  }
);

export default api;
