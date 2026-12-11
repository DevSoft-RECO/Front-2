import Swal from 'sweetalert2';
import { useAuthStore } from '@/stores/auth';
import { AUTH_KEYS, TAB_ID } from '@/utils/auth-keys';

export const startSessionGuards = () => {
  // ----------------------------------------------------
  // REGLA B: AVISO CORTÉS DE CIERRE DE JORNADA (17:50 hrs)
  // ----------------------------------------------------
  const now = new Date();
  const alertTime = new Date();
  alertTime.setHours(17, 50, 0, 0);

  if (now < alertTime) {
    const msUntilAlert = alertTime.getTime() - now.getTime();
    setTimeout(() => {
      const authStore = useAuthStore();
      if (authStore.user) {
        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'warning',
          title: 'Jornada por finalizar',
          text: 'Tu sesión se cerrará irremediablemente a las 6:00 PM.',
          timer: 60000
        });
      }
    }, msUntilAlert);
  }

  // REGLA C: Sincronización entre OTRAS pestañas mediante BroadcastChannel (sin localStorage)
  if (typeof BroadcastChannel !== 'undefined') {
    const channel = new BroadcastChannel(AUTH_KEYS.LOGOUT_CHANNEL);
    channel.onmessage = (event) => {
      if (event.data?.type === 'logout' && event.data?.sender !== TAB_ID) {
        location.reload();
      }
    };
  }
};
