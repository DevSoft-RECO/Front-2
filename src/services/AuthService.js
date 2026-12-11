import { preparePKCE } from '@/utils/auth-crypto';
import { AUTH_KEYS, TAB_ID } from '@/utils/auth-keys';
import api from '@/api/axios';

// Variables de entorno
const MOTHER_API_URL = import.meta.env.VITE_MOTHER_API_URL || 'http://localhost:8000';
const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_REDIRECT_URI;

export default {
  /**
   * 1. INICIAR LOGIN (PKCE)
   * Genera el reto PKCE y redirige al servidor de autorización de la Madre.
   */
  async login() {
    const challenge = await preparePKCE();

    const authUrl = new URL(`${MOTHER_API_URL}/oauth/authorize`);
    authUrl.searchParams.append('client_id', CLIENT_ID);
    authUrl.searchParams.append('redirect_uri', REDIRECT_URI);
    authUrl.searchParams.append('response_type', 'code');
    authUrl.searchParams.append('scope', '*');
    authUrl.searchParams.append('code_challenge', challenge);
    authUrl.searchParams.append('code_challenge_method', 'S256');

    // Anti-Race Condition: setTimeout de 150ms para asegurar que sessionStorage se guarde
    setTimeout(() => {
      window.location.href = authUrl.toString();
    }, 150);
  },

  /**
   * 2. CIERRE SOLO EN ESTA HIJA (expira cookies propias sin tocar App Madre)
   */
  async logoutDaughterOnly() {
    try {
      await api.post('/sso/logout', {}, { _skipAuthRedirect: true });
    } catch {
      // Continuar con limpieza local aunque falle la red
    }

    this.logoutLocal();

    if (typeof BroadcastChannel !== 'undefined') {
      const channel = new BroadcastChannel(AUTH_KEYS.LOGOUT_CHANNEL);
      channel.postMessage({ type: 'logout', sender: TAB_ID });
      channel.close();
    }
  },

  /**
   * 3. LOGOUT CENTRALIZADO (cierra cookies de la hija y luego cierra sesión global en App Madre)
   */
  async logout() {
    await this.logoutDaughterOnly();
    window.location.href = `${MOTHER_API_URL}/logout`;
  },

  logoutLocal() {
    const keysToRemove = [
      AUTH_KEYS.USER_DATA,
      AUTH_KEYS.PKCE_VERIFIER,
      AUTH_KEYS.AUTH_REDIRECT
    ];
    keysToRemove.forEach((k) => {
      sessionStorage.removeItem(k);
    });
  }
};

