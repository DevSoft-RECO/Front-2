import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Layouts
import AdminLayout from '@/layouts/AdminLayout.vue'

// Vistas
import CallbackView from '@/views/CallbackView.vue'
import DashboardView from '@/views/DashboardView.vue'
import AgencyView from '@/views/admin/agencies/AgencyView.vue'
import InventoryView from '@/views/admin/inventory/InventoryView.vue'
import CategoryView from '@/views/admin/inventory/CategoryView.vue'
import SoftwareInventoryView from '@/views/admin/software-inventory/SoftwareInventoryView.vue'
import EventsManagerView from '@/views/admin/events/EventsManagerView.vue'
import EventCategoryView from '@/views/admin/events/EventCategoryView.vue'
import UnauthorizedView from '@/views/UnauthorizedView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // 1. RUTAS PÚBLICAS
    {
      path: '/',
      redirect: '/admin/dashboard'
    },
    {
      path: '/callback',
      name: 'callback',
      component: CallbackView
    },
    {
      path: '/unauthorized',
      name: 'unauthorized',
      component: UnauthorizedView
    },

    // 2. RUTAS PROTEGIDAS
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAuth: true, role: 'Super Admin' },
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          component: DashboardView,
          meta: { title: 'Sistema de Inventario IT' } // Ejemplo: si necesitara permiso, agregar permission: 'ver_dashboard'
        },
        {
          path: 'agencias',
          name: 'agencias',
          component: AgencyView,
          meta: { title: 'Gestión de Agencias' }
        },
        {
          path: 'inventarios',
          name: 'inventarios',
          component: InventoryView,
          meta: { title: 'Gestión de Inventarios' }
        },
        {
          path: 'categorias',
          name: 'categorias',
          component: CategoryView,
          meta: { title: 'Gestión de Categorías' }
        },
        {
          path: 'inventario-software',
          name: 'inventario-software',
          component: SoftwareInventoryView,
          meta: { title: 'Inventario de Software' }
        },
        {
          path: 'calendario',
          name: 'events-calendar',
          component: EventsManagerView,
          meta: { title: 'Calendario de Eventos' }
        },
        {
          path: 'calendario/categorias',
          name: 'event-categories',
          component: EventCategoryView,
          meta: { title: 'Categorías de Eventos' }
        }
      ]
    },

    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

// --- GUARDIA DE NAVEGACIÓN ---
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // 0. Si vamos al Callback o Unauthorized, dejamos pasar SIEMPRE
  if (to.name === 'callback' || to.name === 'unauthorized') {
    return next()
  }

  // 1. Validar sesión real contra /api/me (cookie HttpOnly) al cargar la pestaña
  if (!authStore.isReady) {
    try {
      await authStore.fetchUser()
    } catch {
      // Error de red/servidor: continuar evaluación según estado actual
    }
  }

  // Si el backend respondió 403 (sin rol Super Admin), mostrar pantalla de acceso denegado
  if (authStore.isForbidden) {
    return next({ name: 'unauthorized' })
  }

  const isAuthenticated = !!authStore.user

  // 2. Ruta requiere Auth y no hay sesión activa
  if (to.matched.some((record) => record.meta.requiresAuth) || to.path === '/') {
    if (!isAuthenticated) {
      console.log('🔒 Acceso Hija: Usuario sin sesión. Iniciando flujo SSO...')
      authStore.login(to.fullPath)
      return next(false)
    }
  }

  // 3. Verificar Rol si la ruta lo exige
  const requiredRole = to.matched.find((record) => record.meta.role)?.meta.role
  if (isAuthenticated && requiredRole && !authStore.hasRole(requiredRole)) {
    console.warn(`⛔ Acceso denegado: Usuario no tiene el rol '${requiredRole}'. Redirigiendo a pantalla de error...`)
    return next({ name: 'unauthorized' })
  }

  next()
})

export default router
