<script setup lang="ts">
import { ref } from 'vue'
import { AlicePageHeader, AliceButton } from '@shared/alice-ui'
import { Users, BarChart2, FileText, Settings } from 'lucide-vue-next'

const isRefreshing = ref(false)

function handleRefresh() {
  isRefreshing.value = true
  setTimeout(() => (isRefreshing.value = false), 1500)
}
</script>

<template>
  <div class="flex flex-col gap-4">

    <!-- Ejemplo 1: Sólo título -->
    <div class="border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden bg-white dark:bg-slate-900">
      <AlicePageHeader title="Reportes Generales" />
      <div class="px-6 py-4 border-t border-gray-100 dark:border-white/5">
        <div class="h-16 rounded-lg bg-gray-50 dark:bg-slate-800 border border-dashed border-gray-200 dark:border-white/10 flex items-center justify-center">
          <span class="text-sm text-gray-400 dark:text-gray-500">Contenido</span>
        </div>
      </div>
    </div>

    <!-- Ejemplo 2: Con ícono y descripción -->
    <div class="border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden bg-white dark:bg-slate-900">
      <AlicePageHeader
        title="Gestión de Usuarios"
        description="Administra los usuarios y permisos del sistema."
        :icon="Users"
      />
      <div class="px-6 py-4 border-t border-gray-100 dark:border-white/5">
        <div class="h-16 rounded-lg bg-gray-50 dark:bg-slate-800 border border-dashed border-gray-200 dark:border-white/10 flex items-center justify-center">
          <span class="text-sm text-gray-400 dark:text-gray-500">Contenido</span>
        </div>
      </div>
    </div>

    <!-- Ejemplo 3: Con acciones y refresh -->
    <div class="border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden bg-white dark:bg-slate-900">
      <AlicePageHeader
        title="Dashboard"
        description="Vista general de métricas en tiempo real."
        :icon="BarChart2"
        :show-refresh="true"
        :refreshing="isRefreshing"
        @refresh="handleRefresh"
      >
        <template #actions>
          <AliceButton variant="primary" size="sm">Exportar</AliceButton>
          <AliceButton variant="default" design="outline" size="sm">Filtros</AliceButton>
        </template>
      </AlicePageHeader>
      <div class="px-6 py-4 border-t border-gray-100 dark:border-white/5">
        <div class="h-16 rounded-lg bg-gray-50 dark:bg-slate-800 border border-dashed border-gray-200 dark:border-white/10 flex items-center justify-center">
          <span class="text-sm text-gray-400 dark:text-gray-500">Contenido</span>
        </div>
      </div>
    </div>

    <!-- Ejemplo 4: Refresh en carga -->
    <div class="border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden bg-white dark:bg-slate-900">
      <AlicePageHeader
        title="Sincronizando..."
        description="Actualizando datos del servidor."
        :icon="FileText"
        :show-refresh="true"
        :refreshing="true"
      >
        <template #actions>
          <AliceButton variant="default" design="outline" size="sm" :icon="Settings">
            Configurar
          </AliceButton>
        </template>
      </AlicePageHeader>
      <div class="px-6 py-4 border-t border-gray-100 dark:border-white/5">
        <div class="h-16 rounded-lg bg-gray-50 dark:bg-slate-800 border border-dashed border-gray-200 dark:border-white/10 flex items-center justify-center">
          <span class="text-sm text-gray-400 dark:text-gray-500">Contenido</span>
        </div>
      </div>
    </div>

  </div>
</template>
