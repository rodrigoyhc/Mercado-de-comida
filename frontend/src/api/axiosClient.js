import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const axiosClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use((config) => {
  // TODO(security): El backend actual devuelve JWT en JSON; siguiendo informacion2.txt se lee
  // desde localStorage. En producción migrar a cookies HttpOnly; Secure; SameSite=Lax.
  try {
    const token = localStorage.getItem('questa_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // Ignorar si el navegador bloquea acceso a storage
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error) || error.code === 'ERR_CANCELED') {
      return Promise.reject(error);
    }

    const message =
      error.response?.data?.message ||
      error.response?.data?.mensaje ||
      'No se pudo completar la operación. Intenta nuevamente.';

    const normalizedError = new Error(message);
    normalizedError.status = error.response?.status ?? 0;
    return Promise.reject(normalizedError);
  }
);

export default axiosClient;
