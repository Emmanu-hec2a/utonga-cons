import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://utonga-cons.up.railway.app',
  withCredentials: true,
});

// Helper to set/remove token
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('utonga_staff_token', token);
    api.defaults.headers.common.Authorization = `Token ${token}`;
  } else {
    localStorage.removeItem('utonga_staff_token');
    delete api.defaults.headers.common.Authorization;
  }
};

// Request Interceptor: Ensure token is always current from storage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('utonga_staff_token');

  if (token) {
    config.headers.Authorization = `Token ${token}`;
    config.headers['X-Requested-With'] = 'XMLHttpRequest';
  }

  return config;
}, (error) => Promise.reject(error));

// Response Interceptor: Handle session expiration (401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // A 401 on a request that carried a token means the stored token is stale
    // (expired/revoked). Public endpoints ignore a missing token but reject a bad
    // one, so clear it everywhere, not just on /staff/ pages.
    const sentToken = !!error.config?.headers?.Authorization;
    if (error.response?.status === 401 && sentToken) {
      localStorage.removeItem('utonga_staff_token');
      localStorage.removeItem('utonga_staff_user');
      delete api.defaults.headers.common.Authorization;

      // Only staff pages need a redirect to login (and not if already there)
      if (window.location.pathname.startsWith('/staff/') && window.location.pathname !== '/staff/login') {
        window.location.href = '/staff/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
