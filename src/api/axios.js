import axios from 'axios';
import { AUTH_KEYS } from '@/utils/auth-keys';

// Cliente para la App Hija (Cookies HttpOnly + CSRF prefijadas por app)
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  withCredentials: true,
  withXSRFToken: true,
  xsrfCookieName: AUTH_KEYS.XSRF_COOKIE,
  xsrfHeaderName: AUTH_KEYS.XSRF_HEADER,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// --- INTERCEPTOR DE RESPONSE (Llegada) ---
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const skipRedirect = Boolean(error.config?._skipAuthRedirect);

    if (error.response && error.response.status === 401 && !skipRedirect) {
      console.warn('[SSO] Sesión no válida o expirada (401). Redirigiendo a Logout Central.');

      import('@/services/AuthService').then((module) => {
        module.default.logout();
      });

      // Retornar promesa vacía para cortar cualquier otra ejecución asíncrona del JS
      return new Promise(() => {});
    }

    return Promise.reject(error);
  }
);

export default api;
