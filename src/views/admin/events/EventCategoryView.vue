<script setup>
import { ref, onMounted } from 'vue';
import AdminContent from '@/components/layout/AdminContent.vue';
import EventCategoryService from '@/services/events/EventCategoryService';
import CategoryModal from './components/CategoryModal.vue';
import Swal from 'sweetalert2';

const categories = ref([]);
const loading = ref(false);
const showModal = ref(false);
const selectedItem = ref(null);

const fetchCategories = async () => {
    loading.value = true;
    try {
        const res = await EventCategoryService.getAll();
        categories.value = res.data.data;
    } catch (error) {
        console.error(error);
        Swal.fire('Error', 'No se pudieron cargar las categorías', 'error');
    } finally {
        loading.value = false;
    }
};

const openCreate = () => {
    selectedItem.value = null;
    showModal.value = true;
};

const openEdit = (item) => {
    selectedItem.value = { ...item };
    showModal.value = true;
};

const handleSave = async (formData) => {
    try {
        if (selectedItem.value?.id) {
            await EventCategoryService.update(selectedItem.value.id, formData);
        } else {
            await EventCategoryService.create(formData);
        }
        showModal.value = false;
        fetchCategories();
        Swal.fire('Guardado', 'Categoría guardada correctamente', 'success');
    } catch (error) {
        console.error(error);
        Swal.fire('Error', 'Error al guardar', 'error');
    }
};

const handleDelete = async (id) => {
    const res = await Swal.fire({
        title: '¿Eliminar categoría?',
        text: "Los eventos asociados podrían quedarse sin categoría.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    });

    if (res.isConfirmed) {
        try {
            await EventCategoryService.delete(id);
            fetchCategories();
            Swal.fire('Eliminado', 'Categoría eliminada', 'success');
        } catch (error) {
            console.error(error);
             Swal.fire('Error', 'Error al eliminar', 'error');
        }
    }
};

onMounted(() => {
    fetchCategories();
});
</script>

<template>
    <AdminContent title="Categorías de Eventos" subtitle="Gestiona los tipos de actividades del calendario">

        <div class="mb-6 flex justify-end">
             <button @click="openCreate" class="bg-azul-cope hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow transition-colors flex items-center gap-2">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
                Nueva Categoría
            </button>
        </div>

        <div class="bg-white dark:bg-[#0f1d33] rounded-2xl shadow-sm dark:shadow-lg overflow-x-auto custom-scrollbar border border-slate-200/80 dark:border-slate-700/60">
             <table class="min-w-[540px] w-full divide-y divide-slate-200 dark:divide-slate-700/60">
                <thead class="bg-slate-50 dark:bg-[#0b172a]">
                    <tr>
                        <th scope="col" class="px-6 py-3.5 text-left text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Nombre</th>
                        <th scope="col" class="px-6 py-3.5 text-left text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider whitespace-nowrap">Color</th>
                        <th scope="col" class="px-6 py-3.5 text-left text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider whitespace-nowrap">Vista Previa</th>
                        <th scope="col" class="px-6 py-3.5 text-right text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider whitespace-nowrap">Acciones</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-700/60">
                    <tr v-if="categories.length === 0 && !loading">
                        <td colspan="4" class="px-6 py-4 text-center text-slate-500 dark:text-slate-400">No hay categorías registradas.</td>
                    </tr>
                    <tr v-for="cat in categories" :key="cat.id" class="hover:bg-slate-50 dark:hover:bg-[#162742]/70 transition-colors">
                        <td class="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white max-w-[220px]" :title="cat.name">
                            <div class="truncate">{{ cat.name }}</div>
                        </td>
                        <td class="px-6 py-4 text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
                            <div class="flex gap-2 items-center">
                                <span class="w-4 h-4 rounded-full border border-slate-200 dark:border-slate-600 shadow-sm shrink-0" :style="{ backgroundColor: cat.color }"></span>
                                <span class="text-xs font-mono">{{ cat.color }}</span>
                            </div>
                        </td>
                         <td class="px-6 py-4 text-sm whitespace-nowrap">
                            <span
                                class="px-2.5 py-1 rounded-lg text-xs font-bold"
                                :style="{ backgroundColor: cat.color, color: cat.text_color }"
                            >
                                {{ cat.name }}
                            </span>
                        </td>
                         <td class="px-6 py-4 text-right text-sm font-medium whitespace-nowrap space-x-3">
                             <button @click="openEdit(cat)" class="text-azul-cope dark:text-blue-400 hover:underline">Editar</button>
                             <button @click="handleDelete(cat.id)" class="text-red-600 dark:text-red-400 hover:underline">Eliminar</button>
                        </td>
                    </tr>
                </tbody>
             </table>
        </div>

        <CategoryModal
            :isOpen="showModal"
            :item="selectedItem"
            @close="showModal = false"
            @save="handleSave"
        />

    </AdminContent>
</template>
