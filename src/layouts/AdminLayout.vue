<template>
  <div class="relative flex h-screen bg-slate-100 dark:bg-[#070f1d] text-slate-900 dark:text-slate-100 font-sans overflow-hidden transition-colors duration-200">

    <!-- Dynamic background layer: Clean institutional light surface / Deep midnight navy dark surface -->
    <div class="absolute inset-0 z-0 bg-gradient-to-br from-slate-100 via-[#eef3f9] to-slate-100 dark:from-[#070f1d] dark:via-[#0a1628] dark:to-[#060d18] transition-colors duration-200 print:hidden">
      <div class="absolute inset-0 opacity-[0.35] dark:opacity-[0.06] bg-[radial-gradient(#013d7b_1px,transparent_1px)] dark:bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(122,194,21,0.08)_0%,transparent_45%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(122,194,21,0.07)_0%,transparent_50%)] pointer-events-none"></div>
    </div>

    <AdminSidebar />

    <div
      class="flex flex-col flex-1 min-w-0 h-full transition-[margin] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] relative print:ml-0"
      :class="[layoutStore.isCollapsed ? 'md:ml-24' : 'md:ml-72']"
    >

      <AdminHeader />

      <main class="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 relative custom-scrollbar text-slate-900 dark:text-slate-100">
        <RouterView v-slot="{ Component }">
          <Transition
            enter-active-class="transition ease-out duration-150"
            enter-from-class="opacity-0 translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-100"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 translate-y-1"
            mode="out-in"
          >
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue' // Agregamos onUnmounted
import AdminSidebar from "../components/layout/AdminSidebar.vue"
import AdminHeader from "../components/layout/AdminHeader.vue"
import { useLayoutStore } from "@/stores/layout"

const layoutStore = useLayoutStore()

onMounted(() => {
  layoutStore.initTheme()
  
  // Agregamos el "Listener" para detectar cuando el usuario divide la pantalla
  window.addEventListener('resize', layoutStore.handleResize)
})

// Buena práctica: Limpiar el listener cuando sales del componente
onUnmounted(() => {
  window.removeEventListener('resize', layoutStore.handleResize)
})
</script>

<style>
/* SCROLLBAR OPTIMIZADO PARA TAILWIND 4 
   Usamos variables CSS nativas que TW4 expone automáticamente.
*/
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: var(--color-gray-300);
  border-radius: 9999px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: var(--color-gray-400);
}

/* Soporte Dark Mode */
:root.dark .custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: var(--color-gray-700);
}
:root.dark .custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: var(--color-gray-600);
}
</style>