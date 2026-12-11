const PREFIX = import.meta.env.VITE_STORAGE_PREFIX || 'inventarioit_';

export const TAB_ID =
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const AUTH_KEYS = {
  USER_DATA: `${PREFIX}user_data`,
  PKCE_VERIFIER: `${PREFIX}pkce_verifier`,
  AUTH_REDIRECT: `${PREFIX}auth_redirect_to`,
  LOGOUT_CHANNEL: `${PREFIX}logout_channel`,
  XSRF_COOKIE: `${PREFIX}xsrf_token`,
  XSRF_HEADER: 'X-XSRF-TOKEN'
};
