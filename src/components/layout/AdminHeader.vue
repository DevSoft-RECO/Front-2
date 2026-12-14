<template>
  <header
    class="sticky top-4 z-20 flex h-16 mx-4 mt-4 items-center justify-between px-4 sm:px-6
           bg-white/90 dark:bg-[#0d192b]/90 backdrop-blur-xl
           border border-slate-200/80 dark:border-slate-700/60
           shadow-sm dark:shadow-xl rounded-2xl transition-colors duration-200 overflow-hidden print:hidden"
  >
    <!-- Efecto sutil de acento institucional -->
    <div class="absolute -top-8 -right-10 w-40 h-40 bg-verde-cope/10 dark:bg-verde-cope/15 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-10 -left-10 w-32 h-32 bg-azul-cope/5 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="flex items-center gap-2 md:gap-4 min-w-0 flex-1 relative z-10">
      <button
        @click="layoutStore.toggleSidebar"
        aria-label="Abrir menú lateral"
        class="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors duration-150 shrink-0"
      >
        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>

      <button
        @click="layoutStore.toggleCollapse"
        aria-label="Contraer o expandir menú lateral"
        class="hidden md:flex p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors duration-150 shrink-0"
      >
        <svg
            class="w-6 h-6 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
            :class="layoutStore.isCollapsed ? 'rotate-180' : ''"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
        </svg>
      </button>

      <div class="flex flex-col ml-1 md:ml-2 min-w-0 flex-1">
        <h1 class="text-sm sm:text-lg font-black text-azul-cope dark:text-white uppercase tracking-tight leading-tight truncate">
          {{ currentRouteTitle }}
        </h1>
        <div class="flex items-center gap-1.5 mt-0.5">
          <span class="w-2 h-2 rounded-full bg-verde-cope animate-pulse shrink-0"></span>
          <span class="text-[9px] sm:text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.18em] truncate">
            Sistema de Inventario IT
          </span>
        </div>
      </div>
    </div>

    <div class="flex items-center gap-2 sm:gap-4 relative z-10">

       <button
        @click="layoutStore.toggleTheme"
        aria-label="Cambiar tema claro u oscuro"
        class="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-azul-cope dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors duration-150 border border-transparent hover:border-slate-200 dark:hover:border-white/10"
        title="Cambiar Tema"
      >
        <svg v-if="layoutStore.isDark" class="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.591zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.591 1.591zM12 18.75a.75.75 0 01.75.75V21.75a.75.75 0 01-1.5 0V19.5a.75.75 0 01.75-.75zM5.106 17.834a.75.75 0 001.06 1.06l1.591-1.59a.75.75 0 10-1.06-1.061l-1.591 1.591zM2.25 12a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H3a.75.75 0 01-.75-.75zM6.166 5.106a.75.75 0 010 1.06l-1.591 1.591a.75.75 0 01-1.06-1.06l1.591-1.591a.75.75 0 011.06 0z" />
        </svg>
        <svg v-else class="w-5 h-5 text-azul-cope" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" />
        </svg>
      </button>

      <div class="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-700/70">
        <div class="hidden md:block text-right max-w-[180px]">
            <p class="text-sm font-bold text-slate-900 dark:text-white leading-tight truncate" :title="userName">
                {{ userName }}
            </p>
            <p class="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-tight truncate" :title="userAgencia">
                {{ userAgencia }}
            </p>
        </div>

        <img
            v-if="userPhoto"
            :src="userPhoto"
            class="h-9 w-9 rounded-full object-cover border-2 border-verde-cope/60 hover:border-verde-cope transition-colors"
            alt="Avatar"
        />
        <div
            v-else
            class="h-9 w-9 rounded-full bg-azul-cope text-white dark:bg-white/10 dark:text-white flex items-center justify-center font-bold text-sm border-2 border-verde-cope/60 hover:border-verde-cope transition-colors"
        >
            {{ userInitials }}
        </div>

        <!-- Botón Destructivo (A la vista, SIN dropdowns) -->
        <button
          @click="handleReturnToMother"
          aria-label="Regresar al portal principal"
          class="ml-1 p-2 rounded-xl text-red-600 dark:text-red-400 hover:text-white hover:bg-red-600 dark:hover:bg-red-500/25 transition-colors duration-150 border border-transparent hover:border-red-600/20 dark:hover:border-red-500/30"
          title="Regresar al portal"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted } from "vue"
import { useRoute } from "vue-router"
import { useLayoutStore } from "@/stores/layout"
import { useAuthStore } from "@/stores/auth"

const layoutStore = useLayoutStore()
const authStore = useAuthStore()
const route = useRoute()

// Datos del usuario (Reactivos al Pinia Store)
const userName = computed(() => authStore.user?.name || "Usuario")

// CAMBIO AQUÍ: Usamos authStore.userAvatar que ya procesa la URL completa
const userPhoto = computed(() => authStore.userAvatar || null)

// Agencia del usuario (fallback limpio)
const userAgencia = computed(() => {
    return authStore.user?.agencia?.nombre || authStore.user?.nombre_agencia || 'Sin Agencia'
})

const currentRouteTitle = computed(() => route.meta?.title || 'Panel')

const userInitials = computed(() => {
    return (userName.value || "U").substring(0, 2).toUpperCase()
})

// === LÓGICA DE RETORNO ===
const handleReturnToMother = async () => {
    await authStore.returnToPortal();
}

// Asegurar que tenemos datos al cargar
onMounted(async () => {
    if (!authStore.user) {
        await authStore.checkAuth()
    }
})
</script>
